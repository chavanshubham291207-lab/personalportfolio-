import {
  ExternalLink,
  Github,
  Sprout,
  ShoppingBag,
  CheckSquare,
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';

const PROJECT_VISUALS = {
  'krishi-mitra': {
    icon: Sprout,
    label: 'Smart Agriculture',
    themeClass: 'preview-agri',
  },
  'ecommerce-website': {
    icon: ShoppingBag,
    label: 'Online Storefront',
    themeClass: 'preview-shop',
  },
  'task-management-system': {
    icon: CheckSquare,
    label: 'Task Board',
    themeClass: 'preview-task',
  },
};

export default function Projects() {
  return (
    <section id="projects">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Work</span>
          <h2 className="section-title">Projects</h2>
          <p className="section-subtitle">
            Selected full-stack web applications built with React, Node.js,
            Express.js, and MongoDB.
          </p>
        </div>

        <div className="projects-grid">
          {PROJECTS.map((project) => {
            const visual = PROJECT_VISUALS[project.id] || PROJECT_VISUALS['krishi-mitra'];
            const Icon = visual.icon;

            return (
              <div key={project.id} className="project-tilt-wrap">
                <article className="glass-card project-card">
                  <div>
                    <div
                      className={`project-preview ${visual.themeClass}`}
                      aria-hidden="true"
                    >
                      <div className="project-preview-badge">
                        <Icon size={18} />
                        <span>{visual.label}</span>
                      </div>
                      <div className="project-preview-bars">
                        <span />
                        <span />
                        <span />
                      </div>
                    </div>

                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <div className="tech-list">
                      {project.techStack.map((tech) => (
                        <span key={tech} className="tech-tag">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {(project.repoUrl || project.demoUrl) && (
                    <div className="project-links">
                      {project.repoUrl && (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link"
                        >
                          <Github size={16} />
                          <span>GitHub</span>
                        </a>
                      )}
                      {project.demoUrl && (
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-link"
                        >
                          <ExternalLink size={16} />
                          <span>View Project</span>
                        </a>
                      )}
                    </div>
                  )}
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
