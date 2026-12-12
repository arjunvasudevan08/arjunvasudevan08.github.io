import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Cpu,
  ExternalLink,
  Eye,
  Github,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Radio,
  Send,
  Sun,
  X,
} from "lucide-react";
import { certifications, profile, projects, skillGroups } from "./data/portfolioData.js";

const sectionLinks = [
  ["About", "#about"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Certifications", "#certifications"],
  ["Contact", "#contact"],
];

function SectionHeading({ index, eyebrow, title, detail }) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow"><span>{index}</span> / {eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {detail && <p className="section-detail">{detail}</p>}
    </div>
  );
}

function SocialLink({ kind, label, href }) {
  const Icon = kind === "github" ? Github : kind === "linkedin" ? Linkedin : Mail;
  if (!href) {
    return (
      <span className="social-link social-placeholder" title={`${label} link not added yet`}>
        <Icon size={16} aria-hidden="true" />
        {label}
        <span className="sr-only"> link not configured</span>
      </span>
    );
  }
  return (
    <a className="social-link" href={href} target={kind === "email" ? undefined : "_blank"} rel="noreferrer">
      <Icon size={16} aria-hidden="true" />
      {label}
      <ArrowUpRight size={13} aria-hidden="true" />
    </a>
  );
}

function Navigation({ theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <nav className="nav-shell container" aria-label="Main navigation">
        <a className="brand" href="#home" aria-label="Arjun Vasudevan home">
          <span className="brand-icon"><Cpu size={17} aria-hidden="true" /></span>
          <span>AV<span className="brand-dot">.</span></span>
        </a>
        <div className={`nav-links ${menuOpen ? "nav-links-open" : ""}`}>
          {sectionLinks.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <button className="theme-toggle mobile-theme" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
        </div>
        <div className="nav-actions">
          <button className="theme-toggle desktop-theme" onClick={toggleTheme} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}>
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>
          {profile.links.resume ? (
            <a className="nav-resume" href={profile.links.resume} aria-label="Open resume">
              Resume <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ) : (
            <span className="nav-resume resume-placeholder" title="Resume coming soon" aria-label="Resume coming soon">
              Resume <span>SOON</span>
            </span>
          )}
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen}>
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>
    </header>
  );
}

function Portrait() {
  const [imageAvailable, setImageAvailable] = useState(true);
  return (
    <div className="portrait-frame">
      <div className="portrait-corner portrait-corner-tl" />
      <div className="portrait-corner portrait-corner-br" />
      {imageAvailable ? (
        <img
          className="portrait-image"
          src="/assets/profile.jpg"
          alt="Portrait of Arjun Vasudevan"
          onError={() => setImageAvailable(false)}
        />
      ) : (
        <div className="portrait-fallback" role="img" aria-label="Portrait placeholder for Arjun Vasudevan">
          <span>AV</span>
          <small>ADD PROFILE IMAGE</small>
        </div>
      )}
      <div className="portrait-caption"><span className="status-dot" /> OPEN TO BUILD</div>
      <span className="portrait-coordinate">13°02&apos; N&nbsp; 80°12&apos; E</span>
    </div>
  );
}

