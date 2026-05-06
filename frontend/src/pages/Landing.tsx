import React, { useEffect, useRef } from 'react';
import { useWallet } from '@txnlab/use-wallet-react';
import { useNexusFi } from '../context/NexusFiContext';
import ConnectWallet from '../components/ConnectWallet';

export default function Landing() {
  const { toggleWalletModal, openWalletModal } = useNexusFi();
  const { activeAddress } = useWallet();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!scrollRef.current) return;
      const scrolled = window.scrollY;
      scrollRef.current.style.transform = `translateY(${scrolled * 0.3}px)`;
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="bg-black text-white selection:bg-blue-600 selection:text-white font-body">
      {/* 1. Hero Section: The Call to Action */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div ref={scrollRef} className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2070" 
            className="w-full h-full object-cover opacity-60 scale-110"
            alt="NexusFi Digital Future"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black z-10" />
        </div>

        <div className="relative z-20 text-center max-w-5xl px-6 space-y-8">
          <div className="inline-flex items-center gap-3 px-4 py-2 bg-blue-600/10 border border-blue-600/30 rounded-full animate-fade-in mb-4">
            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-blue-400">Sequence Initiated</span>
          </div>
          
          <h1 className="text-6xl md:text-9xl font-headline font-black tracking-tighter leading-[0.8] animate-slide-up">
            WEALTH <br /> <span className="text-blue-500">EVOLVED.</span>
          </h1>
          
          <p className="text-lg md:text-2xl text-zinc-400 max-w-3xl mx-auto font-medium tracking-tight animate-slide-up delay-200">
            Traditional finance is a ghost in the machine. Step into the Midnight Protocol. NexusFi is the final layer of your financial sovereignty.
          </p>

          <div className="pt-10 animate-fade-in delay-300">
            <button
              onClick={toggleWalletModal}
              className="group relative px-16 py-6 bg-white text-black font-headline font-black text-2xl rounded-full overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-[0_0_50px_rgba(37,99,235,0.3)]"
            >
              <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
              <span className="relative z-10 group-hover:text-white transition-colors uppercase tracking-tighter">
                {activeAddress ? 'Initialize Hub' : 'Initiate Protocol'}
              </span>
            </button>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 animate-bounce">
          <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-500">Scroll to Decrypt</span>
          <span className="material-symbols-outlined text-sm">keyboard_double_arrow_down</span>
        </div>
      </section>

      {/* 2. The Story: Problem Section */}
      <section className="min-h-screen py-32 px-6 flex flex-col md:flex-row items-center justify-center gap-16 max-w-7xl mx-auto">
        <div className="flex-1 space-y-6">
          <h2 className="text-blue-500 font-bold uppercase tracking-widest text-sm">The Fracture</h2>
          <h3 className="text-4xl md:text-6xl font-headline font-black leading-tight">
            Traditional Finance Is <span className="text-red-500">Broken.</span>
          </h3>
          <p className="text-zinc-400 text-lg leading-relaxed">
            Obscure fees, slow settlements, and gatekept data. The systems built to "protect" your wealth are actually the ones siphoning it. 
            Paper-heavy bureaucracy and archaic models are holding back the next generation of prosperity.
          </p>
          <div className="grid grid-cols-2 gap-8 pt-8 text-zinc-500 border-t border-zinc-800">
            <div>
              <p className="text-2xl font-black text-zinc-300">3-5 Days</p>
              <p className="text-xs uppercase tracking-widest">Average Settlement</p>
            </div>
            <div>
              <p className="text-2xl font-black text-zinc-300">Infinite</p>
              <p className="text-xs uppercase tracking-widest">Red Tape</p>
            </div>
          </div>
        </div>
        <div className="flex-1 rounded-3xl overflow-hidden border border-zinc-800 shadow-2xl">
          <img 
            src="https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2072" 
            alt="Traditional Finance Chaos" 
            className="w-full h-full object-cover" 
          />
        </div>
      </section>

      {/* 3. The Solution: NexusFi Vision */}
      <section className="min-h-screen py-32 px-6 bg-zinc-950 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center gap-16">
          <div className="flex-1 grid grid-cols-2 gap-4">
             <div className="relative aspect-square bg-zinc-900 rounded-3xl border border-blue-500/10 overflow-hidden group hover:border-blue-500/30 transition-all">
                <img src="https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=800" className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity" alt="" />
                <div className="relative z-10 p-8 flex flex-col justify-end h-full gap-3">
                  <span className="material-symbols-outlined text-blue-500 text-4xl">bolt</span>
                  <h4 className="font-bold text-xl uppercase tracking-tighter">Instant On-Chain</h4>
                </div>
             </div>
             <div className="relative aspect-square bg-zinc-900 rounded-3xl border border-blue-500/10 overflow-hidden group hover:border-blue-500/30 transition-all">
                <img src="https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800" className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity" alt="" />
                <div className="relative z-10 p-8 flex flex-col justify-end h-full gap-3">
                  <span className="material-symbols-outlined text-blue-500 text-4xl">psychology</span>
                  <h4 className="font-bold text-xl uppercase tracking-tighter">AI Analytics</h4>
                </div>
             </div>
             <div className="relative aspect-square bg-zinc-900 rounded-3xl border border-blue-500/10 overflow-hidden group hover:border-blue-500/30 transition-all">
                <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=800" className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity" alt="" />
                <div className="relative z-10 p-8 flex flex-col justify-end h-full gap-3">
                  <span className="material-symbols-outlined text-blue-500 text-4xl">school</span>
                  <h4 className="font-bold text-xl uppercase tracking-tighter">Nexus Academy</h4>
                </div>
             </div>
             <div className="relative aspect-square bg-zinc-900 rounded-3xl border border-blue-500/10 overflow-hidden group hover:border-blue-500/30 transition-all">
                <img src="https://images.unsplash.com/photo-1639322537228-f710d846310a?auto=format&fit=crop&q=80&w=800" className="absolute inset-0 w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-opacity" alt="" />
                <div className="relative z-10 p-8 flex flex-col justify-end h-full gap-3">
                  <span className="material-symbols-outlined text-blue-500 text-4xl">shield_person</span>
                  <h4 className="font-bold text-xl uppercase tracking-tighter">True Ownership</h4>
                </div>
             </div>
          </div>
          
          <div className="flex-1 space-y-6">
            <h2 className="text-blue-500 font-bold uppercase tracking-widest text-sm">The Integration</h2>
            <h3 className="text-4xl md:text-6xl font-headline font-black leading-tight">
              A New Protocol For <br /><span className="text-blue-500">Global Prosperity.</span>
            </h3>
            <p className="text-zinc-400 text-lg leading-relaxed">
              NexusFi solves the friction. By anchoring every transaction on the Algorand blockchain and layering it with Gemini-powered AI, we give you the tools of a hedge fund in the palm of your hand.
            </p>
            <ul className="space-y-4 pt-8">
              <li className="flex items-center gap-4 text-zinc-300">
                <span className="w-6 h-6 rounded-full bg-blue-600/20 flex items-center justify-center text-blue-500 text-[10px]">✔</span>
                Zero-Knowledge Proof Transparency
              </li>
              <li className="flex items-center gap-4 text-zinc-300">
                <span className="w-6 h-6 rounded-full bg-blue-600/20 flex items-center justify-center text-blue-500 text-[10px]">✔</span>
                Sub-Second Transaction Finality
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 4. Final Conversion: The Dive */}
      <section className="py-32 px-6 text-center space-y-12 bg-black">
        <h3 className="text-5xl md:text-8xl font-headline font-black tracking-tighter">
          STOP WATCHING. <br /> <span className="text-blue-500">START OWNING.</span>
        </h3>
        <div className="flex flex-col items-center gap-8">
          <button
            onClick={toggleWalletModal}
            className="group relative px-20 py-8 bg-blue-600 text-white font-headline font-black text-3xl rounded-full overflow-hidden transition-all hover:scale-110 active:scale-95 shadow-[0_30px_60px_rgba(37,99,235,0.2)]"
          >
            <span className="relative z-10 tracking-tighter uppercase">Dive into NexusFi</span>
            <div className="absolute inset-0 bg-white translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            <span className="absolute inset-0 z-20 flex items-center justify-center text-black opacity-0 group-hover:opacity-100 transition-opacity uppercase font-black tracking-tighter">Enter The Matrix</span>
          </button>
          
          <div className="flex items-center gap-4 text-zinc-700 font-bold uppercase tracking-[0.5em] text-[10px]">
             <span>Privacy</span>
             <span className="w-1 h-1 rounded-full bg-zinc-800" />
             <span>Blockchain</span>
             <span className="w-1 h-1 rounded-full bg-zinc-800" />
             <span>NexusFi</span>
          </div>
        </div>
      </section>

      {/* Connect Wallet Modal */}
      <ConnectWallet openModal={openWalletModal} closeModal={toggleWalletModal} />
    </div>
  );
}
