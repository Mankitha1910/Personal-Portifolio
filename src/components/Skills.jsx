import React from 'react';
import '../styles/Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: "Frontend Technologies",
      skills: [
        { name: "HTML5", level: 90 },
        { name: "CSS3", level: 85 },
        { name: "JavaScript", level: 88 },
        { name: "React", level: 85 },
        { name: "Vite", level: 75 }
      ]
    },
    {
      title: "Programming Languages",
      skills: [
        { name: "JavaScript", level: 88 },
        { name: "Python", level: 75 },
        { name: "Java", level: 70 },
        { name: "C++", level: 65 }
      ]
    },
    {
      title: "Tools & Technologies",
      skills: [
        { name: "Git & GitHub", level: 85 },
        { name: "VS Code", level: 90 },
        { name: "Node.js", level: 75 },
        { name: "Responsive Design", level: 88 }
      ]
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Skills</h2>
        <div className="skills-content">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category">
              <h3>{category.title}</h3>
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
                    <div className="skill-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div 
                        className="skill-progress"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="additional-skills">
          <h3>Additional Skills</h3>
          <div className="skill-tags">
            <span className="skill-tag">Problem Solving</span>
            <span className="skill-tag">Team Collaboration</span>
            <span className="skill-tag">Agile Methodology</span>
            <span className="skill-tag">API Integration</span>
            <span className="skill-tag">Database Design</span>
            <span className="skill-tag">Testing</span>
            <span className="skill-tag">Code Review</span>
            <span className="skill-tag">Technical Writing</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;