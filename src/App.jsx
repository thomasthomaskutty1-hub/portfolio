import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Menu, X, ArrowUpRight, ArrowRight, Code2,
  Palette, Lightbulb, GraduationCap, Mail,
  Github, Linkedin, Instagram, Globe, Sparkles,
  Download, Send, ChevronDown
} from "lucide-react";

const skills = [
  { name: "HTML & CSS", level: "Learning", icon: Code2 },
  { name: "JavaScript", level: "Learning", icon: Globe },
  { name: "Python", level: "Learning", icon: Code2 },
  { name: "UI / UX Design", level: "Exploring", icon: Palette },
  { name: "Creative Thinking", level: "Strength", icon: Lightbulb },
  { name: "Web Development", level: "Exploring", icon: Sparkles }
];

const projects = [
  {
    number: "01",
    title: "Personal Portfolio",
    category: "WEB DEVELOPMENT",
    description:
      "A personal digital space to showcase my skills, creativity, learning journey and projects.",
    tags: ["React", "CSS", "JavaScript"],
    color: "purple"
  },
  {
    number: "02",
    title: "Creative Web Concept",
    category: "UI / UX DESIGN",
    description:
      "An exploration of modern layouts, interactive elements and beautiful digital experiences.",
    tags: ["UI Design", "Creativity"],
    color: "blue"
  },
  {
    number: "03",
    title: "Future Project",
    category: "COMING SOON",
    description:
      "A new idea is taking shape. This space is ready for my next creative project.",
    tags: ["Innovation", "Learning"],
    color: "pink"
  }
];

const services = [
  {
    icon: Code2,
    title: "Web Development",
    description: "Exploring how to build beautiful, responsive and useful websites."
  },
  {
    icon: Palette,
    title: "Creative Design",
    description: "Turning ideas into clean, engaging and visually appealing designs."
  },
  {
    icon: Lightbulb,
    title: "Innovative Ideas",
    description: "Thinking differently, experimenting and discovering new possibilities."
  }
];

