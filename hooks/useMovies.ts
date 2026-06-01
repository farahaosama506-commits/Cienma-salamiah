'use client';

import { useState, useEffect, useCallback } from 'react';
import { moviesData } from '@/data/mockData';
import { Movie } from '@/types';

// تخزين مؤقت في الذاكرة
const cache = new Map<string, Movie[]>();

export function useMovies() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchMovies = useCallback(async () => {
    // التحقق من الكاش أولاً
    if (cache.has('movies')) {
      setMovies(cache.get('movies') as Movie[]);
      setLoading(false);
      return;
    }

    try {
      setLoading(true);
      // محاكاة API call
      await new Promise(resolve => setTimeout(resolve, 300));
      
      const data: Movie[] = moviesData;
      cache.set('movies', data);
      setMovies(data);
      setError(null);
    } catch (err) {
      setError(err as Error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchMovies();
  }, [fetchMovies]);

  return { movies, loading, error, refetch: fetchMovies };
}