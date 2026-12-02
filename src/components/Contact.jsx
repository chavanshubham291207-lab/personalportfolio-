import { Github, Linkedin, Mail } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

export default function Contact() {
  return (
    <section id="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Get In Touch</span>
          <h2 className="section-title">Contact</h2>
        </div>

        <div className="glass-card contact-card">
          <p className="contact-text">
            Interested in working together or have a question? Reach out
            directly via email or connect on GitHub and LinkedIn.
          </p>

          <div className="contact-actions">
            <a
              href={`mailto:${CONTACT_INFO.email}`}
              className="btn-pill-primary"
            >
              <Mail size={17} />
              <span>Email Me</span>
            </a>

            <a
              href={CONTACT_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-secondary"
            >
              <Github size={17} />
              <span>GitHub</span>
            </a>

            <a
              href={CONTACT_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill-secondary"
            >
              <Linkedin size={17} />
              <span>LinkedIn</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
