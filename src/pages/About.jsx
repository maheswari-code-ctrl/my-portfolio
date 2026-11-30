
import React from "react";

const skills = [
  "Python",
  "Django",
  "HTML5",
  "CSS3",
  "JavaScript",
  "SQL",
  "React JS",
  "Git & GitHub",
];

function About() {
  return (
    <section className="about-page">

      <div className="section-heading">
        <p className="section-label">GET TO KNOW ME</p>
        <h1>
          About <span>Me</span>
        </h1>
        <p>
          A little about my background, skills and journey
          as an aspiring software developer.
        </p>
      </div>

      <div className="about-intro">
        <div className="about-text">
          <p className="section-label">WHO I AM</p>
          <h2>
            Passionate about technology and
            <span> building solutions.</span>
          </h2>

          <p>
            I am a Computer Science and Engineering graduate
            specializing in Artificial Intelligence and Data Science.
            I have a strong interest in Python Full Stack Development
            and building practical web applications.
          </p>

          <p>
            I enjoy learning new technologies, improving my
            programming skills and solving problems. My goal is
            to begin my career as a software developer and
            contribute to meaningful projects.
          </p>
        </div>

        <div className="about-highlight">
          <div className="highlight-icon">{"</>"}</div>
          <h3>Always Learning</h3>
          <p>
            Learning, building and improving every day.
          </p>
        </div>
      </div>

      <div className="skills-section">
        <p className="section-label">WHAT I WORK WITH</p>
        <h2>Technical <span>Skills</span></h2>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill}>
              <span>{skill}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="about-details">
        <div className="detail-card">
          <p className="section-label">EDUCATION</p>
          <div className="detail-icon">🎓</div>
          <h3>Bachelor of Technology</h3>
          <p>Computer Science and Engineering</p>
          <p>Specialization: AI & Data Science</p>
          <span className="detail-year">2026</span>
        </div>

        <div className="detail-card">
          <p className="section-label">INTERNSHIP</p>
          <div className="detail-icon">💼</div>
          <h3>SkillChase</h3>
          <p>Python Programming and Development</p>
          <p>Internship experience in Python programming.</p>
          <span className="detail-year">
            Python Intern
          </span>
        </div>
      </div>

      <div className="contact-section" id="contact">
        <p className="section-label">GET IN TOUCH</p>
        <h2>
          Let's build something <span>great together.</span>
        </h2>
        <p>
          I am interested in software development opportunities
          where I can learn, contribute and grow.
        </p>

        <div className="contact-links">
          <a href="mailto:YOUR_EMAIL@gmail.com">
            Email Me ↗
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>

          <a
            href="https://github.com/maheswari-code-ctrl"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>
        </div>
      </div>

    </section>
  );
}

export default About;
