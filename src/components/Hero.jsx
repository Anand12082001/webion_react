export default function Hero() {
  const marqueeItems = [
    'UI/UX Design', '·', 'Branding', '·', 'Web Development', '·',
    'Digital Marketing', '·', 'Motion Design', '·', 'Strategy', '·',
  ]

  return (
    <section id="hero" className="hero-section">
      {/* Background */}
      <div className="hero-bg">
        <div className="hero-blob hero-blob-1" />
        <div className="hero-blob hero-blob-2" />
        <div className="hero-circle hero-circle-1" />
        <div className="hero-circle hero-circle-2" />
      </div>

      {/* Content */}
      <div className="hero-content">
        <div className="hero-inner">
          <div className="hero-badge">
            <span className="hero-dot" />
            <span>Award-Winning Design Studio</span>
          </div>

          <h1 className="hero-title">
            Design that<br />
            <span className="hero-title-accent">moves</span> people.
          </h1>

          <p className="hero-tagline">
            We craft digital experiences that captivate, convert, and endure.
            Bold ideas meet meticulous execution.
          </p>

          <div className="hero-btns">
            <a href="#portfolio" className="btn-primary">View Our Work</a>
            <a href="#contact" className="btn-outline">
              Get Started <span className="btn-arrow">&#8594;</span>
            </a>
          </div>

          <div className="hero-stats">
            {[
              { number: '120+', label: 'Projects Delivered' },
              { number: '8 yrs', label: 'In the Industry' },
              { number: '94%', label: 'Client Retention' },
            ].map((stat) => (
              <div key={stat.label} className="hero-stat">
                <p className="hero-stat-number">{stat.number}</p>
                <p className="hero-stat-label">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="marquee-wrapper">
        <div className="marquee-track">
          {[...marqueeItems, ...marqueeItems, ...marqueeItems].map((item, i) => (
            <span key={i} className={item === '·' ? 'marquee-dot' : 'marquee-item'}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
