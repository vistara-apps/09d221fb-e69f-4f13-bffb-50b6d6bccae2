'use client';

import { useState, useEffect } from 'react';

export function StatusBar() {
  const [time, setTime] = useState('00:00:00');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { hour12: false }));
    };
    
    updateTime();
    const interval = setInterval(updateTime, 1000);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="status-bar">
      <div className="flex items-center gap-4">
        <span className="text-accent">$PTCH v1.0</span>
        <span className="hidden md:inline opacity-60">|</span>
        <span className="hidden md:inline opacity-60">BASE MAINNET</span>
      </div>
      <div className="flex items-center gap-4">
        <span className="opacity-60">{time}</span>
        <span className="text-green-400 animate-pulse">●</span>
      </div>
    </div>
  );
}
