import React from 'react';
import './Header.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot } from '@fortawesome/free-solid-svg-icons';
import { faInstagram, faXTwitter } from '@fortawesome/free-brands-svg-icons';
// Camel case สำหรับ การตั้งชื่อ fontawesome
export default function Header({
  activePanel,
  onToggleMenu,
  onOpenCart,
  totalCartItems,
}) {
  return (
    <header className="site-header">
      <div className="site-header-inner">
        <a href="#hero" className="header-logo" aria-label="Smotoyo Home">
          Smotoyo
        </a>

        <nav className="header-nav" aria-label="Primary navigation">
          <a href="#ingredients" className="header-nav-link">
              <FontAwesomeIcon icon={faLocationDot} />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="header-nav-link"
          >
            <FontAwesomeIcon icon={faInstagram} />
          </a>
          <a
            href="https://x.com"
            target="_blank"
            rel="noreferrer"
            className="header-nav-link"
          >
            <FontAwesomeIcon icon={faXTwitter} />
          </a>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className={`header-pill-btn ${activePanel === 'menu' ? 'is-active' : ''}`}
            onClick={onToggleMenu}
            aria-expanded={activePanel === 'menu'}
          >
            Menu
          </button>

          <button
            type="button"
            className={`header-pill-btn header-cart-btn ${activePanel === 'cart' ? 'is-active' : ''}`}
            onClick={onOpenCart}
            aria-expanded={activePanel === 'cart'}
          >
            <span>Cart</span>
            {totalCartItems > 0 && (
              <span className="cart-count-badge">{totalCartItems}</span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
