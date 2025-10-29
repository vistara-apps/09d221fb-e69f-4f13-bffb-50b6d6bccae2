'use client';

import { useState } from 'react';
import { Wallet } from 'lucide-react';

export function ConnectWallet() {
  const [isConnected, setIsConnected] = useState(false);
  const [address, setAddress] = useState('');

  const handleConnect = async () => {
    // Simulate wallet connection
    // In production, this would use OnchainKit's ConnectWallet component
    setIsConnected(true);
    setAddress('0x1234...5678');
  };

  const handleDisconnect = () => {
    setIsConnected(false);
    setAddress('');
  };

  if (isConnected) {
    return (
      <div className="space-y-3">
        <div className="flex items-center justify-between p-3 bg-surface/50 rounded-lg">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
              <Wallet className="w-4 h-4" />
            </div>
            <div>
              <p className="font-pixel text-xs opacity-60">CONNECTED</p>
              <p className="font-pixel text-sm">{address}</p>
            </div>
          </div>
          <button
            onClick={handleDisconnect}
            className="px-3 py-1 text-xs font-pixel border border-fg/20 rounded hover:bg-surface transition-colors"
          >
            DISCONNECT
          </button>
        </div>
        <p className="font-pixel text-xs text-green-400 flex items-center gap-2">
          <span className="animate-pulse">●</span>
          WALLET READY FOR PATCHING
        </p>
      </div>
    );
  }

  return (
    <button
      onClick={handleConnect}
      className="retro-button w-full flex items-center justify-center gap-2"
    >
      <Wallet className="w-5 h-5" />
      <span>CONNECT WALLET</span>
    </button>
  );
}
