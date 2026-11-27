import React from 'react';
import './FruitSticker.css';

function FruitSvg({ type }) {
  switch (type) {
    case 'cranberry':
      return (
        <svg viewBox="0 0 64 64" className="fruit-sticker-svg" aria-hidden="true">
          <defs>
            <radialGradient id="cran-grad" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#FF7A8A" />
              <stop offset="55%" stopColor="#C81D32" />
              <stop offset="100%" stopColor="#6E0B1A" />
            </radialGradient>
          </defs>
          <path d="M26 24 C24 14, 17 12, 13 15 C17 20, 21 22, 26 24 Z" fill="#3B6E22" />
          <path d="M36 22 C40 12, 48 11, 52 15 C46 19, 41 21, 36 22 Z" fill="#4D8B31" />
          <path d="M31 25 C31 18, 33 13, 35 11" stroke="#3B6E22" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          <circle cx="24" cy="34" r="10.5" fill="url(#cran-grad)" />
          <ellipse cx="20.5" cy="30" rx="2.6" ry="1.6" fill="rgba(255,255,255,0.55)" transform="rotate(-25 20.5 30)" />
          <circle cx="40" cy="33" r="10" fill="url(#cran-grad)" />
          <ellipse cx="36.8" cy="29.5" rx="2.4" ry="1.4" fill="rgba(255,255,255,0.55)" transform="rotate(-25 36.8 29.5)" />
          <circle cx="32" cy="45" r="10.5" fill="url(#cran-grad)" />
          <ellipse cx="28.5" cy="41.2" rx="2.6" ry="1.5" fill="rgba(255,255,255,0.55)" transform="rotate(-25 28.5 41.2)" />
        </svg>
      );

    case 'mango':
      return (
        <svg viewBox="0 0 64 64" className="fruit-sticker-svg" aria-hidden="true">
          <defs>
            <linearGradient id="mango-grad" x1="20%" y1="15%" x2="85%" y2="85%">
              <stop offset="0%" stopColor="#FFE156" />
              <stop offset="55%" stopColor="#FFA812" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>
          <path d="M34 15 C40 10, 48 11, 50 15 C44 18, 39 18, 34 15 Z" fill="#4D8B31" />
          <path
            d="M32 16 C45 16, 52 27, 48 40 C44 51, 29 55, 20 49 C12 43, 14 29, 21 21 C25 17, 28 16, 32 16 Z"
            fill="url(#mango-grad)"
          />
          <ellipse cx="26" cy="27" rx="4.5" ry="2.4" fill="rgba(255,255,255,0.45)" transform="rotate(-35 26 27)" />
        </svg>
      );

    case 'blueberry':
      return (
        <svg viewBox="0 0 64 64" className="fruit-sticker-svg" aria-hidden="true">
          <defs>
            <radialGradient id="blue-grad" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#A5B4FC" />
              <stop offset="50%" stopColor="#4F46E5" />
              <stop offset="100%" stopColor="#1E1B4B" />
            </radialGradient>
          </defs>
          <path d="M29 20 C24 12, 16 11, 13 15 C18 19, 23 20, 29 20 Z" fill="#4D8B31" />
          <circle cx="24" cy="36" r="11" fill="url(#blue-grad)" />
          <circle cx="40" cy="32" r="10.5" fill="url(#blue-grad)" />
          <circle cx="33" cy="45" r="10.5" fill="url(#blue-grad)" />
          <path d="M22 25 L24 27 L26 25" stroke="#1E1B4B" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          <ellipse cx="36" cy="28" rx="2.5" ry="1.4" fill="rgba(255,255,255,0.45)" transform="rotate(-25 36 28)" />
          <ellipse cx="29" cy="41" rx="2.4" ry="1.4" fill="rgba(255,255,255,0.45)" transform="rotate(-25 29 41)" />
        </svg>
      );

    case 'kiwi':
      return (
        <svg viewBox="0 0 64 64" className="fruit-sticker-svg" aria-hidden="true">
          <circle cx="32" cy="32" r="20" fill="#7C5329" />
          <circle cx="32" cy="32" r="17.5" fill="#84CC16" />
          <circle cx="32" cy="32" r="6.8" fill="#ECFCCB" />
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x = 32 + Math.cos(angle) * 10.5;
            const y = 32 + Math.sin(angle) * 10.5;
            return <circle key={i} cx={x} cy={y} r="1.2" fill="#1A2E05" />;
          })}
        </svg>
      );

    case 'strawberry':
      return (
        <svg viewBox="0 0 64 64" className="fruit-sticker-svg" aria-hidden="true">
          <defs>
            <radialGradient id="straw-grad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FF758F" />
              <stop offset="55%" stopColor="#E11D48" />
              <stop offset="100%" stopColor="#881337" />
            </radialGradient>
          </defs>
          <path
            d="M32 53 C21 47, 15 34, 17 24 C19 18, 26 17, 32 19 C38 17, 45 18, 47 24 C49 34, 43 47, 32 53 Z"
            fill="url(#straw-grad)"
          />
          <path d="M21 19 C25 13, 32 13, 32 19 C32 13, 39 13, 43 19 C38 21, 35 20, 32 22 C29 20, 26 21, 21 19 Z" fill="#3F7D20" />
          <circle cx="25" cy="29" r="1.1" fill="#FDE68A" />
          <circle cx="33" cy="27" r="1.1" fill="#FDE68A" />
          <circle cx="39" cy="31" r="1.1" fill="#FDE68A" />
          <circle cx="28" cy="37" r="1.1" fill="#FDE68A" />
          <circle cx="36" cy="39" r="1.1" fill="#FDE68A" />
          <circle cx="32" cy="45" r="1.1" fill="#FDE68A" />
        </svg>
      );

    case 'orange':
    default:
      return (
        <svg viewBox="0 0 64 64" className="fruit-sticker-svg" aria-hidden="true">
          <circle cx="32" cy="32" r="20" fill="#EA580C" />
          <circle cx="32" cy="32" r="17.2" fill="#FFF7ED" />
          <circle cx="32" cy="32" r="15.2" fill="#FB923C" />
          {Array.from({ length: 8 }).map((_, i) => {
            const angle = i * 45;
            return (
              <line
                key={i}
                x1="32"
                y1="32"
                x2="32"
                y2="16"
                stroke="#FFF7ED"
                strokeWidth="2"
                transform={`rotate(${angle} 32 32)`}
              />
            );
          })}
          <circle cx="32" cy="32" r="2.6" fill="#FFF7ED" />
        </svg>
      );
  }
}

export default function FruitSticker({
  fruitType,
  size = 'md',
  isActive = false,
  onClick,
  ariaLabel,
}) {
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag
      type={onClick ? 'button' : undefined}
      className={`fruit-frame fruit-frame--${size} ${isActive ? 'is-active' : ''}`}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      <span className="fruit-sticker-card">
        <FruitSvg type={fruitType} />
      </span>
    </Tag>
  );
}
