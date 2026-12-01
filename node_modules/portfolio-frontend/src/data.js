export const profile = {
  name: 'Sundar S',
  role: 'Java Full Stack & MERN Stack Developer',
  email: 'sundarseenuvasan412@gmail.com',
  phone: '8072235780',
  location: 'Chennai, Tamil Nadu',
  image: '/profile-photo.jpg',
  github: 'https://github.com/sundarseenuvasan412-glitch',
  linkedin: 'https://www.linkedin.com/in/sundar175/',
  intro: 'Motivated and enthusiastic Full Stack Developer with knowledge of Java, Spring Boot, React.js, Node.js, and database technologies. Skilled in developing responsive web applications, building RESTful APIs, implementing CRUD operations, and managing databases. Passionate about solving real-world problems and creating user-friendly digital experiences.',
  objective: 'I m an enthusiastic Full Stack Developer with knowledge of both Java Full Stack and MERN Stack technologies. I have skills in developing responsive and user-friendly web applications using Java, Spring Boot, React.js, Node.js, Express.js, MySQL, and MongoDB.I am familiar with building RESTful APIs, implementing CRUD operations, database management, authentication, and developing full-stack applications. I enjoy solving real-world problems, learning new technologies, and building efficient and scalable web applications.As a fresher, I am eager to start my professional career as a Full Stack Developer, contribute to innovative projects, and continuously improve my technical skills.',
  education: 'B.E. Computer Science and Engineering | Anna University | Sept 2022 – June 2026 | GPA: 8.1 | A.R. Engineering College, Villupuram',
  interests: ['Java & Spring Boot Development', 'MERN Stack Development', 'REST API & CRUD Operations', 'MySQL & MongoDB', 'Responsive Web Design'],
  goals: 'Learning, building, and growing as a Full Stack Developer.',
  stats: [
    { label: 'Projects completed', value: '3+' },
    { label: 'Technologies learned', value: '27+' },
    { label: 'Certifications', value: '5' },
    { label: 'Coding experience', value: 'Fresher' }
  ]
};

export const skills = {
  Frontend: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Bootstrap 5', 'Tailwind CSS'],
  Backend: ['Core Java', 'JDBC', 'Servlet', 'JSP', 'Spring Boot', 'Hibernate / JPA', 'Node.js', 'Express.js', 'REST API'],
  Database: ['MySQL','MongoDB', 'MongoDB Atlas'],
  Tools: ['Git', 'GitHub', 'VS Code', 'MySQL Workbench', 'IntelliJ IDEA', 'Maven', 'Postman', 'npm', 'MongoDB Compass']
};

export const starterProjects = [
  {
    title: 'Online Doctor Appointment & E-Prescription System',
    description: 'A full-stack healthcare application with role-based dashboards for admin, doctor, and patient workflows.',
    details: ['Role-based dashboards for Admin, Doctor, and Patient', 'Secure JWT authentication and password hashing', 'RESTful APIs for scheduling, prescriptions, and medical history', 'Real-time appointment updates with Socket.io'],
    technologies: ['React', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Socket.io'],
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
    liveUrl: 'https://online-doctor-appointment-and-e-pre-one.vercel.app/',
    githubUrl: '#contact'
  },
  {
    title: 'Bike Showroom Website',
    description: 'A modern and responsive bike showroom website that allows users to explore motorcycle collections, view detailed specifications, compare bike models, and book test rides.',
    details: [' Modern and responsive bike showroom homepage', 'Browse motorcycles with images and detailed specifications', 'Compare multiple bike models and their features', 'Explore brand and showroom information', 'Test ride booking interface','Contact page with enquiry form'],
    technologies: ['React', 'HTML5', 'CSS3', 'JavaScript', 'Bootstrap'],
    image: '',
    screenshots: [
      { title: 'Home Page', src: '/BikeZone/home.png' },
      { title: 'Bikes Page', src: '/BikeZone/bikes.png' },
      { title: 'Compare Page', src: '/BikeZone/compare.png' },
      { title: 'About Page', src: '/BikeZone/about.png' },
      { title: 'Testride Page', src: '/BikeZone/testride.png' },
      { title: 'Contact Page', src: '/BikeZone/contact.png' }
    ],
    liveUrl: 'https://bike-zone-website.vercel.app/',
    githubUrl: '#contact'
  },
  {
    title: 'Smart Scrap Shop Management System',
    description: 'Developed a web-based scrap management platform that enables customers to browse and purchase scrap materials online. The system provides product and category management, shopping cart, order tracking, and customer enquiry features. An admin dashboard allows administrators to manage products, categories, and customer orders efficiently.',
    details: ['Product and category management', 'Shopping cart', 'Order tracking', 'Customer enquiry', 'Admin dashboard'],
    technologies: ['React', 'Spring Boot', 'Hibernate / JPA', 'MySQL'],
    image: '',
    screenshots: [
      { title: 'Home Page', src: '/ScrapShop/homepage.png' },
      { title: 'About Page', src: '/ScrapShop/aboutpage.png' },
      { title: 'Scrap Materials', src: '/ScrapShop/scrapmaterialspage.png' },
      { title: 'Products', src: '/ScrapShop/productpage.png' },
      { title: 'Categories', src: '/ScrapShop/categoriespage.png' },
      { title: 'Your Cart', src: '/ScrapShop/yourcartpage.png' },
      { title: 'My Orders', src: '/ScrapShop/myorderpage.png' },
      { title: 'My Account', src: '/ScrapShop/myaccountpage.png' },
      { title: 'Contact', src: '/ScrapShop/contactpage.png' },
      { title: 'Admin Login', src: '/ScrapShop/adminloginpage.png' },
      { title: 'Dashboard', src: '/ScrapShop/dashboardpage.png' }
    ],
    liveUrl: 'https://smart-scrap-shop-management-system.vercel.app/',
    githubUrl: '#contact'
  }
];

export const services = [
  { title: 'Frontend Development', icon: '⌘', description: 'Building responsive and interactive user interfaces using HTML, CSS, JavaScript, React.js, Bootstrap, and Tailwind CSS.' },
  { title: 'Backend Development', icon: '⌬', description: 'Developing server-side applications using Java, Spring Boot, Node.js, and Express.js.' },
  { title: 'Full Stack Development', icon: '◈', description: 'Building end-to-end web applications using Java Full Stack and MERN Stack technologies.' },
  { title: 'REST API Development', icon: '↔', description: 'Creating and integrating RESTful APIs to connect frontend applications with backend services.' },
  { title: 'Database Management', icon: '◫', description: 'Working with MySQL and MongoDB for data storage, CRUD operations, and database integration.' },
  { title: 'Authentication & Authorization', icon: '▣', description: 'Implementing user registration, login, JWT authentication, and role-based access control.Layouts that adapt gracefully across mobile, tablet, and desktop.' }
];

