import mongoose from 'mongoose';

const adminSchema = new mongoose.Schema({
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  passwordHash: { type: String, required: true }
}, { timestamps: true });

const projectSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 120 },
  description: { type: String, required: true, trim: true, maxlength: 1200 },
  details: [{ type: String, trim: true, maxlength: 300 }],
  technologies: [{ type: String, trim: true, maxlength: 40 }],
  image: { type: String, trim: true, maxlength: 500 },
  screenshots: [{
    title: { type: String, required: true, trim: true, maxlength: 120 },
    src: { type: String, required: true, trim: true, maxlength: 500 }
  }],
  liveUrl: { type: String, trim: true, maxlength: 500 },
  githubUrl: { type: String, trim: true, maxlength: 500 }
}, { timestamps: true });

const skillSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 60 },
  category: { type: String, required: true, trim: true, maxlength: 60 },
  description: { type: String, trim: true, maxlength: 300 }
}, { timestamps: true });

const certificateSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 150 },
  organization: { type: String, required: true, trim: true, maxlength: 120 },
  completionDate: { type: String, trim: true, maxlength: 40 },
  description: { type: String, trim: true, maxlength: 600 },
  image: { type: String, trim: true, maxlength: 500 },
  certificateUrl: { type: String, trim: true, maxlength: 500 }
}, { timestamps: true });

const contactSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, minlength: 2, maxlength: 80 },
  email: { type: String, required: true, trim: true, lowercase: true, maxlength: 120 },
  subject: { type: String, required: true, trim: true, minlength: 3, maxlength: 120 },
  message: { type: String, required: true, trim: true, minlength: 10, maxlength: 3000 },
  read: { type: Boolean, default: false }
}, { timestamps: true });

export const Admin = mongoose.model('Admin', adminSchema);
export const Project = mongoose.model('Project', projectSchema);
export const Skill = mongoose.model('Skill', skillSchema);
export const Certificate = mongoose.model('Certificate', certificateSchema);
export const Contact = mongoose.model('Contact', contactSchema);
