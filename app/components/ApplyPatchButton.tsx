'use client';

import { Download } from 'lucide-react';

interface ApplyPatchButtonProps {
  onStatusChange: (status: 'idle' | 'patching' | 'success' | 'error') => void;
  currentStatus: 'idle' | 'patching' | 'success' | 'error';
}

export function ApplyPatchButton({ onStatusChange, currentStatus }: ApplyPatchButtonProps) {
  const handleApplyPatch = async () => {
    onStatusChange('patching');
    
    // Simulate transaction
    setTimeout(() => {
      onStatusChange('success');
      
      // Reset after 5 seconds
      setTimeout(() => {
        onStatusChange('idle');
      }, 5000);
    }, 2000);
  };

  const isDisabled = currentStatus === 'patching';

  return (
    <div className="space-y-3">
      <button
        onClick={handleApplyPatch}
        disabled={isDisabled}
        className={`retro-button w-full flex items-center justify-center gap-2 text-lg ${
          isDisabled ? 'opacity-50 cursor-not-allowed' : ''
        }`}
      >
        <Download className="w-6 h-6" />
        <span>APPLY PATCH 💾</span>
      </button>
      
      <div className="font-pixel text-xs text-center space-y-1">
        <p className="text-accent">GAS-FREE TRANSACTION</p>
        <p className="opacity-60">Sponsored by $PTCH Protocol</p>
      </div>
    </div>
  );
}
