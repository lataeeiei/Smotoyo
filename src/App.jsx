import React, { useState } from 'react';
import { SMOOTHIES } from './data/smoothies';
import HeroSection from './components/HeroSection/HeroSection';
import IngredientsSection from './components/IngredientsSection/IngredientsSection';
import ReviewsSection from './components/ReviewsSection/ReviewsSection';
import FaqSection from './components/FaqSection/FaqSection';
import Footer from './components/Footer/Footer';

export default function App() {
  const [selectedSmoothie, setSelectedSmoothie] = useState(SMOOTHIES[0]);
  const [activePanel, setActivePanel] = useState('menu');
  const [cartItems, setCartItems] = useState([
    { ...SMOOTHIES[0], quantity: 1 },
  ]);

  const handleToggleMenu = () => {
    setActivePanel((prev) => (prev === 'menu' ? null : 'menu'));
  };

  const handleOpenCart = () => {
    setActivePanel((prev) => (prev === 'cart' ? null : 'cart'));
  };

  const handleClosePanel = () => {
    setActivePanel(null);
  };

  const handleSelectSmoothie = (smoothie) => {
    setSelectedSmoothie(smoothie);
  };

  const handleAddToCart = (smoothie) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === smoothie.id);
      if (existing) {
        return prev.map((item) =>
          item.id === smoothie.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...smoothie, quantity: 1 }];
    });
  };

  const handleUpdateQty = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleDeleteAll = () => {
    setCartItems([]);
  };

  return (
    <div className="app-shell">
      <HeroSection
        smoothies={SMOOTHIES}
        selectedSmoothie={selectedSmoothie}
        onSelectSmoothie={handleSelectSmoothie}
        activePanel={activePanel}
        onToggleMenu={handleToggleMenu}
        onOpenCart={handleOpenCart}
        onClosePanel={handleClosePanel}
        cartItems={cartItems}
        onAddToCart={handleAddToCart}
        onUpdateQty={handleUpdateQty}
        onDeleteAll={handleDeleteAll}
      />

      <main>
        <IngredientsSection selectedSmoothie={selectedSmoothie} />
        <ReviewsSection />
        <FaqSection />
      </main>

      <Footer />
    </div>
  );
}
