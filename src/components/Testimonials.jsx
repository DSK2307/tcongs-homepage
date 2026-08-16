import { FiArrowRight, FiStar, FiPhone, FiMail, FiMapPin } from 'react-icons/fi';

const testimonials = [
  {
    name: 'Rajesh Kumar',
    role: 'CEO, FinTech Solutions India',
    quote: 'Tcongs delivered our fintech dashboard in record time with exceptional quality. Their attention to detail in UI/UX is remarkable. We saw a 40% increase in user engagement post-launch.',
    avatar: '#E51A4B',
    initials: 'RK',
  },
  {
    name: 'Priya Sharma',
    role: 'Founder, HealthBridge',
    quote: "The mobile app they built for us has a 4.9 rating on the App Store. Tcongs didn't just build an app — they built a product. Their team is responsive, creative, and truly professional.",
    avatar: '#7C3AED',
    initials: 'PS',
  },
  {
    name: 'Anil Mehta',
    role: 'CTO, BuilderPro',
    quote: 'We chose Tcongs to build our SaaS platform from scratch. They exceeded every expectation — scalable architecture, clean code, and a beautiful interface. Highly recommend!',
    avatar: '#06B6D4',
    initials: 'AM',
  },
];

export default function Testimonials() {
  return (
    <section id="about" style={{ background: 'var(--bg)' }}>
      <div className="container">

        {/* About + Team split */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center', marginBottom: '7rem' }} className="about-grid">
          {/* Image */}
          <div style={{ position: 'relative' }} className="anim-slide-left">
            <img src="/team.png" alt="Tcongs team" style={{
              width: '100%', borderRadius: 24, display: 'block',
              border: '1px solid var(--glass-border)',
              boxShadow: '0 30px 80px rgba(124,58,237,0.2)',
            }} className="float-anim" />
            {/* Floating badge */}
            <div style={{
              position: 'absolute', bottom: -20, right: -20,
              background: 'linear-gradient(135deg, #E51A4B, #7C3AED)',
              borderRadius: 20, padding: '1.25rem 1.5rem', textAlign: 'center',
              boxShadow: '0 16px 40px rgba(229,26,75,0.4)',
            }}>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontSize: '2.5rem', fontWeight: 900, lineHeight: 1, color: '#fff' }}>7+</div>
              <div style={{ fontSize: '0.78rem', fontWeight: 600, color: 'rgba(255,255,255,0.75)', marginTop: '0.25rem' }}>Years of<br />Excellence</div>
            </div>
          </div>

          {/* Content */}
          <div className="anim-slide-right">
            <div className="section-label label-cyan mb-4" style={{ marginBottom: '1rem' }}>About Tcongs</div>
            <h2 style={{
              fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(1.8rem, 3vw, 2.6rem)',
              fontWeight: 800, letterSpacing: '-1px', lineHeight: 1.2, marginBottom: '1.25rem',
            }}>
              <span className="gradient-text">Your Trusted Technology</span><br />
              <span className="gradient-primary">Partner Since 2017</span>
            </h2>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '1rem', fontSize: '0.95rem' }}>
              Tcongs Infotech is a full-service digital product agency based in India, serving global clients across the US, UK, UAE, and beyond. We specialize in crafting intelligent, scalable digital products.
            </p>
            <p style={{ color: 'var(--text-muted)', lineHeight: 1.8, marginBottom: '2rem', fontSize: '0.95rem' }}>
              Our team of 40+ engineers, designers, and strategists operates at the intersection of technology and design — bringing your vision to life with precision and purpose.
            </p>
            {[
              'End-to-end project ownership — from discovery to delivery',
              'Dedicated project managers and transparent communication',
              'On-time delivery with agile development methodology',
            ].map((p, i) => (
              <div key={i} style={{ display: 'flex', gap: '0.75rem', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                <div style={{ width: 20, height: 20, borderRadius: '50%', background: 'rgba(229,26,75,0.15)', border: '1px solid rgba(229,26,75,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: 2 }}>
                  <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--primary)' }} />
                </div>
                <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>{p}</span>
              </div>
            ))}
            <a href="#contact" className="btn btn-primary" style={{ marginTop: '2rem', display: 'inline-flex' }}>
              Start a Conversation <FiArrowRight />
            </a>
          </div>
        </div>

        {/* Testimonials */}
        <div className="text-center mb-12 anim-fade-up">
          <div className="section-label label-purple mx-auto mb-4" style={{ width: 'fit-content', marginBottom: '1rem' }}>
            Testimonials
          </div>
          <h2 style={{
            fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(1.8rem, 3vw, 2.6rem)',
            fontWeight: 800, letterSpacing: '-1px', lineHeight: 1.2
          }}>
            <span className="gradient-text">What Our Clients</span>{' '}
            <span className="gradient-primary">Say About Us</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1.25rem' }} className="testimonial-grid">
          {testimonials.map((t, i) => (
            <div key={i} style={{
              padding: '2rem', borderRadius: 20,
              background: 'rgba(255,255,255,0.03)', border: '1px solid var(--glass-border)',
              transition: 'all 0.3s ease',
            }} className="review-card">
              {/* Stars */}
              <div style={{ display: 'flex', gap: 3, marginBottom: '1.25rem' }}>
                {[...Array(5)].map((_, s) => <FiStar key={s} size={14} style={{ color: '#FACC15', fill: '#FACC15' }} />)}
              </div>
              {/* Quote */}
              <p style={{ color: 'var(--text-muted)', lineHeight: 1.7, fontSize: '0.9rem', marginBottom: '1.5rem', fontStyle: 'italic' }}>
                "{t.quote}"
              </p>
              {/* Author */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <div style={{
                  width: 44, height: 44, borderRadius: '50%', background: `linear-gradient(135deg, ${t.avatar}, ${t.avatar}99)`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 700, fontSize: '0.9rem', color: '#fff', flexShrink: 0,
                }}>{t.initials}</div>
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.9rem' }}>{t.name}</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{t.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        .review-card:hover { transform: translateY(-5px); border-color: rgba(255,255,255,0.15); }
        @media (max-width: 900px) {
          .about-grid { grid-template-columns: 1fr !important; gap: 2.5rem !important; }
          .testimonial-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
