import { create } from 'zustand';
import { supabase } from '@/lib/supabase/client';

interface Movie {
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

interface MovieStore {
  movies: Movie[];
  weeklyMovies: Movie[];
  loading: boolean;
  error: string | null;
  fetchMovies: () => Promise<void>;
  fetchWeeklyMovies: () => Promise<void>;
  getMovieById: (id: string) => Movie | undefined;
}

export const useMovieStore = create<MovieStore>((set, get) => ({
  movies: [],
  weeklyMovies: [],
  loading: false,
  error: null,

  fetchMovies: async () => {
    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('salamiya_movies')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      set({ movies: data || [], loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },

  fetchWeeklyMovies: async () => {
    set({ loading: true, error: null });
    try {
      const { data, error } = await supabase
        .from('salamiya_movies')
        .select('*')
        .eq('is_weekly', true)
        .order('created_at', { ascending: false });

      if (error) throw error;
      set({ weeklyMovies: data || [], loading: false });
    } catch (error: any) {
      set({ error: error.message, loading: false });
    }
  },

  getMovieById: (id: string) => {
    return get().movies.find(movie => movie.id === id);
  },
}));