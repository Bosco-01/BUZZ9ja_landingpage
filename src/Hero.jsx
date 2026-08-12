import React from 'react';
import './Hero.css';
import { ArrowRight } from 'lucide-react';
import logo from './logo.jpeg';

const Hero = () => {
    return (
        <header className="hero-section">

            {/* Top announcement banner */}
            <div className="announcement-bar">
                <span className="announcement-pill">LAYOUT MOCKUP</span>
                &nbsp;·&nbsp; <strong>Buzz9ja</strong> web landing page — sections map 1:1 to PRD §6-7 (placeholder copy/screens where noted)
            </div>

            {/* Navbar */}
            <nav className="navbar">
                <div className="container nav-content">
                    <div className="logo">
                        <img src={logo} alt="Buzz9ja" className="logo-img" />
                    </div>
                    <button className="btn-vendor-login">
                        Vendor Login <ArrowRight size={14} />
                    </button>
                </div>
            </nav>

            {/* Hero body */}
            <div className="container hero-grid">

                {/* Left column */}
                <div className="hero-left">
                    <div className="eyebrow-badge">• NIGERIA'S EVENT &amp; TICKETING APP</div>

                    <h1>
                        Find what's buzzing near you tonight.
                    </h1>

                    <p className="hero-subtext">
                        Discover events, book tickets, and connect with NIN-verified vendors — all in
                        one app. Free to download, made for Nigeria.
                    </p>

                    <div className="cta-group">
                        {/* App Store */}
                        <button className="btn-store btn-appstore">
                            <svg className="store-icon" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                            </svg>
                            <div className="btn-text">
                                <span>Get it on</span>
                                <strong>APP STORE</strong>
                            </div>
                        </button>

                        {/* Google Play */}
                        <button className="btn-store btn-googleplay">
                            <svg className="store-icon" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
                                <path d="M3 20.5v-17c0-.83.94-1.3 1.6-.8l14 8.5c.6.37.6 1.23 0 1.6l-14 8.5c-.66.5-1.6.03-1.6-.8zM5 6.57V17.43L14.01 12 5 6.57z" />
                            </svg>
                            <div className="btn-text">
                                <span>Get it on</span>
                                <strong>GOOGLE PLAY</strong>
                            </div>
                        </button>
                    </div>

                    <p className="hero-attribution">
                        auto-detects your device · store links carry UTM tags for attribution
                    </p>
                </div>

                {/* Right column — phone mockup */}
                <div className="hero-right">
                    <div className="phone-mockup">
                        <div className="phone-screen">

                            {/* Status bar */}
                            <div className="phone-status-bar">
                                <span className="phone-time">9:41</span>
                                <div className="phone-status-icons">
                                    <span className="status-dot" />
                                    <span className="status-dot" />
                                    <span className="status-dot" />
                                </div>
                            </div>

                            {/* App header */}
                            <div className="phone-header">
                                <span className="phone-app-name">Buzz9ja</span>
                                <span className="phone-location">Lagos ▼</span>
                            </div>

                            {/* Event cards */}
                            <div className="phone-inner-content">
                                <div className="event-card card-green">
                                    <div className="card-info-block">
                                        <div className="card-title">Afrobeats Live — Landmark</div>
                                        <div className="card-info">FRI · 8:00 PM · ₦5,000</div>
                                    </div>
                                </div>

                                <div className="event-card card-orange">
                                    <div className="card-info-block">
                                        <div className="card-title">Lagos Street Food Fest</div>
                                        <div className="card-info">SAT · 12:00 PM · Free entry</div>
                                    </div>
                                </div>

                                <div className="event-card card-teal">
                                    <div className="card-info-block">
                                        <div className="card-title">Comedy Night — Terra Kulture</div>
                                        <div className="card-info">SUN · 7:00 PM · ₦3,500</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Floating badge */}
                        <div className="floating-badge">
                            <span className="badge-dot" />
                            Vendor verified — NIN checked
                        </div>
                    </div>
                </div>

            </div>
        </header>
    );
};

export default Hero;