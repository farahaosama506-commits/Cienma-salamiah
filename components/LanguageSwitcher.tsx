'use client';

import React from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import './LanguageSwitcher.css';

export default function LanguageSwitcher() {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button className="lang-switcher" onClick={toggleLanguage}>
      <span className={`lang-option ${language === 'ar' ? 'active' : ''}`}>ع</span>
      <span className="lang-divider">|</span>
      <span className={`lang-option ${language === 'en' ? 'active' : ''}`}>EN</span>
    </button>
  );
}