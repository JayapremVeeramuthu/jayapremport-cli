import { skills } from "../data/portfolio.config";

const Skills = () => {
  return (
    <section className="skills">
      <h2 className="section-title">
        My <span>Skills</span>
      </h2>

      <div className="skills-grid">
        <div className="skill-card">
          <h3>Frontend</h3>
          <ul>
            {skills.frontend.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="skill-card">
          <h3>UI / UX</h3>
          <ul>
            {skills.uiux.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="skill-card">
          <h3>Tools</h3>
          <ul>
            {skills.tools.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Skills;
