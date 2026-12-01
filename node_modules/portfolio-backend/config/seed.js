import { Project, Skill } from '../models/index.js';

const projects = [
  {
    title: 'MERN Stack E-Commerce Website',
    description: 'A full-stack shopping experience with account access, product discovery, cart and order workflows, and an admin dashboard.',
    details: ['User registration and login', 'Admin dashboard and product management', 'Categories, product details and shopping cart', 'Order management, MongoDB and JWT authentication'],
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    image: '',
    screenshots: [],
    liveUrl: '#contact',
    githubUrl: '#contact'
  },
  {
    title: 'Smart Scrap Shop Management System',
    description: 'A shop management application designed to organize scrap items, customers, billing and reports.',
    details: ['React.js frontend', 'Spring Boot backend', 'MySQL database', 'Scrap item and customer management with billing and reports'],
    technologies: ['React', 'Spring Boot', 'MySQL'],
    image: 'https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?auto=format&fit=crop&w=1000&q=85',
    liveUrl: '#contact',
    githubUrl: '#contact'
  },
  {
    title: 'online doctor appointment and E-prescription system',
    description: 'A web application for managing doctor appointments and generating electronic prescriptions.',
    details: ['User registration and login', 'Doctor and patient management', 'Appointment scheduling and reminders', 'E-prescription generation and management'],
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT'],
    image: '',
    screenshots: [
      { title: 'Home Page', src: '/Onlinedoctor/home.png' },
      { title: 'Register', src: '/Onlinedoctor/register.png' },
      { title: 'Admin Dashboard', src: '/Onlinedoctor/admindashboard.png' },
      { title: 'Doctor Dashboard', src: '/Onlinedoctor/doctordashboard.png' },
      { title: 'Doctor Module', src: '/Onlinedoctor/doctormodule.png' },
      { title: 'Patient', src: '/Onlinedoctor/patient.png' },
      { title: 'AI', src: '/Onlinedoctor/AI.png' }
    ],
    liveUrl: '#contact',
    githubUrl: '#contact'
  }
];

const skills = {
  Frontend: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'React.js', 'Bootstrap 5', 'Tailwind CSS'],
  Backend: ['Node.js', 'Express.js', 'Java', 'Spring Boot', 'REST API'],
  Database: ['MongoDB', 'MySQL'],
  Tools: ['Git', 'GitHub', 'VS Code', 'Postman', 'Eclipse', 'MySQL Workbench']
};

export async function seedStarterContent() {
  if (await Project.estimatedDocumentCount() === 0) await Project.insertMany(projects);
  if (await Skill.estimatedDocumentCount() === 0) {
    await Skill.insertMany(Object.entries(skills).flatMap(([category, names]) => names.map((name) => ({ name, category }))));
  }
}
