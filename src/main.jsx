import React, { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  BriefcaseBusiness,
  ChevronDown,
  Code2,
  Globe2,
  Layers3,
  Mail,
  Menu,
  MessageCircle,
  MonitorSmartphone,
  Rocket,
  ServerCog,
  Settings2,
  Sparkles,
  X,
  Zap
} from 'lucide-react';
import './styles.css';

const navItems = [
  ['Home', 'home'],
  ['Services', 'services'],
  ['Work', 'work'],
  ['About', 'about'],
  ['Process', 'process'],
  ['Contact', 'contact']
];

const services = [
  { icon: MonitorSmartphone, number: '01', title: 'Website Development', text: 'Fast, responsive and conversion-focused websites built around your brand and audience.', tags: ['React', 'Responsive', 'SEO'] },
  { icon: Code2, number: '02', title: 'Custom Software', text: 'Purpose-built applications and internal tools that solve real operational problems.', tags: ['Java', 'Python', 'Node.js'] },
  { icon: Bot, number: '03', title: 'AI & Machine Learning', text: 'Practical AI experiences, from intelligent assistants to document-aware solutions.', tags: ['LLMs', 'RAG', 'ML'] },
  { icon: Zap, number: '04', title: 'AI Automation', text: 'Connected workflows that reduce repetitive work and keep information moving.', tags: ['Agents', 'APIs', 'Automation'] },
  { icon: ServerCog, number: '05', title: 'Backend & APIs', text: 'Secure, scalable APIs and backend systems designed for dependable products.', tags: ['Spring Boot', 'FastAPI', 'SQL'] },
  { icon: Settings2, number: '06', title: 'Website Maintenance', text: 'Updates, monitoring and improvements that keep your digital presence healthy.', tags: ['Support', 'Security', 'Updates'] }
];

const process = [
  { number: '01', title: 'Discover', text: 'Clarify goals, users and the real problem to solve.' },
  { number: '02', title: 'Plan', text: 'Shape scope, priorities, architecture and milestones.' },
  { number: '03', title: 'Design', text: 'Create clear interfaces and a polished visual system.' },
  { number: '04', title: 'Develop', text: 'Build, integrate, test and refine the complete solution.' },
  { number: '05', title: 'Deliver', text: 'Launch with documentation and a supported handover.' }
];

