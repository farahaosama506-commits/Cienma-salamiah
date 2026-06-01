'use client';

import React, { useState, useEffect } from 'react';
import { useMovieStore } from '@/store/movieStore';
import { useBookingStore } from '@/store/bookingStore';
import { useLanguage } from '@/hooks/useLanguage';
import TicketModal from './TicketModal';

interface MovieBookingProps {
  selectedMovieId?: string;
}

export default function MovieBooking({ selectedMovieId }: MovieBookingProps) {
  const { movies, loading: moviesLoading, fetchMovies } = useMovieStore();
  const { createBooking, loading: bookingLoading, ticketInfo, currentBooking, clearBooking } = useBookingStore();
  const { t, language } = useLanguage();
  
  const [selectedMovie, setSelectedMovie] = useState(selectedMovieId || '');
  const [showTicketModal, setShowTicketModal] = useState(false);
  const [formData, setFormData] = useState({
    customer_name: '',
    customer_email: '',
    customer_phone: '',
    number_of_tickets: 1,
    showtime: '',
    payment_method: 'cash' as 'credit_card' | 'cash'
  });

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  useEffect(() => {
    if (selectedMovieId) {
      setSelectedMovie(selectedMovieId);
      const element = document.getElementById('booking');
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  }, [selectedMovieId]);

  useEffect(() => {
    if (ticketInfo && currentBooking) {
      setShowTicketModal(true);
    }
  }, [ticketInfo, currentBooking]);

  const selectedMovieData = movies.find(m => m.id === selectedMovie);

  const handleTicketChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = parseInt(e.target.value);
    if (isNaN(value) || value < 1) {
      value = 1;
    } else if (value > 10) {
      value = 10;
    }
    setFormData({ ...formData, number_of_tickets: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedMovieData) {
      alert(t('الرجاء اختيار فيلم', 'Please select a movie'));
      return;
    }

    if (!formData.showtime) {
      alert(t('الرجاء اختيار موعد العرض', 'Please select a showtime'));
      return;
    }

    if (formData.number_of_tickets < 1 || formData.number_of_tickets > 10) {
      alert(t('عدد التذاكر يجب أن يكون بين 1 و 10', 'Number of tickets must be between 1 and 10'));
      return;
    }

    if (!formData.customer_name || !formData.customer_email || !formData.customer_phone) {
      alert(t('الرجاء ملء جميع الحقول المطلوبة', 'Please fill all required fields'));
      return;
    }

    const result = await createBooking({
      movie_id: selectedMovie,
      customer_name: formData.customer_name,
      customer_email: formData.customer_email,
      customer_phone: formData.customer_phone,
      number_of_tickets: formData.number_of_tickets,
      showtime: formData.showtime,
      payment_method: formData.payment_method,
      movie_title_en: selectedMovieData.title_en,
      movie_title_ar: selectedMovieData.title_ar
    });

    if (!result.success) {
      alert(result.error);
    }
  };

  const handleCloseTicket = () => {
    setShowTicketModal(false);
    clearBooking();
    setSelectedMovie('');
    setFormData({
      customer_name: '',
      customer_email: '',
      customer_phone: '',
      number_of_tickets: 1,
      showtime: '',
      payment_method: 'cash'
    });
  };

  if (moviesLoading) {
    return (
      <section id="booking" className="movie-booking">
        <div className="container">
          <div className="loading-spinner"></div>
        </div>
      </section>
    );
  }

  return (
    <>
      <section id="booking" className="movie-booking">
        <div className="container">
          <div className="booking-header">
            <h2>{t('حجز التذاكر', 'BOOK TICKETS')}</h2>
            <p className="booking-subtitle">
              {t('احجز تذكرتك الآن لحضور أفلامنا المميزة', 'Book your ticket now to attend our featured films')}
            </p>
          </div>

          <div className="booking-container">
            <div className="booking-form-wrapper">
              <form onSubmit={handleSubmit} className="booking-form">
                <div className="form-group">
                  <label>{t('اختر الفيلم', 'Select Movie')} *</label>
                  <select 
                    value={selectedMovie} 
                    onChange={(e) => {
                      setSelectedMovie(e.target.value);
                      setFormData({ ...formData, showtime: '' });
                    }}
                    required
                  >
                    <option value="">{t('-- اختر فيلماً --', '-- Select a movie --')}</option>
                    {movies.map(movie => (
                      <option key={movie.id} value={movie.id}>
                        {language === 'ar' ? movie.title_ar : movie.title_en} ({movie.year})
                      </option>
                    ))}
                  </select>
                </div>

                {selectedMovieData && (
                  <>
                    <div className="selected-movie-info">
                      <img 
                        src={selectedMovieData.image_url} 
                        alt={selectedMovieData.title_en}
                        className="selected-movie-thumb"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/images/placeholder.jpg';
                        }}
                      />
                      <div>
                        <h4>{language === 'ar' ? selectedMovieData.title_ar : selectedMovieData.title_en}</h4>
                        <p>{language === 'ar' ? selectedMovieData.category_ar : selectedMovieData.category_en}</p>
                        <span className="movie-rating">⭐ {selectedMovieData.rating}</span>
                      </div>
                    </div>

                    <div className="form-group">
                      <label>{t('موعد العرض', 'Showtime')} *</label>
                      <div className="showtime-options">
                        {selectedMovieData.showtimes?.map((time, idx) => (
                          <label key={idx} className="showtime-option">
                            <input
                              type="radio"
                              name="showtime"
                              value={time}
                              onChange={(e) => setFormData({ ...formData, showtime: e.target.value })}
                              required
                            />
                            <span>{time}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div className="form-group">
                      <label>{t('الاسم الكامل', 'Full Name')} *</label>
                      <input
                        type="text"
                        value={formData.customer_name}
                        onChange={(e) => setFormData({ ...formData, customer_name: e.target.value })}
                        required
                        placeholder={t('أدخل اسمك الكامل', 'Enter your full name')}
                      />
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>{t('البريد الإلكتروني', 'Email')} *</label>
                        <input
                          type="email"
                          value={formData.customer_email}
                          onChange={(e) => setFormData({ ...formData, customer_email: e.target.value })}
                          required
                          placeholder="example@email.com"
                        />
                      </div>

                      <div className="form-group">
                        <label>{t('رقم الهاتف', 'Phone Number')} *</label>
                        <input
                          type="tel"
                          value={formData.customer_phone}
                          onChange={(e) => setFormData({ ...formData, customer_phone: e.target.value })}
                          required
                          placeholder="05XXXXXXXX"
                        />
                      </div>
                    </div>

                    <div className="form-group">
                      <label>{t('عدد التذاكر', 'Number of Tickets')} *</label>
                      <input
                        type="number"
                        min="1"
                        max="10"
                        value={formData.number_of_tickets}
                        onChange={handleTicketChange}
                        required
                      />
                      <small className="price-info">50 ريال لكل تذكرة (الحد الأقصى 10 تذاكر)</small>
                    </div>

                    <div className="form-group">
                      <label>{t('طريقة الدفع', 'Payment Method')} *</label>
                      <div className="payment-options">
                        <label className="payment-option">
                          <input
                            type="radio"
                            value="cash"
                            checked={formData.payment_method === 'cash'}
                            onChange={(e) => setFormData({ ...formData, payment_method: e.target.value as 'cash' })}
                          />
                          <span>{t('دفع عند الاستلام', 'Cash on arrival')}</span>
                        </label>
                      </div>
                    </div>

                    <div className="total-price">
                      <strong>{t('السعر الإجمالي', 'Total Price')}:</strong>
                      <span>{formData.number_of_tickets * 50} ريال</span>
                    </div>
                  </>
                )}

                <button 
                  type="submit" 
                  className="btn btn-primary submit-btn"
                  disabled={bookingLoading || !selectedMovie || !formData.showtime}
                >
                  {bookingLoading ? t('جاري الحجز...', 'Booking...') : t('احجز الآن', 'Book Now')}
                </button>
              </form>
            </div>

            <div className="booking-info">
              <div className="info-card">
                <h3>{t('معلومات الحجز', 'Booking Information')}</h3>
                <ul>
                  <li>✓ {t('سعر التذكرة: 50 ريال', 'Ticket price: 50 SAR')}</li>
                  <li>✓ {t('إلغاء مجاني قبل 24 ساعة', 'Free cancellation 24 hours before')}</li>
                  <li>✓ {t('تغيير موعد العرض', 'Change showtime')}</li>
                  <li>✓ {t('دعم 24/7', '24/7 Support')}</li>
                  <li>✓ {t('تأكيد فوري مع تذكرة إلكترونية', 'Instant confirmation with e-ticket')}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {ticketInfo && currentBooking && (
        <TicketModal
          isOpen={showTicketModal}
          onClose={handleCloseTicket}
          ticketInfo={ticketInfo}
          booking={{
            customer_name: currentBooking.customer_name,
            movie_title_ar: currentBooking.movie_title_ar,
            movie_title_en: currentBooking.movie_title_en,
            showtime: currentBooking.showtime,
            number_of_tickets: currentBooking.number_of_tickets
          }}
        />
      )}
    </>
  );
}