export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="footer">
      <div className="footer-inner">
        <a href="#" className="footer-logo">
          <span className="footer-logo-box">F</span>
          <span className="footer-logo-text">FORMA Studio</span>
        </a>
        <div className="footer-links">
          {['Services', 'Portfolio', 'Contact'].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="footer-link">{l}</a>
          ))}
        </div>
        <p className="footer-copy">&copy; {year} FORMA Studio. All rights reserved.</p>
      </div>
    </footer>
  )
}