function Hero() {
  return (
    <section className="hero-section" id="home">
      <div className="hero-grid" aria-hidden="true" />
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span className="status-dot" /> ECE STUDENT · CHENNAI, INDIA</p>
          <h1>Building at the<br /><span>edge of signal</span><i>.</i></h1>
          <p className="hero-intro">
            I&apos;m <strong>Arjun Vasudevan</strong> — an Electronics and Communication Engineering student drawn to the space between embedded hardware, aerospace systems, and intelligent software.
          </p>
          <div className="hero-tags" aria-label="Areas of focus">
            <span>EMBEDDED SYSTEMS</span><span>CUBESAT / AEROSPACE</span><span>DRONE SECURITY</span>
          </div>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowDownRight size={16} /></a>
            <a className="button button-quiet" href="#contact">Get in touch <ArrowRight size={15} /></a>
          </div>
          <div className="hero-socials">
            <SocialLink kind="github" label="GitHub" href={profile.links.github} />
            <SocialLink kind="linkedin" label="LinkedIn" href={profile.links.linkedin} />
            <SocialLink kind="email" label="Email" href={profile.links.email ? `mailto:${profile.links.email}` : null} />
          </div>
        </div>
        <div className="hero-visual">
          <div className="visual-orbit orbit-one" aria-hidden="true" />
          <div className="visual-orbit orbit-two" aria-hidden="true" />
          <div className="visual-crosshair" aria-hidden="true">+</div>
          <Portrait />
          <div className="visual-index"><span>FIG. 01</span><span>ENGINEER IN PROGRESS</span></div>
        </div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about-section" id="about">
      <div className="container">
        <SectionHeading index="01" eyebrow="A LITTLE ABOUT ME" title={<>Curiosity, wired<br />into everything.</>} detail="A multidisciplinary mindset, grounded in hands-on engineering." />
        <div className="about-grid">
          <div className="about-lead">
            <p className="about-statement">I like asking <em>“what if?”</em> — then building the circuit, the code, and the test that might answer it.</p>
            <p className="body-copy">Currently pursuing Electronics and Communication Engineering at <strong>{profile.institution}</strong> in Kundrathur, Chennai. Design thinking keeps me focused on the people and problems behind every system.</p>
          </div>
          <div className="about-details">
            <div className="about-detail">
              <span className="detail-icon"><Radio size={18} /></span>
              <div><h3>From component to system</h3><p>ESP32 boards, transceivers, sensor interfaces, and careful high-voltage EMI isolation.</p></div>
            </div>
            <div className="about-detail">
              <span className="detail-icon"><Cpu size={18} /></span>
              <div><h3>Hardware meets software</h3><p>Connecting real-world electronics with embedded C, MATLAB, and emerging AI tools.</p></div>
            </div>
            <div className="about-detail">
              <span className="detail-icon"><ArrowDownRight size={18} /></span>
              <div><h3>Learn by making</h3><p>Prototypes, experiments, and iteration — with safety and clear documentation built in.</p></div>
            </div>
          </div>
        </div>
        <div className="about-strip">
          <span><span className="strip-marker" /> BASED IN</span>
          <strong>{profile.location}</strong>
          <span className="strip-school">{profile.department} <span>·</span> {profile.institution}</span>
        </div>
      </div>
    </section>
  );
}

function ProjectIcon({ name }) {
  return name === "orbit" ? (
    <div className="project-art orbit-art" aria-hidden="true">
      <div className="art-ring ring-a" /><div className="art-ring ring-b" />
      <div className="art-core"><Cpu size={32} /></div><span className="art-satellite">✦</span>
      <span className="art-label art-label-a">EDT / 1U</span><span className="art-label art-label-b">BENCH SYSTEM</span>
    </div>
  ) : (
    <div className="project-art radar-art" aria-hidden="true">
      <div className="radar-circle radar-circle-a" /><div className="radar-circle radar-circle-b" /><div className="radar-circle radar-circle-c" />
      <div className="radar-sweep" /><span className="radar-point point-a" /><span className="radar-point point-b" />
      <span className="radar-label">2.4 GHz / LINK</span><Radio className="radar-icon" size={29} />
    </div>
  );
}

