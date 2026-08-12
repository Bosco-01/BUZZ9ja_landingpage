import React from 'react';
import './Footer.css';
import logo from './logo.jpeg';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* ── Top row ── */}
        <div className="footer-top">

          {/* Brand */}
          <div className="footer-brand">
            <div className="footer-logo">
              <img src={logo} alt="Buzz9ja" className="footer-logo-img" />
            </div>
            <p className="footer-copy">
              © 2026 Buzz9ja · Maekandex<br />
              Communications Limited
            </p>
          </div>

          {/* Nav columns */}
          <div className="footer-nav">

            <div className="footer-col">
              <span className="footer-col-label">LEGAL</span>
              <ul className="footer-links">
                <li><a href="#terms" className="footer-link">Terms &amp; Conditions</a></li>
                <li><a href="#privacy" className="footer-link">Privacy Policy</a></li>
              </ul>
            </div>

            <div className="footer-col">
              <span className="footer-col-label">SUPPORT</span>
              <ul className="footer-links">
                <li>
                  <a href="mailto:hello@buzz9ja.com" className="footer-link">
                    hello@buzz9ja.com
                  </a>
                </li>
              </ul>
            </div>

            <div className="footer-col">
              <span className="footer-col-label">FOR VENDORS</span>
              <a href="#vendor" className="btn-vendor-footer">
                Vendor Login →
              </a>
            </div>

          </div>
        </div>

        {/* ── Divider ── */}
        <hr className="footer-divider" />

        {/* ── Bottom bar ── */}
        <div className="footer-bottom">
          <p className="footer-tagline">
            Buzz9ja — event discovery, ticketing &amp; verified vendors.
          </p>
          <div className="footer-socials">
            <a href="#instagram" className="social-btn" aria-label="Instagram">IG</a>
            <a href="#twitter" className="social-btn" aria-label="X / Twitter">X</a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
