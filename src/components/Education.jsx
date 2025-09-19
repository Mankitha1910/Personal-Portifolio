import React from 'react';
import '../styles/Education.css';

const Education = () => {
  const education = [
    {
      degree: "Bachelor of Technology in Computer Science",
      institution: "Your University Name",
      duration: "2020 - 2024",
      grade: "CGPA: 8.5/10",
      description: "Specialized in software engineering, data structures, algorithms, and web development. Participated in various coding competitions and technical events.",
      highlights: [
        "Dean's List for academic excellence",
        "Member of Computer Science Society",
        "Completed capstone project on web application development"
      ]
    },
    {
      degree: "Higher Secondary Certificate (12th)",
      institution: "Your School Name",
      duration: "2018 - 2020",
      grade: "Percentage: 92%",
      description: "Science stream with Computer Science as main subject. Strong foundation in mathematics, physics, and computer science fundamentals.",
      highlights: [
        "School topper in Computer Science",
        "Participated in state-level science exhibition",
        "Member of programming club"
      ]
    }
  ];

  return (
    <section id="education" className="education">
      <div className="container">
        <h2 className="section-title">Education</h2>
        <p className="section-subtitle">My academic journey and qualifications</p>
        
        <div className="education-timeline">
          {education.map((edu, index) => (
            <div key={index} className="education-item">
              <div className="education-marker">
                <div className="marker-dot"></div>
                <div className="marker-line"></div>
              </div>
              
              <div className="education-content">
                <div className="education-header">
                  <h3 className="education-degree">{edu.degree}</h3>
                  <span className="education-duration">{edu.duration}</span>
                </div>
                
                <div className="education-details">
                  <h4 className="education-institution">{edu.institution}</h4>
                  <p className="education-grade">{edu.grade}</p>
                  <p className="education-description">{edu.description}</p>
                  
                  <ul className="education-highlights">
                    {edu.highlights.map((highlight, highlightIndex) => (
                      <li key={highlightIndex}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="education-note">
          <p><strong>Note:</strong> Please update the institution names, grades, and details with your actual educational background.</p>
        </div>
      </div>
    </section>
  );
};

export default Education;