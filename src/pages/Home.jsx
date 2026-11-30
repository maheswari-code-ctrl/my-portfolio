 
import React from "react";

function Home() {
  return (
    <section className="home-page">
      <div className="hero-content">
        <p className="hero-tag">
          WELCOME TO MY PORTFOLIO
        </p>

        <h1>
          Hi, I'm <span>Maheswari</span>
        </h1>

        <h2>Python Full Stack Developer</h2>

        <p className="hero-description">
          I am a Computer Science and Engineering graduate
          specializing in Artificial Intelligence and Data Science.
          I am passionate about building modern web applications
          and creating meaningful digital experiences.
        </p>

        <p className="hero-extra">
          I enjoy learning new technologies, solving problems,
          and turning ideas into practical applications.
        </p>

        <div className="hero-buttons">
          <a href="/projects" className="primary-btn">
            Explore My Projects <span>→</span>
          </a>

          <a href="/resume.pdf" download className="outline-btn">
            Download Resume ↓
          </a>
        </div>

        <div className="hero-social">
          <a
            href="https://github.com/maheswari-code-ctrl"
            target="_blank"
            rel="noreferrer"
          >
            GitHub ↗
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-glow"></div>

        <div className="developer-card">
          <div className="card-top">
            <span></span>
            <span></span>
            <span></span>
            <p>developer.py</p>
          </div>

          <div className="code-content">
            <p><span>01</span> class Developer:</p>
            <p><span>02</span> &nbsp; name = "Maheswari"</p>
            <p><span>03</span> &nbsp; role = "Full Stack Developer"</p>
            <p><span>04</span> &nbsp; skills = [</p>
            <p><span>05</span> &nbsp;&nbsp; "Python",</p>
            <p><span>06</span> &nbsp;&nbsp; "Django",</p>
            <p><span>07</span> &nbsp;&nbsp; "React",</p>
            <p><span>08</span> &nbsp; ]</p>
            <p><span>09</span> &nbsp; passion = "Building ideas"</p>
          </div>

          <div className="card-bottom">
            <span className="status-dot"></span>
            Open to opportunities
          </div>
        </div>

        <div className="floating-badge badge-python">
          Python
        </div>

        <div className="floating-badge badge-django">
          Django
        </div>

        <div className="floating-badge badge-react">
          React JS
        </div>
      </div>
    </section>
  );
}

export default Home;
