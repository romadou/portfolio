import { useState } from 'react'
import portrait from './assets/images/portrait.jpg'
import './App.css'

const skills = ['PYTHON', 'REACT.JS', '.NET', 'ANGULAR', 'AZURE']

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="portfolio">
      <header className="site-header">
        <a className="wordmark" href="#top" onClick={closeMenu}>
          ROCÍO MADOU
        </a>
        <nav className={`site-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
          <a className="active" href="#about" onClick={closeMenu}>
            About
          </a>
          <a href="#" onClick={closeMenu}>
            Projects
          </a>
          <a href="#" onClick={closeMenu}>
            Contact
          </a>
        </nav>
        <a className="resume-link" href="#">
          Resume
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </header>

      <div className="hero-background" aria-hidden="true">
        <div className="hero-grid" />
        <div className="hero-glow" />
        <div className="hero-scanline" />
      </div>

      <main id="top">
        <section className="hero-section" aria-labelledby="hero-title">
          <div className="hero-content">
            <div className="status-pill">
              <span className="status-dot" />
              <span>SYSTEM.STATUS = BUILDING</span>
            </div>
            <h1 id="hero-title">
              <span>Complex systems.</span>
              <span className="title-accent">Thoughtful solutions.</span>
            </h1>
            <div className="terminal-card">
              <p>&gt; Designing robust systems...</p>
              <p>&gt; Building full-stack applications...</p>
              <p>&gt; Leading Agile Delivery...</p>
              <strong>Senior Full-Stack Engineer_</strong>
            </div>
            <a className="primary-link" href="#about">
              A closer look <span aria-hidden="true">→</span>
            </a>
          </div>
        </section>

        <section className="about-section" id="about" aria-labelledby="about-title">
          <div className="portrait-column">
            <div className="portrait-frame">
              <img
                src={portrait}
                alt="Portrait of Rocío Madou"
              />
            </div>
          </div>
          <div className="about-copy">
            <p className="eyebrow">/// BEHIND THE WORK</p>
            <h2 id="about-title">
              Engineering reliable systems across the stack<span>.</span>
            </h2>
            <p className="biography">
              With a background in Computer Engineering and 6+ years of experience in software
              development, I build cloud-based applications that balance solid architecture with
              practical, user-focused design. My work spans backend services, frontend development,
              cloud infrastructure, and technical project coordination, with a focus on creating
              software that is clear, maintainable, and built to evolve. I approach each project as
              a whole system—understanding the technical foundations while keeping sight of the
              people and problems it is meant to serve.
            </p>
            <ul className="skill-list" aria-label="Technologies">
              {skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-mark" href="#top">
          RM.DEV
        </a>
        <p>© 2026 Rocío Madou Portfolio.</p>
        <div className="social-links">
          <a href="#">LinkedIn</a>
          <a href="#">GitHub</a>
        </div>
      </footer>
    </div>
  )
}

export default App
