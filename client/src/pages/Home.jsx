import { Link } from 'react-router-dom';
import { Sparkles, Cake, ArrowRight, ShieldCheck, Music, Flame, Heart, QrCode } from 'lucide-react';
import Seo from '../components/Seo.jsx';

const HIGHLIGHTS = [
  {
    icon: Music,
    title: 'A song for their birthday',
    desc: 'A birthday song starts when they open their letter.',
  },
  {
    icon: Flame,
    title: 'Blow out the candles',
    desc: 'Blow into your device, or use the on-screen button.',
  },
  {
    icon: Cake,
    title: 'Cut a slice of cake',
    desc: 'Move the knife across the cake to cut a slice.',
  },
  {
    icon: ShieldCheck,
    title: 'Easy to share',
    desc: 'Send the link or a QR code. No account is needed.',
  },
  {
    icon: QrCode,
    title: 'Made to travel',
    desc: 'Put the QR on a card, text it, or save it for a gift.',
  },
];

const STEPS = [
  { num: '01', title: 'Add names', desc: 'Tell us who the surprise is for and who it is from.' },
  { num: '02', title: 'Write a message', desc: 'Add a warm birthday message.' },
  { num: '03', title: 'Choose flowers', desc: 'Pick a bouquet and colors.' },
  { num: '04', title: 'Share the feeling', desc: 'Send the link or download a QR code.' },
];

export default function Home() {
  return (
    <main className="page home-page">
      <Seo
        title="Wishly — A Birthday Feeling in One Link"
        description="Lovingly vibe-coded to carry emotion across a single link. Create a personal birthday surprise with a letter, bouquet, music, and cake."
      />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="container hero-container">
          <div className="hero-badge">
            <Sparkles size={13} className="hero-badge-icon" />
            <span>Lovingly vibe-coded</span>
          </div>

          <h1 className="hero-heading">
            Turn one link into<br />
            <span className="hero-heading-gradient">a moment they feel.</span>
          </h1>

          <p className="hero-subheading">
            A personal letter, a bouquet, music, and cake—made for the person you want to make feel seen. Emotion over interface. One link is all it takes.
          </p>

          <div className="hero-actions">
            <Link to="/create" className="btn btn-primary btn-lg">
              <Sparkles size={16} />
              <span>Create a Surprise</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Minimal Quick Step Flow */}
          <div className="steps-grid">
            {STEPS.map((s) => (
              <div key={s.num} className="step-card">
                <span className="step-num">{s.num}</span>
                <h3 className="step-title">{s.title}</h3>
                <p className="step-desc">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Feature Highlights */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Designed for real delight</h2>
            <p className="section-subtitle">Every interaction is built to feel thoughtful and responsive.</p>
          </div>

          <div className="features-grid">
            {HIGHLIGHTS.map((item) => (
              <div key={item.title} className="feature-card">
                <div className="feature-icon-wrap">
                  <item.icon size={20} strokeWidth={2} />
                </div>
                <h3 className="feature-title">{item.title}</h3>
                <p className="feature-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Minimal CTA */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-card">
            <h2 className="cta-title">Ready to celebrate someone?</h2>
            <p className="cta-desc">Takes under 60 seconds to create and share. Completely free.</p>
            <Link to="/create" className="btn btn-primary btn-md">
              <Cake size={16} />
              <span>Start Now</span>
            </Link>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-inner">
          <span className="footer-brand">Wishly</span>
          <span className="footer-copy">Crafted for memorable celebrations</span>
        </div>
      </footer>
    </main>
  );
}
