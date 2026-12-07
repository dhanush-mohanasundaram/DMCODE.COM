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
  Zap,
  Shield,
  Monitor,
  MessageSquare
} from 'lucide-react';
import './styles.css';

const navItems = [
  ['Home', 'home'],
  ['Services', 'services'],
  ['Projects', 'projects'],
  ['About Me', 'about'],
  ['My Process', 'process'],
  ['Contact', 'contact']
];

const services = [
  {
    icon: MonitorSmartphone,
    number: '01',
    title: 'Website Development',
    text: 'Modern, responsive and performance-focused websites designed to establish your digital presence and help your business connect with its audience.',
    deliverables: [
      'Business websites',
      'Personal portfolio websites',
      'Landing pages',
      'Responsive website development',
      'Website redesigns',
      'E-commerce websites'
    ],
    tags: ['React', 'Responsive', 'SEO', 'Performance']
  },
  {
    icon: Code2,
    number: '02',
    title: 'Full-Stack Development',
    text: 'End-to-end web application development, connecting intuitive interfaces with reliable backend systems and structured databases.',
    deliverables: [
      'Custom web applications',
      'Frontend development',
      'Backend development',
      'Database integration',
      'Authentication systems',
      'API integration'
    ],
    tags: ['React', 'Java', 'Python', 'Node.js', 'SQL']
  },
  {
      icon: Monitor,
    number: '03',
    title: 'Custom Software Solutions',
    text: 'Purpose-built software applications designed around specific workflows, operational requirements and business challenges.',
    deliverables: [
      'Custom management systems',
      'Admin dashboards',
      'Workflow applications',
      'Data-driven applications',
      'Internal business tools'
    ],
    tags: ['Java', 'Spring Boot', 'Python', 'FastAPI', 'React']
  },
  {
    icon: Bot,
    number: '04',
    title: 'AI & Machine Learning',
    text: 'Practical AI and machine learning solutions that transform data and intelligent models into useful applications.',
    deliverables: [
      'Machine learning applications',
      'AI-powered web applications',
      'Predictive solutions',
      'Intelligent data processing',
      'Model integration'
    ],
    tags: ['Python', 'ML', 'Computer Vision', 'Predictive']
  },
  {
      icon: MessageSquare,
    number: '05',
    title: 'AI Agents & Automation',
    text: 'Intelligent applications and automated workflows designed to reduce repetitive tasks and improve how digital processes operate.',
    deliverables: [
      'AI chatbots',
      'LLM-powered applications',
      'AI agents',
      'RAG-based knowledge systems',
      'Workflow automation',
      'API-connected AI solutions'
    ],
    tags: ['LLMs', 'RAG', 'Agents', 'Automation']
  },
  {
    icon: ServerCog,
    number: '06',
    title: 'Backend & API Development',
    text: 'Reliable backend systems that power applications through structured data, business logic and secure API integrations.',
    deliverables: [
      'REST API development',
      'Java and Spring Boot applications',
      'Python and FastAPI applications',
      'Database architecture',
      'Backend integrations'
    ],
    tags: ['Spring Boot', 'FastAPI', 'PostgreSQL', 'MySQL']
  },
  {
      icon: Settings2,
    number: '07',
    title: 'Website Maintenance & Improvements',
    text: 'Keep your existing digital presence functional, updated and reliable through technical improvements and ongoing maintenance.',
    deliverables: [
      'Bug fixing',
      'Performance improvements',
      'UI improvements',
      'Website updates',
      'Deployment assistance'
    ],
    tags: ['Support', 'Security', 'Updates', 'Performance']
  }
];

const process = [
  { number: '01', title: 'Discover', text: 'Understand your idea, requirements, target audience and objectives.' },
  { number: '02', title: 'Define', text: 'Establish the project scope, technical approach, features, deliverables and estimated budget.' },
  { number: '03', title: 'Design', text: 'Plan the interface, user experience and application structure.' },
  { number: '04', title: 'Develop', text: 'Build the solution through structured development, testing and iterative improvements.' },
  { number: '05', title: 'Deliver', text: 'Prepare the final implementation, deployment and handover according to the agreed scope.' },
  { number: '06', title: 'Improve', text: 'Discuss future enhancements, maintenance and additional requirements when needed.' }
];

