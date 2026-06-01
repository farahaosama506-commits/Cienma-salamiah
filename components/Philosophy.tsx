'use client';

import React from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import './Philosophy.css';

export default function Philosophy() {
  const { t } = useLanguage();

  return (
    <section className="philosophy">
      <div className="container">
        <div className="philosophy-inner">
          <div className="philosophy-quote">
            <span className="quote-mark">"</span>
            <p className="quote-text">
              {t(
                'السينما ليست فقط ما نراه، بل كيف نشعر بالمسافة بين الإطارات. في سلامية، نبحث عن حقيقة التجربة الإنسانية من خلال عدسة الحد الأدنى العالمي.',
                'Cinema is not just about what we see, but how we feel the space between the frames. At Salamiya, we pursue the truth of human experience through the lens of international minimalism.'
              )}
            </p>
            <div className="quote-author">
              <span className="author-name">OMAR AL-SAYED</span>
              <span className="author-title">{t('المدير الإبداعي', 'CREATIVE DIRECTOR')}</span>
            </div>
          </div>
          
          <div className="philosophy-stats">
            <div className="stat">
              <span className="stat-number">10+</span>
              <span className="stat-label">{t('أفلام عالمية', 'INTERNATIONAL FILMS')}</span>
            </div>
            <div className="stat">
              <span className="stat-number">25+</span>
              <span className="stat-label">{t('جائزة دولية', 'AWARDS WON')}</span>
            </div>
            <div className="stat">
              <span className="stat-number">50+</span>
              <span className="stat-label">{t('مهرجان', 'FESTIVALS')}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}