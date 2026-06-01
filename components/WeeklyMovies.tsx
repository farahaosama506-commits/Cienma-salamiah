'use client';

import React from 'react';
import { weeklyMovies } from '@/data/mockData';
import { useLanguage } from '@/hooks/useLanguage';
import './WeeklyMovies.css';

interface WeeklyMoviesProps {
  onBookMovie?: (movieId: string) => void;
}

export default function WeeklyMovies({ onBookMovie }: WeeklyMoviesProps) {
  const { t, language } = useLanguage();

  return (
    <section id="weekly" className="weekly-movies">
      <div className="container">
        <div className="weekly-header">
          <h2>{t('أفلام الأسبوع', 'WEEKLY MOVIES')}</h2>
          <p className="weekly-subtitle">
            {t(
              'اختر الفيلم الذي تريد مشاهدته هذا الأسبوع',
              'Choose the movie you want to watch this week'
            )}
          </p>
        </div>

        <div className="weekly-grid">
          {weeklyMovies.map((movie) => (
            <div key={movie.id} className="weekly-card">
              <div className="weekly-card-image">
                {/* صورة مؤقتة بدلاً من الرابط الفعلي */}
                <div className="placeholder-image">
                  {movie.title[language].charAt(0)}
                </div>
                <div className="weekly-badge">
                  {t('عرض الأسبوع', 'WEEKLY SHOW')}
                </div>
              </div>
              <div className="weekly-card-content">
                <h3>{movie.title[language]}</h3>
                <p className="movie-description">{movie.description[language]}</p>
                <div className="movie-details">
                  <span className="detail-item">
                    <strong>{t('التصنيف', 'CATEGORY')}:</strong> {movie.category[language]}
                  </span>
                  <span className="detail-item">
                    <strong>{t('السنة', 'YEAR')}:</strong> {movie.year}
                  </span>
                </div>
                <div className="showtimes">
                  <h4>{t('مواعيد العرض', 'SHOWTIMES')}</h4>
                  <div className="showtimes-list">
                    {movie.showtimes?.map((time, idx) => (
                      <button 
                        key={idx} 
                        className="time-slot"
                        onClick={() => onBookMovie?.(movie.id)}
                      >
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
                <button 
                  className="btn btn-primary book-btn"
                  onClick={() => onBookMovie?.(movie.id)}
                >
                  {t('احجز تذكرتك الآن', 'BOOK YOUR TICKET NOW')}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}