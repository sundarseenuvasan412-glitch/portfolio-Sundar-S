import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import rateLimit from 'express-rate-limit';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { mkdir } from 'node:fs/promises';
import apiRoutes from './routes/api.js';
import { Admin } from './models/index.js';
import { seedStarterContent } from './config/seed.js';
import dns from 'node:dns';


const app = express();
const port = Number(process.env.PORT || 5000);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadDirectory = path.resolve(__dirname, process.env.UPLOAD_DIR || 'uploads');

app.disable('x-powered-by');
app.use(helmet({ crossOriginResourcePolicy: { policy: 'cross-origin' } }));
app.use(cors({
  origin: process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(',').map((origin) => origin.trim()) : 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));
app.use(express.json({ limit: '1mb' }));
app.use('/uploads', express.static(uploadDirectory, { maxAge: '7d', dotfiles: 'deny', index: false }));
app.use('/api/contact', rateLimit({ windowMs: 15 * 60 * 1000, limit: 8, standardHeaders: 'draft-7', legacyHeaders: false }));
app.use('/api/admin/login', rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, standardHeaders: 'draft-7', legacyHeaders: false }));
app.use('/api', apiRoutes);
app.use((error, _req, res, _next) => {
  if (error.name === 'ValidationError') return res.status(400).json({ message: error.message });
  if (error.name === 'CastError') return res.status(400).json({ message: 'The requested item identifier is invalid.' });
  console.error('Unhandled API error:', error);
  return res.status(500).json({ message: 'An unexpected server error occurred.' });
});

async function start() {
  if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI must be configured.');
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) throw new Error('JWT_SECRET must be set to at least 32 characters.');
  await mkdir(uploadDirectory, { recursive: true });
  dns.setServers(['8.8.8.8', '1.1.1.1']);
  await mongoose.connect(process.env.MONGODB_URI);
  await seedStarterContent();
  if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
    await Admin.updateOne(
      { email: process.env.ADMIN_EMAIL.trim().toLowerCase() },
      { $setOnInsert: { passwordHash: await bcrypt.hash(process.env.ADMIN_PASSWORD, 12) } },
      { upsert: true }
    );
  } else {
    console.warn('ADMIN_EMAIL and ADMIN_PASSWORD are unset; no administrator was initialized.');
  }
  app.listen(port, () => console.log(`Portfolio API listening on port ${port}`));
}

start().catch((error) => {
  console.error('Unable to start portfolio API:', error);
  process.exitCode = 1;
});
