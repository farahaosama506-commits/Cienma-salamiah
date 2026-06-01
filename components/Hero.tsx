'use client';

import React from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import './Hero.css';

export default function Hero() {
  const { t } = useLanguage();

  return (
    <section id="home" className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-bg"></div>
      <div className="container">
        <div className="hero-content">
          <span className="hero-subtitle">
            {t('SALAMIYA PRODUCTION', 'SALAMIYA PRODUCTION')}
          </span>
          <h1>
            {t('أين تُروى', 'Where Stories')}<br />
            {t('القصص', 'Come to Light')}
          </h1>
          <p className="hero-description">
            {t(
              'في سينما سلمية، نقدم روايات تتجاوز الشاشة. إتقان سينمائي، مصمم بدقة للمسرح العالمي.',
              'At Salamiya Cinema , we curate narratives that transcend the screen. Cinematic excellence, meticulously crafted for the global stage.'
            )}
          </p>
          <button className="btn btn-primary">
            {t('استكشف أفلامنا', 'EXPLORE OUR SLATE')}
          </button>
        </div>
      </div>
    </section>
  );
}