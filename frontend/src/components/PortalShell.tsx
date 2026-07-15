'use client';

import { ReactNode } from 'react';
import LandingBackground from './LandingBackground';

interface PortalShellProps {
  children: ReactNode;
  className?: string;
}

export default function PortalShell({ children, className = '' }: PortalShellProps) {
  return (
    <div className="relative min-h-screen">
      <LandingBackground variant="app" />
      <div className={`relative z-10 min-h-screen ${className}`}>{children}</div>
    </div>
  );
}
