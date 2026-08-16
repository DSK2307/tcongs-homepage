import { FiArrowRight, FiExternalLink } from 'react-icons/fi';

const projects = [
  {
    title: 'FinTrack — Fintech Dashboard',
    category: 'SaaS UI Design',
    desc: 'A comprehensive financial tracking dashboard with real-time analytics and intuitive data visualization.',
    img: '/service_web.png',
    tags: ['React', 'Figma', 'D3.js'],
    accent: '#E51A4B',
    span: 'col-span-2',
  },
  {
    title: 'MedCare Mobile App',
    category: 'Healthcare App',
    desc: 'Patient management app with teleconsultation, prescription tracking, and appointment scheduling.',
    img: '/service_mobile.png',
    tags: ['Flutter', 'UI/UX'],
    accent: '#7C3AED',
    span: '',
  },
  {
    title: 'ShopLux E-Commerce',
    category: 'E-Commerce Platform',
    desc: 'Full-featured e-commerce solution with AI product recommendations and seamless checkout.',
    img: '/team.png',
    tags: ['Next.js', 'Shopify'],
    accent: '#06B6D4',
    span: '',
  },
  {
    title: 'BuilderPro SaaS Platform',
    category: 'SaaS Development',
    desc: 'Construction project management SaaS serving 500+ companies across 12 countries.',
    img: '/service_web.png',
    tags: ['React', 'Node.js', 'AWS'],
    accent: '#F59E0B',
    span: 'col-span-2',
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" style={{ background: 'var(--bg-2)' }}>
      <div className="container">
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '4rem' }} className="anim-fade-up">
          <div>
            <div className="section-label label-purple mb-4" style={{ width: 'fit-content', marginBottom: '1rem' }}>
              Our Portfolio
            </div>
            <h2 style={{
              fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              fontWeight: 800, lineHeight: 1.15, letterSpacing: '-1px',
            }}>
              <span className="gradient-text">Work We're</span><br />
              <span className="gradient-purple">Proud Of</span>
            </h2>
          </div>
          <div>
            <p style={{ color: 'var(--text-muted)', maxWidth: 380, lineHeight: 1.7, marginBottom: '1.25rem' }}>
              A collection of projects that reflect our dedication to quality, innovation, and design excellence.
            </p>
            <a href="#contact" className="btn btn-outline-primary">View All Projects <FiArrowRight /></a>
          </div>
        </div>

        {/* Portfolio Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem' }} className="portfolio-grid">
          {projects.map((p, i) => (
            <div key={i} className={`portfolio-card ${p.span === 'col-span-2' ? 'portfolio-wide' : ''}`}
              style={{
                borderRadius: 20, overflow: 'hidden', position: 'relative',
                cursor: 'pointer', border: '1px solid var(--glass-border)',
                gridColumn: p.span === 'col-span-2' ? 'span 2' : 'span 1',
              }}>
              {/* Image */}
              <div style={{ height: p.span === 'col-span-2' ? '280px' : '220px', position: 'relative', overflow: 'hidden' }}>
                <img src={p.img} alt={p.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease', display: 'block' }} className="portfolio-img" />
                <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(180deg, transparent 30%, rgba(6,6,10,0.95) 100%)` }} />
              </div>

              {/* Content */}
              <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.02)', position: 'relative' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: p.accent }}>
                    {p.category}
                  </span>
                  <FiExternalLink size={14} style={{ color: 'var(--text-dim)', flexShrink: 0 }} />
                </div>
                <h3 style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem' }}>{p.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.83rem', lineHeight: 1.6, marginBottom: '1rem' }}>{p.desc}</p>
                <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                  {p.tags.map(t => (
                    <span key={t} style={{
                      padding: '0.2rem 0.65rem', borderRadius: 999, fontSize: '0.7rem', fontWeight: 600,
                      background: `${p.accent}12`, border: `1px solid ${p.accent}35`, color: p.accent,
                    }}>{t}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .portfolio-card:hover .portfolio-img { transform: scale(1.06); }
        @media (max-width: 900px) {
          .portfolio-grid { grid-template-columns: 1fr !important; }
          .portfolio-wide { grid-column: span 1 !important; }
        }
      `}</style>
    </section>
  );
}
