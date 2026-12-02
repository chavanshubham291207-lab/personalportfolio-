import { Github, Linkedin, Mail } from 'lucide-react';
import { CONTACT_INFO } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          &copy; {currentYear} Shubham Chavan. All rights reserved.
        </p>

        <div className="footer-links">
          <a
            href={`mailto:${CONTACT_INFO.email}`}
            className="footer-link"
            aria-label="Email Shubham Chavan"
          >
            <Mail size={17} />
            <span>Email</span>
          </a>
          <a
            href={CONTACT_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
            aria-label="Shubham Chavan GitHub"
          >
            <Github size={17} />
            <span>GitHub</span>
          </a>
          <a
            href={CONTACT_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
            aria-label="Shubham Chavan LinkedIn"
          >
            <Linkedin size={17} />
            <span>LinkedIn</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
