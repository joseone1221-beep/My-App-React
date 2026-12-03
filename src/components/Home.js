import React, { useState } from 'react';
import './Home.css';
import translations from '../translations';

export default function Home({ handleSectionChange, language }) {
  const [focused, setFocused] = useState(null);
  const content = translations[language].home;

  return (
    <>
      {/* OVERLAY */}
      <div className={`overlay ${focused ? 'active' : ''}`}></div>

      <main className={`home-layout ${focused ? 'focused' : ''}`}>

        {/* TARJETA PRINCIPAL */}
        <article
          className={`home-card ${focused === 'main' ? 'focused' : ''}`}
          onMouseEnter={() => setFocused('main')}
          onMouseLeave={() => setFocused(null)}
        >
          <header className="home-header">
            <h1 className="home-title">José Raúl Miranda</h1>
            <p className="home-subtitle">
              {content.role}
            </p>
            <p className="home-description">
              {content.description}
            </p>
          </header>

          <section className="home-section">
            <h2 className="home-section-title">{content.profileTitle}</h2>
            <p className="home-text">
              {content.profile}
            </p>
          </section>

          <section className="home-section">
            <h3 className="home-section-title">{content.technologiesTitle}</h3>
            <ul className="home-tech-list">
              {content.technologies.map(item => <li key={item}>{item}</li>)}
            </ul>
          </section>

          <footer className="home-cta">
            <div className="home-actions">
              <button
                className="custom-btn"
                onClick={() => handleSectionChange('projects')}
              >
                {content.projectsButton}
              </button>
              <button
                className="custom-btn"
                onClick={() => handleSectionChange('about')}
              >
                {content.aboutButton}
              </button>
            </div>
          </footer>
        </article>

        {/* COLUMNA DERECHA */}
        <aside className="home-side">

          {/* TARJETA ESTADÍSTICAS */}
          <div
            className={`side-card stats-card ${focused === 'stats' ? 'focused' : ''}`}
            onMouseEnter={() => setFocused('stats')}
            onMouseLeave={() => setFocused(null)}
          >
            <h3 className="side-title">{content.statisticsTitle}</h3>
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7494ec" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M3 7h18M3 12h18M3 17h18"></path>
                  </svg>
                </div>
                <span className="stat-number">6</span>
                <span className="stat-label">{content.projectsCount}</span>
              </div>

              <div className="stat-card">
                <div className="stat-icon">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7494ec" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 14"></polyline>
                  </svg>
                </div>
                <span className="stat-number">2–3</span>
                <span className="stat-label">{content.experience}</span>
              </div>
            </div>
          </div>

          {/* TARJETA SKILLS */}
          <div
            className={`side-card skills-card ${focused === 'skills' ? 'focused' : ''}`}
            onMouseEnter={() => setFocused('skills')}
            onMouseLeave={() => setFocused(null)}
          >
            <h3 className="side-title">{content.strengthsTitle}</h3>
            <ul className="skills-list">
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="#7494ec" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2l2 7h7l-5.5 4 2 7-5.5-4-5.5 4 2-7L3 9h7z"/>
                </svg>
                {content.strengths[0]}
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="#7494ec" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="12" y1="6" x2="12" y2="12"/>
                  <line x1="12" y1="12" x2="16" y2="14"/>
                </svg>
                {content.strengths[1]}
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="#7494ec" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 12h18"/>
                </svg>
                {content.strengths[2]}
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="#7494ec" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16v16H4z"/>
                </svg>
                {content.strengths[3]}
              </li>
              <li>
                <svg viewBox="0 0 24 24" fill="none" stroke="#7494ec" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2l2 7h7l-5.5 4 2 7-5.5-4-5.5 4 2-7L3 9h7z"/>
                </svg>
                {content.strengths[4]}
              </li>
            </ul>
          </div>

        </aside>

      </main>
    </>
  );
}
