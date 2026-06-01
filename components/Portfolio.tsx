'use client';

import { useEffect } from 'react';
import { useMovieStore } from '@/store/movieStore';
import { useLanguage } from '@/hooks/useLanguage';
import './Portfolio.css';

export default function Portfolio() {
  const { movies, loading, fetchMovies } = useMovieStore();
  const { language } = useLanguage();

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  if (loading) {
    return (
      <section className="portfolio">
        <div className="container">
          <div className="loading-spinner"></div>
        </div>
      </section>
    );
  }

  return (
    <section id="portfolio" className="portfolio">
      <div className="container">
        <div className="portfolio-header">
          <h2>{language === 'ar' ? 'الأعمال المميزة' : 'FEATURED PRODUCTIONS'}</h2>
        </div>
        <div className="portfolio-grid">
          {movies.map((movie) => (
            <div key={movie.id} className="portfolio-card">
              <div className="card-image">
                <img 
                  src={movie.image_url} 
                  alt={language === 'ar' ? movie.title_ar : movie.title_en}
                  loading="lazy"
                />
                <div className="card-overlay">
                  <span className="movie-rating">⭐ {movie.rating}</span>
                </div>
              </div>
              <div className="card-content">
                <span className="card-category">
                  {language === 'ar' ? movie.category_ar : movie.category_en}
                </span>
                <h3>{language === 'ar' ? movie.title_ar : movie.title_en}</h3>
                <span className="card-year">{movie.year}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}