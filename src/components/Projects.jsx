import React from 'react';
import '../styles/Projects.css';

const Projects = () => {
  const projects = [
    {
      title: "Personal Portfolio",
      description: "A responsive personal portfolio website built with React and Vite. Features modern design, smooth animations, and mobile-first approach.",
      technologies: ["React", "Vite", "CSS3", "JavaScript"],
      githubLink: "https://github.com/Mankitha1910/portfolio",
      liveLink: "#",
      image: "portfolio-preview.jpg"
    },
    {
      title: "E-Commerce Web App",
      description: "A full-stack e-commerce application with user authentication, product catalog, shopping cart, and payment integration.",
      technologies: ["React", "Node.js", "MongoDB", "Express"],
      githubLink: "https://github.com/Mankitha1910",
      liveLink: "#",
      image: "ecommerce-preview.jpg"
    },
    {
      title: "Task Management App",
      description: "A productivity app for managing tasks and projects with drag-and-drop functionality, due dates, and progress tracking.",
      technologies: ["JavaScript", "HTML5", "CSS3", "Local Storage"],
      githubLink: "https://github.com/Mankitha1910",
      liveLink: "#",
      image: "taskapp-preview.jpg"
    },
    {
      title: "Weather Dashboard",
      description: "A weather application that displays current conditions and forecasts using external APIs with geolocation support.",
      technologies: ["JavaScript", "CSS3", "Weather API", "Geolocation API"],
      githubLink: "https://github.com/Mankitha1910",
      liveLink: "#",
      image: "weather-preview.jpg"
    }
  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <p className="section-subtitle">Here are some of my recent projects that showcase my skills and experience</p>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="project-image">
                <div className="image-placeholder">
                  <span>Project Image</span>
                </div>
                <div className="project-overlay">
                  <div className="project-links">
                    <a 
                      href={project.githubLink} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      GitHub
                    </a>
                    {project.liveLink !== "#" && (
                      <a 
                        href={project.liveLink} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="project-link"
                      >
                        Live Demo
                      </a>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                
                <div className="project-technologies">
                  {project.technologies.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">{tech}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="projects-footer">
          <p>More projects available on my <a href="https://github.com/Mankitha1910" target="_blank" rel="noopener noreferrer">GitHub</a></p>
        </div>
      </div>
    </section>
  );
};

export default Projects;