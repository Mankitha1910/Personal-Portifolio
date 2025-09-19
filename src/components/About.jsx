import React from 'react';
import '../styles/About.css';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-image">
            <div className="image-placeholder">
              <span>Your Photo</span>
            </div>
          </div>
          <div className="about-text">
            <h3>Hello, I'm Ankitha M</h3>
            <p>
              I am a passionate software developer with expertise in modern web technologies. 
              I enjoy creating user-friendly applications and solving complex problems through 
              innovative solutions.
            </p>
            <p>
              Currently focused on full-stack development using React, JavaScript, and various 
              backend technologies. I'm always eager to learn new technologies and take on 
              challenging projects that push my boundaries.
            </p>
            <p>
              When I'm not coding, I enjoy exploring new technologies, contributing to open-source 
              projects, and sharing knowledge with the developer community.
            </p>
            <div className="about-highlights">
              <div className="highlight">
                <h4>Frontend Development</h4>
                <p>Creating responsive and interactive user interfaces</p>
              </div>
              <div className="highlight">
                <h4>Problem Solving</h4>
                <p>Analytical thinking and creative solutions</p>
              </div>
              <div className="highlight">
                <h4>Continuous Learning</h4>
                <p>Always exploring new technologies and best practices</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;