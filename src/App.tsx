import { useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Dribbble,
  Instagram,
  Linkedin,
  Mail,
  Moon,
  Sun,
} from 'lucide-react';
import { CaseModal } from './components/ui/CaseModal';
import { CaseFileProject, CASE_FILES } from './data/portfolioData';
import { useReducedMotion } from './hooks/useReducedMotion';

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: CaseFileProject;
  index: number;
  onSelect: (project: CaseFileProject) => void;
}) {
  return (
    <button
      type="button"
      className={`project-card project-card-${index + 1} card`}
      onClick={() => onSelect(project)}
      aria-label={`View project: ${project.title}`}
    >
      <img src={project.coverImage} alt="" loading={index > 1 ? 'lazy' : 'eager'} />
      <span className="project-status">
        <span className={`status-dot ${project.stamp === 'SOLVED' ? 'status-dot-green' : ''}`} />
        {project.stamp === 'SOLVED' ? 'Selected work' : 'Featured project'}
      </span>
      <span className="project-copy">
        <span className="project-category">{project.category} · {project.year}</span>
        <span className="project-title">{project.title}</span>
        <span className="project-summary">{project.charge}</span>
      </span>
      <span className="project-arrow" aria-hidden="true">
        <ArrowUpRight size={18} />
      </span>
    </button>
  );
}

export function App() {
  const reducedMotion = useReducedMotion();
  const [darkMode, setDarkMode] = useState(false);
  const [selectedCase, setSelectedCase] = useState<CaseFileProject | null>(null);

  return (
    <div className={`portfolio-page ${darkMode ? 'theme-dark' : ''}`}>
      <header className="site-header">
        <a className="brand-mark" href="#home" aria-label="Dharmendra, home">
          <span className="brand-symbol">d.</span>
          <span className="brand-name">DHARMENDRA <span>DESIGNER &amp; ART DIRECTOR</span></span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#work">Work <span>06</span></a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="availability-pill" href="mailto:hello@dharmendra.design">
          <span className="status-dot status-dot-green" />
          Available for projects
        </a>
      </header>

      <main id="home">
        <section className="portfolio-grid" id="work" aria-label="Portfolio overview">
          <article className="about-card card" id="about">
            <div className="card-kicker">A little about me</div>
            <img className="portrait" src="/assets/dharmendra.jpg" alt="Dharmendra" />
            <p>Independent designer making thoughtful things for people and brands.</p>
            <a className="text-link" href="#contact">Get to know me <ArrowUpRight size={15} /></a>
          </article>

          <article className="location-card card">
            <span className="location-label">CURRENTLY BASED IN</span>
            <div className="location-cities">
              <span>IN</span>
              <span className="route-line" aria-hidden="true">✳</span>
              <span>Worldwide</span>
            </div>
            <p>India <span>·</span> Working everywhere</p>
          </article>

          <article className="theme-card card">
            <div>
              <span className="card-kicker">Make yourself at home</span>
              <h2>{darkMode ? 'Night mode' : 'Day mode'}</h2>
            </div>
            <button
              type="button"
              className="theme-toggle"
              onClick={() => setDarkMode((enabled) => !enabled)}
              aria-label={`Switch to ${darkMode ? 'light' : 'dark'} mode`}
              aria-pressed={darkMode}
            >
              <span className={!darkMode ? 'toggle-active' : ''}><Sun size={16} /></span>
              <span className={darkMode ? 'toggle-active' : ''}><Moon size={16} /></span>
            </button>
          </article>

          <ProjectCard project={CASE_FILES[0]} index={0} onSelect={setSelectedCase} />

          <article className="intro-card">
            <span className="intro-icon" aria-hidden="true"><BriefcaseBusiness size={19} /></span>
            <p className="eyebrow">Graphic designer · Station, India</p>
            <h1>Hi, I’m Dharmendra.<br />I make ideas <span>feel real.</span></h1>
            <p className="intro-description">
              I bring brands, digital products, and stories to life through considered design and a little bit of curiosity.
            </p>
            <a href="#work" className="primary-link">Explore selected work <ArrowDownRight size={17} /></a>
            <div className="intro-footnote">
              <span>Brand identity</span><span>Digital design</span><span>Art direction</span>
            </div>
          </article>

          <ProjectCard project={CASE_FILES[1]} index={1} onSelect={setSelectedCase} />

          <article className="note-card card">
            <span className="note-symbol">✳</span>
            <p>Good design should be clear, useful, and just a little unexpected.</p>
            <span className="note-signature">A NOTE TO SELF — 2026</span>
          </article>

          <ProjectCard project={CASE_FILES[2]} index={2} onSelect={setSelectedCase} />
          <ProjectCard project={CASE_FILES[3]} index={3} onSelect={setSelectedCase} />

          <article className="experience-card card">
            <span className="card-kicker">WHAT I BRING</span>
            <h2>Big-picture thinking.<br />Care in the details.</h2>
            <div className="skill-list">
              <span>Visual identity</span><span>UI / UX</span><span>Editorial</span><span>Illustration</span>
            </div>
          </article>

          <ProjectCard project={CASE_FILES[4]} index={4} onSelect={setSelectedCase} />
          <ProjectCard project={CASE_FILES[5]} index={5} onSelect={setSelectedCase} />

          <article className="contact-card card" id="contact">
            <span className="card-kicker">HAVE SOMETHING IN MIND?</span>
            <h2>Let’s make<br />something matter.</h2>
            <a className="contact-email" href="mailto:hello@dharmendra.design">
              <Mail size={17} /> hello@dharmendra.design <ArrowUpRight size={16} />
            </a>
            <div className="social-links">
              <a href="https://instagram.com" aria-label="Instagram" target="_blank" rel="noreferrer"><Instagram size={17} /></a>
              <a href="https://linkedin.com" aria-label="LinkedIn" target="_blank" rel="noreferrer"><Linkedin size={17} /></a>
              <a href="https://behance.net" aria-label="Behance" target="_blank" rel="noreferrer"><Dribbble size={17} /></a>
              <a href="/assets/Dharmendra-CV-2026.pdf" download="Dharmendra-CV-2026.pdf" className="cv-link">Download CV <ArrowUpRight size={14} /></a>
            </div>
          </article>
        </section>
      </main>

      <footer className="site-footer">
        <span>© 2026 Dharmendra</span>
        <span>Independent designer · India</span>
        <a href="#home">Back to top ↑</a>
      </footer>

      <CaseModal
        project={selectedCase}
        reducedMotion={reducedMotion}
        onClose={() => setSelectedCase(null)}
      />
    </div>
  );
}

export default App;
