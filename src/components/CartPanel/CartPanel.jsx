import React, { useState } from 'react';
import FruitSticker from '../FruitSticker/FruitSticker';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCircleXmark } from '@fortawesome/free-solid-svg-icons';
import './CartPanel.css';

export default function CartPanel({
  cartItems,
  onUpdateQty,
  onDeleteAll,
  onClose,
}) {
  const [promoInput, setPromoInput] = useState('');
  const [discountRate, setDiscountRate] = useState(0);
  const [promoMessage, setPromoMessage] = useState('');
  const [checkoutDone, setCheckoutDone] = useState(false);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const subTotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const estDelivery = totalItems > 0 ? 2.5 : 0;
  const tax = subTotal * 0.07;
  const discount = subTotal * discountRate;
  const finalPayment = Math.max(0, subTotal + estDelivery + tax - discount);

  const handleApplyPromo = (e) => {
    e.preventDefault();
    const code = promoInput.trim().toUpperCase();
    if (!code) {
      setDiscountRate(0);
      setPromoMessage('กรุณากรอกโค้ดส่วนลด (ลองใช้ SMOTOYO15)');
      return;
    }
    if (code === 'SMOTOYO15') {
      setDiscountRate(0.15);
      setPromoMessage('ใช้โค้ดส่วนลด 15% สำเร็จ!');
    } else {
      setDiscountRate(0.1);
      setPromoMessage(`ใช้โค้ด ${code} ลด 10% สำเร็จ!`);
    }
  };

  const handleCheckout = () => {
    if (totalItems === 0) return;
    setCheckoutDone(true);
    setTimeout(() => {
      onDeleteAll();
      setPromoInput('');
      setDiscountRate(0);
      setPromoMessage('');
    }, 300);
  };

  return (
    <aside className="side-panel cart-panel" aria-label="Shopping Cart">
      <div className="cart-panel-header">
        <div className="cart-header-left">
          <h2 className="cart-title">CARTS</h2>
          <button
            type="button"
            className="panel-close-btn"
            onClick={onClose}
            aria-label="Close cart panel"
          >
            <FontAwesomeIcon icon={faCircleXmark} className="panel-close-icon" />
          </button>
        </div>
        <button
          type="button"
          className="cart-delete-all"
          onClick={() => {
            onDeleteAll();
            setCheckoutDone(false);
          }}
          disabled={cartItems.length === 0}
        >
          DELETE ALL
        </button>
      </div>

      <div className="cart-items-list">
        {checkoutDone && cartItems.length === 0 ? (
          <div className="cart-success-box">
            <p className="cart-success-title">สั่งซื้อสำเร็จ!</p>
            <p className="cart-success-desc">
              ขอบคุณที่สั่งสมูทตี้จาก Smotoyo ออเดอร์ของคุณกำลังถูกเตรียมสดใหม่
            </p>
          </div>
        ) : cartItems.length === 0 ? (
          <div className="cart-empty">
            <p>ยังไม่มีสินค้าในตะกร้า</p>
            <span>กด + Add จากเมนูผลไม้เพื่อเพิ่มสมูทตี้ได้เลย</span>
          </div>
        ) : (
          cartItems.map((item) => (
            <div key={item.id} className="cart-item-row">
              <FruitSticker fruitType={item.fruitType} size="sm" />

              <div className="cart-item-details">
                <span className="cart-item-name">{item.name}</span>
                <span className="cart-item-price">
                  ${(item.price * item.quantity).toFixed(2)}
                </span>
              </div>

              <div className="cart-qty-controls">
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => onUpdateQty(item.id, 1)}
                  aria-label={`Increase ${item.name} quantity`}
                >
                  +
                </button>
                <span className="qty-value">{item.quantity}</span>
                <button
                  type="button"
                  className="qty-btn"
                  onClick={() => onUpdateQty(item.id, -1)}
                  aria-label={`Decrease ${item.name} quantity`}
                >
                  −
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="cart-summary-card">
        <h3 className="summary-title">SUMMARY</h3>

        <div className="summary-rows">
          <div className="summary-row">
            <span>Total Items</span>
            <span>{totalItems} Items</span>
          </div>
          <div className="summary-row">
            <span>Sub Total</span>
            <span>${subTotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Est. Delivery</span>
            <span>${estDelivery.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Tax</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="summary-row summary-discount">
            <span>Discount</span>
            <span>-${discount.toFixed(2)}</span>
          </div>
        </div>

        <div className="summary-divider" />

        <div className="summary-final-row">
          <span>Final payment</span>
          <span className="summary-final-amount">${finalPayment.toFixed(2)}</span>
        </div>

        <form className="promo-form" onSubmit={handleApplyPromo}>
          <input
            type="text"
            className="promo-input"
            placeholder="Enter promo code"
            value={promoInput}
            onChange={(e) => setPromoInput(e.target.value)}
            aria-label="Enter promo code"
          />
          <button type="submit" className="promo-apply-btn">
            Apply
          </button>
        </form>

        {promoMessage && <p className="promo-feedback">{promoMessage}</p>}

        <button
          type="button"
          className="checkout-btn"
          onClick={handleCheckout}
          disabled={totalItems === 0}
        >
          Checkout
        </button>
      </div>
    </aside>
  );
}
