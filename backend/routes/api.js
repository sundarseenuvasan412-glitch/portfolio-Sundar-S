import { Router } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import multer from 'multer';
import nodemailer from 'nodemailer';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
import { Admin, Certificate, Contact, Project, Skill } from '../models/index.js';
import { requireAdmin } from '../middleware/auth.js';

const router = Router();
const modelMap = { projects: Project, skills: Skill, certificates: Certificate, contacts: Contact };
const writableCollections = ['projects', 'skills', 'certificates'];
const uploadDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', process.env.UPLOAD_DIR || 'uploads');
const asyncHandler = (handler) => (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);

router.get('/health', (_req, res) => res.json({ status: 'ok' }));
router.get('/projects', asyncHandler(async (_req, res) => res.json(await Project.find().sort({ createdAt: -1 }).lean())));
router.get('/skills', asyncHandler(async (_req, res) => res.json(await Skill.find().sort({ category: 1, name: 1 }).lean())));
router.get('/certificates', asyncHandler(async (_req, res) => res.json(await Certificate.find().sort({ createdAt: -1 }).lean())));

router.post('/contact', asyncHandler(async (req, res) => {
  const { name, email, subject, message } = req.body;
  if (![name, email, subject, message].every((value) => typeof value === 'string')) {
    return res.status(400).json({ message: 'Please complete all contact form fields.' });
  }
  const normalizedEmail = email.trim().toLowerCase();
  if (name.trim().length < 2 || name.length > 80 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)
      || subject.trim().length < 3 || subject.length > 120 || message.trim().length < 10 || message.length > 3000) {
    return res.status(400).json({ message: 'Please check the name, email, subject, and message lengths and try again.' });
  }
  const contact = await Contact.create({ name, email: normalizedEmail, subject, message });
  if (!process.env.SMTP_HOST || !process.env.CONTACT_TO) {
    console.warn('Contact saved, but SMTP_HOST or CONTACT_TO is not configured.');
    return res.status(201).json({ message: 'Your message was saved. Email notifications are not configured yet.' });
  }
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === 'true',
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined
  });
  try {
    await transporter.sendMail({
      from: process.env.SMTP_USER || process.env.CONTACT_TO,
      to: process.env.CONTACT_TO,
      replyTo: normalizedEmail,
      subject: `Portfolio contact: ${subject}`,
      text: `From: ${name} <${normalizedEmail}>\n\n${message}`
    });
  } catch (error) {
    console.error('Contact notification email failed:', error.message);
    return res.status(201).json({ message: 'Your message was saved, but the email notification could not be sent.' });
  }
  return res.status(201).json({ message: 'Your message has been sent. Thanks for reaching out.', id: contact.id });
}));

router.post('/admin/login', asyncHandler(async (req, res) => {
  const email = typeof req.body.email === 'string' ? req.body.email.trim().toLowerCase() : '';
  const password = typeof req.body.password === 'string' ? req.body.password : '';
  if (!email || !password) return res.status(400).json({ message: 'Email and password are required.' });
  const admin = await Admin.findOne({ email });
  if (!admin || !(await bcrypt.compare(password, admin.passwordHash))) {
    return res.status(401).json({ message: 'Invalid email or password.' });
  }
  const token = jwt.sign({ sub: admin.id, email: admin.email }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1d' });
  return res.json({ token });
}));

const storage = multer.diskStorage({
  destination: (_req, _file, callback) => callback(null, uploadDirectory),
  filename: (_req, file, callback) => {
    const extension = { 'image/jpeg': '.jpg', 'image/png': '.png', 'image/webp': '.webp', 'image/gif': '.gif' }[file.mimetype];
    callback(null, `${randomUUID()}${extension}`);
  }
});
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, callback) => {
    if (!['image/jpeg', 'image/png', 'image/webp', 'image/gif'].includes(file.mimetype)) {
      return callback(new Error('Only JPEG, PNG, WebP, or GIF images are allowed.'));
    }
    return callback(null, true);
  }
});

router.use('/admin', requireAdmin);
router.get('/admin/stats', asyncHandler(async (_req, res) => {
  const [projects, skills, certificates, contacts] = await Promise.all([
    Project.countDocuments(), Skill.countDocuments(), Certificate.countDocuments(), Contact.countDocuments()
  ]);
  return res.json({ projects, skills, certificates, contacts });
}));
router.get('/admin/:collection', asyncHandler(async (req, res) => {
  const Model = modelMap[req.params.collection];
  if (!Model) return res.status(404).json({ message: 'Admin collection not found.' });
  const items = await Model.find().sort({ createdAt: -1 }).lean();
  return res.json(items);
}));
router.post('/admin/upload', (req, res, next) => upload.single('image')(req, res, (error) => {
  if (error) return res.status(400).json({ message: error.message });
  return next();
}), (req, res) => {
  if (!req.file) return res.status(400).json({ message: 'Choose an image to upload.' });
  const origin = process.env.API_PUBLIC_URL || `${req.protocol}://${req.get('host')}`;
  return res.status(201).json({ url: `${origin.replace(/\/$/, '')}/uploads/${req.file.filename}` });
});
router.post('/admin/:collection', asyncHandler(async (req, res) => {
  if (!writableCollections.includes(req.params.collection)) return res.status(404).json({ message: 'This collection cannot be edited.' });
  const Model = modelMap[req.params.collection];
  const item = await Model.create(req.body);
  return res.status(201).json(item);
}));
router.put('/admin/:collection/:id', asyncHandler(async (req, res) => {
  if (!writableCollections.includes(req.params.collection)) return res.status(404).json({ message: 'This collection cannot be edited.' });
  const item = await modelMap[req.params.collection].findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!item) return res.status(404).json({ message: 'Item not found.' });
  return res.json(item);
}));
router.delete('/admin/:collection/:id', asyncHandler(async (req, res) => {
  if (!writableCollections.includes(req.params.collection) && req.params.collection !== 'contacts') {
    return res.status(404).json({ message: 'This collection cannot be edited.' });
  }
  const item = await modelMap[req.params.collection].findByIdAndDelete(req.params.id);
  if (!item) return res.status(404).json({ message: 'Item not found.' });
  return res.json({ message: 'Item deleted.' });
}));

export default router;
