import React, { useState } from 'react';
import './Footer.css';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [joined, setJoined] = useState(false);

  const handleJoin = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setJoined(true);
    setEmail('');
  };

  return (
    <footer className="site-footer">
      {/* Yellow brush-stroke top transition matching the reference */}
      <div className="footer-brush-top" aria-hidden="true">
        <svg viewBox="0 0 1440 48" preserveAspectRatio="none">
          <path
            d="M0,0 L1440,0 L1440,18 C1320,28 1240,12 1120,24 C980,36 860,14 720,22 C580,30 440,10 300,24 C170,36 70,16 0,26 Z"
            fill="#F9DE4B"
          />
          <path
            d="M0,12 L1440,8 L1440,34 C1350,24 1260,38 1160,29 C1040,20 920,40 780,30 C640,20 500,38 360,28 C210,18 100,36 0,28 Z"
            fill="#2B5B36"
          />
        </svg>
      </div>

      <div className="footer-inner">
        <div className="footer-grid">
          {/* Brand Column */}
          <div className="footer-brand-col">
            <a href="#hero" className="footer-logo">
              Smotoyo
            </a>
            <p className="footer-tagline">
              Delicious fresh-fruit smoothies made for real cravings, clean
              ingredients, and everyday energy.
            </p>

            <div className="footer-socials">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label="Facebook"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
                </svg>
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="3" width="18" height="18" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label="X"
              >
                <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
                  <path d="M18.244 2H21l-6.56 7.498L22.15 22h-6.04l-4.73-6.185L5.97 22H3.21l7.02-8.02L2.85 2h6.19l4.27 5.646L18.244 2zm-.968 18h1.53L7.8 3.9H6.16l11.116 16.1z" />
                </svg>
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="social-btn"
                aria-label="YouTube"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.75 12 4.75 12 4.75s-5.93 0-7.64.49A2.75 2.75 0 0 0 2.42 7.19 28.7 28.7 0 0 0 2 12a28.7 28.7 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.49 7.64.49 7.64.49s5.93 0 7.64-.49a2.75 2.75 0 0 0 1.94-1.95A28.7 28.7 0 0 0 22 12a28.7 28.7 0 0 0-.42-4.81zM10 15.25v-6.5L15.5 12 10 15.25z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Shop Column */}
          <div className="footer-links-col">
            <h3 className="footer-col-title">Shop</h3>
            <ul className="footer-links-list">
              <li><a href="#hero">Shop All</a></li>
              <li><a href="#hero">Bundles</a></li>
              <li><a href="#hero">Best Sellers</a></li>
              <li><a href="#reviews">Subscription</a></li>
            </ul>
          </div>

          {/* Learn Column */}
          <div className="footer-links-col">
            <h3 className="footer-col-title">Learn</h3>
            <ul className="footer-links-list">
              <li><a href="#ingredients">Our Story</a></li>
              <li><a href="#ingredients">Ingredients</a></li>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="#hero">Smoothie Quiz</a></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="footer-newsletter-col">
            <h3 className="footer-col-title">Get 15% off</h3>
            <p className="footer-newsletter-desc">
              Join the smoothie club. New flavors, drops, deals.
            </p>

            <form className="footer-newsletter-form" onSubmit={handleJoin}>
              <input
                type="email"
                className="footer-email-input"
                placeholder="Enter Your Mail"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setJoined(false);
                }}
                aria-label="Enter Your Mail"
                required
              />
              <button type="submit" className="footer-join-btn">
                Join
              </button>
            </form>

            {joined && (
              <p className="footer-join-feedback">
                Welcome to Smotoyo Club! Use code SMOTOYO15 for 15% off.
              </p>
            )}
          </div>
        </div>

        <div className="footer-bottom-bar">
          <span>© 2026 Smotoyo Co. All rights reserved.</span>
          <span>Made with real ingredients, in small batches.</span>
        </div>
      </div>
    </footer>
  );
}
