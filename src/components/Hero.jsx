import { FiArrowRight, FiPlay, FiCheckCircle, FiStar } from 'react-icons/fi';
import { useEffect, useRef } from 'react';

const stats = [
  { value: '150+', label: 'Projects Delivered' },
  { value: '98%', label: 'Client Satisfaction' },
  { value: '7+', label: 'Years of Excellence' },
  { value: '40+', label: 'Expert Team' },
];

const tags = ['UI/UX Design', 'Web Development', 'Mobile Apps', 'SaaS Products', 'Figma', 'Webflow', 'React'];

export default function Hero() {
  return (
    <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', paddingTop: '100px', paddingBottom: '4rem', position: 'relative', overflow: 'hidden' }}>

      {/* Background image with overlay */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: 'url(/hero_bg.png)',
        backgroundSize: 'cover', backgroundPosition: 'center',
        opacity: 0.18,
      }} />

      {/* Gradient overlay */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(124,58,237,0.25) 0%, transparent 60%), radial-gradient(ellipse 60% 40% at 80% 50%, rgba(229,26,75,0.15) 0%, transparent 60%)',
      }} />

      {/* Grid overlay */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 0,
        backgroundImage: `linear-gradient(rgba(255,255,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.025) 1px, transparent 1px)`,
        backgroundSize: '60px 60px',
        maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)',
        WebkitMaskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black 30%, transparent 100%)',
      }} />

      <div className="container relative" style={{ zIndex: 1 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }} className="hero-grid">

          {/* LEFT */}
          <div className="anim-slide-left">
            {/* Badge */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.4rem 1rem', borderRadius: 999, background: 'rgba(229,26,75,0.08)', border: '1px solid rgba(229,26,75,0.25)', marginBottom: '1.75rem' }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--primary)', display: 'block', animation: 'pulse-ring 1.5s infinite' }} />
              <span style={{ fontSize: '0.78rem', fontWeight: 600, color: '#FF8FA3', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
                Top Rated Web &amp; App Development Company
              </span>
            </div>

            {/* Heading */}
            <h1 style={{
              fontFamily: "'Outfit', sans-serif",
              fontSize: 'clamp(2.6rem, 4.5vw, 4rem)',
              fontWeight: 900, lineHeight: 1.08, letterSpacing: '-1.5px',
              marginBottom: '1.5rem',
            }}>
              <span className="gradient-text">We Build Digital</span><br />
              <span className="gradient-primary">Experiences</span>{' '}
              <span className="gradient-text">That</span><br />
              <span style={{ color: 'rgba(255,255,255,0.9)' }}>Drive Real Results</span>
            </h1>

            <p style={{ fontSize: '1.05rem', color: 'var(--text-muted)', lineHeight: 1.75, marginBottom: '2.5rem', maxWidth: '500px' }}>
              Tcongs Infotech is a leading technology company specializing in Web Development, Mobile Apps, UI/UX Design, and SaaS solutions — crafting products that users love.
            </p>

            {/* Trust pills */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '2.5rem' }}>
              {['ISO Certified', '5★ on Clutch', 'Figma Expert', 'React Specialists'].map(t => (
                <span key={t} style={{
                  display: 'inline-flex', alignItems: 'center', gap: '0.35rem',
                  padding: '0.3rem 0.85rem', borderRadius: 999,
                  background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)',
                  fontSize: '0.78rem', fontWeight: 500, color: 'var(--text-muted)',
                }}>
                  <FiCheckCircle size={11} style={{ color: '#4ADE80' }} /> {t}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
              <a href="#contact" className="btn btn-primary" style={{ padding: '0.9rem 2rem', fontSize: '1rem' }}>
                Start a Project <FiArrowRight />
              </a>
              <a href="#portfolio" className="btn btn-ghost" style={{ padding: '0.9rem 2rem', fontSize: '1rem' }}>
                <FiPlay size={14} /> View Our Work
              </a>
            </div>
          </div>

          {/* RIGHT — Stats + Image */}
          <div className="anim-slide-right" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Image */}
            <div style={{
              borderRadius: 24, overflow: 'hidden', position: 'relative',
              border: '1px solid var(--glass-border)',
              boxShadow: '0 30px 80px rgba(124,58,237,0.25), 0 0 0 1px rgba(255,255,255,0.05)',
            }} className="float-anim">
              <img src="/hero_bg.png" alt="Tech workspace" style={{ width: '100%', height: '260px', objectFit: 'cover', display: 'block' }} />
              {/* Overlay badge */}
              <div style={{
                position: 'absolute', bottom: 16, left: 16,
                background: 'rgba(6,6,10,0.8)', backdropFilter: 'blur(16px)',
                border: '1px solid var(--glass-border)', borderRadius: 12,
                padding: '0.75rem 1rem', display: 'flex', alignItems: 'center', gap: '0.75rem'
              }}>
                <div style={{ display: 'flex', gap: '-4px' }}>
                  {['#FF6B6B','#4ECDC4','#45B7D1','#96CEB4'].map((c, i) => (
                    <div key={i} style={{ width: 28, height: 28, borderRadius: '50%', background: c, border: '2px solid #06060A', marginLeft: i > 0 ? -8 : 0 }} />
                  ))}
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: '#fff' }}>40+ Happy Clients</div>
                  <div style={{ display: 'flex', gap: 2 }}>
                    {[...Array(5)].map((_, i) => <FiStar key={i} size={10} style={{ color: '#FACC15', fill: '#FACC15' }} />)}
                  </div>
                </div>
              </div>
            </div>

            {/* Stats grid */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              {stats.map((s, i) => (
                <div key={i} style={{
                  padding: '1.25rem 1.5rem', borderRadius: 16,
                  background: i % 2 === 0 ? 'rgba(229,26,75,0.07)' : 'rgba(124,58,237,0.07)',
                  border: `1px solid ${i % 2 === 0 ? 'rgba(229,26,75,0.2)' : 'rgba(124,58,237,0.2)'}`,
                }}>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: '1.9rem', fontWeight: 900, lineHeight: 1 }} className={i % 2 === 0 ? 'gradient-primary' : 'gradient-purple'}>
                    {s.value}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '0.4rem', fontWeight: 500 }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scrolling tags */}
        <div style={{ marginTop: '5rem', overflow: 'hidden', maskImage: 'linear-gradient(90deg, transparent, black 15%, black 85%, transparent)', WebkitMaskImage: 'linear-gradient(90deg, transparent, black 15%, black 85%, transparent)' }}>
          <div style={{ display: 'flex', gap: '1rem', animation: 'marquee 18s linear infinite', width: 'max-content' }}>
            {[...tags, ...tags].map((t, i) => (
              <span key={i} style={{
                padding: '0.5rem 1.25rem', borderRadius: 999, whiteSpace: 'nowrap',
                background: 'rgba(255,255,255,0.04)', border: '1px solid var(--glass-border)',
                fontSize: '0.85rem', fontWeight: 500, color: 'var(--text-muted)',
              }}>✦ {t}</span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
        }
      `}</style>
    </section>
  );
}
