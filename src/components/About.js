import React, { useState } from 'react';
import './Home.css';
import translations from '../translations';

export default function About({ language }) {
  const [focused, setFocused] = useState(null);
  const content = translations[language].about;

  return (
    <>
      <main id="about" className={`home-layout ${focused ? 'focused' : ''}`}>

        {/* TARJETA PRINCIPAL */}
        <article
          className={`home-card ${focused === 'main' ? 'focused' : ''}`}
          onMouseEnter={() => setFocused('main')}
          onMouseLeave={() => setFocused(null)}
        >
          <h1 className="home-title">{content.title}</h1>
          <p className="home-subtitle">
            {content.subtitle}
          </p>

          <section className="home-section">
            <h2 className="home-section-title">{content.storyTitle}</h2>
            <p className="home-text">
              {content.story[0]}
            </p>
            <p className="home-text">
              {content.story[1]}
            </p>
          </section>

          <section className="home-section">
            <h3 className="home-section-title">{content.technicalExperienceTitle}</h3>
            <ul className="home-tech-list">
              {content.technicalExperience.map(item => <li key={item}>{item}</li>)}
            </ul>
          </section>
        </article>

        {/* COLUMNA DERECHA */}
        <aside className="home-side">

          <div
            className={`side-card ${focused === 'values' ? 'focused' : ''}`}
            onMouseEnter={() => setFocused('values')}
            onMouseLeave={() => setFocused(null)}
          >
            <h3 className="side-title">{content.strengthsTitle}</h3>
            <ul className="skills-list">
              {content.strengths.map(item => <li key={item}>{item}</li>)}
            </ul>
          </div>

          <div
            className={`side-card ${focused === 'skills' ? 'focused' : ''}`}
            onMouseEnter={() => setFocused('skills')}
            onMouseLeave={() => setFocused(null)}
          >
            <h3 className="side-title">{content.technicalSkillsTitle}</h3>
            <ul className="skills-list">
              {content.technicalSkills.map(item => <li key={item}>{item}</li>)}
            </ul>
          </div>

        </aside>
      </main>
    </>
  );
}
