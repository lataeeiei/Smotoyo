import React from 'react';
import FruitSticker from '../FruitSticker/FruitSticker';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleXmark } from '@fortawesome/free-solid-svg-icons';
import './MenuPanel.css';

export default function MenuPanel({
  smoothies,
  selectedSmoothie,
  onSelectSmoothie,
  onAddToCart,
  onClose,
}) {
  return (
    <aside className="side-panel menu-panel" aria-label="Fruit Smoothie Menu">
      <div className="menu-panel-header">
        <div>
          <h2 className="menu-panel-title">MENU</h2>
        </div>
        <button
          type="button"
          className="panel-close-btn"
          onClick={onClose}
          aria-label="Close menu panel"
        >
          <FontAwesomeIcon icon={faCircleXmark} className="panel-close-icon" />
        </button>
      </div>

      <div className="menu-grid">
        {smoothies.map((item) => {
          const isActive = item.id === selectedSmoothie.id;
          return (
            <div key={item.id} className={`menu-card ${isActive ? 'is-selected' : ''}`}>
              <FruitSticker
                fruitType={item.fruitType}
                size="md" 
                isActive={isActive}
                onClick={() => onSelectSmoothie(item)}
                ariaLabel={`Select ${item.name}`}
              />

              <div className="menu-card-info">
                <span className="menu-card-name">{item.name}</span>
                {/* <span className="menu-card-thai">{item.thaiName}</span> */}
                <div className="menu-card-bottom">
                  <span className="menu-card-price">${item.price.toFixed(2)}</span>
                  <button
                    type="button"
                    className="menu-add-btn"
                    onClick={() => onAddToCart(item)}
                    aria-label={`Add ${item.name} to cart`}
                  >
                    + Add
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
