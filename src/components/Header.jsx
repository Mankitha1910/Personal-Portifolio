import React, { useState } from 'react';
import '../styles/Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
      });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="header">
      <nav className="nav">
        <div className="nav-brand">
          <h2>Ankitha M</h2>
        </div>
        
        <button 
          className={`nav-toggle ${isMenuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
          <li className="nav-item">
            <a href="#about" onClick={() => scrollToSection('about')}>About</a>
          </li>
          <li className="nav-item">
            <a href="#skills" onClick={() => scrollToSection('skills')}>Skills</a>
          </li>
          <li className="nav-item">
            <a href="#projects" onClick={() => scrollToSection('projects')}>Projects</a>
          </li>
          <li className="nav-item">
            <a href="#education" onClick={() => scrollToSection('education')}>Education</a>
          </li>
          <li className="nav-item">
            <a href="#certifications" onClick={() => scrollToSection('certifications')}>Certifications</a>
          </li>
          <li className="nav-item">
            <a href="#internships" onClick={() => scrollToSection('internships')}>Internships</a>
          </li>
          <li className="nav-item">
            <a href="#achievements" onClick={() => scrollToSection('achievements')}>Achievements</a>
          </li>
          <li className="nav-item">
            <a href="#resume" onClick={() => scrollToSection('resume')}>Resume</a>
          </li>
          <li className="nav-item">
            <a href="#contact" onClick={() => scrollToSection('contact')}>Contact</a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;