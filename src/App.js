import React, { useEffect, useState } from 'react';
import { FaGlobe } from 'react-icons/fa';
import './App.css';
import Home from './components/Home';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import translations from './translations';

function App() {
  const [section, setSection] = useState('home');
  const [language, setLanguage] = useState('es');
  const content = translations[language];

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = content.documentTitle;
  }, [content.documentTitle, language]);

  const handleSectionChange = (newSection) => {
    setSection(newSection);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderSection = () => {
    switch (section) {
      case 'home': return <Home handleSectionChange={handleSectionChange} language={language} />;
      case 'about': return <About language={language} />;
      case 'projects': return <Projects language={language} />;
      case 'contact': return <Contact language={language} />;
      default: return <Home handleSectionChange={handleSectionChange} language={language} />;
    }
  };

  const navItems = [
    { id: 'home', label: content.navigation.home, icon: 'home-outline' },
    { id: 'about', label: content.navigation.about, icon: 'person-outline' },
    { id: 'projects', label: content.navigation.projects, icon: 'folder-outline' },
    { id: 'contact', label: content.navigation.contact, icon: 'mail-outline' }
  ];

  return (
    <div className="App">

      {/* ANIMACIÓN FLOTANTE */}
      <ul className="circles">
        {Array.from({ length: 15 }).map((_, i) => (
          <li key={i} style={{
            left: `${Math.random() * 100}%`,
            width: `${Math.random() * 50 + 20}px`,
            height: `${Math.random() * 50 + 20}px`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${Math.random() * 8 + 8}s`,
            background: `rgba(116, 148, 236, ${0.3 + Math.random() * 0.3})`
          }}></li>
        ))}
      </ul>

      {/* NAVEGACIÓN */}
      <div className="navigation">
        <ul>
          {navItems.map(item => (
            <li key={item.id} className={`list ${section === item.id ? 'active' : ''}`}>
              {/* Aquí usamos href="#!" para evitar el warning */}
              <a href="#!" onClick={() => handleSectionChange(item.id)}>
                <span className="icon">
                  <ion-icon name={item.icon}></ion-icon>
                </span>
                <span className="text">{item.label}</span>
              </a>
            </li>
          ))}
          <div className="indicator"></div>
        </ul>
      </div>

      <button
        className="language-toggle"
        type="button"
        onClick={() => setLanguage(current => current === 'es' ? 'en' : 'es')}
        aria-label={content.languageButtonLabel}
        aria-pressed={language === 'en'}
        title={content.languageButtonLabel}
      >
        <FaGlobe aria-hidden="true" focusable="false" />
        <span>{content.languageButton}</span>
      </button>

      {/* CONTENIDO */}
      <main className="main-layout">
        {renderSection()}
      </main>
    </div>
  );
}

export default App;
