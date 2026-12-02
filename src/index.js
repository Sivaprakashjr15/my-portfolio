import React, { useEffect, useRef, useState } from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import InteractiveBackground from './InteractiveBackground';
import { CONFIG } from './config';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { FaTwitter, FaLinkedin, FaGithub, FaReact, FaNodeJs, FaPython, FaJava, FaEthereum, FaGitAlt, FaAws, FaCashRegister, FaHeadset, FaTicketAlt, FaMicrosoft, FaTools, FaTrophy, FaCertificate } from 'react-icons/fa';
import { HiOutlineExternalLink, HiOutlineMail, HiAcademicCap, HiCode, HiDownload } from 'react-icons/hi';
import { SiSolidity, SiWeb3Dotjs, SiJavascript, SiMysql, SiNextdotjs, SiExpress, SiSelenium, SiGooglecloud, SiMongodb } from 'react-icons/si';

const Reveal = ({ children, delay = 0 }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}>
      {children}
    </motion.div>
  );
};

const Title = ({ label, children }) => (
  <Reveal><p className="section-label">{label}</p><h2>{children}</h2></Reveal>
);

const ROLES = ['Technical Problem Solver', 'Full-Stack Developer (React & Node.js)', 'Web3 Builder'];
const TypedText = () => {
  const [i, setI] = useState(0), [text, setText] = useState(''), [del, setDel] = useState(false);
  useEffect(() => {
    const cur = ROLES[i];
    const t = setTimeout(() => {
      if (!del && text === cur) setDel(true);
      else if (del && text === '') { setDel(false); setI((i + 1) % ROLES.length); }
      else setText(del ? text.slice(0, -1) : cur.slice(0, text.length + 1));
    }, !del && text === cur ? 1500 : del ? 40 : 80);
    return () => clearTimeout(t);
  }, [text, del, i]);
  return <span className="typed">{text}<span className="caret" /></span>;
};

const NAV = ['Home', 'About', 'Experience', 'Skills', 'Projects', 'Achievements', 'Contact'];
const Navbar = () => {
  const [open, setOpen] = useState(false);
  return (
    <nav>
      <a href="#home" className="brand">{CONFIG.name}<span>.</span></a>
      <div className="links">{NAV.map((n) => <a key={n} href={`#${n.toLowerCase()}`}>{n}</a>)}</div>
      <button className="burger" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? '✕' : '☰'}</button>
      <AnimatePresence>
        {open && (
          <motion.div className="mobile-menu" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            {NAV.map((n) => <a key={n} href={`#${n.toLowerCase()}`} onClick={() => setOpen(false)}>{n}</a>)}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Socials = () => (
  <div className="socials">
    {[[CONFIG.socials.github, <FaGithub />, 'GitHub'], [CONFIG.socials.linkedin, <FaLinkedin />, 'LinkedIn'], [CONFIG.socials.twitter, <FaTwitter />, 'Twitter']].map(([href, icon, label]) => (
      <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}>{icon}</a>
    ))}
  </div>
);

const Hero = () => (
  <header id="home" className="hero">
    <div className="hero-text">
      <Reveal><span className="badge"><i /> Open to new opportunities</span></Reveal>
      <Reveal delay={0.1}><h1>Hi, I'm <span className="grad">{CONFIG.name}</span></h1></Reveal>
      <Reveal delay={0.2}><p className="role"><TypedText /></p></Reveal>
      <Reveal delay={0.25}><p className="pitch">Computer Science engineer who turns tricky technical problems into clean, working solutions — from root-cause diagnostics to full-stack and blockchain apps.</p></Reveal>
      <Reveal delay={0.3}>
        <div className="cta">
          <a href="#projects" className="btn primary"><HiCode /> View My Work</a>
          <a href={CONFIG.resume} target="_blank" rel="noopener noreferrer" className="btn ghost"><HiDownload /> Resume</a>
          <a href="#contact" className="btn ghost"><HiOutlineMail /> Contact</a>
        </div>
      </Reveal>
      <Reveal delay={0.35}><Socials /></Reveal>
    </div>
    <motion.div className="hero-photo" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease: 'easeOut' }}>
      <div className="ring"><img src="/profile.jpg" alt={`${CONFIG.name} portrait`} /></div>
      <span className="chip c1"><FaReact /> React</span>
      <span className="chip c2"><FaEthereum /> Web3</span>
    </motion.div>
  </header>
);

