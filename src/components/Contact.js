import React from 'react';
import './Contact.css';
import { FaDownload } from "react-icons/fa";
import translations from '../translations';

export default function Contact({ language }) {
  const content = translations[language].contact;

  return (
    <section id="contact">
      <div className="contact-container">

        {/* HEADER */}
        <header className="contact-header">
          <h2>{content.title}</h2>
          <p>{content.introduction}</p>
        </header>

        {/* GRID */}
        <div className="contact-grid">

          {/* TARJETA INFO */}
          <div className="contact-card card-info">
            <h3>{content.informationTitle}</h3>
            <p>
              {content.information}
            </p>

            <div className="contact-item">
              <h4>{content.emailLabel}</h4>
              <a href="mailto:joseone1221@gmail.com">
                joseone1221@gmail.com
              </a>
            </div>

            <div className="contact-item">
              <h4>{content.phoneLabel}</h4>
              <a
                href="https://wa.me/5355957891"
                target="_blank"
                rel="noopener noreferrer"
              >
                📱 {content.whatsappLink}
              </a>
            </div>

            <div className="contact-item">
              <h4>{content.networksTitle}</h4>
              <a
                href="https://github.com/joseone1221-beep"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub /
              </a>
              <a
                href="https://linkedin.com/in/jos%C3%A9-ra%C3%BAl-miranda-62ab223a9"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
            </div>

            {/* BOTÓN PDF */}
            <div className="pdf-section">
              <a
                href={`${process.env.PUBLIC_URL}/docs/José_Raúl_Miranda_CV.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                className="pdf-link"
              >
                <FaDownload />
                <div>
                  <small>{content.cvLink}</small>
                </div>
              </a>
            </div>
          </div>

          {/* TARJETA TRABAJEMOS JUNTOS */}
          <div className="contact-card card-together">
            <h3>{content.togetherTitle}</h3>
            <p>
              {content.together}
            </p>
            <ul>
              {content.contributions.map(item => <li key={item}>• {item}</li>)}
            </ul>
            <a
              href="mailto:joseone1221@gmail.com"
              className="contact-button"
            >
              {content.sendMessage}
            </a>
          </div>

          {/* TARJETA DISPONIBILIDAD */}
          <div className="contact-card card-availability">
            <h3>{content.availabilityTitle}</h3>
            <p>
              {content.availability}
            </p>
            <p className="small">
              {content.hours}
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
