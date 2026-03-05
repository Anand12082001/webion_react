import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.message.trim()) e.message = 'Message is required'
    else if (form.message.trim().length < 10) e.message = 'At least 10 characters'
    return e
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) { setErrors(errs); return }
    setLoading(true)
    await new Promise((r) => setTimeout(r, 1500))
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <section id="contact" className="contact-section">
      <div className="section-container">
        <div className="section-header">
          <span className="section-label">Contact Us</span>
          <h2 className="section-title">
            Let's build something <span className="accent">great</span>.
          </h2>
        </div>

        <div className="contact-layout">
          {/* Info */}
          <div className="contact-info">
            <p className="contact-intro">
              Have a project in mind? Drop us a message and we'll get back to you within 24 hours.
            </p>
            <div className="contact-details">
              {[
                { label: 'Email', value: 'hello@formastudio.co' },
                { label: 'Phone', value: '+1 (555) 234-5678' },
                { label: 'Location', value: 'New York, NY' },
              ].map((item) => (
                <div key={item.label} className="contact-detail-item">
                  <span className="contact-detail-label">{item.label}</span>
                  <span className="contact-detail-value">{item.value}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div className="contact-form-wrap">
            {submitted ? (
              <div className="contact-success">
                <div className="success-icon">&#10003;</div>
                <h3 className="success-title">Message sent!</h3>
                <p className="success-desc">Thank you for reaching out. We'll be in touch within 24 hours.</p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', message: '' }) }}
                  className="success-btn"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="contact-form" noValidate>
                <div className="form-row">
                  <div className="form-field">
                    <label className="form-label">Your Name</label>
                    <input
                      type="text" name="name" value={form.name}
                      onChange={handleChange} placeholder="Jane Smith"
                      className={`form-input ${errors.name ? 'form-input-error' : ''}`}
                    />
                    {errors.name && <span className="form-error">{errors.name}</span>}
                  </div>
                  <div className="form-field">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email" name="email" value={form.email}
                      onChange={handleChange} placeholder="jane@example.com"
                      className={`form-input ${errors.email ? 'form-input-error' : ''}`}
                    />
                    {errors.email && <span className="form-error">{errors.email}</span>}
                  </div>
                </div>
                <div className="form-field">
                  <label className="form-label">Your Message</label>
                  <textarea
                    name="message" value={form.message}
                    onChange={handleChange} placeholder="Tell us about your project..."
                    rows={5}
                    className={`form-input form-textarea ${errors.message ? 'form-input-error' : ''}`}
                  />
                  {errors.message && <span className="form-error">{errors.message}</span>}
                </div>
                <button type="submit" disabled={loading} className="btn-primary">
                  {loading ? 'Sending...' : 'Send Message &#8594;'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