const projects = [
  {
    category: 'AI / Computer Vision',
    title: 'RoadSense AI',
    text: 'An AI-powered road monitoring concept focused on identifying road-related conditions and supporting intelligent visual analysis using computer vision.',
    problem: 'Road infrastructure monitoring requires manual inspection which is time-consuming, inconsistent and difficult to scale across large networks.',
    solution: 'Developed a computer vision system using YOLOv8 to automatically detect and classify road conditions from visual data, enabling automated monitoring at scale.',
    stack: ['Python', 'YOLOv8', 'OpenCV', 'Computer Vision'],
    status: 'Working Prototype',
    image: '1.webp',
    github: '#',
    demo: '#'
  },
  {
    category: 'AI / Full-Stack Application',
    title: 'AI Career OS',
    text: 'An intelligent career development platform concept designed to connect skill assessment, personalized learning roadmaps, project development and job application workflows into one unified experience.',
    problem: 'Career development is fragmented across multiple platforms—skill assessment, learning resources, project building and job applications exist in isolation.',
    solution: 'Designed a unified platform concept that integrates skill gap analysis, personalized learning paths, guided project development and automated job application tracking.',
    stack: ['React', 'Python', 'FastAPI', 'LLM Integration'],
    status: 'Ongoing Development',
    image: '2.webp',
    github: '#',
    demo: '#'
  },
  {
    category: 'AI / Intelligent Transportation',
    title: 'AI-Powered Train Traffic Control',
    text: 'An AI-based transportation management concept exploring intelligent railway traffic coordination and decision-support approaches.',
    problem: 'Railway traffic coordination relies heavily on manual decision-making, leading to suboptimal scheduling and potential delays in complex networks.',
    solution: 'Explored AI-driven approaches for intelligent traffic coordination, including predictive scheduling and decision-support systems for railway operations.',
    stack: ['Python', 'AI/ML', 'Optimization Algorithms'],
    status: 'Research Prototype',
    image: '3.webp',
    github: '#',
    demo: '#'
  },
  {
    category: 'IoT / Software Development',
    title: 'Passenger Tracking System',
    text: 'A passenger tracking solution developed around transportation monitoring and passenger management requirements.',
    problem: 'Transportation systems lack real-time visibility into passenger flows, making capacity planning and safety monitoring difficult.',
    solution: 'Developed a passenger tracking system using IoT sensors and software integration to monitor passenger counts and movement patterns in transit environments.',
    stack: ['IoT', 'Python', 'Database', 'Real-time Processing'],
    status: 'Academic Project',
    image: '4.webp',
    github: '#',
    demo: '#'
  }
];

const techStack = {
  languages: ['Java', 'Python', 'JavaScript', 'SQL'],
  frontend: ['React', 'HTML', 'CSS', 'Tailwind CSS'],
  backend: ['Spring Boot', 'FastAPI', 'Node.js'],
  databases: ['PostgreSQL', 'MySQL', 'Firebase', 'MongoDB'],
  ai: ['Machine Learning', 'Computer Vision', 'LLM Applications', 'RAG', 'AI Agents', 'AI Workflow Automation']
};

const valueProps = [
  {
    icon: Shield,
    title: 'Direct Developer Access',
    text: 'You communicate directly with the person designing and developing your solution. No unnecessary communication layers.'
  },
  {
    icon: Layers3,
    title: 'Solutions Built Around Your Needs',
    text: 'Every project begins with understanding your requirements rather than forcing your idea into a predefined template.'
  },
  {
    icon: Zap,
    title: 'Practical Technology Choices',
    text: 'I focus on choosing appropriate technologies that support the project\'s actual requirements.'
  },
  {
    icon: Globe2,
    title: 'Transparent Communication',
    text: 'Stay informed about project scope, progress, timelines and technical decisions.'
  },
  {
    icon: BriefcaseBusiness,
    title: 'Personal Ownership',
    text: 'As an independent developer, I personally take responsibility for the development work I undertake.'
  },
  {
    icon: Rocket,
    title: 'Long-Term Perspective',
    text: 'Build solutions with maintainability, future improvements and practical usability in mind.'
  }
];

