'use client';

import { useState, useEffect } from 'react';
import './globals.css';
import { LanguageProvider } from '@/hooks/useLanguage';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [dir, setDir] = useState<'rtl' | 'ltr'>('rtl');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const savedLang = localStorage.getItem('language') || 'ar';
    setDir(savedLang === 'ar' ? 'rtl' : 'ltr');
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <html lang="ar" dir="rtl">
        <body>
          <div>Loading...</div>
        </body>
      </html>
    );
  }

  return (
    <html lang="ar" dir={dir}>
      <head>
        {/* تحسين تحميل الخط - منع ال FOUT و ال FOIT */}
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* استخدام display=swap مع preload للخط */}
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        {/* Preload أهم جزء في الصفحة (النص الرئيسي) */}
        <link rel="preload" as="style" href="https://fonts.googleapis.com/css2?family=Cairo:wght@700&display=swap" />
        
        {/* منع ال闪烁 للخط */}
        <style dangerouslySetInnerHTML={{
          __html: `
            @font-face {
              font-family: 'Cairo';
              font-display: swap;
            }
          `
        }} />
      </head>
      <body>
        <LanguageProvider>
          <Header />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}