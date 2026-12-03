import React from 'react';
import './Projects.css';
import translations from '../translations';

export default function Projects({ language }) {
  const content = translations[language].projects;

  return (
    <section id="projects">
      <div className="projects-container">

        {/* HEADER */}
        <header className="projects-header">
          <h2>{content.title}</h2>
          <p>
            {content.introduction}
          </p>
        </header>

        {/* GRID */}
        <div className="projects-grid">

          {/* PROYECTO A */}
          <article className="project-card">
            <div className="project-header">
              <div className="project-icon">
                <svg width="22" height="22" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" />
                </svg>
              </div>
              <div>
                <h3>LifeOS</h3>
                <span>{content.lifeOs.subtitle}</span>
              </div>
            </div>

            <p className="project-description">
              {content.lifeOs.description}
            </p>

            <div className="project-tags">
              {content.lifeOs.tags.map(tag => <span className="project-tag" key={tag}>{tag}</span>)}
            </div>

            <a
              href="https://github.com/joseone1221-beep/Plataforma-LifeOS"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              {content.codeLink}
            </a>
          </article>

          {/* PROYECTO B */}
          <article className="project-card">
            <div className="project-header">
              <div className="project-icon">
                <svg width="22" height="22" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M2 5a2 2 0 012-2h8a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5z" />
                </svg>
              </div>
              <div>
                <h3>{content.dgt.title}</h3>
                <span>{content.dgt.subtitle}</span>
              </div>
            </div>

            <p className="project-description">
              {content.dgt.description}
            </p>

            <div className="project-tags">
              {content.dgt.tags.map(tag => <span className="project-tag" key={tag}>{tag}</span>)}
            </div>

            <a
              href="https://github.com/joseone1221-beep/Plataforma-Web-Entidad"
              target="_blank"
              rel="noopener noreferrer"
              className="project-link"
            >
              {content.codeLink}
            </a>
          </article>

        </div>

        {/* CTA */}
        <div className="projects-cta">
          <h3>{content.moreTitle}</h3>
          <p>
            {content.moreDescription}
          </p>

          <a
            href="https://github.com/joseone1221-beep"
            target="_blank"
            rel="noopener noreferrer"
            className="project-link"
          >
            {content.profileLink}
          </a>
        </div>

      </div>
    </section>
  );
}
