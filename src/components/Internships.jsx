import React from 'react';
import '../styles/Internships.css';

const Internships = () => {
  const internships = [
    {
      title: "Frontend Developer Intern",
      company: "Tech Solutions Inc.",
      duration: "June 2024 - August 2024",
      location: "Remote",
      description: "Worked on developing responsive web applications using React and modern CSS frameworks. Collaborated with senior developers on client projects and participated in code reviews.",
      responsibilities: [
        "Developed responsive user interfaces using React and CSS3",
        "Implemented API integrations for data fetching and display",
        "Participated in daily stand-ups and sprint planning meetings",
        "Contributed to code reviews and maintained coding standards",
        "Collaborated with UI/UX team to implement design mockups"
      ],
      technologies: ["React", "JavaScript", "CSS3", "Git", "REST APIs"],
      achievements: [
        "Successfully delivered 3 client projects within deadline",
        "Improved page load time by 20% through code optimization",
        "Received positive feedback for code quality and teamwork"
      ]
    },
    {
      title: "Web Development Intern",
      company: "Digital Agency Pro",
      duration: "January 2024 - March 2024",
      location: "Bangalore, India",
      description: "Gained hands-on experience in full-stack web development. Worked on building e-commerce websites and content management systems for small businesses.",
      responsibilities: [
        "Built responsive websites using HTML5, CSS3, and JavaScript",
        "Developed interactive features for e-commerce platforms",
        "Tested applications across different browsers and devices",
        "Assisted in database design and implementation",
        "Documented code and created user manuals"
      ],
      technologies: ["HTML5", "CSS3", "JavaScript", "PHP", "MySQL", "WordPress"],
      achievements: [
        "Built 5+ websites for small business clients",
        "Learned agile development methodology",
        "Gained experience in client communication and requirements gathering"
      ]
    }
  ];

  return (
    <section id="internships" className="internships">
      <div className="container">
        <h2 className="section-title">Internships</h2>
        <p className="section-subtitle">My professional experience and hands-on learning opportunities</p>
        
        <div className="internships-timeline">
          {internships.map((internship, index) => (
            <div key={index} className="internship-item">
              <div className="internship-marker">
                <div className="marker-dot"></div>
                {index < internships.length - 1 && <div className="marker-line"></div>}
              </div>
              
              <div className="internship-content">
                <div className="internship-header">
                  <h3 className="internship-title">{internship.title}</h3>
                  <div className="internship-meta">
                    <span className="internship-company">{internship.company}</span>
                    <span className="internship-location">{internship.location}</span>
                    <span className="internship-duration">{internship.duration}</span>
                  </div>
                </div>
                
                <div className="internship-details">
                  <p className="internship-description">{internship.description}</p>
                  
                  <div className="internship-section">
                    <h4>Key Responsibilities:</h4>
                    <ul className="responsibilities-list">
                      {internship.responsibilities.map((responsibility, respIndex) => (
                        <li key={respIndex}>{responsibility}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="internship-section">
                    <h4>Technologies Used:</h4>
                    <div className="technologies-tags">
                      {internship.technologies.map((tech, techIndex) => (
                        <span key={techIndex} className="tech-tag">{tech}</span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="internship-section">
                    <h4>Key Achievements:</h4>
                    <ul className="achievements-list">
                      {internship.achievements.map((achievement, achieveIndex) => (
                        <li key={achieveIndex}>{achievement}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="internships-note">
          <p><strong>Note:</strong> Please update with your actual internship experiences, company names, and specific achievements.</p>
        </div>
      </div>
    </section>
  );
};

export default Internships;