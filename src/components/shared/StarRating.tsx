'use client';

import { Star } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  count?: number;
  size?: 'sm' | 'md';
}

export function StarRating({ rating, count, size = 'sm' }: StarRatingProps) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.5;
  const iconSize = size === 'sm' ? 12 : 16;

  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={iconSize}
          className={i < fullStars || (i === fullStars && hasHalf) ? 'text-brand-gold fill-brand-gold' : 'text-muted'}
          style={i === fullStars && hasHalf ? { clipPath: 'inset(0 50% 0 0)' } : undefined}
        />
      ))}
      {count !== undefined && (
        <span className="text-secondary" style={{ fontSize: size === 'sm' ? '10px' : '12px' }}>
          ({count})
        </span>
      )}
    </div>
  );
}