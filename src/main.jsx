import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowDown, ArrowUpRight, Code2, Database, Layers3, Sun, Moon,
  Menu, X, Mail, Phone, MapPin, ExternalLink, Braces, GraduationCap,
  BriefcaseBusiness, Sparkles, MonitorSmartphone, Server, Gamepad2
} from "lucide-react";
import "./styles.css";

const skills = [
  { title: "Programming", items: ["Core Java", "Advanced Java", "C / C++", "JavaScript"], icon: Code2 },
  { title: "Frontend", items: ["HTML5", "CSS3", "React.js", "Bootstrap"], icon: MonitorSmartphone },
  { title: "Backend", items: ["JDBC", "Servlets", "JSP", "Spring Boot", "REST APIs"], icon: Server },
  { title: "Database & Tools", items: ["MySQL", "PostgreSQL", "Postman", "Git"], icon: Database },
];

const projects = [
  {
    number: "01", title: "Global India Express", type: "Website Development · Courier Services",
    description: "Worked on website development for an international courier service platform, including service-focused pages and courier information pages such as shipping charges from Mumbai to the USA.",
    tags: ["Website Development", "Responsive UI", "WordPress"],
    icon: Layers3, tone: "mint", link: "https://www.globalindiaexpress.com/"
  },
  {
    number: "02", title: "Sync Soft Solution", type: "Company Website · Web Development",
    description: "Contributed to the company website for a digital growth and website design agency, presenting its web development, SEO and digital marketing services.",
    tags: ["Website Development", "Frontend", "Responsive Design"],
    icon: MonitorSmartphone, tone: "orange", link: "https://syncsoftsolution.com/"
  },
  {
    number: "03", title: "E-commerce Website", type: "React.js · REST APIs",
    description: "A responsive shopping experience with dynamic product listings, authentication, cart functionality and API-based product and order data.",
    tags: ["React.js", "Context API / Redux", "REST APIs"],
    icon: Layers3, tone: "blue"
  },
  {
    number: "04", title: "Spotify Clone", type: "HTML · CSS · JavaScript",
    description: "A music-streaming interface focused on responsive layouts, interactive controls and an offline music-library experience.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    icon: Braces, tone: "mint"
  },
  {
    number: "05", title: "Connect Four Game", type: "Java · JavaFX",
    description: "A two-player board game with interactive UI components, event handling and game logic for a smooth desktop experience.",
    tags: ["Core Java", "JavaFX", "Event Handling"],
    icon: Gamepad2, tone: "orange"
  },
];

