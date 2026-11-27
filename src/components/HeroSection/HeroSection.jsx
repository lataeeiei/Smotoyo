import React from 'react';
import Header from '../Header/Header';
import MenuPanel from '../MenuPanel/MenuPanel';
import CartPanel from '../CartPanel/CartPanel';
import './HeroSection.css';

export default function HeroSection({
  smoothies,
  selectedSmoothie,
  onSelectSmoothie,
  activePanel,
  onToggleMenu,
  onOpenCart,
  onClosePanel,
  cartItems,
  onAddToCart,
  onUpdateQty,
  onDeleteAll,
}) {
  const totalCartItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <section
      id="hero"
      className="hero-section"
      style={{ background: selectedSmoothie.headerGradient }}
    >
      <Header
        activePanel={activePanel}
        onToggleMenu={onToggleMenu}
        onOpenCart={onOpenCart}
        totalCartItems={totalCartItems}
      />

      <div className={`hero-body ${activePanel ? 'has-panel' : ''}`}>
        <div className="hero-showcase">
          <div className="hero-flavor-pill">
            <span className="hero-flavor-dot" />
            <span>{selectedSmoothie.name}</span>
          </div>

          <div className="hero-smoothie-art">
            <div
              className="hero-smoothie-glow"
              style={{ background: selectedSmoothie.cupColors.glow }}
            />
            <img
              key={selectedSmoothie.id}
              className="hero-smoothie-image"
              src={selectedSmoothie.image}
              alt={`${selectedSmoothie.name} smoothie`}
            />
          </div>

          <div className="hero-caption">
            <h1 className="hero-flavor-title">{selectedSmoothie.name}</h1>
            <p className="hero-flavor-desc">{selectedSmoothie.tagline}</p>
            <div className="hero-cta-row">
              <button
                type="button"
                className="hero-primary-btn"
                onClick={() => onAddToCart(selectedSmoothie)}
              >
                Add to Cart · ${selectedSmoothie.price.toFixed(2)}
              </button>
              {!activePanel && (
                <button
                  type="button"
                  className="hero-secondary-btn"
                  onClick={onToggleMenu}
                >
                  Open Menu (6 Fruits)
                </button>
              )}
            </div>
          </div>
        </div>

        {activePanel === 'menu' && (
          <MenuPanel
            smoothies={smoothies}
            selectedSmoothie={selectedSmoothie}
            onSelectSmoothie={onSelectSmoothie}
            onAddToCart={onAddToCart}
            onClose={onClosePanel}
          />
        )}

        {activePanel === 'cart' && (
          <CartPanel
            cartItems={cartItems}
            onUpdateQty={onUpdateQty}
            onDeleteAll={onDeleteAll}
            onClose={onClosePanel}
          />
        )}
      </div>
    </section>
  );
}
