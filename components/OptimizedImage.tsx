'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  quality?: number;
}

export default function OptimizedImage({ 
  src, 
  alt, 
  className = '', 
  priority = false,
  quality = 75 
}: OptimizedImageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [imageSrc, setImageSrc] = useState(src);

  // استخدام Intersection Observer للتحميل البطيء
  useEffect(() => {
    if (priority) {
      setIsLoading(false);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsLoading(false);
            observer.disconnect();
          }
        });
      },
      { rootMargin: '50px' }
    );

    const element = document.getElementById(`img-${alt.replace(/\s/g, '')}`);
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [alt, priority]);

  if (!isLoading) {
    return (
      <Image
        src={imageSrc}
        alt={alt}
        fill
        className={className}
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        quality={quality}
        priority={priority}
        loading={priority ? 'eager' : 'lazy'}
        onError={() => setImageSrc('/images/placeholder.jpg')}
      />
    );
  }

  return (
    <div 
      id={`img-${alt.replace(/\s/g, '')}`}
      className={`image-placeholder ${className}`}
      style={{ background: 'linear-gradient(90deg, #1a1a1a 25%, #2a2a2a 50%, #1a1a1a 75%)' }}
    />
  );
}