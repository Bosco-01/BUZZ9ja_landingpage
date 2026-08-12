import React from 'react';
import './About.css';

/* ── tiny CSS-drawn QR code (decorative) ── */
const QRCode = () => (
  <svg className="qr-svg" viewBox="0 0 21 21" xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges">
    <rect x="0" y="0" width="7" height="7" fill="#1a1a1a"/>
    <rect x="1" y="1" width="5" height="5" fill="#fff"/>
    <rect x="2" y="2" width="3" height="3" fill="#1a1a1a"/>
    <rect x="14" y="0" width="7" height="7" fill="#1a1a1a"/>
    <rect x="15" y="1" width="5" height="5" fill="#fff"/>
    <rect x="16" y="2" width="3" height="3" fill="#1a1a1a"/>
    <rect x="0" y="14" width="7" height="7" fill="#1a1a1a"/>
    <rect x="1" y="15" width="5" height="5" fill="#fff"/>
    <rect x="2" y="16" width="3" height="3" fill="#1a1a1a"/>
    <rect x="8" y="0" width="1" height="1" fill="#1a1a1a"/>
    <rect x="10" y="0" width="1" height="1" fill="#1a1a1a"/>
    <rect x="12" y="0" width="1" height="1" fill="#1a1a1a"/>
    <rect x="9" y="2" width="1" height="1" fill="#1a1a1a"/>
    <rect x="11" y="2" width="2" height="1" fill="#1a1a1a"/>
    <rect x="8" y="4" width="2" height="1" fill="#1a1a1a"/>
    <rect x="12" y="4" width="1" height="1" fill="#1a1a1a"/>
    <rect x="8" y="6" width="1" height="1" fill="#1a1a1a"/>
    <rect x="10" y="6" width="3" height="1" fill="#1a1a1a"/>
    <rect x="0" y="8" width="3" height="1" fill="#1a1a1a"/>
    <rect x="4" y="8" width="2" height="1" fill="#1a1a1a"/>
    <rect x="8" y="8" width="1" height="1" fill="#1a1a1a"/>
    <rect x="10" y="8" width="1" height="1" fill="#1a1a1a"/>
    <rect x="12" y="8" width="2" height="1" fill="#1a1a1a"/>
    <rect x="15" y="8" width="2" height="1" fill="#1a1a1a"/>
    <rect x="19" y="8" width="2" height="1" fill="#1a1a1a"/>
    <rect x="1" y="10" width="1" height="1" fill="#1a1a1a"/>
    <rect x="3" y="10" width="2" height="1" fill="#1a1a1a"/>
    <rect x="7" y="10" width="2" height="1" fill="#1a1a1a"/>
    <rect x="11" y="10" width="1" height="1" fill="#1a1a1a"/>
    <rect x="14" y="10" width="1" height="1" fill="#1a1a1a"/>
    <rect x="17" y="10" width="3" height="1" fill="#1a1a1a"/>
    <rect x="0" y="12" width="2" height="1" fill="#1a1a1a"/>
    <rect x="4" y="12" width="1" height="1" fill="#1a1a1a"/>
    <rect x="6" y="12" width="1" height="1" fill="#1a1a1a"/>
    <rect x="9" y="12" width="2" height="1" fill="#1a1a1a"/>
    <rect x="13" y="12" width="3" height="1" fill="#1a1a1a"/>
    <rect x="18" y="12" width="2" height="1" fill="#1a1a1a"/>
    <rect x="8" y="14" width="2" height="1" fill="#1a1a1a"/>
    <rect x="12" y="14" width="1" height="1" fill="#1a1a1a"/>
    <rect x="15" y="14" width="2" height="1" fill="#1a1a1a"/>
    <rect x="19" y="14" width="2" height="1" fill="#1a1a1a"/>
    <rect x="8" y="16" width="1" height="1" fill="#1a1a1a"/>
    <rect x="11" y="16" width="2" height="1" fill="#1a1a1a"/>
    <rect x="14" y="16" width="1" height="1" fill="#1a1a1a"/>
    <rect x="17" y="16" width="1" height="1" fill="#1a1a1a"/>
    <rect x="8" y="18" width="3" height="1" fill="#1a1a1a"/>
    <rect x="13" y="18" width="2" height="1" fill="#1a1a1a"/>
    <rect x="17" y="18" width="4" height="1" fill="#1a1a1a"/>
    <rect x="8" y="20" width="1" height="1" fill="#1a1a1a"/>
    <rect x="11" y="20" width="1" height="1" fill="#1a1a1a"/>
    <rect x="14" y="20" width="2" height="1" fill="#1a1a1a"/>
    <rect x="18" y="20" width="3" height="1" fill="#1a1a1a"/>
  </svg>
);

const DiamondIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.7 10.3L12 3l9.3 7.3L12 21z"/>
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12"/>
  </svg>
);

const TicketIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="10" rx="2"/>
    <line x1="9" y1="7" x2="9" y2="17"/>
    <line x1="15" y1="7" x2="15" y2="17"/>
  </svg>
);

const StoreIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l1-5h16l1 5"/>
    <rect x="2" y="9" width="20" height="12" rx="1"/>
    <path d="M9 21V9"/>
    <path d="M15 21V9"/>
  </svg>
);

const features = [
  {
    id: 'event-discovery',
    icon: <DiamondIcon />,
    title: 'Event discovery',
    desc: 'Browse and search events near you as a guest, or sign in for personalised picks.',
    dark: false,
  },
  {
    id: 'nin-verification',
    icon: <CheckIcon />,
    title: 'NIN vendor verification',
    desc: 'Every vendor is identity-checked before they can list, so events are trustworthy.',
    dark: false,
  },
  {
    id: 'in-app-ticketing',
    icon: <TicketIcon />,
    title: 'In-app ticketing',
    desc: 'Book or RSVP directly in the app — your ticket lives on your phone, ready to go.',
    dark: false,
  },
  {
    id: 'vendor-portal',
    icon: <StoreIcon />,
    title: 'Vendor web portal',
    desc: 'Manage listings and bookings from a full admin dashboard on the web.',
    dark: true,
    link: 'Open vendor portal →',
  },
];

const About = () => {
  return (
    <>
      {/* Sticky CTA bar */}
      <div className="sticky-cta-bar">
        <div className="sticky-inner">
          <p className="sticky-tagline">Two taps to your next weekend plan.</p>
          <div className="sticky-actions">
            <button className="sticky-btn">App Store</button>
            <button className="sticky-btn">Google Play</button>
            <div className="sticky-qr">
              <QRCode />
              <span className="sticky-qr-label">Scan to<br/>install →</span>
            </div>
          </div>
        </div>
      </div>

      {/* About section */}
      <section className="about-section" id="about">
        <div className="about-container">

          <div className="about-header">
            <span className="about-label">ABOUT BUZZ9JA</span>
            <h2 className="about-heading">
              Events, tickets, and trusted vendors —<br />in one place.
            </h2>
            <p className="about-subtext">
              Buzz9ja is Nigeria's go-to app for discovering what's happening this weekend, booking
              tickets in-app, and finding verified vendors for whatever you're planning next.
            </p>
          </div>

          <div className="features-grid">
            {features.map((f) => (
              <div key={f.id} className={`feature-card${f.dark ? ' feature-card--dark' : ''}`}>
                <div className="card-blob" />
                <div className={`card-icon-wrap${f.dark ? ' icon-wrap--dark' : ''}`}>
                  {f.icon}
                </div>
                <h3 className="card-title">{f.title}</h3>
                <p className="card-desc">{f.desc}</p>
                {f.link && (
                  <a href="#vendor" className="card-link">{f.link}</a>
                )}
              </div>
            ))}
          </div>

        </div>
      </section>
    </>
  );
};

export default About;
