import React from 'react';
import '../styles/Certifications.css';

const Certifications = () => {
  const certifications = [
    {
      title: "React Development Certification",
      issuer: "freeCodeCamp",
      date: "2024",
      description: "Comprehensive certification covering React fundamentals, hooks, state management, and modern development practices.",
      credentialUrl: "#",
      skills: ["React", "JavaScript", "Frontend Development"]
    },
    {
      title: "JavaScript Algorithms and Data Structures",
      issuer: "freeCodeCamp",
      date: "2023",
      description: "Advanced JavaScript certification focusing on ES6+, functional programming, and data structure implementations.",
      credentialUrl: "#",
      skills: ["JavaScript", "Algorithms", "Data Structures"]
    },
    {
      title: "Responsive Web Design",
      issuer: "freeCodeCamp",
      date: "2023",
      description: "Certification in creating responsive websites using HTML5, CSS3, Flexbox, and CSS Grid.",
      credentialUrl: "#",
      skills: ["HTML5", "CSS3", "Responsive Design"]
    }
  ];

  const trainings = [
    {
      title: "Full Stack Web Development Bootcamp",
      provider: "Coding Institute",
      duration: "6 months",
      date: "2023",
      description: "Intensive training program covering MERN stack development, version control, and project management.",
      skills: ["MongoDB", "Express.js", "React", "Node.js", "Git"]
    },
    {
      title: "Advanced JavaScript Workshop",
      provider: "Tech Academy",
      duration: "2 weeks",
      date: "2024",
      description: "Workshop focusing on advanced JavaScript concepts, async programming, and modern frameworks.",
      skills: ["JavaScript", "Async/Await", "Promises", "ES6+"]
    }
  ];

  return (
    <section id="certifications" className="certifications">
      <div className="container">
        <h2 className="section-title">Certifications & Training</h2>
        <p className="section-subtitle">Professional certifications and training programs I've completed</p>
        
        <div className="certifications-content">
          <div className="certifications-section">
            <h3 className="subsection-title">Certifications</h3>
            <div className="certifications-grid">
              {certifications.map((cert, index) => (
                <div key={index} className="certification-card">
                  <div className="certification-header">
                    <h4 className="certification-title">{cert.title}</h4>
                    <span className="certification-date">{cert.date}</span>
                  </div>
                  
                  <div className="certification-details">
                    <p className="certification-issuer"><strong>Issuer:</strong> {cert.issuer}</p>
                    <p className="certification-description">{cert.description}</p>
                    
                    <div className="certification-skills">
                      {cert.skills.map((skill, skillIndex) => (
                        <span key={skillIndex} className="skill-badge">{skill}</span>
                      ))}
                    </div>
                    
                    {cert.credentialUrl !== "#" && (
                      <a 
                        href={cert.credentialUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="credential-link"
                      >
                        View Credential
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          <div className="trainings-section">
            <h3 className="subsection-title">Training Programs</h3>
            <div className="trainings-grid">
              {trainings.map((training, index) => (
                <div key={index} className="training-card">
                  <div className="training-header">
                    <h4 className="training-title">{training.title}</h4>
                    <div className="training-meta">
                      <span className="training-duration">{training.duration}</span>
                      <span className="training-date">{training.date}</span>
                    </div>
                  </div>
                  
                  <div className="training-details">
                    <p className="training-provider"><strong>Provider:</strong> {training.provider}</p>
                    <p className="training-description">{training.description}</p>
                    
                    <div className="training-skills">
                      {training.skills.map((skill, skillIndex) => (
                        <span key={skillIndex} className="skill-badge">{skill}</span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="certifications-note">
          <p><strong>Note:</strong> Please update with your actual certifications and training programs, including valid credential URLs.</p>
        </div>
      </div>
    </section>
  );
};

export default Certifications;