function SectionTitle({ label, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{label}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const navItems = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Contact", "#contact"]
  ];

  return (
    <div className="app">
      <div className="background-glow glow-one" />
      <div className="background-glow glow-two" />

      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          <span className="logo-mark">T</span>
          <span>THOMAS<span className="accent">.</span></span>
        </a>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {navItems.map(([name, link]) => (
            <a href={link} key={name} onClick={closeMenu}>
              {name}
            </a>
          ))}
          <a href="#contact" className="nav-contact" onClick={closeMenu}>
            Let's Talk <ArrowUpRight size={15} />
          </a>
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <main>
        {/* HERO */}
        <section className="hero container" id="home">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="availability">
              <span className="status-dot" />
              STUDENT • ALWAYS LEARNING
            </div>

            <p className="hero-intro">HELLO, WORLD! I'M</p>

            <h1>
              Thomaskutty
              <br />
              <span className="gradient-text">Thomas.</span>
            </h1>

            <h2 className="hero-tagline">
              Creative Thinker <span>|</span> Developer
              <br />
              <span className="gradient-text">Digital Enthusiast</span>
            </h2>

            <p className="hero-description">
              A student with a curious mind and a passion for technology,
              creativity and innovation. Exploring ideas, learning new
              things and building something meaningful every day.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="button button-primary">
                Explore My Work <ArrowUpRight size={18} />
              </a>
              <a href="#contact" className="button button-secondary">
                Contact Me <ArrowRight size={17} />
              </a>
            </div>

            <div className="hero-socials">
              <span>FIND ME ON</span>
              <a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
              <a href="https://linkedin.com/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
              <a href="https://instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram /></a>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
          >
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />

            <div className="profile-card">
              <div className="profile-top">
                <span className="window-dot" />
                <span className="window-dot" />
                <span className="window-dot" />
                <span className="profile-label">MY DIGITAL SPACE</span>
              </div>

              <div className="profile-symbol">
                <span>T</span>
                <div className="symbol-ring" />
              </div>

              <h3>THOMASKUTTY<br />THOMAS</h3>
              <p>CREATIVE MIND. FUTURE BUILDER.</p>

              <div className="profile-divider" />

              <div className="profile-bottom">
                <span><GraduationCap size={16} /> STUDENT</span>
                <span className="profile-online">● ONLINE</span>
              </div>
            </div>

            <div className="floating-tag tag-top">
              <Sparkles size={17} /> Think. Create. Repeat.
            </div>
            <div className="floating-tag tag-bottom">
              <Code2 size={17} /> Building the future
            </div>
          </motion.div>

          <a href="#about" className="scroll-indicator">
            SCROLL TO EXPLORE <ChevronDown size={17} />
          </a>
        </section>

        {/* ABOUT */}
        <section className="section container" id="about">
          <SectionTitle
            label="01 / ABOUT ME"
            title={<>More Than Just <span className="gradient-text">A Student.</span></>}
            description="A little introduction to who I am and what drives me."
          />

          <div className="about-grid">
            <motion.div
              className="about-main glass-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <span className="card-icon"><GraduationCap /></span>
              <h3>Learning today.<br /><span className="gradient-text">Creating tomorrow.</span></h3>
              <p>
                I'm Thomaskutty Thomas, a student passionate about exploring
                the digital world. I believe every great achievement begins
                with curiosity and the willingness to learn.
              </p>
              <p>
                I'm interested in technology, web development, design and
                creative problem-solving. My goal is to keep growing,
                experiment with new ideas and turn imagination into reality.
              </p>
              <a href="#contact" className="text-link">
                Let's connect <ArrowUpRight size={17} />
              </a>
            </motion.div>

            <div className="about-side">
              <div className="mini-card glass-card">
                <span className="mini-number">01</span>
                <h4>Curiosity</h4>
                <p>Always asking questions and discovering new things.</p>
              </div>
              <div className="mini-card glass-card">
                <span className="mini-number">02</span>
                <h4>Creativity</h4>
                <p>Looking at challenges from a different perspective.</p>
              </div>
              <div className="mini-card glass-card">
                <span className="mini-number">03</span>
                <h4>Growth</h4>
                <p>Learning, improving and moving forward every day.</p>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section container" id="skills">
          <SectionTitle
            label="02 / MY SKILLS"
            title={<>Things I'm <span className="gradient-text">Exploring.</span></>}
            description="Skills I'm developing as I continue my learning journey."
          />

          <div className="skills-grid">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <motion.div
                  className="skill-card glass-card"
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08 }}
                  viewport={{ once: true }}
                >
                  <div className="skill-icon"><Icon size={24} /></div>
                  <h3>{skill.name}</h3>
                  <span>{skill.level}</span>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* PROJECTS */}
        <section className="section container" id="projects">
          <SectionTitle
            label="03 / MY PROJECTS"
            title={<>Ideas Into <span className="gradient-text">Reality.</span></>}
            description="A collection of projects, experiments and creative explorations."
          />

          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.article
                className={`project-card glass-card ${project.color}`}
                key={project.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="project-art">
                  <span className="project-number">{project.number}</span>
                  <div className="project-art-symbol">
                    {index === 0 ? <Code2 size={54} /> :
                     index === 1 ? <Palette size={54} /> :
                     <Lightbulb size={54} />}
                  </div>
                  <span className="project-art-caption">CREATIVE LAB / 2026</span>
                </div>

                <div className="project-info">
                  <span className="eyebrow">{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map(tag => <span key={tag}>{tag}</span>)}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* SERVICES / INTERESTS */}
        <section className="section container" id="services">
          <SectionTitle
            label="04 / WHAT I LOVE"
            title={<>My Areas of <span className="gradient-text">Interest.</span></>}
            description="The creative and technical areas that inspire me."
          />

          <div className="services-grid">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <motion.div
                  className="service-card glass-card"
                  key={service.title}
                  whileHover={{ y: -8 }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <div className="service-icon"><Icon size={26} /></div>
                  <span className="service-number">0{index + 1}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* CONTACT */}
        <section className="section container contact-section" id="contact">
          <div className="contact-box">
            <div className="contact-glow" />
            <span className="eyebrow">05 / GET IN TOUCH</span>
            <h2>
              Have an idea?
              <br />
              <span className="gradient-text">Let's create something.</span>
            </h2>
            <p>
              Have a project idea, an opportunity or just want to say hello?
              I'd love to hear from you.
            </p>

            <a
              href="mailto:YOUR_EMAIL@example.com"
              className="button button-primary"
            >
              <Mail size={18} /> Say Hello <ArrowUpRight size={18} />
            </a>

            <div className="contact-socials">
              <a href="https://github.com/" target="_blank" rel="noreferrer"><Github /> GitHub</a>
              <a href="https://linkedin.com/" target="_blank" rel="noreferrer"><Linkedin /> LinkedIn</a>
              <a href="https://instagram.com/" target="_blank" rel="noreferrer"><Instagram /> Instagram</a>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer container">
        <a href="#home" className="logo">
          <span className="logo-mark">T</span>
          THOMAS<span className="accent">.</span>
        </a>
        <p>Designed with curiosity & creativity.</p>
        <span>© 2026 Thomaskutty Thomas. All rights reserved.</span>
        <a href="#home" className="back-top">BACK TO TOP ↑</a>
      </footer>
    </div>
  );
}

export default App;
