'use client';

import { lazy, Suspense, useState, useEffect } from 'react';
import Loading from './loading';

// تحميل الكومبوننتس بشكل بطيء
const Hero = lazy(() => import('@/components/Hero'));
const Portfolio = lazy(() => import('@/components/Portfolio'));
const Philosophy = lazy(() => import('@/components/Philosophy'));
const WeeklyMovies = lazy(() => import('@/components/WeeklyMovies'));
const MovieBooking = lazy(() => import('@/components/MovieBooking'));
const Contact = lazy(() => import('@/components/Contact'));

export default function Home() {
  const [selectedMovieId, setSelectedMovieId] = useState<string | undefined>();
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // محاكاة تحميل البيانات
    const timer = setTimeout(() => setIsLoading(false), 100);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) {
    return <Loading />;
  }

  return (
    <>
      <Suspense fallback={<Loading />}>
        <Hero />
      </Suspense>
      <Suspense fallback={<Loading />}>
        <Portfolio />
      </Suspense>
      <Suspense fallback={<Loading />}>
        <Philosophy />
      </Suspense>
      <Suspense fallback={<Loading />}>
        <WeeklyMovies onBookMovie={(movieId) => {
          setSelectedMovieId(movieId);
          document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
        }} />
      </Suspense>
      <Suspense fallback={<Loading />}>
        <MovieBooking selectedMovieId={selectedMovieId} />
      </Suspense>
      <Suspense fallback={<Loading />}>
        <Contact />
      </Suspense>
    </>
  );
}