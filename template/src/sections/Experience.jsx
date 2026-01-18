import { experience } from "../data/portfolio.config";

export default function Experience() {
  return (
    <section className="experience">
      <div className="experience-inner">
        <h2 className="section-title">
          Experience<span>.</span>
        </h2>

        <div className="timeline">
          {experience.map((item, i) => (
            <div className="timeline-item" key={i}>
              <span className="timeline-dot" />

              <div className="timeline-content">
                <h3>{item.role}</h3>
                <p className="timeline-meta">
                  {item.type} · {item.period}
                </p>

                <ul>
                  {item.points.map((p, idx) => (
                    <li key={idx}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
