import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { createPortal } from 'react-dom';
import {
  ArrowDown, ArrowRight, ArrowUpRight, Award, BriefcaseBusiness, Check, ChevronLeft, ChevronRight, Code2,
  Download, ExternalLink, Github, GraduationCap, Layers3, Linkedin, Mail, Menu, Moon,
  Maximize2, MoveUpRight, Phone, ShoppingBag, Sun, X
} from 'lucide-react';
import { profile, skills as starterSkills, starterProjects, services } from './data.js';
import { api } from './services/api.js';

const reveal = { hidden: { opacity: 0, y: 22 }, show: { opacity: 1, y: 0, transition: { duration: 0.55 } } };
const navItems = ['About', 'Skills', 'Services', 'Projects', 'Certificates', 'Resume', 'Contact'];
const featuredCertificates = [
  { _id: 'java-full-stack', name: 'Java Full Stack Developer', certificateUrl: '/SUNDAR_S_Java_Full_Stack_Developer_2026-06-02.pdf', previewImage: '/previews/certificate-java-full-stack.jpg' },
  { _id: 'java', name: 'Java', certificateUrl: '/SUNDAR_S_Java_2026-06-02.pdf', previewImage: '/previews/certificate-java.jpg' },
  { _id: 'javascript', name: 'JavaScript', certificateUrl: '/SUNDAR_S_JavaScript_2026-06-02.pdf', previewImage: '/previews/certificate-javascript.jpg' },
  { _id: 'html-css', name: 'HTML & CSS', certificateUrl: '/SUNDAR_S_HTML_CSS_2026-06-02.pdf', previewImage: '/previews/certificate-html-css.jpg' },
  { _id: 'mysql', name: 'MySQL', certificateUrl: '/SUNDAR_S_MySQL_2026-06-02.pdf', previewImage: '/previews/certificate-mysql.jpg' }
];
const roles = [
  'Java Full Stack Developer',
  'MERN Stack Developer',
  'React.js Developer',
  'Backend Developer',
  'Software Developer'
];
const emptyAdminForm = { title: '', description: '', technologies: '', image: '', liveUrl: '', githubUrl: '', organization: '', completionDate: '', category: '', screenshots: '' };
const marqueeSkills = [
  ['HTML', 'HTML5'], ['CSS', 'CSS3'], ['JS', 'JavaScript'], ['TS', 'TypeScript'],
  ['Re', 'React'], ['Nx', 'Next.js'], ['TW', 'Tailwind CSS'], ['Node', 'Node.js'],
  ['Ex', 'Express.js'], ['API', 'REST APIs'], ['Auth', 'Authentication'],
  ['DB', 'MongoDB'], ['SQL', 'MySQL'],['Java', 'core Java'],['JDBC', 'Java database connectivity'],['J2EE & Servlets', 'Java 2 Platform, Enterprise Edition & Servlets'],['H/JPA', 'Hibernate / JPA'],
  ['Spring Boot', 'java spring boot'], ['Git', 'Git & GitHub'], ['VS', 'VS Code'],
  ['npm', 'npm & Postman'], ['Web', 'Hosting & Deployment'], 
  ['AI', 'GitHub Copilot']
];

function SectionHeading({ eyebrow, title, copy }) {
  return <motion.div variants={reveal} className="section-heading">
    <span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{copy && <p>{copy}</p>}
  </motion.div>;
}

function isEcommerceProject(project) {
  return /e[- ]?commerce/i.test(project.title || '');
}

function getProjectCover(project) {
  if (project.screenshots?.length) return project.screenshots[0].src;
  return isEcommerceProject(project) ? '' : project.image || '';
}

