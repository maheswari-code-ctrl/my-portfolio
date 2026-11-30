
import React from "react";

const projects = [
  {
    title: "JobSphere",
    number: "01",
    category: "FULL STACK WEB APPLICATION",
    description:
      "A Django-based job portal that connects job seekers and recruiters. Users can explore job opportunities and apply, while recruiters can post jobs and manage applications through a dashboard.",
    tech: ["Python", "Django", "HTML", "CSS", "SQL"],
    image: "/jobsphere.png",
    github: "https://github.com/maheswari-code-ctrl/JobSphere",
  },
  {
    title: "FoodFleet",
    number: "02",
    category: "FOOD ORDERING WEB APPLICATION",
    description:
      "A food ordering and delivery application where users can explore restaurants, view menus, add food items to their cart, and place orders with a simple and user-friendly interface.",
    tech: ["Python", "Django", "HTML", "CSS", "JavaScript"],
    image: "/foodfleet.png",
    github: "https://github.com/maheswari-code-ctrl/FoodFleet",
  },
];

function Projects() {
  return (
    <section className="projects-page">
      <div className="section-heading">
        <p className="section-label">MY RECENT WORK</p>
        <h1>
          Featured <span>Projects</span>
        </h1>
        <p>
          A selection of applications I have developed using
          modern web technologies.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-image">
              <img
                src={project.image}
                alt={`${project.title} project screenshot`}
                onError={(event) => {
                  event.currentTarget.style.display = "none";
                }}
              />
              <div className="project-image-fallback">
                <span>{project.number}</span>
                <p>{project.title}</p>
              </div>
            </div>

            <div className="project-info">
              <p className="project-category">
                {project.category}
              </p>

              <h2>{project.title}</h2>

              <p className="project-description">
                {project.description}
              </p>

              <div className="tech-tags">
                {project.tech.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  View Source Code <span>↗</span>
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Projects;
