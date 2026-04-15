import { useState, useEffect, useRef } from "react";

const style = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@0;1&family=DM+Mono:wght@300;400;500&display=swap');

  *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

  :root {
    --bg: #f5f4f0;
    --surface: #ffffff;
    --ink: #0f0f0d;
    --ink-muted: #6b6b66;
    --ink-faint: #c4c3be;
    --accent: #0f0f0d;
    --border: rgba(15,15,13,0.10);
    --font-display: 'DM Serif Display', Georgia, serif;
    --font-mono: 'DM Mono', 'Courier New', monospace;
    --ease: cubic-bezier(0.16, 1, 0.3, 1);
  }

  html { scroll-behavior: smooth; }

  body, #root {
    background: var(--bg);
    color: var(--ink);
    font-family: var(--font-mono);
    font-size: 14px;
    line-height: 1.7;
    min-height: 100vh;
  }

  .portfolio {
    max-width: 860px;
    margin: 0 auto;
    padding: 0 2rem;
  }

  /* NAV */
  .nav {
    position: fixed;
    top: 0; left: 0; right: 0;
    z-index: 100;
    background: rgba(245,244,240,0.88);
    backdrop-filter: blur(12px);
    border-bottom: 1px solid var(--border);
  }
  .nav-inner {
    max-width: 860px;
    margin: 0 auto;
    padding: 0 2rem;
    height: 56px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .nav-logo {
    font-family: var(--font-display);
    font-size: 18px;
    color: var(--ink);
    text-decoration: none;
    font-style: italic;
  }
  .nav-links {
    display: flex;
    gap: 2rem;
    list-style: none;
  }
  .nav-links a {
    font-size: 12px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--ink-muted);
    text-decoration: none;
    transition: color 0.2s;
  }
  .nav-links a:hover { color: var(--ink); }

  /* SECTIONS */
  section {
    padding: 7rem 0 4rem;
  }
  section:first-of-type {
    padding-top: 9rem;
  }

  .section-label {
    font-size: 11px;
    letter-spacing: 0.14em;
    text-transform: uppercase;
    color: var(--ink-faint);
    margin-bottom: 2.5rem;
    display: flex;
    align-items: center;
    gap: 0.75rem;
  }
  .section-label::after {
    content: '';
    flex: 1;
    height: 1px;
    background: var(--border);
    display: inline-block;
  }

  /* HERO */
  .hero-eyebrow {
    font-size: 12px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--ink-muted);
    margin-bottom: 1.5rem;
    opacity: 0;
    animation: fadeUp 0.7s var(--ease) 0.1s forwards;
  }
  .hero-name {
    font-family: var(--font-display);
    font-size: clamp(3.2rem, 8vw, 5.5rem);
    line-height: 1.05;
    letter-spacing: -0.02em;
    color: var(--ink);
    margin-bottom: 1.75rem;
    opacity: 0;
    animation: fadeUp 0.8s var(--ease) 0.2s forwards;
  }
  .hero-name em {
    font-style: italic;
    color: var(--ink-muted);
  }
  .hero-desc {
    font-size: 15px;
    color: var(--ink-muted);
    max-width: 460px;
    line-height: 1.8;
    margin-bottom: 2.5rem;
    opacity: 0;
    animation: fadeUp 0.8s var(--ease) 0.35s forwards;
  }
  .hero-cta {
    display: flex;
    gap: 1rem;
    align-items: center;
    opacity: 0;
    animation: fadeUp 0.8s var(--ease) 0.45s forwards;
  }
  .btn-primary {
    background: var(--ink);
    color: var(--bg);
    border: none;
    padding: 0.65rem 1.5rem;
    font-family: var(--font-mono);
    font-size: 12px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    cursor: pointer;
    text-decoration: none;
    display: inline-block;
    transition: opacity 0.2s;
  }
  .btn-primary:hover { opacity: 0.8; }
  .btn-ghost {
    color: var(--ink-muted);
    font-size: 12px;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    text-decoration: none;
    border-bottom: 1px solid var(--border);
    padding-bottom: 2px;
    transition: color 0.2s, border-color 0.2s;
  }
  .btn-ghost:hover { color: var(--ink); border-color: var(--ink); }

  .hero-scroll-hint {
    margin-top: 5rem;
    display: flex;
    align-items: center;
    gap: 0.75rem;
    opacity: 0;
    animation: fadeUp 0.8s var(--ease) 0.7s forwards;
  }
  .scroll-line {
    width: 32px;
    height: 1px;
    background: var(--ink-faint);
    position: relative;
    overflow: hidden;
  }
  .scroll-line::after {
    content: '';
    position: absolute;
    top: 0; left: -100%;
    width: 100%; height: 100%;
    background: var(--ink);
    animation: scanline 2s ease-in-out 1.5s infinite;
  }
  @keyframes scanline {
    0% { left: -100%; }
    100% { left: 100%; }
  }
  .scroll-hint-text {
    font-size: 11px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--ink-faint);
  }

  /* SKILLS */
  .skills-grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
    gap: 1px;
    background: var(--border);
    border: 1px solid var(--border);
  }
  .skill-category {
    background: var(--bg);
    padding: 1.5rem;
  }
  .skill-category-title {
    font-size: 11px;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    color: var(--ink-faint);
    margin-bottom: 1rem;
  }
  .skill-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 0.4rem;
  }
  .skill-tag {
    font-size: 12px;
    color: var(--ink-muted);
    border: 1px solid var(--border);
    padding: 0.25rem 0.6rem;
    background: var(--surface);
    transition: all 0.2s;
    cursor: default;
  }
  .skill-tag:hover {
    background: var(--ink);
    color: var(--bg);
    border-color: var(--ink);
  }

  /* PROJECTS */
  .projects-list {
    display: flex;
    flex-direction: column;
    gap: 0;
    border-top: 1px solid var(--border);
  }
  .project-item {
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: start;
    gap: 1rem;
    padding: 2rem 0;
    border-bottom: 1px solid var(--border);
    text-decoration: none;
    color: inherit;
    cursor: pointer;
    transition: background 0.2s;
    position: relative;
  }
  .project-item::before {
    content: '';
    position: absolute;
    left: -2rem; right: -2rem; top: 0; bottom: 0;
    background: var(--surface);
    opacity: 0;
    transition: opacity 0.2s;
    z-index: 0;
  }
  .project-item:hover::before { opacity: 1; }
  .project-left { position: relative; z-index: 1; }
  .project-right { position: relative; z-index: 1; }
  .project-num {
    font-size: 11px;
    color: var(--ink-faint);
    letter-spacing: 0.08em;
    margin-bottom: 0.5rem;
  }
  .project-name {
    font-family: var(--font-display);
    font-size: 1.5rem;
    line-height: 1.2;
    margin-bottom: 0.5rem;
    transition: color 0.2s;
  }
  .project-item:hover .project-name { color: var(--ink); }
  .project-desc {
    font-size: 13px;
    color: var(--ink-muted);
    max-width: 480px;
    line-height: 1.7;
    margin-bottom: 0.75rem;
  }
  .project-stack {
    display: flex;
    flex-wrap: wrap;
    gap: 0.35rem;
  }
  .project-stack span {
    font-size: 11px;
    color: var(--ink-faint);
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  .project-stack span:not(:last-child)::after {
    content: ' ·';
    margin-left: 0.35rem;
  }
  .project-arrow {
    font-size: 20px;
    color: var(--ink-faint);
    transition: transform 0.2s, color 0.2s;
    margin-top: 0.25rem;
  }
  .project-item:hover .project-arrow {
    transform: translate(3px, -3px);
    color: var(--ink);
  }

  /* CONTACT */
  .contact-block {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 4rem;
    align-items: start;
  }
  .contact-headline {
    font-family: var(--font-display);
    font-size: clamp(2rem, 5vw, 3.2rem);
    line-height: 1.15;
    letter-spacing: -0.02em;
  }
  .contact-headline em { font-style: italic; color: var(--ink-muted); }
  .contact-links {
    display: flex;
    flex-direction: column;
    gap: 1rem;
    padding-top: 0.5rem;
  }
  .contact-link {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.85rem 1rem;
    border: 1px solid var(--border);
    text-decoration: none;
    color: var(--ink-muted);
    font-size: 13px;
    letter-spacing: 0.04em;
    background: var(--surface);
    transition: all 0.2s;
  }
  .contact-link:hover {
    background: var(--ink);
    color: var(--bg);
    border-color: var(--ink);
  }
  .contact-link span:last-child { font-size: 16px; }

  /* FOOTER */
  .footer {
    border-top: 1px solid var(--border);
    padding: 2rem 0;
    margin-top: 2rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
    font-size: 11px;
    color: var(--ink-faint);
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  /* ANIMATIONS */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(18px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  .fade-in {
    opacity: 0;
    transform: translateY(16px);
    transition: opacity 0.7s var(--ease), transform 0.7s var(--ease);
  }
  .fade-in.visible {
    opacity: 1;
    transform: none;
  }

  @media (max-width: 600px) {
    .nav-links { display: none; }
    .contact-block { grid-template-columns: 1fr; gap: 2rem; }
    .hero-name { font-size: 3rem; }
    .project-item { grid-template-columns: 1fr; }
    .project-arrow { display: none; }
  }
`;

const skills = [
  {
    category: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "Go", "REST API", "GraphQL"],
  },
  {
    category: "Database",
    items: ["PostgreSQL", "MongoDB", "Redis", "Prisma", "Supabase"],
  },
  {
    category: "DevOps & Tools",
    items: ["Docker", "CI/CD", "Git", "Linux", "Vercel"],
  },
];

const projects = [
  {
    name: "Verdant",
    desc: "A plant care companion app with smart watering schedules, plant health tracking, and community-driven tips for indoor gardeners.",
    stack: ["Next.js", "Supabase", "TypeScript", "Tailwind"],
    url: "#",
  },
  {
    name: "Inkraft",
    desc: "Collaborative markdown editor with real-time sync, version history, and export to PDF/HTML. Built for distraction-free writing.",
    stack: ["React", "Node.js", "WebSocket", "MongoDB"],
    url: "#",
  },
  {
    name: "Stackr",
    desc: "Developer productivity dashboard that aggregates GitHub activity, Jira tickets, and deployment logs into a single calm view.",
    stack: ["Go", "React", "PostgreSQL", "Docker"],
    url: "#",
  },
  {
    name: "Aura API",
    desc: "Open-source REST API toolkit for mood & sentiment analysis, used by 40+ indie apps. Documented, typed, and battle-tested.",
    stack: ["Node.js", "Express", "Redis", "OpenAI"],
    url: "#",
  },
];

function useFadeIn() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add("visible"); obs.disconnect(); } },
      { threshold: 0.1 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);
  return ref;
}

function FadeIn({ children, delay = 0, style: s = {} }) {
  const ref = useFadeIn();
  return (
    <div ref={ref} className="fade-in" style={{ transitionDelay: `${delay}ms`, ...s }}>
      {children}
    </div>
  );
}

export default function Portfolio() {
  const [activeSection, setActiveSection] = useState("home");

  return (
    <>
      <style>{style}</style>

      {/* NAV */}
      <nav className="nav">
        <div className="nav-inner">
          <a href="#hero" className="nav-logo">Fathir Ahmad Nurpadli.</a>
          <ul className="nav-links">
            <li><a href="#about">About</a></li>
            <li><a href="#skills">Skills</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
      </nav>

      <main className="portfolio">

        {/* HERO */}
        <section id="hero">
          <p className="hero-eyebrow">Full Stack Developer — Bandung, ID</p>
          <h1 className="hero-name">
            Building things<br />
            for the <em>web.</em>
          </h1>
          <p className="hero-desc">
            I craft clean, thoughtful digital products — from database design
            to pixel-perfect interfaces. Focused on performance, simplicity,
            and code that lasts.
          </p>
          <div className="hero-cta">
            <a href="#projects" className="btn-primary">View Projects</a>
            <a href="#contact" className="btn-ghost">Get in Touch →</a>
          </div>
          <div className="hero-scroll-hint">
            <div className="scroll-line" />
            <span className="scroll-hint-text">Scroll to explore</span>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills">
          <FadeIn>
            <p className="section-label">Skills & Stack</p>
          </FadeIn>
          <FadeIn delay={100}>
            <div className="skills-grid">
              {skills.map((cat) => (
                <div className="skill-category" key={cat.category}>
                  <p className="skill-category-title">{cat.category}</p>
                  <div className="skill-tags">
                    {cat.items.map((s) => (
                      <span className="skill-tag" key={s}>{s}</span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>
        </section>

        {/* PROJECTS */}
        <section id="projects">
          <FadeIn>
            <p className="section-label">Selected Projects</p>
          </FadeIn>
          <div className="projects-list">
            {projects.map((p, i) => (
              <FadeIn key={p.name} delay={i * 80}>
                <a className="project-item" href={p.url}>
                  <div className="project-left">
                    <p className="project-num">0{i + 1}</p>
                    <h3 className="project-name">{p.name}</h3>
                    <p className="project-desc">{p.desc}</p>
                    <div className="project-stack">
                      {p.stack.map((t) => <span key={t}>{t}</span>)}
                    </div>
                  </div>
                  <div className="project-right">
                    <span className="project-arrow">↗</span>
                  </div>
                </a>
              </FadeIn>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact">
          <FadeIn>
            <p className="section-label">Contact</p>
          </FadeIn>
          <div className="contact-block">
            <FadeIn delay={80}>
              <h2 className="contact-headline">
                Let's build<br />
                something <em>together.</em>
              </h2>
            </FadeIn>
            <FadeIn delay={160}>
              <div className="contact-links">
                <a href="mailto:contact@fathirahmad.com" className="contact-link">
                  <span>contact@fathirahmad.com</span>
                  <span>→</span>
                </a>
                <a href="https://github.com/Vyxsus" target="_blank" rel="noopener noreferrer" className="contact-link">
                  <span>GitHub</span>
                  <span>↗</span>
                </a>
                <a href="https://www.linkedin.com/in/fathir-ahmad-108735250/" target="_blank" rel="noopener noreferrer" className="contact-link">
                  <span>LinkedIn</span>
                  <span>↗</span>
                </a>
              </div>
            </FadeIn>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="footer">
          <span>© 2026 Fathir Ahmad Nurpadli</span>
          <span>Designed & Built by Hand</span>
        </footer>

      </main>
    </>
  );
}
