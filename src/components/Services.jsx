const services = [
  {
    number: '01',
    title: 'UI/UX Design',
    description: 'Human-centered design that balances beauty with function. Interfaces that delight users and drive measurable results.',
    icon: '⬡',
    tags: ['Wireframing', 'Prototyping', 'User Testing'],
  },
  {
    number: '02',
    title: 'Web Development',
    description: 'Fast, accessible, and scalable web applications built with modern frameworks. Performance is our baseline, not our goal.',
    icon: '◈',
    tags: ['Next.js', 'React', 'Full-Stack'],
  },
  {
    number: '03',
    title: 'Brand Identity',
    description: 'Strategic branding that communicates your values with clarity and confidence. Logos, systems, and guidelines that scale.',
    icon: '◎',
    tags: ['Logo Design', 'Style Guides', 'Typography'],
  },
  {
    number: '04',
    title: 'Digital Marketing',
    description: 'Data-driven campaigns that connect your brand to the right audience at the right moment. Strategy and analytics unified.',
    icon: '◉',
    tags: ['SEO', 'Paid Ads', 'Analytics'],
  },
]

export default function Services() {
  return (
    <section id="services" className="services-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-label">What We Do</span>
          <div className="section-title-row">
            <h2 className="section-title">
              Services built<br />for <span className="accent">impact</span>.
            </h2>
            <p className="section-desc">
              From concept to launch, we cover every discipline needed to build something truly remarkable.
            </p>
          </div>
        </div>

        <div className="services-grid">
          {services.map((service) => (
            <div key={service.title} className="service-card">
              <span className="service-number">{service.number}</span>
              <div className="service-icon">{service.icon}</div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.description}</p>
              <div className="service-tags">
                {service.tags.map((tag) => (
                  <span key={tag} className="service-tag">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