function Projects({ onOpenDetails }) {
  return (
    <section className="section projects-section" id="projects">
      <div className="container">
        <SectionHeading index="02" eyebrow="SELECTED PROJECTS" title={<>Ideas that leave<br />the whiteboard.</>} detail="Bench builds, system concepts, and the engineering between them." />
        <div className="projects-list">
          {projects.map((project) => (
            <article className={`project-card accent-${project.accent}`} key={project.number}>
              <div className="project-topline"><span>{project.category}</span><span>PROJECT / {project.number}</span></div>
              <div className="project-main">
                <ProjectIcon name={project.icon} />
                <div className="project-copy">
                  <span className="project-status"><span className="status-dot" />{project.status}</span>
                  <h3>{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                  <p className="project-description">{project.description}</p>
                  <ul className="project-highlights">
                    {project.highlights.map((highlight) => <li key={highlight}><Check size={14} />{highlight}</li>)}
                  </ul>
                  {project.caveat && <p className="project-caveat"><strong>Scope note</strong>{project.caveat}</p>}
                  <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                  <button className="button button-quiet project-details-button" type="button" onClick={() => onOpenDetails(project)}>
                    View project details <ArrowUpRight size={14} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="container">
        <SectionHeading index="03" eyebrow="TOOLKIT" title={<>A growing set<br />of capabilities.</>} detail="The tools I reach for to turn questions into working systems." />
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="skill-card" key={group.code}>
              <div className="skill-card-top"><span>{group.code}</span><span className="skill-mark" aria-hidden="true" /></div>
              <h3>{group.title}</h3>
              <div className="skill-tags">{group.skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Certifications({ onOpenCertificate }) {
  return (
    <section className="section cert-section" id="certifications">
      <div className="container">
        <SectionHeading index="04" eyebrow="LEARNING LOG" title={<>Learning, made<br />visible.</>} detail="A few milestones from a still-growing journey." />
        <div className="cert-list">
          {certifications.map((cert, index) => (
            <article className="cert-row" key={cert.name}>
              <span className="cert-number">{String(index + 1).padStart(2, "0")}</span>
              <span className={`cert-mark tone-${cert.tone}`}>{cert.mark}</span>
              <div className="cert-name"><h3>{cert.name}</h3><p>{cert.issuer}{cert.id && <span> · ID {cert.id}</span>}</p></div>
              <time>{cert.date}</time>
              <button
                className="certificate-open"
                type="button"
                onClick={() => onOpenCertificate(cert)}
                aria-label={`View ${cert.name} certificate`}
              >
                <Eye size={14} aria-hidden="true" />
                <span>Open</span>
              </button>
            </article>
          ))}
        </div>
        <p className="cert-note">Dates and certificate IDs shown as supplied. Certificate verification links have not been provided.</p>
      </div>
    </section>
  );
}

function PortfolioDialog({ dialog, imageIndex, onImageChange, onClose }) {
  if (!dialog) return null;

  const { item } = dialog;
  const isCertificate = dialog.type === "certificate";
  const activeImage = isCertificate ? item.images[imageIndex] : null;

  return (
    <div className="dialog-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section
        className={`detail-dialog ${isCertificate ? "certificate-dialog" : "project-dialog"}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-dialog-title"
      >
        <div className="detail-dialog-heading">
          <div>
            <p className="eyebrow"><span>{isCertificate ? "CERTIFICATE" : `PROJECT / ${item.number}`}</span> / DETAILS</p>
            <h2 id="detail-dialog-title">{item.name || item.title}</h2>
            <p className="detail-dialog-subtitle">
              {isCertificate ? `${item.issuer} · ${item.date}` : item.subtitle}
            </p>
          </div>
          <button className="dialog-close" type="button" onClick={onClose} aria-label="Close details" autoFocus>
            <X size={19} aria-hidden="true" />
          </button>
        </div>

        {isCertificate ? (
          <>
            <div className="certificate-preview">
              <img src={activeImage.src} alt={activeImage.label} />
            </div>
            <div className="detail-dialog-footer">
              {item.images.length > 1 ? (
                <div className="certificate-pagination">
                  <button
                    className="icon-button"
                    type="button"
                    onClick={() => onImageChange((imageIndex - 1 + item.images.length) % item.images.length)}
                    aria-label="Previous certificate"
                  >
                    <ChevronLeft size={17} aria-hidden="true" />
                  </button>
                  <span>{imageIndex + 1} / {item.images.length} · {activeImage.label}</span>
                  <button
                    className="icon-button"
                    type="button"
                    onClick={() => onImageChange((imageIndex + 1) % item.images.length)}
                    aria-label="Next certificate"
                  >
                    <ChevronRight size={17} aria-hidden="true" />
                  </button>
                </div>
              ) : <span className="dialog-footnote">Certificate supplied by {item.issuer}</span>}
              <a className="button button-quiet" href={activeImage.src} target="_blank" rel="noreferrer">
                Open full size <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </>
        ) : (
          <div className="project-detail-content">
            <p className="project-detail-intro">{item.description}</p>
            <div className="project-detail-grid">
              {item.detailSections.map((section) => (
                <section className="project-detail-section" key={section.title}>
                  <h3>{section.title}</h3>
                  <ul>
                    {section.items.map((detail) => <li key={detail}>{detail}</li>)}
                  </ul>
                </section>
              ))}
            </div>
            {item.caveat && <p className="project-caveat"><strong>Important scope note</strong>{item.caveat}</p>}
            <div className="project-stack project-detail-stack">
              {item.stack.map((technology) => <span key={technology}>{technology}</span>)}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

function Contact() {
  const [feedback, setFeedback] = useState("");
  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setFeedback("Your message passed local validation. It has not been sent because no delivery service is configured.");
    form.reset();
  }
  return (
    <section className="section contact-section" id="contact">
      <div className="container">
        <div className="contact-panel">
          <div className="contact-intro">
            <p className="eyebrow"><span>05</span> / CONTACT</p>
            <h2>Have a signal<br />to send<span>?</span></h2>
            <p className="contact-copy">Interested in embedded systems, aerospace hardware, or building something thoughtful? I&apos;d like to hear about it.</p>
            <div className="contact-location"><span className="status-dot" />{profile.location}</div>
            <div className="contact-socials">
              <SocialLink kind="github" label="GitHub" href={profile.links.github} />
              <SocialLink kind="linkedin" label="LinkedIn" href={profile.links.linkedin} />
              <SocialLink kind="email" label="Email" href={profile.links.email ? `mailto:${profile.links.email}` : null} />
            </div>
          </div>
          <form className="contact-form" onSubmit={handleSubmit}>
            <label htmlFor="contact-name">Your name</label>
            <input id="contact-name" name="name" type="text" autoComplete="name" placeholder="How should I address you?" required maxLength={100} />
            <label htmlFor="contact-email">Email address</label>
            <input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required maxLength={254} />
            <label htmlFor="contact-message">Your message</label>
            <textarea id="contact-message" name="message" rows="4" placeholder="Tell me what you're working on..." required maxLength={2000} />
            <div className="form-bottom">
              <p>This demo validates locally; it does not send or store messages.</p>
              <button className="button button-primary" type="submit">Validate message <Send size={15} /></button>
            </div>
            {feedback && <p className="form-feedback" role="status">{feedback}</p>}
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a className="brand footer-brand" href="#home"><span className="brand-icon"><Cpu size={16} /></span><span>AV<span className="brand-dot">.</span></span></a>
        <p>© 2026 Arjun Vasudevan. <span>Built with precision.</span></p>
        <a href="#home" className="back-top">BACK TO TOP <ArrowUpRight size={13} /></a>
      </div>
    </footer>
  );
}

export default function App() {
  const [dialog, setDialog] = useState(null);
  const [certificateIndex, setCertificateIndex] = useState(0);
  const dialogTriggerRef = useRef(null);
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("portfolio-theme") || "dark";
    } catch {
      return "dark";
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle("light", theme === "light");
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // Theme still works for this page view when storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {
    if (!dialog) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    function handleKeyDown(event) {
      if (event.key === "Escape") {
        setDialog(null);
        dialogTriggerRef.current?.focus();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [dialog]);

  function openDialog(nextDialog) {
    dialogTriggerRef.current = document.activeElement;
    setCertificateIndex(0);
    setDialog(nextDialog);
  }

  function closeDialog() {
    setDialog(null);
    dialogTriggerRef.current?.focus();
  }

  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navigation theme={theme} toggleTheme={() => setTheme(theme === "dark" ? "light" : "dark")} />
      <main id="main-content">
        <Hero />
        <About />
        <Projects onOpenDetails={(project) => openDialog({ type: "project", item: project })} />
        <Skills />
        <Certifications onOpenCertificate={(certificate) => openDialog({ type: "certificate", item: certificate })} />
        <Contact />
      </main>
      <Footer />
      <PortfolioDialog
        dialog={dialog}
        imageIndex={certificateIndex}
        onImageChange={setCertificateIndex}
        onClose={closeDialog}
      />
    </div>
  );
}
