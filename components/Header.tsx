'use client';

import React, { useState, useEffect } from 'react';
import LanguageSwitcher from './LanguageSwitcher';
import { useLanguage } from '@/hooks/useLanguage';
import './Header.css';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { t } = useLanguage();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { ar: 'الرئيسية', en: 'HOME', href: '#home' },
    { ar: 'الأفلام', en: 'FILMS', href: '#portfolio' },
    { ar: 'حجز التذاكر', en: 'BOOKING', href: '#booking' },
    { ar: 'أفلام الأسبوع', en: 'WEEKLY', href: '#weekly' },
    { ar: 'تواصل', en: 'CONTACT', href: '#contact' },
  ];

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className={`header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container">
        <div className="header-inner">
          <div className="logo">
            <a href="#" onClick={(e) => scrollToSection(e, '#home')}>
              <span className="logo-main">SALAMIYA</span>
              <span className="logo-sub">PRODUCTION</span>
            </a>
          </div>

          <button 
            className={`mobile-menu-btn ${mobileMenuOpen ? 'active' : ''}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>

          <nav className={`nav ${mobileMenuOpen ? 'open' : ''}`}>
            <ul className="nav-list">
              {navItems.map((item, index) => (
                <li key={index}>
                  <a href={item.href} onClick={(e) => scrollToSection(e, item.href)}>
                    {t(item.ar, item.en)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}