import { useState } from "react";
import { ArrowRight, ArrowUpRight, Menu, X, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

import {
  SiHtml5,
  SiJavascript,
  SiReact,
  SiTailwindcss,
  SiReactrouter,
  SiGit,
  SiGithub,
  SiVite,
} from "react-icons/si";

import { FaCss3Alt } from "react-icons/fa";

const projects = [
  {
    number: "01",
    name: "Maison Soleil",
    category: "Hotel Booking Website",
    image: "/projects/maison-soleil.png",
    link: "https://maison-soleil-rho.vercel.app",
  },
  {
    number: "02",
    name: "Audiophile",
    category: "E-commerce Website",
    image: "/projects/audiophile.png",
    link: "https://audiophile-five-lovat.vercel.app",
  },
  {
    number: "03",
    name: "Wize",
    category: "Creative Portfolio",
    image: "/projects/wize.png",
    link: "https://wize-qeb8.vercel.app",
  },
];

const skills = [
  { name: "HTML5", icon: SiHtml5 },
  { name: "CSS3", icon: FaCss3Alt },
  { name: "JavaScript", icon: SiJavascript },
  { name: "React", icon: SiReact },
  { name: "Tailwind CSS", icon: SiTailwindcss },
  { name: "React Router", icon: SiReactrouter },
  { name: "Git", icon: SiGit },
  { name: "GitHub", icon: SiGithub },
  { name: "Vite", icon: SiVite },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Projects", "#projects"],
    ["Skills", "#skills"],
    ["Contact", "#contact"],
  ];

  return (
    <header className="navbar">
      <a href="#home" className="brand">
        ESTRIA<span>.</span>
      </a>

      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {links.map(([label, href]) => (
          <a key={label} href={href} onClick={() => setMenuOpen(false)}>
            {label}
          </a>
        ))}
      </nav>

      <a href="#contact" className="nav-cta">
        Let's Talk <ArrowUpRight size={16} />
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero section-dark" id="home">
      <div className="hero-decoration decoration-one" />
      <div className="hero-decoration decoration-two" />

      <div className="hero-content">
        <motion.div variants={fadeUp} initial="hidden" animate="visible">
          <span className="eyebrow">
            <Sparkles size={13} /> FRONTEND DEVELOPER
          </span>

          <h1>
            Building
            <br />
            <em>digital</em>
            <br />
            experiences.
          </h1>

          <p className="hero-description">
            Hello, I'm ESTRIA. I create beautiful, responsive and meaningful
            digital experiences through thoughtful design and clean code.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="button button-light">
              Explore My Work <ArrowRight size={17} />
            </a>

            <a href="#about" className="text-link">
              Discover More <span>↓</span>
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="hero-portrait"
        initial={{ opacity: 0, y: 35 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2 }}
      >
        <div className="portrait-arch">
          <img
            src="/images/hero-silhouette.png"
            alt="Elegant profile silhouette"
          />
        </div>

        <div className="portrait-caption">
          <Sparkles size={22} />
          <div>
            <small>MY CREATIVE SPACE</small>
            <p>Ideas into reality.</p>
          </div>
        </div>
      </motion.div>

      <span className="hero-star star-one">✳</span>
      <span className="hero-star star-two">✦</span>
    </section>
  );
}

function About() {
  return (
    <section className="about section-light" id="about">
      <motion.div
        className="about-image"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <img
          src="/images/workspace.png"
          alt="Creative workspace with laptop and flowers"
        />
      </motion.div>

      <motion.div
        className="about-content"
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        <span className="eyebrow light-eyebrow">GET TO KNOW ME</span>

        <h2>
          Beyond the <em>code.</em>
        </h2>

        <p>
          I'm a frontend developer passionate about transforming ideas into
          beautiful digital experiences. I enjoy exploring creative layouts,
          building responsive interfaces and bringing designs to life with code.
        </p>

        <p>
          Every project is an opportunity to learn, experiment and create
          something meaningful.
        </p>

        <a href="#contact" className="button button-outline">
          Let's Connect <ArrowUpRight size={16} />
        </a>
      </motion.div>

      <div className="about-stats">
        <div>
          <strong>03</strong>
          <span>Featured Projects</span>
        </div>
        <div>
          <strong>09</strong>
          <span>Core Technologies</span>
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="projects section-dark" id="projects">
      <div className="section-heading">
        <div>
          <span className="eyebrow">SELECTED WORKS</span>
          <h2>
            My <em>Projects.</em>
          </h2>
        </div>

        <p>
          A selection of digital experiences crafted with creativity and
          attention to detail.
        </p>
      </div>

      <div className="project-grid">
        {projects.map((project, index) => (
          <motion.a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card"
            key={project.name}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
          >
            <div className="project-image">
              <img src={project.image} alt={project.name} />
              <span className="project-arrow">
                <ArrowUpRight size={20} />
              </span>
            </div>

            <div className="project-info">
              <span>{project.number}</span>
              <div className="project-title-row">
                <div>
                  <h3>{project.name}</h3>
                  <p>{project.category}</p>
                </div>
                <ArrowUpRight size={19} />
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="skills section-light" id="skills">
      <div className="skills-heading">
        <span className="eyebrow light-eyebrow">MY TOOLKIT</span>
        <h2>
          Skills & <em>Expertise.</em>
        </h2>
      </div>

      <div className="skills-list">
        {skills.map(({ name, icon: Icon }) => (
          <div className="skill-item" key={name} title={name}>
            <Icon />
            <span>{name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact section-dark" id="contact">
      <span className="eyebrow">HAVE A PROJECT IN MIND?</span>

      <h2>
        Let's create
        <br />
        <em>something beautiful.</em>
      </h2>

      <p>Have an idea, project or opportunity? I'd love to hear from you.</p>

      <div className="contact-buttons">
        {/* EMAIL BUTTON */}
        <a
          href="mailto:estellemichael0123@gmail.com"
          className="button button-light"
        >
          Email Me <ArrowUpRight size={17} />
        </a>

        {/* WHATSAPP BUTTON */}
        <a
          href="https://wa.me/2347072383151"
          target="_blank"
          rel="noopener noreferrer"
          className="button button-whatsapp"
        >
          WhatsApp Me <ArrowUpRight size={17} />
        </a>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer section-dark">
      <a href="#home" className="brand">
        ESTRIA<span>.</span>
      </a>

      <p>© 2026 ESTRIA. All rights reserved.</p>

      <a
        href="https://github.com/estelle-art-hash"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub profile"
        className="footer-github"
      >
        <SiGithub size={22} />
      </a>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
