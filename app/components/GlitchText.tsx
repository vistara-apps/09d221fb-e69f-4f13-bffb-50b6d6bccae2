'use client';

import { type ReactNode } from 'react';

interface GlitchTextProps {
  children: ReactNode;
  className?: string;
}

export function GlitchText({ children, className = '' }: GlitchTextProps) {
  return (
    <div className={`glitch-text font-pixel ${className}`}>
      {children}
    </div>
  );
}
