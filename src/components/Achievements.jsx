import React from 'react';
import '../styles/Achievements.css';

const Achievements = () => {
  const achievements = [
    {
      category: "Academic Achievements",
      items: [
        {
          title: "Dean's List Recognition",
          description: "Achieved Dean's List for maintaining high academic standards throughout university",
          date: "2023",
          icon: "🏆"
        },
        {
          title: "Computer Science Excellence Award",
          description: "Awarded for outstanding performance in computer science subjects",
          date: "2023",
          icon: "🎓"
        },
        {
          title: "Best Capstone Project",
          description: "Selected as the best final year project in the computer science department",
          date: "2024",
          icon: "💡"
        }
      ]
    },
    {
      category: "Coding & Technical Achievements",
      items: [
        {
          title: "Hackathon Winner",
          description: "First place in university-level hackathon for innovative web application",
          date: "2024",
          icon: "🚀"
        },
        {
          title: "Open Source Contributor",
          description: "Active contributor to open-source projects with 50+ contributions on GitHub",
          date: "2024",
          icon: "💻"
        },
        {
          title: "Coding Competition Finalist",
          description: "Reached finals in state-level coding competition among 500+ participants",
          date: "2023",
          icon: "⚡"
        },
        {
          title: "Bug Bounty Recognition",
          description: "Identified and reported security vulnerabilities in web applications",
          date: "2024",
          icon: "🛡️"
        }
      ]
    },
    {
      category: "Professional & Leadership",
      items: [
        {
          title: "Technical Team Lead",
          description: "Led a team of 5 developers in college technical society projects",
          date: "2023-2024",
          icon: "👥"
        },
        {
          title: "Workshop Organizer",
          description: "Organized web development workshops for junior students",
          date: "2024",
          icon: "🎤"
        },
        {
          title: "Internship Excellence",
          description: "Received outstanding performance recognition during summer internship",
          date: "2024",
          icon: "⭐"
        }
      ]
    },
    {
      category: "Personal Projects & Recognition",
      items: [
        {
          title: "Featured Developer",
          description: "Personal portfolio featured on developer showcase platforms",
          date: "2024",
          icon: "🌟"
        },
        {
          title: "Community Mentor",
          description: "Mentored 20+ beginner developers in web development fundamentals",
          date: "2024",
          icon: "🤝"
        },
        {
          title: "Technical Blog Writer",
          description: "Published technical articles with 10K+ collective views",
          date: "2024",
          icon: "📝"
        }
      ]
    }
  ];

  return (
    <section id="achievements" className="achievements">
      <div className="container">
        <h2 className="section-title">Achievements</h2>
        <p className="section-subtitle">Recognitions and milestones that showcase my journey and growth</p>
        
        <div className="achievements-content">
          {achievements.map((category, categoryIndex) => (
            <div key={categoryIndex} className="achievement-category">
              <h3 className="category-title">{category.category}</h3>
              
              <div className="achievements-grid">
                {category.items.map((achievement, achievementIndex) => (
                  <div key={achievementIndex} className="achievement-card">
                    <div className="achievement-icon">
                      {achievement.icon}
                    </div>
                    
                    <div className="achievement-content">
                      <div className="achievement-header">
                        <h4 className="achievement-title">{achievement.title}</h4>
                        <span className="achievement-date">{achievement.date}</span>
                      </div>
                      
                      <p className="achievement-description">{achievement.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="achievements-stats">
          <div className="stat-item">
            <div className="stat-number">50+</div>
            <div className="stat-label">GitHub Contributions</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">10+</div>
            <div className="stat-label">Projects Completed</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">20+</div>
            <div className="stat-label">Students Mentored</div>
          </div>
          <div className="stat-item">
            <div className="stat-number">5+</div>
            <div className="stat-label">Certifications Earned</div>
          </div>
        </div>
        
        <div className="achievements-note">
          <p><strong>Note:</strong> Please update these achievements with your actual accomplishments and recognitions.</p>
        </div>
      </div>
    </section>
  );
};

export default Achievements;