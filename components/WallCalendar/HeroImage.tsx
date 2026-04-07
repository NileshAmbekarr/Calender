'use client';

import React, { useState } from 'react';
import { MonthTheme } from '@/constants/themes';
import { MONTH_NAMES } from '@/utils/dateUtils';
import './HeroImage.css';

interface HeroImageProps {
  month: number;
  year: number;
  theme: MonthTheme;
  direction: number;
}

export default function HeroImage({ month, year, theme, direction }: HeroImageProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Reset state when month changes
  React.useEffect(() => {
    setImageLoaded(false);
    setImageError(false);
  }, [month]);

  const showGradientFallback = !imageLoaded || imageError;

  return (
    <div className="hero-image">
      <div className="hero-image__bg">
        {/* Real photo — shown when image exists in /public/images/ */}
        {!imageError && (
          <img
            src={theme.heroImage}
            alt={`${theme.name} calendar photo`}
            className={`hero-image__photo ${imageLoaded ? 'hero-image__photo--loaded' : ''}`}
            onLoad={() => setImageLoaded(true)}
            onError={() => setImageError(true)}
            loading="eager"
          />
        )}

        {/* Gradient fallback — shown when no image, or while loading */}
        {showGradientFallback && (
          <div
            className="hero-image__gradient-fallback"
            style={{
              background: `linear-gradient(135deg, ${theme.gradientStart}, ${theme.gradientEnd})`,
            }}
          >
            <div
              className="hero-image__gradient-art"
              style={{
                background: `
                  linear-gradient(135deg, ${theme.accentColor}22 0%, transparent 50%),
                  linear-gradient(225deg, ${theme.accentDark}33 0%, transparent 50%),
                  linear-gradient(315deg, ${theme.accentColor}11 0%, transparent 50%)
                `,
              }}
            />
            {/* Decorative shapes */}
            <div className="hero-image__shapes">
              <div
                className="hero-image__circle hero-image__circle--1"
                style={{ background: `${theme.accentColor}15` }}
              />
              <div
                className="hero-image__circle hero-image__circle--2"
                style={{ background: `${theme.accentDark}10` }}
              />
              <div
                className="hero-image__circle hero-image__circle--3"
                style={{ background: `${theme.accentColor}08` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Wave clip divider */}
      <svg
        className="hero-image__wave"
        viewBox="0 0 1200 120"
        preserveAspectRatio="none"
      >
        <path
          d="M0,0 C300,100 400,20 600,80 C800,140 900,30 1200,60 L1200,120 L0,120 Z"
          style={{ fill: 'var(--bg-secondary)' }}
        />
      </svg>

      {/* Dark overlay for text readability when using photos */}
      {imageLoaded && !imageError && (
        <div className="hero-image__overlay" />
      )}

      {/* Month badge overlay */}
      <div
        className="hero-image__badge"
        style={{ background: theme.accentColor }}
      >
        <span className="hero-image__badge-year">{year}</span>
        <span className="hero-image__badge-month">{MONTH_NAMES[month]}</span>
      </div>

      {/* Tagline */}
      <span
        className="hero-image__tagline"
        style={{
          color: imageLoaded && !imageError ? '#ffffffcc' : `${theme.accentDark}aa`,
        }}
      >
        {theme.tagline}
      </span>
    </div>
  );
}
