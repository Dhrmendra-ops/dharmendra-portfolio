import { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight, MoveUpRight } from 'lucide-react';
import { PORTFOLIO_CONTENT, PortfolioProject } from '../../data/portfolioContent';
import { ProjectVisual } from './ProjectVisual';
import { IceOnFireSite } from '../ice-on-fire/IceOnFireSite';

interface CaseStudyPageProps {
  project: PortfolioProject;
  nextProject: PortfolioProject;
  onBack: (source: HTMLElement) => void;
  onNext: (project: PortfolioProject, source: HTMLElement) => void;
}

export function CaseStudyPage({
  project,
  nextProject,
  onBack,
  onNext,
}: CaseStudyPageProps) {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const [experienceOpen, setExperienceOpen] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    titleRef.current?.focus({ preventScroll: true });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !document.querySelector('[role="dialog"][aria-modal="true"]')) {
        onBack(document.querySelector<HTMLElement>('.case-study-art') ?? document.body);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [project.id, onBack]);

  return (
    <main className="case-study-page">
      <header className="case-study-header">
        <button
          className="case-back-button"
          type="button"
          onClick={(event) => onBack(event.currentTarget)}
        >
          <ArrowLeft size={17} /> Back to portfolio
        </button>
        <span className="case-study-index">{project.category} <span>·</span> {project.year}</span>
      </header>

      <section className="case-hero" id="case-work">
        <div className="case-hero-copy">
          <span className="section-eyebrow">{project.category} / {project.year}</span>
          <h1 ref={titleRef} tabIndex={-1}>{project.title}<span>.</span></h1>
          <p>{project.summary}</p>
          <span className={`status-badge status-badge--${project.status.toLowerCase().replace(' ', '-')}`}>
            <i /> {project.status}
          </span>
        </div>
        <div className="case-study-art">
          <ProjectVisual project={project} large />
        </div>
      </section>

      <section className="case-overview" aria-label="Project overview">
        <div><span>MY ROLE</span><strong>{project.role}</strong></div>
        <div><span>TOOLS</span><strong>{project.tools.join(' · ')}</strong></div>
        <div><span>TIMELINE</span><strong>{project.timeline}</strong></div>
      </section>

      <section className="case-story-grid" id="case-about">
        <div className="case-section-heading">
          <span className="section-eyebrow">01 / THE CHALLENGE</span>
          <h2>Start with<br />the why.</h2>
        </div>
        <div className="case-story-copy">
          <h3>The problem</h3>
          <p>{project.problem}</p>
          <div className="case-service-list">
            {project.services.map((service) => <span key={service}>{service}</span>)}
          </div>
        </div>
      </section>

      <section className="case-process">
        <div className="case-section-heading">
          <span className="section-eyebrow">02 / THE PROCESS</span>
          <h2>Make it<br />make sense.</h2>
        </div>
        <div className="process-list">
          {project.process.map((step, index) => (
            <article className="process-step" key={step}>
              <span>0{index + 1}</span>
              <p>{step}</p>
              <MoveUpRight size={17} aria-hidden="true" />
            </article>
          ))}
        </div>
      </section>

      <section className="case-final">
        <div className="case-final-heading">
          <div>
            <span className="section-eyebrow">03 / THE FINAL DESIGN</span>
            <h2>A considered<br />point of view.</h2>
          </div>
          <p>{project.finalDesign}</p>
        </div>
        <div className="case-final-art">
          <ProjectVisual project={project} large />
        </div>
      </section>

      <section className="case-outcome">
        <span className="section-eyebrow">04 / THE OUTCOME</span>
        <p>{project.outcome}</p>
      </section>

      {project.id === 'ice-on-fire' && (
        <section className="case-live-experience" aria-label="Ice on Fire website experience">
          {!experienceOpen ? (
            <div className="case-live-experience__intro">
              <span className="section-eyebrow">05 / EXPLORE THE EXPERIENCE</span>
              <h2>Step inside<br />Ice on Fire.</h2>
              <p>Explore the responsive restaurant concept, from the signature menu and campaign wall to the interactive craft display and reservation flow.</p>
              <button type="button" onClick={() => setExperienceOpen(true)}>
                Open the full experience <ArrowUpRight size={16} />
              </button>
            </div>
          ) : (
            <IceOnFireSite embedded />
          )}
        </section>
      )}

      <button
        className="next-project-card"
        type="button"
        onClick={(event) => onNext(nextProject, event.currentTarget)}
      >
        <span><span className="section-eyebrow">UP NEXT</span><strong>{nextProject.title}</strong></span>
        <span className="next-project-arrow"><ArrowUpRight size={24} /></span>
      </button>

      <footer className="case-study-footer" id="case-contact">
        <span>© {new Date().getFullYear()} Dharmendra</span>
        <a href={`mailto:${PORTFOLIO_CONTENT.email}`}>Let’s make something good <ArrowUpRight size={14} /></a>
      </footer>
    </main>
  );
}