function Logo() {
  return (
    <a className="logo" href="#home" aria-label="DMCode home">
      <img className="logo-mark" src="/dm-logo.png" alt="" />
      <span>DMCode</span>
    </a>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id));
    }, { rootMargin: '-35% 0px -55%', threshold: 0 });
    navItems.forEach(([, id]) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);

  const goTo = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="header">
      <div className="nav-shell">
        <Logo />
        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map(([label, id]) => (
            <button key={id} className={active === id ? 'active' : ''} onClick={() => goTo(id)}>{label}</button>
          ))}
        </nav>
        <button className="nav-cta" onClick={() => goTo('contact')}>Start a project <ArrowUpRight size={16} /></button>
        <button className="menu-button" onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></button>
      </div>
      <div className={`mobile-menu ${open ? 'open' : ''}`} aria-hidden={!open}>
        <div className="mobile-menu-head"><Logo /><button onClick={() => setOpen(false)} aria-label="Close menu"><X /></button></div>
        {navItems.map(([label, id]) => <button key={id} onClick={() => goTo(id)}>{label}<ArrowRight size={18} /></button>)}
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero-grid container">
        <div className="hero-copy">
          <div className="eyebrow"><span></span> Independent digital studio</div>
          <h1>Independent Developer.<br /><em>Powerful Digital Solutions.</em></h1>
          <p>I design and develop modern websites, custom software and intelligent AI-powered solutions that help businesses turn ideas into reality.</p>
          <div className="hero-actions">
            <button className="button primary" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>Start a project <ArrowUpRight size={18} /></button>
            <button className="button secondary" onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}>Explore my work <ArrowRight size={18} /></button>
          </div>
          <div className="hero-proof">
            <div className="avatar">DM</div>
            <div><strong>Dhanush Mohanasundaram</strong><span>Founder & Independent Developer</span></div>
          </div>
        </div>
        <div className="hero-visual" aria-label="DMCode development workspace preview">
          <div className="visual-orbit orbit-one"></div>
          <div className="visual-orbit orbit-two"></div>
          <div className="code-window">
            <div className="window-bar"><div><i></i><i></i><i></i></div><span>dmcode / product</span></div>
            <div className="window-body">
              <div className="side-dots"><b></b><b></b><b></b><b></b></div>
              <div className="code-lines">
                <span><i className="purple"></i><i className="blue"></i><i></i></span>
                <span><i className="blue"></i><i></i><i className="purple"></i></span>
                <span><i></i><i className="purple"></i><i className="blue"></i></span>
                <span><i className="purple"></i><i></i><i></i></span>
              </div>
              <div className="floating-card card-top"><Sparkles size={18} /><div><small>AI-ready</small><strong>Smart solutions</strong></div></div>
              <div className="floating-card card-bottom"><Rocket size={18} /><div><small>Built to scale</small><strong>Production code</strong></div></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="services section" id="services">
      <div className="container">
        <div className="section-heading">
          <div><span className="kicker">What I build</span><h2>Services built around<br />your next step.</h2></div>
          <p>From a focused landing page to a complete AI-powered product, every engagement is handled directly by me.</p>
        </div>
        <div className="service-grid">
          {services.map(({ icon: Icon, number, title, text, tags }) => (
            <article className="service-card" key={title}>
              <div className="card-topline"><div className="icon-box"><Icon /></div><span>{number}</span></div>
              <h3>{title}</h3>
              <p>{text}</p>
              <div className="tags">{tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>Discuss project <ArrowUpRight size={17} /></button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Work() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Web', 'Software', 'AI'];
  const projects = [
    { category: 'Web', title: 'DMCode Studio Website', text: 'A premium, responsive business website with clear service positioning.', stack: ['React', 'Vite'], status: 'Personal project', image: '1.webp' },
    { category: 'Software', title: 'Custom Business Platform', text: 'A modular product concept for organized workflows and team operations.', stack: ['Java', 'Spring Boot'], status: 'Prototype', image: '6.webp' },
    { category: 'AI', title: 'AI Knowledge Assistant', text: 'A product concept for retrieving and grounding answers in business content.', stack: ['Python', 'RAG'], status: 'Prototype', image: '9.webp' }
  ];
  const visible = filter === 'All' ? projects : projects.filter(project => project.category === filter);

  return (
    <section className="work section" id="work">
      <div className="container">
        <div className="section-heading work-heading">
          <div><span className="kicker">Selected work</span><h2>Ideas, developed<br />with purpose.</h2></div>
          <div className="filters" aria-label="Project filters">
            {categories.map(category => <button className={filter === category ? 'active' : ''} onClick={() => setFilter(category)} key={category}>{category}</button>)}
          </div>
        </div>
        <div className="project-grid">
          {visible.map(project => (
            <article className="project-card" key={project.title}>
              <div className="project-image"><img src={`/${project.image}`} alt={`${project.title} preview`} loading="lazy" /><div className="project-status">{project.status}</div></div>
              <div className="project-copy">
                <span>{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.text}</p>
                <div className="project-footer"><div className="tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div><button aria-label={`Discuss ${project.title}`} onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}><ArrowUpRight /></button></div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about section" id="about">
      <div className="container about-grid">
        <div className="about-visual">
          <div className="portrait-placeholder"><span>DM</span></div>
          <div className="experience-chip"><strong>1:1</strong><span>Direct<br />collaboration</span></div>
        </div>
        <div className="about-copy">
          <span className="kicker">About DMCode</span>
          <h2>Personal attention.<br />Professional execution.</h2>
          <p>DMCode is independently operated by Dhanush Mohanasundaram. You work directly with the person designing, developing and supporting your project—without layers or handoffs.</p>
          <div className="principles">
            <div><Layers3 /><span><strong>Custom by default</strong><small>Solutions shaped around the goal.</small></span></div>
            <div><BriefcaseBusiness /><span><strong>Personally owned</strong><small>Clear ownership from start to finish.</small></span></div>
            <div><Globe2 /><span><strong>Transparent work</strong><small>Direct updates and honest decisions.</small></span></div>
          </div>
          <div className="social-links">
            <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><Code2 />GitHub</a>
            <a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><BriefcaseBusiness />LinkedIn</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="process section" id="process">
      <div className="container">
        <div className="section-heading">
          <div><span className="kicker">How work happens</span><h2>A clear, practical<br />development process.</h2></div>
          <p>Five thoughtful stages, with progress you can see and decisions made together.</p>
        </div>
        <div className="process-grid">
          {process.map((step, index) => (
            <article key={step.title}>
              <div className="process-number">{step.number}</div>
              {index < process.length - 1 && <div className="process-line"></div>}
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </article>
          ))}
        </div>
        <div className="stack-band">
          <span>Technologies I work with</span>
          <div>
            <b>React</b><b>JavaScript</b><b>Java</b><b>Spring Boot</b><b>Python</b><b>FastAPI</b><b>PostgreSQL</b><b>LLMs</b>
          </div>
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [status, setStatus] = useState('idle');
  const [errors, setErrors] = useState({});

  const submit = (event) => {
    event.preventEvent?.();
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const nextErrors = {};
    if (!String(form.get('name')).trim()) nextErrors.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(form.get('email')))) nextErrors.email = 'Enter a valid email address.';
    if (!String(form.get('message')).trim()) nextErrors.message = 'Tell me a little about the project.';
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;
    setStatus('loading');
    window.setTimeout(() => {
      setStatus('success');
      event.currentTarget.reset();
    }, 700);
  };

  return (
    <section className="contact section" id="contact">
      <div className="container contact-shell">
        <div className="contact-copy">
          <span className="kicker">Start a conversation</span>
          <h2>Have an idea?<br />Let’s build it.</h2>
          <p>Share a few details and I’ll get back to you to discuss the scope, next steps and a suitable approach.</p>
          <div className="contact-options">
            <a href="mailto:dmcode.com@gmail.com"><span><Mail /></span><div><small>Email</small><strong>dmcode.com@gmail.com</strong></div></a>
            <a href="https://wa.me/" target="_blank" rel="noreferrer"><span><MessageCircle /></span><div><small>WhatsApp</small><strong>Start a chat</strong></div></a>
          </div>
        </div>
        <form className="contact-form" onSubmit={submit} noValidate>
          <div className="form-row">
            <label>Name *<input name="name" placeholder="Your name" aria-invalid={!!errors.name} />{errors.name && <small className="error">{errors.name}</small>}</label>
            <label>Email *<input name="email" type="email" placeholder="you@company.com" aria-invalid={!!errors.email} />{errors.email && <small className="error">{errors.email}</small>}</label>
          </div>
          <div className="form-row">
            <label>Phone<input name="phone" type="tel" placeholder="+91" /></label>
            <label>Service<select name="service" defaultValue=""><option value="" disabled>Select a service</option>{services.map(service => <option key={service.title}>{service.title}</option>)}</select><ChevronDown /></label>
          </div>
          <div className="form-row">
            <label>Budget<select name="budget" defaultValue=""><option value="" disabled>Select a range</option><option>Custom quotation</option><option>Under ₹25,000</option><option>₹25,000 – ₹50,000</option><option>₹50,000 – ₹1,00,000</option><option>Above ₹1,00,000</option></select><ChevronDown /></label>
            <label>Timeline<select name="timeline" defaultValue=""><option value="" disabled>Select timeline</option><option>As soon as possible</option><option>Within 1 month</option><option>1–3 months</option><option>Flexible</option></select><ChevronDown /></label>
          </div>
          <label>Project description *<textarea name="message" placeholder="Tell me what you want to create..." aria-invalid={!!errors.message}></textarea>{errors.message && <small className="error">{errors.message}</small>}</label>
          {status === 'success' ? <div className="form-success"><Sparkles />Thanks—your project details are ready. Email me to complete the enquiry.</div> : <button className="button primary submit" disabled={status === 'loading'} type="submit">{status === 'loading' ? 'Sending...' : 'Send project enquiry'}<ArrowUpRight size={18} /></button>}
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-main">
        <div><Logo /><p>Independent by nature.<br />Professional by design.</p></div>
        <div><strong>Explore</strong>{navItems.slice(0, 5).map(([label, id]) => <button key={id} onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })}>{label}</button>)}</div>
        <div><strong>Services</strong>{services.slice(0, 5).map(service => <button key={service.title} onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>{service.title}</button>)}</div>
        <div><strong>Connect</strong><a href="mailto:dmcode.com@gmail.com">Email DMCode</a><a href="https://github.com/" target="_blank" rel="noreferrer">GitHub</a><a href="https://linkedin.com/" target="_blank" rel="noreferrer">LinkedIn</a></div>
      </div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} DMCode. All rights reserved.</span><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top <ArrowUpRight size={15} /></button></div>
    </footer>
  );
}

function App() {
  return <><Header /><main><Hero /><Services /><Work /><About /><Process /><Contact /></main><Footer /></>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
