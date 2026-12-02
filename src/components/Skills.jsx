import { Code2 } from 'lucide-react';
import { SKILLS } from '../data/portfolioData';

export default function Skills() {
  return (
    <section id="skills">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Tech Stack</span>
          <h2 className="section-title">Skills</h2>
          <p className="section-subtitle">
            Core technologies I use to build full-stack web applications.
          </p>
        </div>

        <div className="skills-grid">
          {SKILLS.map((skill) => (
            <div key={skill.name} className="skill-badge">
              <Code2 size={20} className="skill-icon" aria-hidden="true" />
              <div>
                <span className="skill-name">{skill.name}</span>
                <span className="skill-category">{skill.category}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
