import { FiMonitor, FiSmartphone, FiLayout, FiCode, FiCloud, FiArrowRight } from 'react-icons/fi';

const services = [
  {
    icon: <FiMonitor size={24} />,
    label: 'Web Design',
    color: '#E51A4B',
    glow: 'rgba(229,26,75,0.15)',
    border: 'rgba(229,26,75,0.2)',
    title: 'Website Design & Development',
    desc: 'We create high-converting, visually stunning websites — from corporate portals to e-commerce platforms — built for speed and scalability.',
    tags: ['React', 'Next.js', 'Webflow'],
  },
  {
    icon: <FiSmartphone size={24} />,
    label: 'Mobile Apps',
    color: '#7C3AED',
    glow: 'rgba(124,58,237,0.15)',
    border: 'rgba(124,58,237,0.2)',
    title: 'iOS & Android App Development',
    desc: 'From concept to launch, we build intuitive mobile apps that engage users on both iOS and Android platforms with native performance.',
    tags: ['Flutter', 'React Native', 'Swift'],
  },
  {
    icon: <FiLayout size={24} />,
    label: 'UI/UX Design',
    color: '#06B6D4',
    glow: 'rgba(6,182,212,0.15)',
    border: 'rgba(6,182,212,0.2)',
    title: 'UI/UX Design & Prototyping',
    desc: 'User-centered design that turns complex workflows into delightful experiences. We design in Figma and validate with real users.',
    tags: ['Figma', 'Wireframing', 'Research'],
  },
  {
    icon: <FiCode size={24} />,
    label: 'Custom Software',
    color: '#F59E0B',
    glow: 'rgba(245,158,11,0.15)',
    border: 'rgba(245,158,11,0.2)',
    title: 'Custom Software Development',
    desc: 'Tailored software engineered to match your exact business requirements. We bring your unique ideas to life with clean, maintainable code.',
    tags: ['Node.js', 'Python', 'Microservices'],
  },
  {
    icon: <FiCloud size={24} />,
    label: 'SaaS Products',
    color: '#10B981',
    glow: 'rgba(16,185,129,0.15)',
    border: 'rgba(16,185,129,0.2)',
    title: 'SaaS Product Development',
    desc: 'We help startups and businesses build scalable SaaS platforms from the ground up — with beautiful dashboards users actually love.',
    tags: ['SaaS', 'Dashboards', 'APIs'],
  },
  {
    icon: <FiLayout size={24} />,
    label: 'E-Commerce',
    color: '#8B5CF6',
    glow: 'rgba(139,92,246,0.15)',
    border: 'rgba(139,92,246,0.2)',
    title: 'E-Commerce Solutions',
    desc: 'End-to-end e-commerce development — from storefront design to payment integrations — built for maximum conversions.',
    tags: ['Shopify', 'WooCommerce', 'Custom'],
  },
];

export default function Services() {
  return (
    <section id="services" style={{ background: 'linear-gradient(180deg, var(--bg) 0%, var(--bg-2) 100%)' }}>
      <div className="container">

        {/* Header */}
        <div className="text-center mb-16 anim-fade-up">
          <div className="section-label label-red mx-auto mb-4" style={{ width: 'fit-content' }}>
            Our Expertise
          </div>
          <h2 style={{
            fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(2rem, 3.5vw, 3rem)',
            fontWeight: 800, lineHeight: 1.15, letterSpacing: '-1px', marginBottom: '1rem'
          }}>
            <span className="gradient-text">Services That Drive</span><br />
            <span className="gradient-primary">Your Business Forward</span>
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: 560, margin: '0 auto', lineHeight: 1.7 }}>
            From ideation to deployment, we cover every stage of digital product development with precision and creative excellence.
          </p>
        </div>

        {/* Services Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem' }} className="services-grid">
          {services.map((s, i) => (
            <div key={i} className="service-card" style={{
              padding: '2rem', borderRadius: 20,
              background: `linear-gradient(135deg, ${s.glow} 0%, rgba(255,255,255,0.02) 100%)`,
              border: `1px solid ${s.border}`,
              cursor: 'pointer', transition: 'all 0.35s ease',
              position: 'relative', overflow: 'hidden',
            }}>
              {/* Icon */}
              <div style={{
                width: 52, height: 52, borderRadius: 14, marginBottom: '1.25rem',
                background: s.glow, border: `1px solid ${s.border}`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: s.color,
              }}>
                {s.icon}
              </div>

              {/* Tag */}
              <div style={{ fontSize: '0.7rem', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: s.color, marginBottom: '0.5rem' }}>
                {s.label}
              </div>

              {/* Title */}
              <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.75rem', lineHeight: 1.3 }}>
                {s.title}
              </h3>

              {/* Desc */}
              <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.65, marginBottom: '1.25rem' }}>
                {s.desc}
              </p>

              {/* Tech tags */}
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                {s.tags.map(t => (
                  <span key={t} style={{
                    padding: '0.2rem 0.65rem', borderRadius: 999,
                    background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)',
                    fontSize: '0.7rem', fontWeight: 500, color: 'var(--text-dim)',
                  }}>{t}</span>
                ))}
              </div>

              {/* Hover arrow */}
              <div style={{
                position: 'absolute', top: '1.5rem', right: '1.5rem',
                opacity: 0, transition: 'opacity 0.3s', color: s.color,
              }} className="card-arrow">
                <FiArrowRight size={18} />
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-8">
          <a href="#contact" className="btn btn-ghost" style={{ marginTop: '2.5rem', display: 'inline-flex' }}>
            Discuss Your Project <FiArrowRight />
          </a>
        </div>
      </div>

      <style>{`
        .service-card:hover { transform: translateY(-6px); box-shadow: 0 20px 60px rgba(0,0,0,0.3); }
        .service-card:hover .card-arrow { opacity: 1 !important; }
        @media (max-width: 1024px) { .services-grid { grid-template-columns: repeat(2, 1fr) !important; } }
        @media (max-width: 600px) { .services-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}
