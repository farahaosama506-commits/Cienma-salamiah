export interface Movie {
  id: string;
  title_ar: string;
  title_en: string;
  category_ar: string;
  category_en: string;
  year: string;
  image_url: string;
  description_ar: string;
  description_en: string;
  is_weekly: boolean;
  showtimes: string[];
  duration: number;
  rating: number;
}

export interface Booking {
  id: string;
  movie_id: string;
  movie_title_en: string;
  movie_title_ar: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  number_of_tickets: number;
  showtime: string;
  booking_date: Date;
  status: 'pending' | 'confirmed' | 'cancelled';
  payment_status: 'pending' | 'paid' | 'failed';
  payment_method: string;
  transaction_id?: string;
  ticket_code?: string;
  total_amount: number;
}

export interface Ticket {
  id: string;
  booking_id: string;
  ticket_code: string;
  seat_numbers: string[];
  qr_code: string;
  is_used: boolean;
}

export interface BookingFormData {
  movie_id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  number_of_tickets: number;
  showtime: string;
  payment_method: 'credit_card' | 'cash';
  seat_numbers?: string[];
}