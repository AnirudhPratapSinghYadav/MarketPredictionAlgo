import React from 'react';
import { useWallet } from '@txnlab/use-wallet-react';
import { useNexusFi } from '../context/NexusFiContext';

export default function Landing() {
  const { toggleWalletModal } = useNexusFi();
  const { activeAddress } = useWallet();

  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4 relative overflow-hidden font-body">
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-blue-600/10 blur-[120px] rounded-full animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-900/10 blur-[120px] rounded-full" />
      </div>

      {/* Content Section */}
      <div className="relative z-10 max-w-3xl w-full text-center space-y-12">
        <div className="space-y-4">
          <div className="flex items-center justify-center gap-3 mb-8 animate-fade-in">
            <div className="h-12 w-12 rounded-2xl bg-blue-600/20 border-2 border-blue-600/50 flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.3)]">
              <span className="material-symbols-outlined text-blue-500 text-2xl" style={{ fontVariationSettings: "'FILL' 1" }}>token</span>
            </div>
            <span className="font-headline font-black text-3xl tracking-tighter">NexusFi</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-headline font-black tracking-tighter leading-none animate-fade-in transition-all duration-1000">
            Wealth, <span className="text-blue-500">Decentralized.</span>
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 font-medium tracking-tight animate-fade-in delay-200">
            Your journey to financial sovereignty begins on the Algorand blockchain. Immersive analytics, AI-driven insights, and professional-grade trading—all in one place.
          </p>
        </div>

        <div className="flex flex-col items-center gap-6 animate-fade-in delay-300">
          <button
            onClick={toggleWalletModal}
            className="group relative px-12 py-5 bg-white text-black font-headline font-black text-xl rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_20px_40px_rgba(255,255,255,0.1)]"
          >
            <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <span className="relative z-10 group-hover:text-white transition-colors">
              {activeAddress ? 'Enter Terminal' : 'Connect Wallet'}
            </span>
          </button>
          
          <p className="text-xs text-zinc-600 uppercase tracking-[0.3em] font-bold">
            Built for the next generation of finance
          </p>
        </div>

        {/* Narrative Dots */}
        <div className="flex justify-center gap-3 pt-12 opacity-30">
          <div className="w-1.5 h-1.5 rounded-full bg-blue-500" />
          <div className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
          <div className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
        </div>
      </div>

      {/* Bottom Footer Info */}
      <div className="absolute bottom-8 left-0 w-full px-8 flex justify-between items-end opacity-40">
        <div className="space-y-1">
          <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Infrastructure</p>
          <p className="text-xs font-bold">Algorand Testnet</p>
        </div>
        <div className="text-right space-y-1">
          <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Secure Protocol</p>
          <p className="text-xs font-bold">Encrypted End-to-End</p>
        </div>
      </div>

      {/* Connect Wallet Modal */}
      <ConnectWallet openModal={openWalletModal} closeModal={toggleWalletModal} />
    </div>
  );
}
