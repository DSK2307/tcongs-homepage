import { useState, useEffect } from 'react';
import { FiMenu, FiX, FiArrowRight } from 'react-icons/fi';

const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'About', href: '#about' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
        padding: scrolled ? '0.9rem 0' : '1.3rem 0',
        background: scrolled ? 'rgba(6,6,10,0.85)' : 'transparent',
        backdropFilter: scrolled ? 'blur(24px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : 'none',
        transition: 'all 0.4s ease',
      }}>
        <div className="container flex justify-between items-center">
          {/* Logo */}
          <a href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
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

          {/* Desktop Nav */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }} className="hide-md">
            {navLinks.map(link => (
              <a key={link.label} href={link.href} style={{
                padding: '0.5rem 1rem', borderRadius: 8, fontSize: '0.9rem', fontWeight: 500,
                color: 'var(--text-muted)', transition: 'color 0.2s',
              }}
                onMouseEnter={e => e.target.style.color = '#fff'}
                onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
              >{link.label}</a>
            ))}
          </nav>

          {/* CTA */}
          <div className="flex gap-3 items-center hide-md">
            <a href="tel:+91" style={{ fontSize: '0.875rem', color: 'var(--text-muted)', fontWeight: 500 }}>+91 xxxxxx</a>
            <a href="#contact" className="btn btn-primary" style={{ padding: '0.6rem 1.4rem', fontSize: '0.875rem' }}>
              Let's Talk <FiArrowRight size={14} />
            </a>
          </div>

          {/* Mobile toggle */}
          <button onClick={() => setOpen(!open)} style={{
            background: 'rgba(255,255,255,0.06)', border: '1px solid var(--glass-border)',
            borderRadius: 8, padding: '0.5rem', color: '#fff', fontSize: '1.25rem',
            display: 'none'
          }} className="mobile-toggle">
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </header>

      {/* Mobile Menu */}
      <div style={{
        position: 'fixed', inset: 0, zIndex: 999,
        background: 'rgba(6,6,10,0.97)', backdropFilter: 'blur(30px)',
        display: open ? 'flex' : 'none',
        flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '2rem',
      }}>
        <button onClick={() => setOpen(false)} style={{
          position: 'absolute', top: 24, right: 24,
          background: 'rgba(255,255,255,0.08)', border: 'none', color: '#fff',
          borderRadius: 8, padding: '0.6rem', fontSize: '1.4rem', cursor: 'pointer'
        }}><FiX /></button>
        {navLinks.map(link => (
          <a key={link.label} href={link.href} onClick={() => setOpen(false)} style={{
            fontSize: '2rem', fontWeight: 700, color: '#fff',
            fontFamily: "'Outfit', sans-serif"
          }}>{link.label}</a>
        ))}
        <a href="#contact" className="btn btn-primary" onClick={() => setOpen(false)}>
          Let's Talk <FiArrowRight />
        </a>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .mobile-toggle { display: flex !important; align-items: center; justify-content: center; }
        }
      `}</style>
    </>
  );
}
