'use client';

import { BookOpen, Zap } from 'lucide-react';

interface LandingBackgroundProps {
  variant?: 'landing' | 'app';
}

const BOOKS = [
  { top: '8%', left: '6%', size: 28, delay: '0s', duration: '7s', rotate: -12 },
  { top: '15%', left: '82%', size: 22, delay: '1.2s', duration: '8s', rotate: 18 },
  { top: '28%', left: '18%', size: 20, delay: '0.5s', duration: '6s', rotate: -8 },
  { top: '42%', left: '88%', size: 26, delay: '2s', duration: '9s', rotate: 22 },
  { top: '55%', left: '4%', size: 24, delay: '1.8s', duration: '7.5s', rotate: -15 },
  { top: '68%', left: '75%', size: 30, delay: '0.3s', duration: '8.5s', rotate: 10 },
  { top: '78%', left: '22%', size: 18, delay: '2.5s', duration: '6.5s', rotate: -20 },
  { top: '88%', left: '58%', size: 22, delay: '1s', duration: '7s', rotate: 14 },
  { top: '35%', left: '48%', size: 16, delay: '3s', duration: '10s', rotate: -5 },
  { top: '62%', left: '42%', size: 20, delay: '1.5s', duration: '8s', rotate: 8 },
  { top: '22%', left: '58%', size: 24, delay: '0.8s', duration: '9s', rotate: -18 },
  { top: '72%', left: '92%', size: 18, delay: '2.2s', duration: '7s', rotate: 16 },
  { top: '48%', left: '28%', size: 14, delay: '1.4s', duration: '8s', rotate: 6 },
  { top: '8%', left: '52%', size: 20, delay: '2.6s', duration: '7s', rotate: -10 },
];

const BOLTS = [
  { top: '12%', left: '25%', delay: '0s', size: 16 },
  { top: '20%', left: '70%', delay: '1.5s', size: 12 },
  { top: '38%', left: '12%', delay: '0.8s', size: 14 },
  { top: '45%', left: '65%', delay: '2.2s', size: 18 },
  { top: '58%', left: '30%', delay: '1s', size: 13 },
  { top: '65%', left: '80%', delay: '3s', size: 15 },
  { top: '75%', left: '15%', delay: '1.8s', size: 12 },
  { top: '82%', left: '55%', delay: '0.4s', size: 16 },
  { top: '30%', left: '90%', delay: '2.8s', size: 11 },
  { top: '50%', left: '5%', delay: '1.2s', size: 14 },
  { top: '18%', left: '45%', delay: '3.5s', size: 13 },
  { top: '90%', left: '35%', delay: '2s', size: 15 },
  { top: '33%', left: '72%', delay: '0.6s', size: 12 },
  { top: '60%', left: '50%', delay: '2.4s', size: 10 },
];

const RAYS = [
  { top: '10%', left: '20%', rotate: -25, delay: '0s' },
  { top: '25%', left: '85%', rotate: 40, delay: '1.1s' },
  { top: '40%', left: '8%', rotate: -15, delay: '2.3s' },
  { top: '52%', left: '92%', rotate: 55, delay: '0.5s' },
  { top: '65%', left: '18%', rotate: -40, delay: '1.8s' },
  { top: '70%', left: '68%', rotate: 20, delay: '3.2s' },
  { top: '85%', left: '45%', rotate: -30, delay: '0.9s' },
  { top: '15%', left: '60%', rotate: 35, delay: '2.7s' },
  { top: '45%', left: '35%', rotate: -50, delay: '1.4s' },
  { top: '80%', left: '78%', rotate: 15, delay: '2s' },
  { top: '5%', left: '38%', rotate: -20, delay: '3.6s' },
  { top: '95%', left: '12%', rotate: 45, delay: '0.3s' },
  { top: '58%', left: '58%', rotate: -35, delay: '1.6s' },
  { top: '32%', left: '28%', rotate: 25, delay: '2.9s' },
  { top: '72%', left: '38%', rotate: -45, delay: '0.7s' },
  { top: '48%', left: '78%', rotate: 30, delay: '3.1s' },
  { top: '18%', left: '8%', rotate: -55, delay: '1.9s' },
  { top: '88%', left: '62%', rotate: 10, delay: '2.5s' },
];

export default function LandingBackground({ variant = 'landing' }: LandingBackgroundProps) {
  const bookOpacity = variant === 'app' ? 'opacity-[0.10]' : 'opacity-[0.18]';

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0" aria-hidden>
      <div className="absolute inset-0 cyber-grid opacity-60" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-primary/15 via-background/90 to-background" />

      {BOOKS.map((book, i) => (
        <div
          key={`book-${i}`}
          className="absolute"
          style={{ top: book.top, left: book.left }}
        >
          <div
            className={`landing-float ${bookOpacity}`}
            style={{
              animationDelay: book.delay,
              animationDuration: book.duration,
            }}
          >
            <BookOpen
              size={book.size}
              className="text-primary"
              strokeWidth={1.2}
              style={{ transform: `rotate(${book.rotate}deg)` }}
            />
          </div>
        </div>
      ))}

      {BOLTS.map((bolt, i) => (
        <div
          key={`bolt-${i}`}
          className="absolute landing-bolt"
          style={{
            top: bolt.top,
            left: bolt.left,
            animationDelay: bolt.delay,
          }}
        >
          <Zap size={bolt.size} className="text-accent" fill="currentColor" />
        </div>
      ))}

      {RAYS.map((ray, i) => (
        <div
          key={`ray-${i}`}
          className="absolute landing-ray"
          style={{
            top: ray.top,
            left: ray.left,
            transform: `rotate(${ray.rotate}deg)`,
            animationDelay: ray.delay,
          }}
        />
      ))}
    </div>
  );
}
