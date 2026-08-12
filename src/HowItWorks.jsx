import React from 'react';
import './HowItWorks.css';

const attendeeSteps = [
  {
    num: 1,
    title: 'Discover',
    desc: 'Browse events near you or search by category.',
  },
  {
    num: 2,
    title: 'Book',
    desc: 'Get your ticket or RSVP directly in the app.',
  },
  {
    num: 3,
    title: 'Attend',
    desc: 'Show up — your ticket is right there on your phone.',
  },
];

const vendorSteps = [
  {
    num: 1,
    title: 'Get verified',
    desc: 'Complete NIN-based verification to become a trusted vendor.',
  },
  {
    num: 2,
    title: 'List your event',
    desc: 'Create and manage your own events on the platform.',
  },
  {
    num: 3,
    title: 'Manage',
    desc: 'Track bookings from the vendor web portal.',
  },
];

const HowItWorks = () => {
  return (
    <section className="hiw-section" id="how-it-works">
      <div className="hiw-container">

        {/* Section header */}
        <div className="hiw-header">
          <span className="hiw-label">HOW IT WORKS</span>
          <h2 className="hiw-heading">Built for two kinds of people.</h2>
          <p className="hiw-subtext">
            Whether you're going to an event or hosting one, the path is short.
          </p>
        </div>

        {/* Two cards */}
        <div className="hiw-grid">

          {/* Attendees card */}
          <div className="hiw-card">
            <span className="hiw-card-label">FOR ATTENDEES</span>
            <h3 className="hiw-card-heading">From scroll to showing up</h3>
            <ol className="hiw-steps">
              {attendeeSteps.map((step) => (
                <li key={step.num} className="hiw-step">
                  <span className="step-num step-num--green">{step.num}</span>
                  <div className="step-content">
                    <strong className="step-title">{step.title}</strong>
                    <p className="step-desc">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Vendors card */}
          <div className="hiw-card">
            <span className="hiw-card-label">FOR VENDORS</span>
            <h3 className="hiw-card-heading">From sign-up to sold out</h3>
            <ol className="hiw-steps">
              {vendorSteps.map((step) => (
                <li key={step.num} className="hiw-step">
                  <span className="step-num step-num--amber">{step.num}</span>
                  <div className="step-content">
                    <strong className="step-title">{step.title}</strong>
                    <p className="step-desc">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