function App() {
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  }, [dark]);

  const closeMenu = () => setMenuOpen(false);
  const navItems = ["About", "Skills", "Projects", "Journey", "Contact"];

  return (
    <div className="site-shell">
      <motion.div className="progress" style={{ scaleX }} />
      <header className="topbar">
        <a className="brand" href="#home" onClick={closeMenu}><span className="brand-mark">S<span>.</span></span><span>SHIVAM<span className="brand-sub"> PORTFOLIO</span></span></a>
        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          {navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
        </nav>
        <div className="top-actions">
          <button className="theme-toggle" aria-label="Toggle color theme" onClick={() => setDark(!dark)}>{dark ? <Sun size={18}/> : <Moon size={18}/>}</button>
          <a className="hire-button" href="#contact">Let's talk <ArrowUpRight size={16}/></a>
          <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <motion.div className="eyebrow" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6 }}>
              <span className="status-dot"/> JAVA FULL STACK DEVELOPER · TRAINEE
            </motion.div>
            <motion.h1 initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .1 }}>
              Building digital<br/>experiences with <em>purpose.</em>
            </motion.h1>
            <motion.p className="hero-lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .2 }}>
              I'm <strong>Shivam Vishwakarma</strong>, a Java Full Stack Developer trainee who enjoys turning ideas into clean, responsive and useful web applications.
            </motion.p>
            <motion.div className="hero-buttons" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .45 }}>
              <a className="button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button-quiet" href="#contact">Get in touch <ArrowDown size={16}/></a>
            </motion.div>
            <div className="hero-meta"><span><MapPin size={14}/> Delhi, India</span><span className="meta-line"/><span>Open to opportunities</span></div>
          </div>
          <motion.div className="hero-art" initial={{ opacity: 0, scale: .82, rotate: -5 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 1, delay: .2, type: "spring" }}>
            <div className="art-grid"/>
            <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
            <div className="orb-core"><span className="orb-code">&lt;/&gt;</span><span className="orb-caption">BUILD · LEARN · CREATE</span></div>
            <div className="float-card card-code"><Code2 size={17}/><span>Clean code</span></div>
            <div className="float-card card-stack"><Layers3 size={17}/><span>Full stack</span></div>
            <div className="float-card card-db"><Database size={17}/><span>Data driven</span></div>
            <span className="art-star star-a">✳</span><span className="art-star star-b">✦</span>
          </motion.div>
          <a className="scroll-cue" href="#about"><span/> SCROLL TO EXPLORE</a>
        </section>

        <section className="section-wrap about-section" id="about">
          <div className="section-kicker">01 / ABOUT ME</div>
          <div className="about-grid">
            <motion.h2 initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>Curious mind.<br/><em>Practical builder.</em></motion.h2>
            <motion.div className="about-text" initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <p>I am developing my skills across frontend and backend technologies, with a focus on Java-based application development. My training has given me hands-on practice with database connectivity, CRUD operations, REST API integration and responsive user interfaces.</p>
              <p>I enjoy learning by building projects, solving problems and improving the details that make an application easier to use.</p>
              <div className="quick-facts"><div><strong>2025—Now</strong><span>Full Stack Training</span></div><div><strong>3+</strong><span>Featured Projects</span></div><div><strong>React + Java</strong><span>Core Focus</span></div></div>
            </motion.div>
          </div>
        </section>

        <section className="section-wrap skills-section" id="skills">
          <div className="section-heading"><div><div className="section-kicker">02 / TOOLKIT</div><h2>Skills I work <em>with.</em></h2></div><p>A growing toolkit for building responsive interfaces and reliable application backends.</p></div>
          <div className="skill-grid">
            {skills.map((group, i) => { const Icon = group.icon; return <motion.article className="skill-card" key={group.title} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }}><div className="skill-icon"><Icon size={21}/></div><h3>{group.title}</h3><div className="tag-list">{group.items.map(item => <span key={item}>{item}</span>)}</div></motion.article>; })}
          </div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <div className="section-heading"><div><div className="section-kicker">03 / SELECTED WORK</div><h2>Things I've <em>built.</em></h2></div><p>Project work that reflects my learning, curiosity and hands-on practice.</p></div>
          <div className="project-list">
            {projects.map((project, i) => { const Icon = project.icon; return <motion.article className={`project-card ${project.tone}`} key={project.number} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .1 }}><div className="project-top"><span className="project-number">{project.number} / PROJECT</span><span className="project-type">{project.type}</span></div><div className="project-main"><div><h3>{project.title}</h3><p>{project.description}</p><div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div>{project.link && <a className="project-link" href={project.link} target="_blank" rel="noreferrer">View live website <ExternalLink size={14}/></a>}</div><div className="project-visual"><div className="visual-ring"/><Icon size={48} strokeWidth={1.2}/><span>CASE STUDY {project.number}</span></div></div></motion.article>; })}
          </div>
        </section>

        <section className="section-wrap journey-section" id="journey">
          <div className="section-kicker">04 / MY JOURNEY</div><h2>Learning, one step <em>at a time.</em></h2>
          <div className="timeline">
            <div className="timeline-item"><div className="timeline-date">2025-2026 — PRESENT</div><div className="timeline-marker"/><div className="timeline-content"><span className="timeline-label"><BriefcaseBusiness size={15}/> PROFESSIONAL EXPERIENCE</span><h3>Web Developer & React.js Developer</h3><h4>Sync Soft Solution · 1+ Years · Currently Working</h4><p>Working on website development and frontend implementation using React.js. Contributed to web projects including the Sync Soft Solution company website and Global India Express website, with a focus on responsive layouts and clear, user-friendly interfaces.</p></div></div>
            <div className="timeline-item"><div className="timeline-date">2025 — PRESENT</div><div className="timeline-marker"/><div className="timeline-content"><span className="timeline-label"><BriefcaseBusiness size={15}/> TRAINING</span><h3>Java Full Stack Developer Trainee</h3><h4>Ducat Institute · Gurgaon</h4><p>Hands-on training in Core Java, JDBC, Servlets, JSP, Spring Framework, React.js, MySQL and REST API development. Practiced API testing with Postman and collaborative development workflows.</p></div></div>
            <div className="timeline-item"><div className="timeline-date">2021 — 2024</div><div className="timeline-marker"/><div className="timeline-content"><span className="timeline-label"><GraduationCap size={15}/> EDUCATION</span><h3>Bachelor of Arts · English Literature</h3><h4>Veer Bahadur Singh Purvanchal University</h4><p>Completed undergraduate studies with a CGPA of 7.02.</p></div></div>
            <div className="timeline-item"><div className="timeline-date">2020 — 2021</div><div className="timeline-marker"/><div className="timeline-content"><span className="timeline-label"><GraduationCap size={15}/> EDUCATION</span><h3>Senior Secondary (Class XII)</h3><h4>JRIC College · Mau, Uttar Pradesh</h4><p>Uttar Pradesh Board · 70.01%</p></div></div>
            <div className="timeline-item"><div className="timeline-date">2018 — 2019</div><div className="timeline-marker"/><div className="timeline-content"><span className="timeline-label"><GraduationCap size={15}/> EDUCATION</span><h3>Secondary (Class X)</h3><h4>N.I.C College · Kasimabad, Uttar Pradesh</h4><p>Uttar Pradesh Board · 72.8%</p></div></div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <div className="section-kicker">05 / CONTACT</div><h2>Have a project<br/>in <em>mind?</em></h2>
            <p>I'm interested in opportunities where I can keep learning, contribute to a team and build useful products.</p>
            <a className="contact-email" href="mailto:svishwakarma3092003@gmail.com">svishwakarma3092003@gmail.com <ArrowUpRight size={20}/></a>
            <div className="contact-details"><a href="tel:+919670443087"><Phone size={16}/> +91 96704 43087</a><span><MapPin size={16}/> Delhi, India</span></div>
          </div>
        </section>
      </main>
      <footer className="footer"><a className="brand" href="#home"><span className="brand-mark">S<span>.</span></span><span>SHIVAM<span className="brand-sub"> PORTFOLIO</span></span></a><span>Designed & built with React.js</span><a href="#home" className="back-top">BACK TO TOP ↑</a></footer>
    </div>
  );
}

createRoot(document.getElementById("root")).render(<React.StrictMode><App /></React.StrictMode>);
