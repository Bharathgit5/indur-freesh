export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <div className="footer-inner">
        <div className="footer-col">
          <div className="logo">
            <span className="logo-mark">🌿</span>
            <div>
              <div className="logo-name" style={{ color: '#fff' }}>Indur Freesh</div>
              <div className="logo-tag" style={{ color: '#bfe0cc' }}>Farm to door, same day</div>
            </div>
          </div>
          <p className="footer-blurb">
            Farm-fresh fruits and vegetables delivered across Indur and
            nearby areas — ordered in minutes, no app required.
          </p>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <p>📍 Indur, Telangana</p>
          <p>📞 +91 98765 43210</p>
          <p>✉️ hello@indurfreesh.in</p>
        </div>

        <div className="footer-col">
          <h4>Hours</h4>
          <p>Monday – Saturday: 7am – 8pm</p>
          <p>Sunday: 8am – 2pm</p>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Indur Freesh. Made with care, delivered fresh.
      </div>
    </footer>
  )
}
