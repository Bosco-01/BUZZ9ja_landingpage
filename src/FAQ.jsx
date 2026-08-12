import React, { useState } from 'react';
import './FAQ.css';

const faqs = [
  {
    id: 'what-is',
    question: 'What is Buzz9ja?',
    answer: "Nigeria's app for discovering events, booking tickets, and connecting with verified vendors.",
  },
  {
    id: 'free-download',
    question: 'Is it free to download?',
    answer: 'Yes — Buzz9ja is completely free to download on both the App Store and Google Play. You only pay when you book a paid ticket.',
  },
  {
    id: 'find-events',
    question: 'How do I find events near me?',
    answer: 'Open the app and allow location access. Buzz9ja will surface events happening close to you. You can also filter by city, category, date, or price.',
  },
  {
    id: 'vendor-verified',
    question: 'How do vendors get verified?',
    answer: 'Vendors submit their NIN (National Identification Number) during sign-up. Our system validates the ID before the vendor can list any events, keeping the platform trustworthy.',
  },
  {
    id: 'abroad',
    question: 'Can visitors from abroad use it?',
    answer: 'Absolutely. You can browse and book events without a Nigerian phone number. Payment options for international cards will be available at launch.',
  },
  {
    id: 'vendor-portal',
    question: 'How do I access the vendor portal?',
    answer: 'Visit buzz9ja.com/vendor and sign in with your verified vendor account. The web portal lets you manage listings, track bookings, and view sales analytics.',
  },
];

const FAQ = () => {
  const [openId, setOpenId] = useState('what-is');

  const toggle = (id) => setOpenId((prev) => (prev === id ? null : id));

  return (
    <section className="faq-section" id="faq">
      <div className="faq-container">

        <div className="faq-header">
          <span className="faq-label">FAQ</span>
          <h2 className="faq-heading">Good to know</h2>
        </div>

        <div className="faq-list">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`faq-item${isOpen ? ' faq-item--open' : ''}`}
              >
                <button
                  className="faq-trigger"
                  onClick={() => toggle(faq.id)}
                  aria-expanded={isOpen}
                  id={`faq-btn-${faq.id}`}
                  aria-controls={`faq-panel-${faq.id}`}
                >
                  <span className="faq-question">{faq.question}</span>
                  <span className="faq-icon" aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                <div
                  id={`faq-panel-${faq.id}`}
                  role="region"
                  aria-labelledby={`faq-btn-${faq.id}`}
                  className="faq-panel"
                  style={{ maxHeight: isOpen ? '200px' : '0px' }}
                >
                  <p className="faq-answer">{faq.answer}</p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default FAQ;