function ProjectGallery({ project }) {
  const screenshots = Array.isArray(project.screenshots) ? project.screenshots : [];
  const [activeIndex, setActiveIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);

  function navigate(direction) {
    setActiveIndex((index) => (index + direction + screenshots.length) % screenshots.length);
  }

  useEffect(() => {
    if (!screenshots.length) return undefined;
    function handleKeyDown(event) {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        navigate(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        navigate(1);
      } else if (event.key === 'Escape' && fullscreen) {
        event.preventDefault();
        setFullscreen(false);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [screenshots.length, fullscreen]);

  const screenshot = screenshots[activeIndex];
  const cover = getProjectCover(project);

  return <div className="project-gallery">
    {screenshots.length ? <>
      <div className="gallery-heading">
        <div><span className="eyebrow">PROJECT GALLERY</span><h3>{screenshot.title}</h3></div>
        <span className="gallery-count" aria-live="polite">{activeIndex + 1} / {screenshots.length}</span>
      </div>
      <div className="gallery-main">
        <AnimatePresence mode="wait">
          <motion.img
            key={screenshot.src}
            src={screenshot.src}
            alt={`${project.title} — ${screenshot.title}`}
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -14 }}
            transition={{ duration: 0.22 }}
          />
        </AnimatePresence>
        {screenshots.length > 1 && <>
          <button className="gallery-nav gallery-prev icon-btn" aria-label="Previous screenshot" onClick={() => navigate(-1)}><ChevronLeft /></button>
          <button className="gallery-nav gallery-next icon-btn" aria-label="Next screenshot" onClick={() => navigate(1)}><ChevronRight /></button>
        </>}
        <button className="gallery-fullscreen-button icon-btn" aria-label="Open fullscreen screenshot preview" onClick={() => setFullscreen(true)}><Maximize2 /></button>
      </div>
      {screenshots.length > 1 && <div className="gallery-thumbnails" aria-label="Choose a project screenshot">
        {screenshots.map((item, index) => <button
          key={`${item.src}-${item.title}`}
          className={index === activeIndex ? 'gallery-thumbnail selected' : 'gallery-thumbnail'}
          aria-label={`Show ${item.title}`}
          aria-pressed={index === activeIndex}
          onClick={() => setActiveIndex(index)}
        >
          <img src={item.src} alt="" loading="lazy" />
          <span>{item.title}</span>
        </button>)}
      </div>}
      {fullscreen && createPortal(
        <motion.div className="gallery-fullscreen" role="dialog" aria-modal="true" aria-label={`${project.title} screenshot preview`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <button className="gallery-fullscreen-close icon-btn" aria-label="Close fullscreen preview" onClick={() => setFullscreen(false)}><X /></button>
          <div className="gallery-fullscreen-title"><span>{screenshot.title}</span><span>{activeIndex + 1} / {screenshots.length}</span></div>
          {screenshots.length > 1 && <>
            <button className="gallery-nav gallery-prev icon-btn" aria-label="Previous screenshot" onClick={() => navigate(-1)}><ChevronLeft /></button>
            <button className="gallery-nav gallery-next icon-btn" aria-label="Next screenshot" onClick={() => navigate(1)}><ChevronRight /></button>
          </>}
          <img src={screenshot.src} alt={`${project.title} — ${screenshot.title}`} />
        </motion.div>,
        document.body
      )}
    </> : cover ? <div className="modal-project-image"><img src={cover} alt={`${project.title} preview`} /></div>
      : <div className="project-gallery-empty"><ShoppingBag aria-hidden="true" /><span>Authentic project screenshots will appear here once added.</span></div>}
  </div>;
}

function ProjectDetails({ project }) {
  return <>
    <ProjectGallery project={project} />
    <span className="eyebrow">PROJECT DETAILS</span><h2>{project.title}</h2><p>{project.description}</p>
    <ul>{(project.details || []).map((detail) => <li key={detail}>{detail}</li>)}</ul>
    <div className="project-tags">{(project.technologies || []).map((technology) => <span key={technology}>{technology}</span>)}</div>
    <div className="modal-links">
      <a className="button button-primary" href={project.liveUrl || '#contact'} target={project.liveUrl?.startsWith('http') ? '_blank' : undefined} rel="noreferrer">Live demo <ExternalLink size={15} /></a>
      <a className="button button-outline" href={project.githubUrl || '#contact'} target={project.githubUrl?.startsWith('http') ? '_blank' : undefined} rel="noreferrer"><Github size={15} /> GitHub</a>
    </div>
  </>;
}

function App() {
  const [projects, setProjects] = useState(starterProjects);
  const [certificates, setCertificates] = useState(featuredCertificates);
  const [skillGroups, setSkillGroups] = useState(starterSkills);
  const [menuOpen, setMenuOpen] = useState(false);
  const [light, setLight] = useState(false);
  const [activeRole, setActiveRole] = useState(0);
  const [modal, setModal] = useState(null);
  const [admin, setAdmin] = useState({ token: localStorage.getItem('portfolio_admin_token') || '', email: '', password: '', message: '' });
  const [adminTab, setAdminTab] = useState('projects');
  const [adminItems, setAdminItems] = useState([]);
  const [adminStats, setAdminStats] = useState(null);
  const [apiNotice, setApiNotice] = useState('');
  const [uploading, setUploading] = useState(false);
  const [adminForm, setAdminForm] = useState(emptyAdminForm);
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    api('/projects').then((items) => {
      if (!Array.isArray(items)) return;
      const normalizeTitle = (title) => (title || '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, ' ').trim();
      setProjects(items.map((project) => {
        const local = starterProjects.find((item) => normalizeTitle(item.title) === normalizeTitle(project.title));
        const liveUrl = project.liveUrl && project.liveUrl !== '#contact' ? project.liveUrl : local?.liveUrl || project.liveUrl;
        if (!local?.screenshots?.length || project.screenshots?.length) return { ...project, liveUrl };
        return { ...project, liveUrl, screenshots: local.screenshots, image: local.image || '' };
      }));
    }).catch((error) => setApiNotice(error.message));
    api('/certificates').then((items) => {
      if (Array.isArray(items)) {
        const featuredNames = new Set(featuredCertificates.map((item) => item.name));
        const otherCertificates = items.filter((item) => !featuredNames.has(item.name));
        setCertificates([...featuredCertificates, ...otherCertificates]);
      }
    }).catch((error) => setApiNotice(error.message));
    api('/skills').then((items) => {
      if (!Array.isArray(items)) return;
      setSkillGroups(items.reduce((groups, item) => {
        const category = item.category || 'Other';
        groups[category] = [...(Array.isArray(groups[category]) ? groups[category] : []), item.name];
        return groups;
      }, {}));
    }).catch((error) => setApiNotice(error.message));
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => setActiveRole((role) => (role + 1) % roles.length), 2800);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const pointerCircle = document.querySelector('.pointer-circle');
    const pointerTrail = document.querySelector('.pointer-trail');
    const supportsMouse = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!pointerCircle || !pointerTrail || !supportsMouse) return;
    let previousX = null;
    let previousY = null;

    function movePointer(event) {
      if (event.pointerType !== 'mouse') return;
      pointerCircle.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
      pointerCircle.style.opacity = '1';
      if (previousX !== null && previousY !== null) {
        const deltaX = event.clientX - previousX;
        const deltaY = event.clientY - previousY;
        const angle = Math.atan2(deltaY, deltaX);
        const trailX = event.clientX - Math.cos(angle) * 18;
        const trailY = event.clientY - Math.sin(angle) * 18;
        pointerTrail.style.transform = `translate3d(${trailX}px, ${trailY}px, 0) translate(-50%, -50%) rotate(${angle}rad)`;
      } else {
        pointerTrail.style.transform = `translate3d(${event.clientX}px, ${event.clientY}px, 0) translate(-50%, -50%)`;
      }
      pointerTrail.style.opacity = '1';
      previousX = event.clientX;
      previousY = event.clientY;
    }

    function hidePointer() {
      pointerCircle.style.opacity = '0';
      pointerTrail.style.opacity = '0';
      previousX = null;
      previousY = null;
    }

    window.addEventListener('pointermove', movePointer);
    window.addEventListener('blur', hidePointer);
    document.addEventListener('pointerleave', hidePointer);
    return () => {
      window.removeEventListener('pointermove', movePointer);
      window.removeEventListener('blur', hidePointer);
      document.removeEventListener('pointerleave', hidePointer);
    };
  }, []);

  useEffect(() => {
    if (!admin.token) return;
    api(`/admin/${adminTab}`, { token: admin.token }).then(setAdminItems).catch((error) => {
      setAdmin((current) => ({ ...current, message: error.message }));
    });
    api('/admin/stats', { token: admin.token }).then(setAdminStats).catch((error) => {
      setAdmin((current) => ({ ...current, message: error.message }));
    });
  }, [admin.token, adminTab]);

  const year = new Date().getFullYear();

  function openResume() {
    window.open('/S_SUNDAR_FULL%20STACK%20DEVELOPER_RESUME.pdf', '_blank', 'noopener,noreferrer');
  }

  async function signIn(event) {
    event.preventDefault();
    setAdmin((current) => ({ ...current, message: '' }));
    try {
      const result = await api('/admin/login', { method: 'POST', body: JSON.stringify({ email: admin.email, password: admin.password }) });
      localStorage.setItem('portfolio_admin_token', result.token);
      setAdmin((current) => ({ ...current, token: result.token, message: '' }));
    } catch (error) {
      setAdmin((current) => ({ ...current, message: error.message }));
    }
  }

  async function saveAdminItem(event) {
    event.preventDefault();
    const isCertificate = adminTab === 'certificates';
    let screenshots = [];
    if (adminTab === 'projects') {
      try {
        screenshots = adminForm.screenshots.split(/\r?\n/).filter((line) => line.trim()).map((line, index) => {
          const separator = line.indexOf('|');
          const title = separator < 0 ? '' : line.slice(0, separator).trim();
          const src = separator < 0 ? '' : line.slice(separator + 1).trim();
          if (!title || !src) throw new Error(`Screenshot ${index + 1} must use “Page title | image URL”.`);
          return { title, src };
        });
      } catch (error) {
        setAdmin((current) => ({ ...current, message: error.message }));
        return;
      }
    }
    const body = isCertificate
      ? { name: adminForm.title, description: adminForm.description, image: adminForm.image, organization: adminForm.organization, completionDate: adminForm.completionDate, certificateUrl: adminForm.liveUrl }
      : adminTab === 'skills'
        ? { name: adminForm.title, category: adminForm.category, description: adminForm.description }
        : { title: adminForm.title, description: adminForm.description, technologies: adminForm.technologies.split(',').map((item) => item.trim()).filter(Boolean), image: adminForm.image, screenshots, liveUrl: adminForm.liveUrl, githubUrl: adminForm.githubUrl };
    const path = `/admin/${adminTab}${editingId ? `/${editingId}` : ''}`;
    try {
      await api(path, { token: admin.token, method: editingId ? 'PUT' : 'POST', body: JSON.stringify(body) });
      setAdminForm(emptyAdminForm);
      setEditingId(null);
      setAdminItems(await api(`/admin/${adminTab}`, { token: admin.token }));
      setAdminStats(await api('/admin/stats', { token: admin.token }));
    } catch (error) {
      setAdmin((current) => ({ ...current, message: error.message }));
    }
  }

  async function uploadImage(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    setAdmin((current) => ({ ...current, message: '' }));
    try {
      const body = new FormData();
      body.append('image', file);
      const result = await api('/admin/upload', { token: admin.token, method: 'POST', body });
      setAdminForm((current) => ({ ...current, image: result.url }));
    } catch (error) {
      setAdmin((current) => ({ ...current, message: error.message }));
    } finally {
      setUploading(false);
      event.target.value = '';
    }
  }

  async function deleteAdminItem(id) {
    try {
      await api(`/admin/${adminTab}/${id}`, { token: admin.token, method: 'DELETE' });
      setAdminItems((items) => items.filter((item) => item._id !== id));
      setAdminStats(await api('/admin/stats', { token: admin.token }));
    } catch (error) {
      setAdmin((current) => ({ ...current, message: error.message }));
    }
  }

  function editAdminItem(item) {
    setEditingId(item._id);
    setAdminForm({
      title: item.title || item.name || '', description: item.description || '',
      technologies: (item.technologies || []).join(', '), image: item.image || '',
      liveUrl: item.liveUrl || item.certificateUrl || '', githubUrl: item.githubUrl || '',
      organization: item.organization || '', completionDate: item.completionDate || '',
      category: item.category || '',
      screenshots: (item.screenshots || []).map((screenshot) => `${screenshot.title} | ${screenshot.src}`).join('\n')
    });
  }

  return <div className={light ? 'app light' : 'app'}>
    <div className="pointer-trail" aria-hidden="true" />
    <div className="pointer-circle" aria-hidden="true" />
    <header className="navbar">
      <a className="brand" href="#home" aria-label="Sundar home"><span className="brand-mark">S</span><span>Sundar<span className="brand-dot">.</span></span></a>
      <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
        {navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{item}</a>)}
      </nav>
      <div className="nav-actions">
        <button className="icon-btn theme-toggle" aria-label="Toggle color theme" onClick={() => setLight(!light)}>{light ? <Moon size={18} /> : <Sun size={18} />}</button>
        <button className="button button-small button-outline resume-nav" onClick={openResume}><Download size={15} /> Resume</button>
        <button className="icon-btn menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      </div>
    </header>

    <main>
      {import.meta.env.DEV && apiNotice && <div className="api-notice section-wrap" role="status">Live portfolio data could not be loaded: {apiNotice}. Showing the editable starter content where available.</div>}
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <motion.div initial="hidden" animate="show" variants={reveal}>
            <div className="availability"><span className="pulse-dot" /> Open to opportunities</div>
            <p className="hero-kicker">HELLO, I'M</p>
            <h1>{profile.name}<span className="gradient-text">.</span></h1>
            <div className="role-line"><span className="role-prefix">I build as a</span><AnimatePresence mode="wait"><motion.span key={roles[activeRole]} className="role-highlight" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>{roles[activeRole]}</motion.span></AnimatePresence><span className="typing-cursor">|</span></div>
            <p className="hero-subtitle">Building Modern, Responsive &amp; Scalable Web Applications.</p>
            <p className="hero-description">{profile.intro}</p>
            <div className="hero-cta"><a className="button button-primary" href="#projects">View Projects <ArrowRight size={17} /></a><button className="button button-ghost" onClick={openResume}><Download size={16} /> Download Resume</button></div>
            <div className="social-row">
              <a className="social-link" href={profile.github} aria-label="GitHub" target="_blank" rel="noreferrer"><Github size={18} /></a>
              <a className="social-link" href={profile.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin size={18} /></a>
              <a className="social-link" href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18} /></a>
              <span className="social-caption">Let's connect</span>
            </div>
          </motion.div>
        </div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: .92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8 }}>
          <div className="orbit orbit-one" /><div className="orbit orbit-two" />
          <div className="hero-card">
            <img className="profile-image" src={profile.image} alt={`${profile.name} profile`} />
            <div className="code-window"><div className="window-dots"><i /><i /><i /></div><div className="code-content"><p><span className="code-purple">const</span> developer = {'{'}</p><p className="indent"><span className="code-blue">name</span>: <span className="code-green">'Sundar'</span>,</p><p className="indent"><span className="code-blue">focus</span>: <span className="code-green">'Full Stack'</span>,</p><p className="indent"><span className="code-blue">passion</span>: <span className="code-green">'Building for people'</span></p><p>{'}'};</p><p className="code-comment">// always learning <span className="blink">_</span></p></div></div>
            <div className="floating-badge badge-code"><Code2 size={17} /><span>Clean code</span></div>
            <div className="floating-badge badge-stack"><Layers3 size={17} /><span>Full stack</span></div>
          </div>
          <div className="hero-glow" />
        </motion.div>
        <a className="scroll-cue" href="#about"><span>Scroll to explore</span><ArrowDown size={15} /></a>
      </section>

      <section className="section section-wrap about-section" id="about">
        <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Curious by nature.<br /><span className="gradient-text">Builder by choice.</span></>} />
        <div className="about-grid">
          <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} className="about-copy">
            <p className="lead-copy">{profile.objective}</p>
            <p>I like learning how each layer of an application works together—from the first interface detail to the data and services behind it. My goal is to create software that is useful, thoughtful, and easy to work with.</p>
            <div className="about-facts">
              <div><GraduationCap /><span><b>Education</b><small>{profile.education}</small></span></div>
              <div><BriefcaseBusiness /><span><b>Career objective</b><small>Seeking an entry-level Full Stack Developer opportunity to apply my Java and MERN Stack skills, contribute to real-world projects, and grow as a software professional.</small></span></div>
            </div>
            <a href="#contact" className="text-link">Let's talk about your idea <MoveUpRight size={16} /></a>
          </motion.div>
          <motion.div variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} className="about-card glass-card">
            <div className="card-glow" /><span className="card-symbol">✳</span><p className="eyebrow">MY APPROACH</p>
            <h3>Stay curious.<br />Keep building.</h3>
            <p className="muted">Passionate about learning new technologies, building projects, and improving my development skills.</p>
            <div className="interest-list">{profile.interests.map((interest) => <span key={interest}><Check size={14} />{interest}</span>)}</div>
            <div className="goal-note"><span className="goal-dot" />{profile.goals}</div>
          </motion.div>
        </div>
        <div className="stats-grid">{profile.stats.map((stat) => <div className="stat-card glass-card" key={stat.label}><strong>{stat.value}</strong><span>{stat.label}</span></div>)}</div>
      </section>

      <section className="section section-wrap" id="skills">
        <SectionHeading eyebrow="WHAT I WORK WITH" title={<>Tools for turning ideas<br /><span className="gradient-text">into real things.</span></>} copy="A growing toolkit across the frontend, backend, and everything in between." />
        <div className="skills-grid">
          {Object.entries(skillGroups || {}).map(([category, items], index) => <motion.div key={category} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ delay: index * .07 }} className="skill-card glass-card">
            <div className="skill-card-head"><span className="skill-icon">{['◈', '⌘', '▤', '⌁'][index % 4]}</span><div><h3>{category}</h3><span>{String(Array.isArray(items) ? items.length : 0).padStart(2, '0')} technologies</span></div></div>
            <div className="skill-tags">{(Array.isArray(items) ? items : []).map((item) => <span key={item}>{item}</span>)}</div>
          </motion.div>)}
        </div>
        <div className="skills-marquee" aria-label="Technology, design and digital marketing skills">
          <div className="skills-marquee-track">
            {[0, 1].map((group) => <div className="skills-marquee-group" key={group} aria-hidden={group === 1}>
              {(Array.isArray(marqueeSkills) ? marqueeSkills : []).map((item) => {
                if (!Array.isArray(item) || item.length < 2) return null;
                const [shortName, name] = item;
                return <span className="skill-chip" key={name}><b>{shortName}</b>{name}</span>;
              })}
            </div>)}
          </div>
        </div>
      </section>

      <section className="section section-wrap services-section" id="services">
        <SectionHeading
          eyebrow="HOW I CAN HELP"
          title={<>Bringing good ideas<br /><span className="gradient-text">to life.</span></>}
          copy="Exploring technologies and building practical solutions through modern web development."
        />
        <div className="services-grid">
          {services.map((service, index) => <motion.article key={service.title} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ delay: index * .06 }} className="service-card">
            <div className="service-icon">{service.icon}</div><h3>{service.title}</h3><p>{service.description}</p><ArrowUpRight className="service-arrow" size={18} />
          </motion.article>)}
        </div>
      </section>

      <section className="section section-wrap projects-section" id="projects">
        <SectionHeading eyebrow="SELECTED WORK" title={<>Ideas made<br /><span className="gradient-text">tangible.</span></>} copy="A collection of projects built using Java Full Stack and MERN Stack technologies, showcasing my skills in frontend, backend, and database development." />
        <div className="projects-grid">
          {projects.map((project, index) => <motion.article key={project._id || project.title} variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true }} transition={{ delay: index * .08 }} className="project-card" onClick={(event) => { if (!event.target.closest('a, button')) setModal(project); }}>
            <div className="project-image-wrap">{getProjectCover(project) ? <img src={getProjectCover(project)} alt={`${project.title} project preview`} loading="lazy" /> : <div className="project-image-placeholder"><ShoppingBag aria-hidden="true" /><span>Project preview</span></div>}<span className="project-index">0{index + 1}</span><button className="image-action" onClick={() => setModal(project)} aria-label={`View ${project.title} details`}><ArrowUpRight size={20} /></button></div>
            <div className="project-content"><div className="project-topline"><span className="eyebrow">FEATURED PROJECT</span><span className="project-type"><span />Web application</span></div>
              <h3>{project.title}</h3><p>{project.description}</p>
              <div className="project-tags">{(project.technologies || []).map((tech) => <span key={tech}>{tech}</span>)}</div>
              <div className="project-actions"><a href={project.liveUrl || '#contact'} target={project.liveUrl?.startsWith('http') ? '_blank' : undefined} rel="noreferrer">Live demo <ExternalLink size={14} /></a><a href={project.githubUrl || '#contact'} target={project.githubUrl?.startsWith('http') ? '_blank' : undefined} rel="noreferrer"><Github size={15} /> GitHub</a><button onClick={() => setModal(project)}>View details <ArrowRight size={14} /></button></div>
            </div>
          </motion.article>)}
        </div>
      </section>

      <section className="section section-wrap certificates-section" id="certificates">
        <SectionHeading eyebrow="CERTIFICATES" title={<>Learning recognized<br /><span className="gradient-text">and recorded.</span></>} />
        {certificates.length > 0 ? <div className="cert-grid">{certificates.map((certificate) => <article className="certificate-card glass-card" key={certificate._id}>
          {certificate.image ? <img src={certificate.image} alt={`${certificate.name} certificate`} loading="lazy" /> : certificate.certificateUrl?.toLowerCase().endsWith('.pdf') ? <iframe className="certificate-preview-pdf" src={`${certificate.certificateUrl}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`} title={`${certificate.name} certificate preview`} loading="lazy" /> : <div className="certificate-art" aria-hidden="true"><Award size={28} /></div>}
          {certificate.certificateUrl?.toLowerCase().endsWith('.pdf') && <a className="certificate-mobile-preview" href={certificate.certificateUrl} target="_blank" rel="noreferrer">{certificate.previewImage ? <img src={certificate.previewImage} alt={`${certificate.name} certificate preview`} loading="lazy" /> : <span className="pdf-badge">PDF</span>}<span>Open certificate <ExternalLink size={14} /></span></a>}
          <div className="certificate-details"><h3>{certificate.name}</h3>{(certificate.organization || certificate.completionDate || certificate.description) && <p>{[certificate.organization, certificate.completionDate, certificate.description].filter(Boolean).join(' · ')}</p>}{certificate.certificateUrl && <a className="text-link" href={certificate.certificateUrl} target="_blank" rel="noreferrer">View full certificate <ExternalLink size={14} /></a>}</div>
        </article>)}</div> : <div className="empty-cert glass-card"><div className="empty-award"><Award /></div><div><h3>Your next milestone goes here.</h3><p>Add certificates through the admin dashboard when they're ready.</p></div><span className="empty-line" /></div>}
      </section>

      <section className="section section-wrap resume-section" id="resume">
        <div className="resume-card">
          <div className="resume-orb" /><div className="resume-content"><span className="eyebrow">A QUICK OVERVIEW</span><h2>Explore my skills.<br /><span className="gradient-text">Discover my journey.</span></h2><p>Explore my professional profile, technical skills, education, and projects. View my resume to learn more about my journey as a Java Full Stack and MERN Stack Developer.</p><button className="button button-primary" onClick={openResume}><Download size={16} /> Preview / Save as PDF</button></div>
          <div className="resume-preview">
            <iframe
              className="resume-pdf"
              src="/S_SUNDAR_FULL%20STACK%20DEVELOPER_RESUME.pdf#view=FitH"
              title="Sundar S full stack developer resume"
            />
            <a className="resume-mobile-preview" href="/S_SUNDAR_FULL%20STACK%20DEVELOPER_RESUME.pdf" target="_blank" rel="noreferrer"><img src="/previews/resume-preview.jpg" alt="First page of Sundar S's resume" loading="lazy" /><span>Open or save resume <ExternalLink size={14} /></span></a>
          </div>
        </div>
      </section>

      <section className="section section-wrap contact-section" id="contact">
        <SectionHeading eyebrow="SAY HELLO" title={<>Contact <span className="gradient-text">me.</span></>} />
        <div className="contact-grid">
          <div className="contact-aside"><div className="contact-glass glass-card"><span className="eyebrow">GET IN TOUCH</span><h3>Contact <span className="gradient-text">me.</span></h3><a className="email-link" href={`mailto:${profile.email}`}><span className="email-icon"><Mail /></span><span><small>EMAIL ME AT</small><b>{profile.email}</b></span><ArrowUpRight /></a><a className="email-link" href={`tel:${profile.phone}`}><span className="email-icon"><Phone /></span><span><small>CALL ME AT</small><b>{profile.phone}</b></span><ArrowUpRight /></a><div className="contact-socials"><a href={profile.github} target="_blank" rel="noreferrer"><Github /> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin /> LinkedIn</a></div></div></div>
        </div>
      </section>
    </main>

    <footer className="footer section-wrap"><a className="brand" href="#home"><span className="brand-mark">S</span><span>Sundar<span className="brand-dot">.</span></span></a><span>Designed & built with care <span className="footer-heart">♥</span> · {year}</span><button className="footer-admin" onClick={() => setModal({ admin: true })}>Admin</button></footer>

    <AnimatePresence>{modal && <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setModal(null)}>
      <motion.div className={modal.admin ? 'modal-card admin-modal' : 'modal-card project-modal'} role="dialog" aria-modal="true" aria-label={modal.admin ? 'Admin dashboard' : `${modal.title} project details`} initial={{ opacity: 0, y: 20, scale: .97 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }} onClick={(event) => event.stopPropagation()}>
        <button className="modal-close icon-btn" aria-label="Close dialog" onClick={() => setModal(null)}><X /></button>
        {modal.admin ? <div className="admin-panel"><span className="eyebrow">PORTFOLIO MANAGEMENT</span><h2>Admin dashboard</h2>{!admin.token ? <form onSubmit={signIn} className="admin-login"><label>Email<input type="email" required value={admin.email} onChange={(event) => setAdmin({ ...admin, email: event.target.value })} /></label><label>Password<input type="password" required value={admin.password} onChange={(event) => setAdmin({ ...admin, password: event.target.value })} /></label>{admin.message && <p className="form-message error">{admin.message}</p>}<button className="button button-primary">Sign in <ArrowRight size={16} /></button><small>Admin access must be configured on the backend.</small></form> : <div className="admin-content">{adminStats && <div className="admin-stats">{Object.entries(adminStats).map(([label, count]) => <div key={label}><b>{count}</b><span>{label}</span></div>)}</div>}<div className="admin-toolbar"><div className="admin-tabs">{['projects', 'skills', 'certificates', 'contacts'].map((tab) => <button className={adminTab === tab ? 'selected' : ''} key={tab} onClick={() => { setAdminTab(tab); setEditingId(null); }}>{tab}</button>)}</div><button className="admin-logout" onClick={() => { localStorage.removeItem('portfolio_admin_token'); setAdmin({ token: '', email: '', password: '', message: '' }); }}>Sign out</button></div>
          {admin.message && <p className="form-message error" role="alert">{admin.message}</p>}
          {adminTab === 'contacts' ? <div className="admin-list">{adminItems.map((item) => <article key={item._id}><div><b>{item.name} · {item.subject}</b><p>{item.email} — {item.message}</p></div><button onClick={() => deleteAdminItem(item._id)}>Delete</button></article>)}{!adminItems.length && <p>No messages yet.</p>}</div> : <><form className="admin-editor" onSubmit={saveAdminItem}>
            <input required placeholder={adminTab === 'skills' ? 'Skill name' : 'Title / name'} value={adminForm.title} onChange={(event) => setAdminForm({ ...adminForm, title: event.target.value })} />
            <input placeholder="Description" value={adminForm.description} onChange={(event) => setAdminForm({ ...adminForm, description: event.target.value })} />
            {adminTab === 'skills' ? <input placeholder="Category (Frontend, Backend...)" value={adminForm.category} onChange={(event) => setAdminForm({ ...adminForm, category: event.target.value })} /> : <>
              <input placeholder="Image URL" value={adminForm.image} onChange={(event) => setAdminForm({ ...adminForm, image: event.target.value })} />
              <label className="upload-field">Or upload image<input type="file" accept="image/jpeg,image/png,image/webp,image/gif" disabled={uploading} onChange={uploadImage} /><small>{uploading ? 'Uploading…' : 'JPEG, PNG, WebP or GIF · up to 5 MB'}</small></label>
              {adminTab === 'certificates' ? <>
                <input placeholder="Organization" value={adminForm.organization} onChange={(event) => setAdminForm({ ...adminForm, organization: event.target.value })} />
                <input placeholder="Completion date" value={adminForm.completionDate} onChange={(event) => setAdminForm({ ...adminForm, completionDate: event.target.value })} />
                <input placeholder="Certificate URL" value={adminForm.liveUrl} onChange={(event) => setAdminForm({ ...adminForm, liveUrl: event.target.value })} />
              </> : <>
                <input placeholder="Technologies (comma separated)" value={adminForm.technologies} onChange={(event) => setAdminForm({ ...adminForm, technologies: event.target.value })} />
                <input placeholder="Live URL" value={adminForm.liveUrl} onChange={(event) => setAdminForm({ ...adminForm, liveUrl: event.target.value })} />
                <input placeholder="GitHub URL" value={adminForm.githubUrl} onChange={(event) => setAdminForm({ ...adminForm, githubUrl: event.target.value })} />
                <label className="project-screenshots-field">Screenshots (one per line: Page title | image URL)
                  <textarea rows="4" placeholder={'Home Page | https://...\\nProducts | https://...'} value={adminForm.screenshots} onChange={(event) => setAdminForm({ ...adminForm, screenshots: event.target.value })} />
                </label>
              </>}
            </>}
            <button className="button button-primary" disabled={uploading}>{editingId ? 'Save changes' : 'Add'} <ArrowRight size={15} /></button>
            {editingId && <button type="button" className="admin-cancel" onClick={() => { setEditingId(null); setAdminForm(emptyAdminForm); }}>Cancel</button>}
          </form><div className="admin-list">{adminItems.map((item) => <article key={item._id}><div><b>{item.title || item.name}</b><p>{item.category || item.organization || (item.technologies || []).join(', ')}</p></div><button onClick={() => editAdminItem(item)}>Edit</button><button onClick={() => deleteAdminItem(item._id)}>Delete</button></article>)}{!adminItems.length && <p>No {adminTab} added yet.</p>}</div></>}</div>}</div>
         : <ProjectDetails project={modal} />}
      </motion.div>
    </motion.div>}</AnimatePresence>
  </div>;
}

export default App;
