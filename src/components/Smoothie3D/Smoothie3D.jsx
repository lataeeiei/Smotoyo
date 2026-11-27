import React, { useState } from 'react';
import './Smoothie3D.css';

export default function Smoothie3D({ smoothie, size = 'lg', showLabel = false }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: -relY * 14,
      y: relX * 18,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const { cupColors } = smoothie;

  return (
    <div
      className={`smoothie3d-stage smoothie3d-stage--${size}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className="smoothie3d-glow"
        style={{ background: cupColors.glow }}
      />

      <div
        className="smoothie3d-cup-wrapper"
        style={{
          transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        }}
      >
        {/* Straw */}
        <div
          className="smoothie3d-straw"
          style={{ background: cupColors.straw }}
        >
          <span className="smoothie3d-straw-shine" />
        </div>

        {/* Lid / Glass Dome */}
        <div className="smoothie3d-dome">
          <div className="smoothie3d-dome-shine" />
        </div>

        {/* Cup Body */}
        <div
          className="smoothie3d-body"
          style={{
            background: `linear-gradient(180deg, ${cupColors.foam} 0%, ${cupColors.top} 14%, ${cupColors.middle} 55%, ${cupColors.bottom} 100%)`,
          }}
        >
          {/* Top Elliptical Liquid Surface */}
          <div
            className="smoothie3d-top-ellipse"
            style={{
              background: `radial-gradient(ellipse at 35% 35%, #ffffff 0%, ${cupColors.foam} 45%, ${cupColors.top} 100%)`,
            }}
          />

          {/* Yoghurt swirl */}
          <div className="smoothie3d-swirl smoothie3d-swirl--1" />
          <div className="smoothie3d-swirl smoothie3d-swirl--2" />

          {/* Sear / Chia seeds */}
          <span className="smoothie3d-seed seed-1" style={{ background: cupColors.seed }} />
          <span className="smoothie3d-seed seed-2" style={{ background: cupColors.seed }} />
          <span className="smoothie3d-seed seed-3" style={{ background: cupColors.seed }} />
          <span className="smoothie3d-seed seed-4" style={{ background: cupColors.seed }} />
          <span className="smoothie3d-seed seed-5" style={{ background: cupColors.seed }} />

          {/* Glass specular highlights */}
          <div className="smoothie3d-glass-highlight-left" />
          <div className="smoothie3d-glass-highlight-right" />

          {/* Cup Brand Stamp */}
          <div className="smoothie3d-stamp">
            <span className="smoothie3d-stamp-brand">Smotoyo</span>
            {showLabel && (
              <span className="smoothie3d-stamp-flavor">{smoothie.name}</span>
            )}
          </div>

          {/* Bottom Glass Base */}
          <div className="smoothie3d-base-rim" />
        </div>
      </div>

      <div className="smoothie3d-shadow" />
    </div>
  );
}
