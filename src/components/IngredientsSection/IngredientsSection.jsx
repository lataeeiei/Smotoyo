import React from 'react';
import './IngredientsSection.css';

export default function IngredientsSection({ selectedSmoothie }) {
  return (
    <section id="ingredients" className="ingredients-section">
      <div className="ingredients-container">
        <div
          className="ingredients-stage"
          style={{ '--callout-glow': selectedSmoothie.cupColors.glow }}
        >
          {/* Top-Left: Fruits */}
          <div className="callout callout--top-left">
            <div className="callout-card">
              <span className="callout-title">Fruits</span>
              <span className="callout-sub">100% Real Fresh Fruit</span>
            </div>
            <svg className="callout-line callout-line--tl" viewBox="0 0 120 70" aria-hidden="true">
              <line x1="0" y1="8" x2="114" y2="62" stroke="#1A1A1A" strokeWidth="1.5" />
              <circle cx="114" cy="62" r="4" fill="#1A1A1A" />
            </svg>
          </div>

          {/* Bottom-Left: Yoghurt */}
          <div className="callout callout--bottom-left">
            <div className="callout-card">
              <span className="callout-title">Yoghurt</span>
              <span className="callout-sub">Creamy Greek Probiotic</span>
            </div>
            <svg className="callout-line callout-line--bl" viewBox="0 0 120 70" aria-hidden="true">
              <line x1="0" y1="54" x2="114" y2="12" stroke="#1A1A1A" strokeWidth="1.5" />
              <circle cx="114" cy="12" r="4" fill="#1A1A1A" />
            </svg>
          </div>

          {/* Center 3D Smoothie */}
          <div className="ingredients-center-cup">
            <img src={selectedSmoothie.image} alt={selectedSmoothie.name} />
          </div>

          {/* Top-Right: Milk */}
          <div className="callout callout--top-right">
            <svg className="callout-line callout-line--tr" viewBox="0 0 120 70" aria-hidden="true">
              <line x1="120" y1="8" x2="6" y2="62" stroke="#1A1A1A" strokeWidth="1.5" />
              <circle cx="6" cy="62" r="4" fill="#1A1A1A" />
            </svg>
            <div className="callout-card">
              <span className="callout-title">Milk</span>
              <span className="callout-sub">Fresh Organic Dairy &amp; Oat</span>
            </div>
          </div>

          {/* Bottom-Right: Sear seed */}
          <div className="callout callout--bottom-right">
            <svg className="callout-line callout-line--br" viewBox="0 0 120 70" aria-hidden="true">
              <line x1="120" y1="54" x2="6" y2="12" stroke="#1A1A1A" strokeWidth="1.5" />
              <circle cx="6" cy="12" r="4" fill="#1A1A1A" />
            </svg>
            <div className="callout-card">
              <span className="callout-title">Sear seed</span>
              <span className="callout-sub">Omega-Rich Superfood</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
