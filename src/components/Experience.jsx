import { EXPERIENCES } from '../data/portfolioData';

export default function Experience() {
  return (
    <section id="experience">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Internships</span>
          <h2 className="section-title">Experience</h2>
        </div>

        <div className="experience-grid">
          {EXPERIENCES.map((item) => (
            <div key={item.company} className="project-tilt-wrap">
              <article className="glass-card">
                <div className="experience-header">
                  <h3 className="experience-company">{item.company}</h3>
                  {item.stipend && (
                    <span className="stipend-badge">
                      Stipend: {item.stipend}
                    </span>
                  )}
                </div>
                <p className="experience-role">{item.role}</p>
                {item.duration && (
                  <p className="experience-duration">{item.duration}</p>
                )}
                <p className="experience-summary">{item.summary}</p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
