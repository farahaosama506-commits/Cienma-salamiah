import { create } from 'zustand';
import { BookingFormData, Booking } from '@/types';

interface BookingStore {
  loading: boolean;
  error: string | null;
  currentBooking: Booking | null;
  ticketInfo: {
    code: string;
    seatNumbers: string[];
    totalAmount: number;
  } | null;
  createBooking: (bookingData: any) => Promise<{ success: boolean; data?: any; error?: string }>;
  clearBooking: () => void;
}

export const useBookingStore = create<BookingStore>((set) => ({
  loading: false,
  error: null,
  currentBooking: null,
  ticketInfo: null,

  createBooking: async (bookingData: any) => {
    set({ loading: true, error: null });
    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(bookingData),
      });

      const result = await response.json();

      if (!response.ok) throw new Error(result.error);

      set({ 
        currentBooking: result.data.booking,
        ticketInfo: result.data.ticket,
        loading: false 
      });
      
      return { success: true, data: result.data };
    } catch (error: any) {
      set({ error: error.message, loading: false });
      return { success: false, error: error.message };
    }
  },

  clearBooking: () => {
    set({ currentBooking: null, ticketInfo: null, error: null });
  },
}));