const faqs = [
  {
    question: 'Is DMCode a company or an agency?',
    answer: 'DMCode is an independent freelance development brand operated by Dhanush Mohanasundaram. Clients work directly with the developer throughout the project.'
  },
  {
    question: 'What types of projects do you accept?',
    answer: 'I work on websites, web applications, backend systems, custom software and suitable AI-powered applications. Project acceptance depends on the requirements and technical scope.'
  },
  {
    question: 'Can I hire you for a small project?',
    answer: 'Yes. I consider projects of different sizes, from website improvements and landing pages to more extensive application development.'
  },
  {
    question: 'Do you work with international clients?',
    answer: 'Yes. I am open to collaborating with clients from India and other countries.'
  },
  {
    question: 'How is project pricing calculated?',
    answer: 'Pricing depends on project complexity, features, integrations, deliverables and estimated development effort. I provide a custom quotation after understanding the requirements.'
  },
  {
    question: 'How do we start a project?',
    answer: 'Send your requirements through the contact form or email. We can discuss the idea, clarify the scope and determine the next steps.'
  },
  {
    question: 'Do you provide maintenance?',
    answer: 'Maintenance and improvement services can be discussed depending on the application and agreed scope.'
  },
  {
    question: 'Can you develop AI-powered applications?',
    answer: 'I work with AI, machine learning and LLM-based application development. The feasibility of each project depends on the requirements, data and technical complexity.'
  }
];

const pricingCategories = [
  {
    title: 'Website Projects',
    description: 'For landing pages, portfolios, business websites and e-commerce development.',
    items: ['Business websites', 'Portfolio websites', 'Landing pages', 'E-commerce development', 'Website redesigns']
  },
  {
    title: 'Custom Applications',
    description: 'For full-stack applications, dashboards, backend systems and database-driven products.',
    items: ['Custom web applications', 'Admin dashboards', 'Backend systems', 'Database-driven products', 'API development']
  },
  {
    title: 'AI & Automation Projects',
    description: 'For intelligent applications, chatbots, AI integrations, agents and automated workflows.',
    items: ['AI chatbots', 'LLM-powered applications', 'AI agents', 'RAG systems', 'Workflow automation']
  }
];

const budgetOptions = [
  'Below ₹5,000',
  '₹5,000–₹15,000',
  '₹15,000–₹30,000',
  '₹30,000–₹50,000',
  '₹50,000+',
  'Not decided yet'
];

const timelineOptions = [
  'As soon as possible',
  'Within 2–4 weeks',
  'Within 1–2 months',
  'Flexible'
];

const projectCategories = [
  'Website Development',
  'E-commerce',
  'Full-Stack Application',
  'Custom Software',
  'AI & Machine Learning',
  'AI Chatbot / AI Agent',
  'Automation',
  'Backend / API',
  'Website Maintenance',
  'Other'
];

