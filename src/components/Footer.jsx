import { FiTwitter, FiInstagram, FiLinkedin, FiDribbble, FiGithub, FiArrowUp } from 'react-icons/fi';

const footerLinks = {
  Services: ['Web Development', 'Mobile Apps', 'UI/UX Design', 'SaaS Products', 'E-Commerce', 'Custom Software'],
  Company: ['About Us', 'Our Team', 'Portfolio', 'Careers', 'Blog', 'Contact'],
  Technologies: ['React.js', 'Next.js', 'Flutter', 'Node.js', 'AWS', 'Figma'],
};

export default function Footer() {
  return (
    <footer style={{ background: '#030305', borderTop: '1px solid var(--glass-border)' }}>
      <div className="container" style={{ paddingTop: '4rem', paddingBottom: '2rem' }}>

        {/* Top */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '3rem', marginBottom: '4rem', flexWrap: 'wrap' }} className="footer-grid">
          {/* Brand */}
          <div>
            <a href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: 'linear-gradient(135deg, #E51A4B, #7C3AED)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontFamily: "'Outfit', sans-serif", fontWeight: 900, fontSize: '1.1rem', color: '#fff'
              }}>T</div>
              <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: '1.3rem', letterSpacing: '-0.5px' }}>
                tcongs<span style={{ color: 'var(--primary)' }}>.</span>
              </span>
            </a>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem', lineHeight: 1.75, maxWidth: 300, marginBottom: '1.5rem' }}>
              Tcongs Infotech — a full-service digital product agency transforming ideas into world-class digital experiences since 2017.
            </p>
            {/* Social */}
            <div style={{ display: 'flex', gap: '0.6rem' }}>
              {[FiTwitter, FiInstagram, FiLinkedin, FiDribbble, FiGithub].map((Icon, i) => (
                <a key={i} href="#" style={{
                  width: 36, height: 36, borderRadius: 9, display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'rgba(255,255,255,0.05)', border: '1px solid var(--glass-border)',
                  color: 'var(--text-dim)', fontSize: '0.95rem', transition: 'all 0.3s',
                }}
                  onMouseEnter={e => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)'; e.currentTarget.style.background = 'rgba(255,255,255,0.1)'; }}
                  onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-dim)'; e.currentTarget.style.borderColor = 'var(--glass-border)'; e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; }}
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 style={{ fontWeight: 700, fontSize: '0.875rem', letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: '1.25rem', color: 'rgba(255,255,255,0.6)' }}>
                {heading}
              </h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {links.map(link => (
                  <li key={link}>
                    <a href="#" style={{ color: 'var(--text-muted)', fontSize: '0.875rem', transition: 'color 0.2s' }}
                      onMouseEnter={e => e.target.style.color = '#fff'}
                      onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}>
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid var(--glass-border)', paddingTop: '2rem',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem'
        }}>
          <p style={{ color: 'var(--text-dim)', fontSize: '0.825rem' }}>
            © {new Date().getFullYear()} Tcongs Infotech. All rights reserved. Crafted with ❤️ in India.
          </p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map(l => (
              <a key={l} href="#" style={{ color: 'var(--text-dim)', fontSize: '0.8rem', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = 'var(--text-muted)'}
                onMouseLeave={e => e.target.style.color = 'var(--text-dim)'}>{l}</a>
            ))}
          </div>
        </div>
      </div>

      {/* Back to top */}
      <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} style={{
        position: 'fixed', bottom: 24, right: 24, zIndex: 500,
        width: 44, height: 44, borderRadius: 12,
        background: 'linear-gradient(135deg, #E51A4B, #7C3AED)',
        border: 'none', color: '#fff', cursor: 'pointer',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        boxShadow: '0 8px 24px rgba(229,26,75,0.4)',
        transition: 'transform 0.3s, box-shadow 0.3s',
      }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 32px rgba(229,26,75,0.5)'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 8px 24px rgba(229,26,75,0.4)'; }}
      >
        <FiArrowUp size={18} />
      </button>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 480px) {
          .footer-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
