import { useState } from 'react';
import { ArrowRight, Mail, Terminal, GraduationCap } from 'lucide-react';

export default function Hero() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * -14;
    setTilt({ x, y });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <section id="home" className="hero">
      <div className="container hero-grid">
        <div>
          <div className="hero-chips">
            <span className="chip chip-primary">
              <Terminal size={14} aria-hidden="true" />
              <span>Full Stack Developer</span>
            </span>
            <span className="chip chip-violet">
              <GraduationCap size={14} aria-hidden="true" />
              <span>Computer Engineering Student</span>
            </span>
          </div>

          <h1 className="hero-title">Shubham Chavan</h1>
          <p className="hero-description">
            Building responsive full-stack web applications, REST APIs, and
            modern AI-powered workflows with React, Node.js, Express.js, and
            MongoDB.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="btn-pill-primary">
              <span>View Projects</span>
              <ArrowRight size={17} />
            </a>
            <a href="#contact" className="btn-pill-secondary">
              <Mail size={17} />
              <span>Contact Me</span>
            </a>
          </div>
        </div>

        <div
          className="hero-perspective"
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          aria-hidden="true"
        >
          <div
            className="hero-stage"
            style={{
              transform: `rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
            }}
          >
            <div className="hero-glow-back" />
            <div className="ring-orbit-1" />
            <div className="ring-orbit-2" />
            <div className="metallic-sphere" />

            <div className="glass-panel float-panel-1">
              <span className="panel-label">STACK</span>
              <span className="panel-value">MERN + AI</span>
            </div>

            <div className="glass-panel float-panel-2">
              <span className="panel-label">FOCUS</span>
              <span className="panel-value">Full Stack &amp; RAG</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
