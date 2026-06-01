'use client';

import React from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import './Footer.css';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-logo">
            <h3>SALAMIYA PRODUCTION</h3>
            <p>{t('حيث تروى القصص', 'Where Stories Come to Light')}</p>
          </div>

          <div className="footer-links">
            <div className="link-group">
              <h4>{t('روابط سريعة', 'Quick Links')}</h4>
              <ul>
                <li><a href="#">{t('الرئيسية', 'Home')}</a></li>
                <li><a href="#">{t('الأفلام', 'Films')}</a></li>
                <li><a href="#">{t('الأخبار', 'News')}</a></li>
              </ul>
            </div>

            <div className="link-group">
              <h4>{t('قانوني', 'Legal')}</h4>
              <ul>
                <li><a href="#">{t('شروط الخدمة', 'Terms of Service')}</a></li>
                <li><a href="#">{t('سياسة الخصوصية', 'Privacy Policy')}</a></li>
                <li><a href="#">{t('الملف الصحفي', 'Press Kit')}</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2024 SALAMIYA PRODUCTION. {t('جميع الحقوق محفوظة', 'ALL RIGHTS RESERVED')}</p>
        </div>
      </div>
    </footer>
  );
}