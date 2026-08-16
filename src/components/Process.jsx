import { FiArrowRight, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const steps = [
  { num: '01', title: 'Discovery & Strategy', desc: 'We dive deep into your goals, target users, and market landscape to craft a winning strategy.' },
  { num: '02', title: 'Design & Prototype', desc: 'Our designers craft pixel-perfect wireframes and interactive prototypes for stakeholder alignment.' },
  { num: '03', title: 'Development', desc: 'Agile development with weekly sprints, transparent communication, and clean code practices.' },
  { num: '04', title: 'Launch & Scale', desc: 'We deploy, monitor, and optimize — then help you scale with ongoing support and iteration.' },
];

export default function Process() {
  return (
    <>
      {/* PROCESS SECTION */}
      <section id="process" style={{ background: 'var(--bg-2)' }}>
        <div className="container">
          <div className="text-center mb-12 anim-fade-up">
            <div className="section-label label-cyan mx-auto mb-4" style={{ width: 'fit-content', marginBottom: '1rem' }}>
              How We Work
            </div>
            <h2 style={{
              fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(2rem, 3.5vw, 3rem)',
              fontWeight: 800, letterSpacing: '-1px', lineHeight: 1.15
            }}>
              <span className="gradient-text">Our Proven Process</span><br />
              <span style={{ color: 'rgba(255,255,255,0.5)' }}>From Idea to Launch</span>
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1rem', position: 'relative' }} className="process-grid">
            {/* Connector line */}
            <div style={{
              position: 'absolute', top: '3rem', left: '12.5%', right: '12.5%', height: 1,
              background: 'linear-gradient(90deg, transparent, rgba(229,26,75,0.4) 20%, rgba(124,58,237,0.4) 80%, transparent)',
              zIndex: 0,
            }} className="hide-md" />

            {steps.map((s, i) => (
              <div key={i} style={{ textAlign: 'center', padding: '2rem 1.5rem', position: 'relative', zIndex: 1, animationDelay: `${i * 0.15}s` }} className="anim-fade-up">
                <div style={{
                  width: 60, height: 60, borderRadius: '50%', margin: '0 auto 1.5rem',
                  background: 'linear-gradient(135deg, rgba(229,26,75,0.15), rgba(124,58,237,0.15))',
                  border: '1px solid rgba(255,255,255,0.1)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontFamily: "'Outfit', sans-serif", fontWeight: 900, fontSize: '1.1rem', color: '#fff',
                }}>{s.num}</div>
                <h3 style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: '1rem', marginBottom: '0.6rem' }}>{s.title}</h3>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.83rem', lineHeight: 1.65 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <style>{`
          @media (max-width: 768px) { .process-grid { grid-template-columns: repeat(2, 1fr) !important; } }
          @media (max-width: 480px) { .process-grid { grid-template-columns: 1fr !important; } }
        `}</style>
      </section>

      {/* CONTACT / CTA SECTION */}
      <section id="contact" style={{ background: 'var(--bg)', position: 'relative', overflow: 'hidden' }}>
        {/* Background glow */}
        <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', width: 600, height: 400, borderRadius: '50%', background: 'radial-gradient(ellipse, rgba(229,26,75,0.12) 0%, transparent 70%)', filter: 'blur(40px)', zIndex: 0 }} />

        <div className="container relative" style={{ zIndex: 1 }}>
          {/* CTA Banner */}
          <div style={{
            borderRadius: 28, padding: '4rem 3rem',
            background: 'linear-gradient(135deg, rgba(229,26,75,0.1) 0%, rgba(124,58,237,0.1) 100%)',
            border: '1px solid rgba(255,255,255,0.08)',
            textAlign: 'center', marginBottom: '5rem',
            position: 'relative', overflow: 'hidden',
          }} className="anim-fade-up">
            <div style={{
              position: 'absolute', top: -60, right: -60, width: 250, height: 250, borderRadius: '50%',
              background: 'rgba(229,26,75,0.08)', filter: 'blur(40px)',
            }} />
            <div style={{
              position: 'absolute', bottom: -60, left: -60, width: 250, height: 250, borderRadius: '50%',
              background: 'rgba(124,58,237,0.08)', filter: 'blur(40px)',
            }} />
            <div className="section-label label-red mx-auto mb-4" style={{ width: 'fit-content', margin: '0 auto 1.25rem' }}>
              Let's Build Together
            </div>
            <h2 style={{
              fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(2rem, 4vw, 3.5rem)',
              fontWeight: 900, letterSpacing: '-1.5px', lineHeight: 1.1, marginBottom: '1.25rem',
            }}>
              Ready to Transform<br />
              <span className="gradient-primary">Your Digital Presence?</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', maxWidth: 560, margin: '0 auto 2.5rem', lineHeight: 1.7 }}>
              Let's talk about your project. Book a free 30-minute consultation with our experts and get a detailed proposal — no commitment required.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <a href="mailto:hello@tcongsinfotech.com" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1rem' }}>
                Schedule a Free Call <FiArrowRight />
              </a>
              <a href="mailto:hello@tcongsinfotech.com" className="btn btn-ghost" style={{ padding: '1rem 2.5rem', fontSize: '1rem' }}>
                <FiMail /> Send Email
              </a>
            </div>
          </div>

          {/* Contact Info */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.5rem' }} className="contact-grid">
            {[
              { icon: <FiPhone size={22} />, label: 'Call Us', value: '+91 99999 XXXXX', color: '#E51A4B' },
              { icon: <FiMail size={22} />, label: 'Email Us', value: 'hello@tcongsinfotech.com', color: '#7C3AED' },
              { icon: <FiMapPin size={22} />, label: 'Visit Us', value: 'India | USA | UAE', color: '#06B6D4' },
            ].map((c, i) => (
              <div key={i} style={{
                padding: '1.75rem', borderRadius: 20, textAlign: 'center',
                background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)',
                transition: 'all 0.3s ease',
              }} className="contact-info-card">
                <div style={{
                  width: 52, height: 52, borderRadius: 14, margin: '0 auto 1rem',
                  background: `${c.color}15`, border: `1px solid ${c.color}30`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center', color: c.color,
                }}>{c.icon}</div>
                <div style={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: c.color, marginBottom: '0.4rem' }}>{c.label}</div>
                <div style={{ fontWeight: 600, fontSize: '0.95rem' }}>{c.value}</div>
              </div>
            ))}
          </div>
        </div>
        <style>{`
          .contact-info-card:hover { transform: translateY(-4px); border-color: rgba(255,255,255,0.15); }
          @media (max-width: 768px) { .contact-grid { grid-template-columns: 1fr !important; } }
        `}</style>
      </section>
    </>
  );
}
