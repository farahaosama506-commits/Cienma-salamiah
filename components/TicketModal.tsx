'use client';

import React, { useRef } from 'react';
import html2canvas from 'html2canvas';
import './TicketModal.css';

interface TicketModalProps {
  isOpen: boolean;
  onClose: () => void;
  ticketInfo: {
    code: string;
    seatNumbers: string[];
    totalAmount: number;
  };
  booking: {
    customer_name: string;
    movie_title_ar: string;
    movie_title_en: string;
    showtime: string;
    number_of_tickets: number;
  };
}

export default function TicketModal({ isOpen, onClose, ticketInfo, booking }: TicketModalProps) {
  const ticketRef = useRef<HTMLDivElement>(null);

  const downloadTicket = async () => {
    if (ticketRef.current) {
      const canvas = await html2canvas(ticketRef.current, {
        scale: 2,
        backgroundColor: '#1a1a1a'
      });
      const link = document.createElement('a');
      link.download = `ticket-${ticketInfo.code}.png`;
      link.href = canvas.toDataURL();
      link.click();
    }
  };

  const printTicket = () => {
    if (ticketRef.current) {
      const printWindow = window.open('', '_blank');
      printWindow?.document.write(ticketRef.current.innerHTML);
      printWindow?.print();
    }
  };

  if (!isOpen) return null;

  return (
    <div className="ticket-modal-overlay">
      <div className="ticket-modal">
        <button className="modal-close" onClick={onClose}>×</button>
        
        <div ref={ticketRef} className="ticket-card">
          <div className="ticket-header">
            <h2>SALAMIYA PRODUCTION</h2>
            <p>تذكرة دخول السينما</p>
          </div>
          
          <div className="ticket-divider"></div>
          
          <div className="ticket-content">
            <div className="ticket-code-section">
              <span className="code-label">كود التذكرة</span>
              <div className="ticket-code">{ticketInfo.code}</div>
            </div>
            
            <div className="ticket-info-grid">
              <div>
                <label>الفيلم</label>
                <p>{booking.movie_title_ar}</p>
              </div>
              <div>
                <label>التاريخ والوقت</label>
                <p>{booking.showtime}</p>
              </div>
              <div>
                <label>المقاعد</label>
                <p>{ticketInfo.seatNumbers.join(', ')}</p>
              </div>
              <div>
                <label>عدد التذاكر</label>
                <p>{booking.number_of_tickets}</p>
              </div>
              <div>
                <label>الاسم</label>
                <p>{booking.customer_name}</p>
              </div>
              <div>
                <label>السعر الإجمالي</label>
                <p>{ticketInfo.totalAmount} ريال</p>
              </div>
            </div>
            
            <div className="ticket-qr">
              <div className="qr-placeholder">
                {ticketInfo.code}
              </div>
            </div>
          </div>
          
          <div className="ticket-footer">
            <p>يرجى إظهار هذه التذكرة عند دخول السينما</p>
            <p className="terms">* هذه التذكرة صالحة للاستخدام مرة واحدة فقط</p>
          </div>
        </div>
        
        <div className="modal-actions">
          <button className="btn" onClick={downloadTicket}>
            📥 تحميل التذكرة
          </button>
          <button className="btn" onClick={printTicket}>
            🖨️ طباعة التذكرة
          </button>
          <button className="btn btn-primary" onClick={onClose}>
            تم
          </button>
        </div>
      </div>
    </div>
  );
}