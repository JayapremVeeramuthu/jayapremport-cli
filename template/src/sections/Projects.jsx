import { projects } from "../data/portfolio.config";
import Button from "../components/Button";

const Projects = () => {
  return (
    <section className="projects">
      <h2 className="section-title">
        Selected <span>Projects</span>
      </h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            <div className="project-image"></div>

            <div className="project-content">
              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="project-tech">
                {project.tech.map((item, i) => (
                  <span key={i}>{item}</span>
                ))}
              </div>

              <div className="project-actions">
                <Button text="Live Demo" />
                <Button text="Source Code" variant="secondary" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