const STATS = [['1.8+', 'Years of experience'], ['1', 'Patent granted'], ['8.04', 'B.E. CS GPA'], ['ETHOnline', '2022 prize winner']];
const About = () => (
  <section id="about"><div className="wrap">
    <Title label="// who i am">About Me</Title>
    <Reveal delay={0.05}>
      <p className="lead">I'm a Computer Science engineer who loves cracking tough technical problems — from diagnosing hardware and software faults to building full-stack and blockchain apps. Over 1.8 years in fast-paced diagnostics and service roles taught me to find root causes quickly, explain solutions in plain language, and handle sensitive data with integrity.</p>
    </Reveal>
    <div className="stats">
      {STATS.map(([n, l], i) => (
        <Reveal key={l} delay={i * 0.08}><div className="card stat"><strong>{n}</strong><span>{l}</span></div></Reveal>
      ))}
    </div>
  </div></section>
);

const JOBS = [
  { role: 'Digital Interaction Advisor | Interim RT Operations Analyst', org: '[24]7.ai', place: 'Bangalore, KA', date: 'Feb 2025 – Present' },
  { role: 'AR/VR Developer & Client Support Intern', org: 'Dassault Systèmes', place: 'Coimbatore, TN', date: 'Jan 2023 – Jun 2023' },
  { role: 'Software Tester & Support Intern', org: 'Curicent Technologies', place: 'Coimbatore, TN', date: 'Jun 2022 – Dec 2022' },
];
const Experience = () => (
  <section id="experience"><div className="wrap">
    <Title label="// where i've worked">Work Experience</Title>
    <div className="tl">
      {JOBS.map((j, i) => (
        <Reveal key={j.org} delay={i * 0.1}>
          <div className="tl-item">
            <span className="tl-dot" />
            <div className="card tl-card">
              <div><h3>{j.role}</h3><p>{j.org} · {j.place}</p></div>
              <span className="tag">{j.date}</span>
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  </div></section>
);

const SKILLS = {
  'Service & Tools': [['Troubleshooting', <FaTools />, '#38d5ff'], ['POS Systems', <FaCashRegister />, '#22c55e'], ['Order Mgmt (OMA)', <FaHeadset />, '#8b7bff'], ['Ticketing Tools', <FaTicketAlt />, '#F7B955'], ['Microsoft O365', <FaMicrosoft />, '#F25022']],
  'Languages & Web': [['JavaScript', <SiJavascript />, '#F7DF1E'], ['Python', <FaPython />, '#3776AB'], ['Java', <FaJava />, '#E76F00'], ['React.js', <FaReact />, '#61DBFB'], ['Node.js', <FaNodeJs />, '#68A063'], ['Express.js', <SiExpress />, '#E8EDF5'], ['Next.js', <SiNextdotjs />, '#E8EDF5'], ['Solidity', <SiSolidity />, '#9B9B9B']],
  'Cloud & Data': [['MySQL', <SiMysql />, '#4479A1'], ['NoSQL', <SiMongodb />, '#47A248'], ['AWS', <FaAws />, '#FF9900'], ['Google Cloud', <SiGooglecloud />, '#4285F4'], ['Git', <FaGitAlt />, '#F05033'], ['Ethereum', <FaEthereum />, '#7B61FF'], ['Web3.js', <SiWeb3Dotjs />, '#F16822']],
  Testing: [['Selenium', <SiSelenium />, '#43B02A'], ['App Diagnostics', <FaTools />, '#38d5ff']],
};
const Skills = () => {
  const [tab, setTab] = useState('Service & Tools');
  return (
    <section id="skills"><div className="wrap">
      <Title label="// what i use">Languages & Tools</Title>
      <div className="tabs">{Object.keys(SKILLS).map((t) => (
        <button key={t} className={t === tab ? 'on' : ''} onClick={() => setTab(t)}>{t}</button>
      ))}</div>
      <AnimatePresence mode="wait">
        <motion.div key={tab} className="skills" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
          {SKILLS[tab].map(([n, icon, c]) => <div key={n} className="skill"><span style={{ color: c }}>{icon}</span>{n}</div>)}
        </motion.div>
      </AnimatePresence>
    </div></section>
  );
};

const PROJECTS = [
  { title: 'Social Media Network on Polygon', badge: 'Patent No. SW-18745/2024 · Issued May 7, 2024', link: 'https://github.com/Sivaprakashjr15/MySKCT.git', tags: ['Polygon', 'Web3', 'IPFS'] },
  { title: 'BetterFund — Decentralised Crowdfunding', link: 'https://github.com/Sivaprakashjr15/Easy-Raise.git', tags: ['Solidity', 'Ethereum', 'React'] },
];
const Projects = () => (
  <section id="projects"><div className="wrap">
    <Title label="// what i've built">Projects</Title>
    <div className="grid2">
      {PROJECTS.map((p, i) => (
        <Reveal key={p.title} delay={i * 0.12}>
          <motion.div className="card project" whileHover={{ y: -6 }}>
            {p.badge && <span className="patent"><FaCertificate /> {p.badge}</span>}
            <div className="tools"><small>Tools used</small>{p.tags.map((t) => <span key={t} className="tag">{t}</span>)}</div>
            <h3>{p.title}</h3>
            <a href={p.link} target="_blank" rel="noopener noreferrer" className="plink"><FaGithub /> View on GitHub <HiOutlineExternalLink /></a>
          </motion.div>
        </Reveal>
      ))}
    </div>
  </div></section>
);

const AWARDS = ['ETHOnline 2022 — Winner, Best Use of Covalent API & XMTP ($250 prize)', 'Dr. Kalam Young Achiever Award 2022 — World Youth Federation', 'Smart India Hackathon (SIH) 2022 — Semi-Finalist', 'Led interactive seminars for college students with strong feedback on clarity and engagement'];
const CERTS = ['LambdaTest — Software Testing Professional', 'Infosys Springboard — Software Engineering & Agile Software Development', 'Simplilearn SkillUP — JavaScript'];
const Achievements = () => (
  <section id="achievements"><div className="wrap">
    <Title label="// recognition">Achievements & Education</Title>
    <div className="grid2">
      <Reveal><div className="card"><h3 className="ico"><FaTrophy /> Awards</h3><ul className="plain">{AWARDS.map((a) => <li key={a}>{a}</li>)}</ul></div></Reveal>
      <Reveal delay={0.1}><div className="card"><h3 className="ico"><FaCertificate /> Certifications</h3><ul className="plain">{CERTS.map((a) => <li key={a}>{a}</li>)}</ul></div></Reveal>
    </div>
    <Reveal delay={0.15}>
      <div className="card edu" style={{ marginTop: '1.25rem' }}><HiAcademicCap size={34} />
        <div><h3>B.E. in Computer Science & Engineering · 8.04 GPA</h3><p>Sri Krishna College of Technology · Coimbatore, Tamil Nadu · Oct 2020 – Apr 2024</p></div>
      </div>
    </Reveal>
  </div></section>
);

const Contact = () => {
  const [state, setState] = useState('idle');
  const submit = async (e) => {
    e.preventDefault();
    const f = e.target, data = new FormData(f);
    data.append('_subject', `Portfolio message from ${data.get('name')}`);
    data.append('_template', 'table');
    setState('sending');
    try {
      const r = await fetch(`https://formsubmit.co/ajax/${CONFIG.email}`, { method: 'POST', body: data, headers: { Accept: 'application/json' } });
      const j = await r.json();
      const ok = r.ok && String(j.success) === 'true';
      setState(ok ? 'sent' : 'error');
      if (ok) { f.reset(); setTimeout(() => setState('idle'), 5000); }
    } catch { setState('error'); }
  };
  return (
    <section id="contact"><div className="wrap narrow">
      <Title label="// get in touch">Let's build something great</Title>
      <Reveal delay={0.05}>
        <p className="lead" style={{ marginBottom: '1.5rem' }}>Have an opportunity or a project in mind? Send a message — it lands straight in my inbox.</p>
      </Reveal>
      <Reveal delay={0.1}>
        <form onSubmit={submit}>
          <input name="name" placeholder="Your name" autoComplete="name" required />
          <input name="email" type="email" placeholder="Your email" autoComplete="email" required />
          <textarea name="message" placeholder="Your message" rows={5} required />
          <input type="text" name="_honey" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />
          <button type="submit" className="btn primary" disabled={state === 'sending'}>
            {state === 'sending' ? 'Sending…' : state === 'sent' ? '✓ Message sent!' : 'Send message →'}
          </button>
          {state === 'error' && <p className="err">Couldn't send right now — please email me directly at <a href={`mailto:${CONFIG.email}`}>{CONFIG.email}</a>.</p>}
        </form>
        <a className="direct" href={`mailto:${CONFIG.email}`}><HiOutlineMail /> {CONFIG.email}</a>
      </Reveal>
    </div></section>
  );
};

const Footer = () => (
  <footer><Socials /><p>© {new Date().getFullYear()} {CONFIG.name}. Built with React & Framer Motion.</p></footer>
);

ReactDOM.createRoot(document.getElementById('root')).render(
  <><InteractiveBackground /><Navbar /><main><Hero /><About /><Experience /><Skills /><Projects /><Achievements /><Contact /></main><Footer /></>
);
