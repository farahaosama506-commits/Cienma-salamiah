import { create } from 'zustand';
import { supabase } from '@/lib/supabase/client';

interface ContactMessage {
  name: string;
  email: string;
  phone?: string;
  message: string;
}

interface ContactStore {
  loading: boolean;
  error: string | null;
  sendMessage: (message: ContactMessage) => Promise<{ success: boolean; error?: string }>;
}

export const useContactStore = create<ContactStore>((set) => ({
  loading: false,
  error: null,

  sendMessage: async (message: ContactMessage) => {
    set({ loading: true, error: null });
    try {
      const { error } = await supabase
        .from('salamiya_contact_messages')
        .insert([{
          ...message,
          created_at: new Date().toISOString(),
          is_read: false
        }]);

      if (error) throw error;
      
      set({ loading: false });
      return { success: true };
    } catch (error: any) {
      set({ error: error.message, loading: false });
      return { success: false, error: error.message };
    }
  },
}));