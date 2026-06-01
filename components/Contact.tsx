'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/hooks/useLanguage';
import './Contact.css';

export default function Contact() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Mock API call - سيتم استبداله بالباك اند لاحقاً
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus({
        type: 'success',
        message: t('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.', 'Message sent successfully! We will contact you soon.')
      });
      setFormData({ name: '', email: '', phone: '', message: '' });
      
      setTimeout(() => setSubmitStatus(null), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact-header">
          <h2>{t('تواصل معنا', 'GET IN TOUCH')}</h2>
          <p className="contact-subtitle">
            {t('نحن هنا للإجابة على استفساراتكم', 'We are here to answer your questions')}
          </p>
        </div>

        <div className="contact-container">
          <div className="contact-info">
            <div className="info-item">
              <div className="info-icon">📍</div>
              <div>
                <h4>{t('العنوان', 'Address')}</h4>
                <p>{t('سلمية', 'Salamiah-Syria')}</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon">📧</div>
              <div>
                <h4>{t('البريد الإلكتروني', 'Email')}</h4>
                <p>info@salamiyaproduction.com</p>
              </div>
            </div>
            <div className="info-item">
              <div className="info-icon">📞</div>
              <div>
                <h4>{t('الهاتف', 'Phone')}</h4>
                <p>+971 4 123 4567</p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-row">
              <div className="form-group">
                <label>{t('الاسم', 'Name')} *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label>{t('البريد الإلكتروني', 'Email')} *</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label>{t('رقم الهاتف', 'Phone')}</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label>{t('الرسالة', 'Message')} *</label>
              <textarea
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
              ></textarea>
            </div>

            {submitStatus && (
              <div className={`submit-status ${submitStatus.type}`}>
                {submitStatus.message}
              </div>
            )}

            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? t('جاري الإرسال...', 'Sending...') : t('إرسال', 'Send Message')}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}