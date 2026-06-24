export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <h3>Secure<span className="text-accent">Eye</span></h3>
            <p>Professional CCTV security solutions for homes and businesses in Karachi.</p>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <a href="#hero">Home</a>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="footer-links">
            <h4>Services</h4>
            <a href="#services">CCTV Installation</a>
            <a href="#services">Repair & Maintenance</a>
            <a href="#services">Remote Access</a>
            <a href="#services">Security Solutions</a>
          </div>
          <div className="footer-links">
            <h4>Contact</h4>
            <p>0318-2752842</p>
            <p>Karachi, Pakistan</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Secure Eye CCTV — Muhammad Muzzammil. All rights reserved.</p>
          <p className="footer-tagline">Your safety is our priority 🛡️</p>
        </div>
      </div>
    </footer>
  )
}
