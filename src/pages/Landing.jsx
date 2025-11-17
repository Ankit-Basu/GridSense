import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const img1 = new URL('../../photo1.jpg', import.meta.url).href;
const img2 = new URL('../../photo2.jpg', import.meta.url).href;
const img3 = new URL('../../photo3.avif', import.meta.url).href;
const img4 = new URL('../../photo4.jpg', import.meta.url).href;
const img5 = new URL('../../photo5.jpg', import.meta.url).href;
const img6 = new URL('../../photo6.jpg', import.meta.url).href;
const img7 = new URL('../../photo7.jpg', import.meta.url).href;
const img8 = new URL('../../photo8.jpg', import.meta.url).href;

export default function Landing() {
  const navigate = useNavigate();
  const images = [img1, img2, img3, img4, img5, img6, img7, img8];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((prev) => (prev + 1) % images.length), 4000);
    return () => clearInterval(id);
  }, [images.length]);

  const onLogin = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  const onSignup = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)', position: 'relative' }}>
      <div className="blur-orb" style={{ width: 180, height: 180, background: 'radial-gradient(circle at 30% 30%, rgba(32,227,178,0.35), transparent 60%)', top: 60, left: 40 }}></div>
      <div className="blur-orb" style={{ width: 220, height: 220, background: 'radial-gradient(circle at 70% 70%, rgba(59,130,246,0.25), transparent 60%)', top: 240, right: 80, animationDelay: '1s' }}></div>
      <div className="blur-orb" style={{ width: 140, height: 140, background: 'radial-gradient(circle at 50% 50%, rgba(239,68,68,0.22), transparent 60%)', bottom: 120, left: 120, animationDelay: '2s' }}></div>
      <header style={{ padding: '24px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 10, background: 'rgba(15,23,42,0.55)', backdropFilter: 'blur(12px)', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{ width: 10, height: 10, borderRadius: '50%', background: 'var(--accent)', boxShadow: '0 0 12px rgba(32,227,178,0.6)' }}></div>
          <div style={{ color: 'white', fontSize: '20px', fontWeight: 700 }}>GridSense</div>
        </div>
        <nav style={{ display: 'flex', gap: '16px' }}>
          <a style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none', fontSize: 14 }} href="#features">Features</a>
          <a style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none', fontSize: 14 }} href="#gallery">Gallery</a>
          <a style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none', fontSize: 14 }} href="#contact">Contact</a>
          <Link to="/about" style={{ color: 'rgba(255,255,255,0.9)', textDecoration: 'none', fontSize: 14 }}>About</Link>
          <Link to="/login" style={{ color: 'rgba(255,255,255,0.9)', textDecoration: 'none', fontSize: 14 }}>Login</Link>
          <Link to="/signup" style={{ color: 'rgba(255,255,255,0.9)', textDecoration: 'none', fontSize: 14 }}>Sign Up</Link>
        </nav>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="glass-light" style={{ padding: '10px 16px', borderRadius: '24px', border: 'none', color: 'white', cursor: 'pointer' }} onClick={() => setAuthMode('login')}>Login</button>
          <button className="glass-light" style={{ padding: '10px 16px', borderRadius: '24px', border: 'none', color: 'white', cursor: 'pointer' }} onClick={() => setAuthMode('signup')}>Sign Up</button>
          <Link to="/dashboard" className="glass" style={{ padding: '10px 16px', borderRadius: '24px', color: 'white', textDecoration: 'none' }}>Go to Dashboard</Link>
        </div>
      </header>

      <section style={{ padding: '24px 32px' }}>
        <div className="hero-section glass fade-in" style={{ padding: '40px', borderRadius: '20px', display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '24px', alignItems: 'center' }}>
          <img className="hero-bg kenburns" src={img7} alt="background" />
          <div className="hero-overlay"></div>
          <div className="slide-up">
            <div className="gradient-text" style={{ fontSize: '46px', fontWeight: 800, letterSpacing: '-0.5px' }}>Smarter Energy. Classy Insights.</div>
            <div style={{ marginTop: '12px', color: 'var(--text-secondary)', fontSize: '16px', fontWeight: 500 }}>A glassmorphic dashboard to monitor usage, costs and emissions for India.</div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '24px' }}>
              <button className="glass-light" style={{ padding: '12px 18px', borderRadius: '24px', border: 'none', color: 'white', cursor: 'pointer' }} onClick={() => setAuthMode('signup')}>Get Started</button>
              <button className="glass" style={{ padding: '12px 18px', borderRadius: '24px', border: 'none', color: 'white', cursor: 'pointer' }} onClick={() => navigate('/dashboard')}>View Dashboard</button>
            </div>
          </div>
          <div className="glass-light slide-up" style={{ padding: '20px', borderRadius: '16px' }}>
            <div style={{ color: 'white', fontSize: '18px', fontWeight: 600, marginBottom: '8px' }}>Get Started</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: 13, marginBottom: 12 }}>Create an account or login to access your dashboard.</div>
            <div style={{ display: 'flex', gap: 10 }}>
              <Link to="/signup" className="glass" style={{ padding: '10px 14px', borderRadius: 12, color: 'white', textDecoration: 'none' }}>Sign Up</Link>
              <Link to="/login" className="glass-light" style={{ padding: '10px 14px', borderRadius: 12, color: 'white', textDecoration: 'none' }}>Login</Link>
            </div>
          </div>
        </div>
      </section>

      <section id="features" style={{ padding: '24px 32px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '16px' }}>
          <div className="pixel-card slide-up" style={{ padding: 20, position: 'relative' }}>
            <div className="pixel-grid"></div>
            <div style={{ fontSize: 18, color: 'white', fontWeight: 700 }}>Live Insights</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: 13, marginTop: 8 }}>Usage, cost and emissions with elegant charts.</div>
          </div>
          <div className="pixel-card slide-up" style={{ padding: 20, position: 'relative' }}>
            <div className="pixel-grid"></div>
            <div style={{ fontSize: 18, color: 'white', fontWeight: 700 }}>Smart Forecasts</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: 13, marginTop: 8 }}>Predictive trends for informed decisions.</div>
          </div>
          <div className="pixel-card slide-up" style={{ padding: 20, position: 'relative' }}>
            <div className="pixel-grid"></div>
            <div style={{ fontSize: 18, color: 'white', fontWeight: 700 }}>India-Ready</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: 13, marginTop: 8 }}>Tariffs and display tailored for ₹.</div>
          </div>
        </div>
      </section>

      <section id="gallery" style={{ padding: '24px 32px' }}>
        <div className="masonry">
          {[img1, img2, img3, img4, img5, img6, img7, img8].map((src, i) => (
            <div key={i} className="masonry-item">
              <div className="glass-card image-card" style={{ overflow: 'hidden' }}>
                <img src={src} alt={`gallery-${i+1}`} style={{ width: '100%', height: 'auto', display: 'block' }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{ padding: '24px 32px' }}>
        <div className="chroma-grid glass" style={{ padding: 24, borderRadius: 16 }}>
          <div className="chrome-gallery">
            {[img1, img7, img3, img5, img2, img8].map((src, i) => (
              <div key={i} className="chrome-tile">
                <img src={src} alt={`chrome-${i+1}`} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer id="contact" style={{ padding: '24px 32px', color: 'var(--text-secondary)', fontSize: '12px' }}>
        <div className="glass-light" style={{ padding: 24, borderRadius: 16 }}>
          <div className="footer-grid">
            <div>
              <div style={{ color: 'white', fontSize: 16, fontWeight: 700 }}>GridSense</div>
              <div style={{ marginTop: 8 }}>Smarter Energy. Classy Insights.</div>
            </div>
            <div>
              <div style={{ color: 'white', fontSize: 14, fontWeight: 600 }}>Links</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 8 }}>
                <Link to="/dashboard" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Dashboard</Link>
                <Link to="/about" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>About Us</Link>
                <a href="#features" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Features</a>
                <a href="#gallery" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Gallery</a>
              </div>
            </div>
            <div>
              <div style={{ color: 'white', fontSize: 14, fontWeight: 600 }}>Legal</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6, marginTop: 8 }}>
                <a href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Privacy</a>
                <a href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Terms</a>
                <a href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>Support</a>
              </div>
            </div>
            <div>
              <div style={{ color: 'white', fontSize: 14, fontWeight: 600 }}>Contact</div>
              <div style={{ display: 'flex', gap: 10, marginTop: 8 }}>
                <a href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>✉️</a>
                <a href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>🔗</a>
                <a href="#" style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}>🐦</a>
              </div>
            </div>
          </div>
          <div style={{ marginTop: 16, display: 'flex', justifyContent: 'space-between' }}>
            <div>© {new Date().getFullYear()} GridSense</div>
            <div>Made with glassmorphic design</div>
          </div>
        </div>
      </footer>
    </div>
  );
}