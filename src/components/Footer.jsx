import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Ankitha M</h3>
            <p>Software Developer & Frontend Specialist</p>
            <p>Passionate about creating innovative web solutions and user experiences.</p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#about">About</a></li>
              <li><a href="#skills">Skills</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#education">Education</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Connect</h4>
            <div className="footer-social">
              <a 
                href="https://www.linkedin.com/in/ankitha-m-9a75262a3?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base_contact_details%3Bti1z%2B884S%2Fq3I1am%2F4E4%2Fg%3D%3D" 
                target="_blank" 
                rel="noopener noreferrer"
                className="footer-social-link"
              >
                LinkedIn
              </a>
              <a 
                href="https://github.com/Mankitha1910" 
                target="_blank" 
                rel="noopener noreferrer"
                className="footer-social-link"
              >
                GitHub
              </a>
              <a 
                href="mailto:your.email@example.com"
                className="footer-social-link"
              >
                Email
              </a>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Technologies</h4>
            <div className="footer-tech">
              <span>React</span>
              <span>JavaScript</span>
              <span>HTML5</span>
              <span>CSS3</span>
              <span>Vite</span>
              <span>Git</span>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="footer-copyright">
            <p>&copy; {currentYear} Ankitha M. All rights reserved.</p>
          </div>
          
          <div className="footer-actions">
            <button 
              className="back-to-top"
              onClick={scrollToTop}
              aria-label="Back to top"
            >
              ⬆️ Back to Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;