'use client';

import { useState, useEffect } from 'react';
import { Wallet, Zap, Bug, CheckCircle2, AlertCircle } from 'lucide-react';
import { ConnectWallet } from './components/ConnectWallet';
import { ApplyPatchButton } from './components/ApplyPatchButton';
import { StatusBar } from './components/StatusBar';
import { GlitchText } from './components/GlitchText';

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const [systemStatus, setSystemStatus] = useState<'idle' | 'patching' | 'success' | 'error'>('idle');

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-2xl font-pixel animate-pulse">LOADING SYSTEM...</div>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen flex flex-col">
      <StatusBar />
      
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        <div className="max-w-2xl w-full space-y-8">
          {/* Header */}
          <div className="text-center space-y-4">
            <GlitchText className="text-6xl md:text-8xl font-bold">
              $PTCH
            </GlitchText>
            
            <div className="terminal-window">
              <div className="font-pixel text-sm md:text-base space-y-2">
                <p className="text-accent">{'>'} SYSTEM STATUS: CHECKING...</p>
                <p className="cursor-blink">system crash avoided.</p>
                <p className="text-green-400">patch applied successfully (we think)</p>
              </div>
            </div>
          </div>

          {/* Main Action Area */}
          <div className="space-y-6">
            <div className="terminal-window space-y-4">
              <div className="flex items-center gap-2 text-accent">
                <Wallet className="w-5 h-5" />
                <span className="font-pixel text-sm">WALLET CONNECTION</span>
              </div>
              <ConnectWallet />
            </div>

            <div className="terminal-window space-y-4">
              <div className="flex items-center gap-2 text-accent">
                <Zap className="w-5 h-5" />
                <span className="font-pixel text-sm">PATCH DEPLOYMENT</span>
              </div>
              <ApplyPatchButton 
                onStatusChange={setSystemStatus}
                currentStatus={systemStatus}
              />
            </div>

            {/* Status Messages */}
            {systemStatus === 'patching' && (
              <div className="terminal-window bg-yellow-900/20 border-yellow-500">
                <div className="flex items-center gap-3">
                  <div className="animate-spin">⚙️</div>
                  <span className="font-pixel text-sm">PATCHING SYSTEM... PLEASE WAIT...</span>
                </div>
              </div>
            )}

            {systemStatus === 'success' && (
              <div className="terminal-window bg-green-900/20 border-green-500">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                  <span className="font-pixel text-sm text-green-400">
                    PATCH APPLIED SUCCESSFULLY! 🎉
                  </span>
                </div>
              </div>
            )}

            {systemStatus === 'error' && (
              <div className="terminal-window bg-red-900/20 border-red-500">
                <div className="flex items-center gap-3">
                  <AlertCircle className="w-5 h-5 text-red-400" />
                  <span className="font-pixel text-sm text-red-400">
                    ERROR: SYSTEM GLITCH DETECTED
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
            <div className="terminal-window text-center space-y-2">
              <Zap className="w-8 h-8 mx-auto text-accent" />
              <h3 className="font-pixel text-sm">GAS-FREE</h3>
              <p className="font-pixel text-xs opacity-80">Sponsored transactions</p>
            </div>
            
            <div className="terminal-window text-center space-y-2">
              <Bug className="w-8 h-8 mx-auto text-accent" />
              <h3 className="font-pixel text-sm">BUG REPORTS</h3>
              <p className="font-pixel text-xs opacity-80">Community-driven</p>
            </div>
            
            <div className="terminal-window text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 mx-auto text-accent" />
              <h3 className="font-pixel text-sm">INSTANT</h3>
              <p className="font-pixel text-xs opacity-80">One-click patches</p>
            </div>
          </div>

          {/* About Section */}
          <div className="terminal-window space-y-3">
            <h2 className="font-pixel text-lg text-accent">{'>'} ABOUT $PTCH</h2>
            <p className="font-pixel text-sm leading-relaxed opacity-90">
              $PTCH is a meme coin on Base that fixes your system glitches (probably). 
              Apply patches, report bugs, and join the community of digital fixers. 
              All transactions are gas-sponsored for seamless onboarding.
            </p>
            <div className="flex flex-wrap gap-2 mt-4">
              <span className="px-3 py-1 bg-accent/20 rounded text-xs font-pixel">BASE</span>
              <span className="px-3 py-1 bg-accent/20 rounded text-xs font-pixel">MEME</span>
              <span className="px-3 py-1 bg-accent/20 rounded text-xs font-pixel">SOCIAL</span>
              <span className="px-3 py-1 bg-accent/20 rounded text-xs font-pixel">GASLESS</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t-2 border-fg/20 py-4">
        <div className="max-w-2xl mx-auto px-4">
          <p className="font-pixel text-xs text-center opacity-60">
            buy page : all bugs reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
