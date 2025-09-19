import React from 'react';
import '../styles/Resume.css';

const Resume = () => {
  const handleDownloadResume = () => {
    // Create a simple resume download (you should replace this with your actual resume file)
    const link = document.createElement('a');
    link.href = '/resume.pdf'; // Place your resume.pdf in the public folder
    link.download = 'Ankitha_M_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleViewResume = () => {
    // Open resume in a new tab
    window.open('/resume.pdf', '_blank');
  };

  return (
    <section id="resume" className="resume">
      <div className="container">
        <h2 className="section-title">Resume / CV</h2>
        <p className="section-subtitle">Download or view my complete resume</p>
        
        <div className="resume-content">
          <div className="resume-preview">
            <div className="resume-document">
              <div className="resume-header">
                <h3>Ankitha M</h3>
                <p>Software Developer & Frontend Specialist</p>
              </div>
              
              <div className="resume-sections">
                <div className="resume-section">
                  <h4>Contact Information</h4>
                  <p>📧 your.email@example.com</p>
                  <p>📱 +91 XXXXX XXXXX</p>
                  <p>📍 Your City, State</p>
                  <p>🔗 LinkedIn: linkedin.com/in/ankitha-m</p>
                  <p>💻 GitHub: github.com/Mankitha1910</p>
                </div>
                
                <div className="resume-section">
                  <h4>Professional Summary</h4>
                  <p>Passionate software developer with expertise in frontend technologies including React, JavaScript, HTML5, and CSS3. Experience in building responsive web applications and collaborating in agile development environments.</p>
                </div>
                
                <div className="resume-section">
                  <h4>Key Skills</h4>
                  <div className="skills-summary">
                    <span>React</span>
                    <span>JavaScript</span>
                    <span>HTML5</span>
                    <span>CSS3</span>
                    <span>Git</span>
                    <span>Node.js</span>
                    <span>Responsive Design</span>
                    <span>API Integration</span>
                  </div>
                </div>
                
                <div className="resume-section">
                  <h4>Education</h4>
                  <p><strong>Bachelor of Technology in Computer Science</strong></p>
                  <p>University Name | 2020 - 2024 | CGPA: 8.5/10</p>
                </div>
                
                <div className="resume-section">
                  <h4>Experience</h4>
                  <p><strong>Frontend Developer Intern</strong></p>
                  <p>Tech Solutions Inc. | June 2024 - August 2024</p>
                  <ul>
                    <li>Developed responsive web applications using React</li>
                    <li>Collaborated with senior developers on client projects</li>
                    <li>Improved application performance by 20%</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
          
          <div className="resume-actions">
            <div className="resume-buttons">
              <button 
                className="resume-btn download-btn"
                onClick={handleDownloadResume}
              >
                📥 Download Resume
              </button>
              
              <button 
                className="resume-btn view-btn"
                onClick={handleViewResume}
              >
                👁️ View Full Resume
              </button>
            </div>
            
            <div className="resume-note">
              <p>💡 <strong>Note:</strong> To enable resume download/view functionality:</p>
              <ol>
                <li>Create your resume as a PDF file</li>
                <li>Name it "resume.pdf"</li>
                <li>Place it in the "public" folder of your project</li>
                <li>Update the contact information and details above</li>
              </ol>
            </div>
          </div>
        </div>
        
        <div className="resume-highlights">
          <h3>Why Choose Me?</h3>
          <div className="highlights-grid">
            <div className="highlight-item">
              <div className="highlight-icon">🚀</div>
              <h4>Fast Learner</h4>
              <p>Quick to adapt to new technologies and frameworks</p>
            </div>
            
            <div className="highlight-item">
              <div className="highlight-icon">💡</div>
              <h4>Problem Solver</h4>
              <p>Strong analytical skills and creative problem-solving approach</p>
            </div>
            
            <div className="highlight-item">
              <div className="highlight-icon">👥</div>
              <h4>Team Player</h4>
              <p>Excellent collaboration and communication skills</p>
            </div>
            
            <div className="highlight-item">
              <div className="highlight-icon">🎯</div>
              <h4>Detail Oriented</h4>
              <p>Attention to detail and commitment to quality code</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;