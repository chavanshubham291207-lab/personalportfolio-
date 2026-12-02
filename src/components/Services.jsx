import { Layout, Globe, Sparkles, Wrench } from 'lucide-react';
import { SERVICES } from '../data/portfolioData';

const SERVICE_ICONS = [Globe, Layout, Sparkles, Wrench];

export default function Services() {
  return (
    <section id="services">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">What I Offer</span>
          <h2 className="section-title">Services</h2>
        </div>

        <div className="services-grid">
          {SERVICES.map((service, index) => {
            const Icon = SERVICE_ICONS[index % SERVICE_ICONS.length];
            return (
              <div key={service.title} className="project-tilt-wrap">
                <article className="glass-card service-card">
                  <div className="service-icon-wrap" aria-hidden="true">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h3 className="service-title">{service.title}</h3>
                    <p className="service-description">{service.description}</p>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