function Logo() {
  return (
    <a className="logo" href="#home" aria-label="DMCode home">
      <img className="logo-mark" src="./dm-logo.png" alt="" />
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
        <button className="nav-cta" onClick={() => goTo('contact')}>Start a Project <ArrowUpRight size={16} /></button>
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
          <div className="eyebrow"><span></span> INDEPENDENT SOFTWARE DEVELOPER | WEB DEVELOPMENT | AI SOLUTIONS</div>
          <h1>Engineering Digital Experiences.<br /><em>Building Intelligent Solutions.</em></h1>
          <p>Hi, I'm Dhanush — an independent software developer focused on building modern websites, custom applications and AI-powered solutions.</p>
          <p>I combine software engineering, backend development and emerging AI technologies to turn ideas into practical digital products.</p>
          <div className="hero-actions">
            <button className="button primary" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>Discuss Your Project <ArrowUpRight size={18} /></button>
            <button className="button secondary" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>Explore My Work <ArrowRight size={18} /></button>
          </div>
          <div className="hero-proof">
            <div className="avatar">DM</div>
            <div><strong>Direct collaboration.</strong><span>Thoughtful engineering. Solutions built around your needs.</span></div>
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

function Introduction() {
  return (
    <section className="intro section" id="intro">
      <div className="container">
        <div className="section-heading">
          <div><span className="kicker">My Approach</span><h2>More Than Just<br />Writing Code.</h2></div>
        </div>
        <div className="intro-content">
          <p>Every successful digital product starts with a problem worth solving.</p>
          <p>My approach goes beyond writing code. I focus on understanding requirements, planning the right technical approach, building reliable systems and delivering solutions that serve a real purpose.</p>
          <p>Whether you need a business website, a custom web application or an AI-powered workflow, I work closely with you throughout the development process.</p>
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
          <div><span className="kicker">What I Build</span><h2>Technology That Works<br />for Your Ideas.</h2></div>
          <p>From your first website to a custom software product, explore the development services I offer.</p>
        </div>
        <div className="service-grid">
          {services.map(({ icon: Icon, number, title, text, deliverables, tags }) => (
            <article className="service-card" key={title}>
              <div className="card-topline"><div className="icon-box"><Icon /></div><span>{number}</span></div>
              <h3>{title}</h3>
              <p>{text}</p>
              <div className="deliverables">
                {deliverables.map((item, index) => (
                  <div key={index} className="deliverable-item">
                    <span className="bullet">•</span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div className="tags">{tags.map(tag => <span key={tag}>{tag}</span>)}</div>
              <div className="card-actions">
                <button className="button secondary" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>Discuss This Service <ArrowUpRight size={16} /></button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  const [filter, setFilter] = useState('All');
  const categories = ['All', ...new Set(projects.map(p => p.category))];
  const visible = filter === 'All' ? projects : projects.filter(project => project.category === filter);

  return (
    <section className="projects section" id="projects">
      <div className="container">
        <div className="section-heading projects-heading">
          <div><span className="kicker">Portfolio</span><h2>Selected Work &amp;<br />Technical Explorations.</h2></div>
          <p>A collection of software projects, engineering experiments and technology-driven solutions that demonstrate my approach to solving problems through development.</p>
          <div className="filters" aria-label="Project filters">
            {categories.map(category => <button className={filter === category ? 'active' : ''} onClick={() => setFilter(category)} key={category}>{category}</button>)}
          </div>
        </div>
        <div className="project-grid">
          {visible.map(project => (
            <article className="project-card" key={project.title}>
              <div className="project-image">
                <img src={`./${project.image}`} alt={`${project.title} preview`} loading="lazy" />
                <div className="project-status">{project.status}</div>
              </div>
              <div className="project-copy">
                <span>{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.text}</p>
                <div className="project-details">
                  <div className="detail-row">
                    <strong>Problem:</strong>
                    <span>{project.problem}</span>
                  </div>
                  <div className="detail-row">
                    <strong>Solution:</strong>
                    <span>{project.solution}</span>
                  </div>
                </div>
                <div className="project-footer">
                  <div className="tags">{project.stack.map(item => <span key={item}>{item}</span>)}</div>
                  <div className="project-links">
                    {project.github !== '#' && <a href={project.github} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`}><ArrowUpRight size={16} /></a>}
                    {project.demo !== '#' && <a href={project.demo} target="_blank" rel="noreferrer" aria-label={`View ${project.title} demo`}><ArrowUpRight size={16} /></a>}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
        <div className="projects-cta">
          <button className="button secondary" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>Explore All Projects <ArrowRight size={18} /></button>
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
          <span className="kicker">About Me</span>
          <h2>The Developer<br />Behind DMCode.</h2>
          <h3>Independent by Choice. Engineering-Focused by Passion.</h3>
          <p>I'm Dhanush Mohanasundaram, an aspiring software developer with a strong interest in full-stack engineering, backend systems and artificial intelligence.</p>
          <p>I enjoy understanding complex problems, exploring technologies and transforming ideas into functional software applications.</p>
          <p>Through DMCode, I work independently with individuals, businesses and entrepreneurs who need practical digital solutions.</p>
          <p>My approach is simple: understand the problem, choose the right technology, build thoughtfully and communicate transparently throughout the project.</p>
          <div className="role">
            <strong>Role:</strong> Independent Freelance Software Developer
          </div>
          <div className="education">
            <strong>Education:</strong> B.E. Electronics and Communication Engineering (In Progress)
          </div>
          <div className="interests">
            <strong>Interests:</strong> AI &amp; Data Science, Software Development, Backend Engineering, Full-Stack Applications, Artificial Intelligence and Machine Learning
          </div>
          <div className="social-links">
            <a href="https://github.com/dhanush-mohanasundaram" target="_blank" rel="noreferrer" aria-label="GitHub"><Code2 />GitHub</a>
            <a href="https://www.linkedin.com/in/dhanush-mohanasundaram" target="_blank" rel="noreferrer" aria-label="LinkedIn"><BriefcaseBusiness />LinkedIn</a>
            <a href="https://www.instagram.com/dhanush.mohanasundaram" target="_blank" rel="noreferrer" aria-label="Instagram"><MonitorSmartphone />Instagram</a>
          </div>
          <div className="about-cta">
            <button className="button primary" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>Let's Connect <ArrowUpRight size={18} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}

function TechStack() {
  return (
    <section className="tech-stack section" id="tech-stack">
      <div className="container">
        <div className="section-heading">
          <div><span className="kicker">Technologies</span><h2>Tools I Use to Build<br />Digital Solutions.</h2></div>
          <p>I select technologies based on the requirements, complexity and long-term needs of each project.</p>
        </div>
        <div className="tech-grid">
          <div className="tech-category">
            <h4>Programming Languages</h4>
            <div className="tech-tags">{techStack.languages.map(tech => <span key={tech}>{tech}</span>)}</div>
          </div>
          <div className="tech-category">
            <h4>Frontend</h4>
            <div className="tech-tags">{techStack.frontend.map(tech => <span key={tech}>{tech}</span>)}</div>
          </div>
          <div className="tech-category">
            <h4>Backend</h4>
            <div className="tech-tags">{techStack.backend.map(tech => <span key={tech}>{tech}</span>)}</div>
          </div>
          <div className="tech-category">
            <h4>Databases</h4>
            <div className="tech-tags">{techStack.databases.map(tech => <span key={tech}>{tech}</span>)}</div>
          </div>
          <div className="tech-category">
            <h4>AI &amp; Machine Learning</h4>
            <div className="tech-tags">{techStack.ai.map(tech => <span key={tech}>{tech}</span>)}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

function WhyWorkWithMe() {
  return (
    <section className="why-work section" id="why-work">
      <div className="container">
        <div className="section-heading">
          <div><span className="kicker">Why DMCode</span><h2>Direct Communication.<br />Thoughtful Development.</h2></div>
        </div>
        <div className="value-grid">
          {valueProps.map(({ icon: Icon, title, text }, index) => (
            <article className="value-card" key={title}>
              <div className="value-number">{String(index + 1).padStart(2, '0')}</div>
              <div className="value-icon"><Icon /></div>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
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
          <div><span className="kicker">How Work Happens</span><h2>From First Conversation<br />to Final Delivery.</h2></div>
          <p>A clear and collaborative development process helps turn an idea into a working digital solution.</p>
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
        <div className="process-cta">
          <button className="button primary" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>Start Your Project <ArrowUpRight size={18} /></button>
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="pricing section" id="pricing">
      <div className="container">
        <div className="section-heading">
          <div><span className="kicker">Investment</span><h2>Every Project Has<br />Different Requirements.</h2></div>
          <p>I don't believe in forcing every project into the same pricing structure. Your quotation depends on the scope, features, complexity, integrations and expected deliverables.</p>
        </div>
        <div className="pricing-grid">
          {pricingCategories.map((category, index) => (
            <article className="pricing-card" key={category.title}>
              <h3>{category.title}</h3>
              <p>{category.description}</p>
              <ul>
                {category.items.map(item => <li key={item}>{item}</li>)}
              </ul>
              <div className="pricing-note">
                <strong>Pricing model:</strong> Custom quotation based on requirements
              </div>
              <div className="pricing-includes">
                <strong>Includes:</strong>
                <ul>
                  <li>Project requirements</li>
                  <li>Scope of work</li>
                  <li>Feature list</li>
                  <li>Estimated timeline</li>
                  <li>Development cost</li>
                  <li>Agreed deliverables</li>
                </ul>
              </div>
            </article>
          ))}
        </div>
        <div className="pricing-cta">
          <button className="button primary" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>Request a Project Estimate <ArrowUpRight size={18} /></button>
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section className="faq section" id="faq">
      <div className="container">
        <div className="section-heading">
          <div><span className="kicker">Questions</span><h2>Questions Before<br />We Get Started?</h2></div>
        </div>
        <div className="faq-grid">
          {faqs.map((faq, index) => (
            <article className="faq-item" key={index}>
              <h4>{faq.question}</h4>
              <p>{faq.answer}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [emailDraft, setEmailDraft] = useState('');
  const [errors, setErrors] = useState({});

  const submit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const value = (name) => String(form.get(name) || '').trim();
    const name = value('name');
    const email = value('email');
    const message = value('message');
    const nextErrors = {};
    if (!name) nextErrors.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) nextErrors.email = 'Enter a valid email address.';
    if (!message) nextErrors.message = 'Tell me a little about the project.';
    setErrors(nextErrors);
    setEmailDraft('');
    if (Object.keys(nextErrors).length) return;

    const details = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${value('phone') || 'Not provided'}`,
      `Project category: ${value('category') || 'Not provided'}`,
      `Estimated budget: ${value('budget') || 'Not provided'}`,
      `Expected timeline: ${value('timeline') || 'Not provided'}`,
      '',
      'Project description:',
      message,
      '',
      'Additional information:',
      value('additional') || 'Not provided'
    ].join('\n');

    const subject = `Project enquiry from ${name}`;
    setEmailDraft(`mailto:dmcode.com@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(details)}`);
  };

  return (
    <section className="contact section" id="contact">
      <div className="container contact-shell">
        <div className="contact-copy">
          <span className="kicker">Get in Touch</span>
          <h2>Have an Idea?<br />Let's Build It.</h2>
          <p>Whether you need a website, a custom software application or an AI-powered solution, tell me what you're planning. Let's discuss the possibilities.</p>
          <div className="contact-options">
            <a href="mailto:dmcode.com@gmail.com"><span><Mail /></span><div><small>Primary Contact</small><strong>dmcode.com@gmail.com</strong></div></a>
          </div>
        </div>
        <form className="contact-form" onSubmit={submit} onChange={() => emailDraft && setEmailDraft('')} noValidate>
          <div className="form-row">
            <label>Full Name *<input name="name" placeholder="Your name" aria-invalid={!!errors.name} />{errors.name && <small className="error">{errors.name}</small>}</label>
            <label>Email Address *<input name="email" type="email" placeholder="you@company.com" aria-invalid={!!errors.email} />{errors.email && <small className="error">{errors.email}</small>}</label>
          </div>
          <div className="form-row">
            <label>Phone Number<input name="phone" type="tel" placeholder="+91" /></label>
            <label>Project Category<select name="category" defaultValue=""><option value="" disabled>Select a category</option>{projectCategories.map(cat => <option key={cat}>{cat}</option>)}</select><ChevronDown /></label>
          </div>
          <div className="form-row">
            <label>Estimated Budget<select name="budget" defaultValue=""><option value="" disabled>Select a range</option>{budgetOptions.map(opt => <option key={opt}>{opt}</option>)}</select><ChevronDown /></label>
            <label>Expected Timeline<select name="timeline" defaultValue=""><option value="" disabled>Select timeline</option>{timelineOptions.map(opt => <option key={opt}>{opt}</option>)}</select><ChevronDown /></label>
          </div>
          <label>Project Description *<textarea name="message" placeholder="Tell me what you want to create..." aria-invalid={!!errors.message}></textarea>{errors.message && <small className="error">{errors.message}</small>}</label>
          <label>Additional Information<textarea name="additional" placeholder="Any other details, requirements or constraints..." /></label>
          {emailDraft ? (
            <div className="form-success">
              <Mail />
              <div>
                <strong>Email draft is ready</strong>
                <span>Nothing has been sent yet. Open the draft, review it and send it from your email app.</span>
                <a href={emailDraft}>Open email draft</a>
              </div>
            </div>
          ) : (
            <button className="button primary submit" type="submit">
              Create Email Draft
              <ArrowUpRight size={18} />
            </button>
          )}
        </form>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="final-cta section" id="final-cta">
      <div className="container">
        <div className="cta-content">
          <h2>Let's Turn Your Next Idea<br />Into Something Real.</h2>
          <p>Have a problem to solve, an application to build or an idea worth exploring? Let's start with a conversation.</p>
          <div className="cta-actions">
            <button className="button primary" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>Discuss Your Project <ArrowUpRight size={18} /></button>
            <button className="button secondary" onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}>View My Work <ArrowRight size={18} /></button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="container footer-main">
        <div>
          <Logo />
          <p>Independent Software Developer Building Websites, Applications &amp; Intelligent Solutions.</p>
        </div>
        <div>
          <strong>Explore</strong>
          {navItems.map(([label, id]) => <button key={id} onClick={() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })}>{label}</button>)}
        </div>
        <div>
          <strong>Services</strong>
          {services.slice(0, 5).map(service => <button key={service.title} onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>{service.title}</button>)}
        </div>
        <div>
          <strong>Connect</strong>
          <a href="mailto:dmcode.com@gmail.com">dmcode.com@gmail.com</a>
          <a href="https://github.com/dhanush-mohanasundaram" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/dhanush-mohanasundaram" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://www.instagram.com/dhanush.mohanasundaram" target="_blank" rel="noreferrer">Instagram</a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {currentYear} DMCode. Independently developed by Dhanush Mohanasundaram.</span>
        <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to top <ArrowUpRight size={15} /></button>
      </div>
    </footer>
  );
}

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Introduction />
        <Services />
        <Projects />
        <About />
        <TechStack />
        <WhyWorkWithMe />
        <Process />
        <Pricing />
        <FAQ />
        <Contact />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App /></React.StrictMode>);
