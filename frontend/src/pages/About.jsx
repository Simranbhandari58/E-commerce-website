import { Link } from 'react-router-dom';
import storyCushion from '../assets/product images/cushion_05.png';

function About() {
  return (
    <div className="about-page">
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <div className="page-header-content">
            <h1>Our Craft</h1>
            <p>Preserving centuries of Indian textile heritage, one stitch at a time</p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="section" style={{background: 'var(--white)'}}>
        <div className="container">
          <div className="about-story">
            <div className="about-image" style={{ padding: '32px', background: 'linear-gradient(135deg, var(--cream) 0%, var(--white) 100%)' }}>
              <img
                src={storyCushion}
                alt="Hand-embroidered peacock cushion cover by Kesar Kreation Threads"
                style={{ width: '100%', height: '100%', objectFit: 'contain' }}
              />
            </div>
            <div className="about-content">
              <h2>The Kesar Kreation Story</h2>
              <p>
                Founded in the heart of Jaipur, Rajasthan, Kesar Kreation Threads began as a
                small family workshop dedicated to preserving the ancient art of hand embroidery.
                For over three generations, our artisans have mastered techniques passed down
                through centuries, creating textiles that tell stories of India's rich cultural tapestry.
              </p>
              <p>
                Today, we bridge traditional craftsmanship with contemporary design, bringing
                handcrafted luxury to discerning UK boutiques. Each cushion cover in our collection
                represents hours of meticulous handwork - from the initial design sketch to the
                final stitch - ensuring that every piece carries the soul of its maker.
              </p>
              <p>
                Our name, <strong>"Kesar"</strong> (meaning saffron in Hindi), symbolizes the precious
                golden threads that weave through our work - a reminder that true beauty lies
                in the details that machines cannot replicate.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Craft Process */}
      <section className="section craft-process" aria-labelledby="process-title">
        <div className="container">
          <div className="section-header">
            <h2 id="process-title">Our Craft Process</h2>
            <p>From raw cotton to finished masterpiece - every step matters</p>
          </div>
          <div className="process-steps">
            <article className="process-step" data-step="1">
              <div className="process-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"></path>
                </svg>
              </div>
              <h3>Design & Pattern Making</h3>
              <p>Master designers create original motifs inspired by Mughal architecture, Rajasthani folk art, and nature, translating them into detailed embroidery charts.</p>
            </article>
            <article className="process-step" data-step="2">
              <div className="process-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
                </svg>
              </div>
              <h3>Fabric Selection & Cutting</h3>
              <p>Premium cotton canvas duck (280-320 GSM) is hand-selected for quality, then precisely cut to size - 16x16, 18x18, or 20x20 inches.</p>
            </article>
            <article className="process-step" data-step="3">
              <div className="process-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <h3>Hand Embroidery</h3>
              <p>Skilled artisans - many from generational embroidery families - hand-stitch each design using silk and cotton threads, taking 8-20 hours per piece.</p>
            </article>
            <article className="process-step" data-step="4">
              <div className="process-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
                  <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
                  <line x1="12" y1="22.08" x2="12" y2="12"></line>
                </svg>
              </div>
              <h3>Assembly & Finishing</h3>
              <p>Each cover is assembled with hidden YKK zippers, reinforced corners, and undergoes rigorous quality inspection before packing.</p>
            </article>
            <article className="process-step" data-step="5">
              <div className="process-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="2" y1="12" x2="22" y2="12"></line>
                  <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
                </svg>
              </div>
              <h3>Global Shipping</h3>
              <p>Carefully packaged in eco-friendly materials and shipped worldwide with tracking, reaching UK boutiques in 7-14 business days.</p>
            </article>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="section" style={{background: 'var(--maroon)', color: 'var(--cream)'}}>
        <div className="container">
          <div className="section-header">
            <h2 style={{color: 'var(--cream)'}}>Our Values</h2>
            <p style={{color: 'rgba(245, 240, 232, 0.8)'}}>The principles that guide every decision we make</p>
          </div>
          <div className="craft-grid">
            <article className="craft-card" style={{background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(200,169,81,0.2)'}}>
              <div className="craft-icon" style={{background: 'rgba(200,169,81,0.2)'}}>
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
                </svg>
              </div>
              <h3 style={{color: 'var(--cream)'}}>Authenticity</h3>
              <p style={{color: 'rgba(245,240,232,0.8)'}}>Every piece is genuinely handcrafted - no machine embroidery, no shortcuts, no compromise on traditional techniques.</p>
            </article>
            <article className="craft-card" style={{background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(200,169,81,0.2)'}}>
              <div className="craft-icon" style={{background: 'rgba(200,169,81,0.2)'}}>
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
              </div>
              <h3 style={{color: 'var(--cream)'}}>Sustainability</h3>
              <p style={{color: 'rgba(245,240,232,0.8)'}}>Natural cotton canvas, azo-free dyes, minimal waste production, and fair wages for every artisan in our workshop.</p>
            </article>
            <article className="craft-card" style={{background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(200,169,81,0.2)'}}>
              <div className="craft-icon" style={{background: 'rgba(200,169,81,0.2)'}}>
                <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <h3 style={{color: 'var(--cream)'}}>Community</h3>
              <p style={{color: 'rgba(245,240,232,0.8)'}}>We employ 40+ artisans from local communities, preserving livelihoods and passing skills to the next generation.</p>
            </article>
          </div>
        </div>
      </section>

      {/* Wholesale CTA */}
      <section className="section" style={{background: 'var(--white)'}}>
        <div className="container">
          <div style={{textAlign: 'center', maxWidth: '700px', margin: '0 auto'}}>
            <h2>Ready to Partner with Us?</h2>
            <p style={{fontSize: '18px', color: 'var(--gray)', margin: '16px 0 32px', fontFamily: 'var(--font-serif)', fontStyle: 'italic'}}>
              Bring authentic Indian craftsmanship to your boutique
            </p>
            <p style={{color: 'var(--gray)', marginBottom: '32px', lineHeight: '1.8'}}>
              Join our network of UK retailers offering exclusive hand-embroidered collections.
              Flexible MOQs, custom colorways, and dedicated wholesale support.
            </p>
            <Link to="/wholesale" className="btn btn-lg btn-primary">
              Become a Stockist
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default About;