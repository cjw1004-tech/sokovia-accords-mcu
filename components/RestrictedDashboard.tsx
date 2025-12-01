import React, { useState, useEffect } from 'react';
import { UserProfile, CrisisEvent } from '../types';
import { generateCrisis } from '../services/geminiService';
import { Shield, Map, AlertTriangle, Lock, Radio, Activity, Target, Globe } from 'lucide-react';

interface Props {
  profile: UserProfile;
}

export const RestrictedDashboard: React.FC<Props> = ({ profile }) => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [crisis, setCrisis] = useState<CrisisEvent | null>(null);
  const [loadingCrisis, setLoadingCrisis] = useState(false);
  const [viewState, setViewState] = useState<'IDLE' | 'CRISIS' | 'REQUESTING' | 'DENIED'>('IDLE');

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Simulate random incoming distress signals
  useEffect(() => {
    const timeout = setTimeout(async () => {
      setLoadingCrisis(true);
      const newCrisis = await generateCrisis();
      setCrisis(newCrisis);
      setLoadingCrisis(false);
      setViewState('CRISIS');
    }, 6000); 

    return () => clearTimeout(timeout);
  }, []);

  const handleDeployRequest = () => {
    setViewState('REQUESTING');
    setTimeout(() => {
      setViewState('DENIED');
    }, 2500); 
  };

  return (
    <div className="h-screen w-full bg-[#050a14] text-slate-300 overflow-hidden flex flex-col relative font-mono">
      <div className="scanlines"></div>
      
      {/* Background Grid */}
      <div className="absolute inset-0 bg-tech-grid opacity-30 pointer-events-none"></div>

      {/* Header */}
      <header className="bg-slate-900/80 backdrop-blur border-b border-slate-700 p-3 md:p-4 flex justify-between items-center z-20 shadow-lg">
        <div className="flex items-center gap-4">
          <div className="relative">
            <Shield className="w-10 h-10 text-cyan-600" />
            <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-slate-900"></div>
          </div>
          <div>
            <h1 className="text-white font-bold uppercase tracking-[0.15em] leading-none text-lg md:text-xl">UN Oversight Command</h1>
            <p className="text-[10px] text-cyan-500/70 uppercase tracking-widest mt-1">Sokovia Accords Enforcement Division // Node 77</p>
          </div>
        </div>
        <div className="text-right hidden md:block">
           <div className="text-xl text-cyan-400 font-bold font-mono">{currentTime.toLocaleTimeString()}</div>
           <div className="text-[10px] text-slate-500 uppercase tracking-wider">SECURE CONNECTION ESTABLISHED</div>
        </div>
      </header>

      {/* Main Grid */}
      <main className="flex-1 grid grid-cols-1 md:grid-cols-12 gap-0 relative z-10 overflow-hidden">
        
        {/* Left Sidebar: Hero Status */}
        <aside className="hidden md:flex md:col-span-3 bg-slate-900/50 border-r border-slate-800 p-6 flex-col gap-6 backdrop-blur-sm">
          
          {/* Profile Card */}
          <div className="tech-border p-4">
            <div className="w-full aspect-square bg-slate-800 mb-4 rounded-sm border border-slate-700 flex items-center justify-center relative overflow-hidden group">
               <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/50 to-transparent"></div>
               <UserIcon className="w-24 h-24 text-slate-600 group-hover:text-cyan-500 transition-colors" />
               <div className="absolute bottom-2 left-2 text-[10px] text-cyan-400 font-mono">IMG_REF_0092</div>
            </div>
            <h2 className="text-center text-white font-bold text-xl uppercase tracking-wider mb-1">{profile.heroName}</h2>
            <p className="text-center text-xs text-slate-500 uppercase mb-6 font-mono">{profile.realName}</p>
            
            <div className="space-y-3 font-mono text-xs">
               <div className="flex justify-between border-b border-slate-800 pb-2">
                 <span className="text-slate-500">STATUS</span>
                 <span className="text-green-500 font-bold animate-pulse">MONITORED</span>
               </div>
               <div className="flex justify-between border-b border-slate-800 pb-2">
                 <span className="text-slate-500">CLEARANCE</span>
                 <span className="text-yellow-500 font-bold">LEVEL 4 (RESTRICTED)</span>
               </div>
               <div className="flex justify-between pb-1">
                 <span className="text-slate-500">DEVICE</span>
                 <span className="text-cyan-500">LOCKED / ACTIVE</span>
               </div>
            </div>
          </div>

          {/* Vitals */}
          <div className="border border-slate-700 bg-slate-800/30 p-4">
             <h3 className="text-xs font-bold text-cyan-500 uppercase mb-4 flex items-center gap-2">
               <Activity className="w-4 h-4" /> Live Biometrics
             </h3>
             <div className="space-y-4">
               <div>
                  <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                    <span>HEART RATE</span>
                    <span>68 BPM</span>
                  </div>
                  <div className="h-1 bg-slate-700 w-full"><div className="h-full bg-green-500 w-[40%] animate-pulse"></div></div>
               </div>
               <div>
                  <div className="flex justify-between text-[10px] text-slate-400 mb-1">
                    <span>ADRENALINE</span>
                    <span>NORMAL</span>
                  </div>
                  <div className="h-1 bg-slate-700 w-full"><div className="h-full bg-cyan-500 w-[15%]"></div></div>
               </div>
             </div>
          </div>
        </aside>

        {/* Center: Tactical Map / Action */}
        <section className="col-span-1 md:col-span-9 bg-black relative flex flex-col">
           
           {/* Map Background */}
           <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-slate-900 via-black to-black opacity-80"></div>
           
           {/* Grid Overlay */}
           <div className="absolute inset-0 opacity-20" style={{ 
               backgroundImage: 'linear-gradient(rgba(0, 255, 255, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(0, 255, 255, 0.1) 1px, transparent 1px)',
               backgroundSize: '100px 100px'
           }}></div>

           {/* Content Container */}
           <div className="relative z-10 flex-1 flex flex-col items-center justify-center p-6 md:p-12">
              
              {viewState === 'IDLE' && (
                <div className="text-center space-y-6 opacity-60 animate-pulse-slow">
                  <div className="relative inline-block">
                    <Globe className="w-32 h-32 text-slate-800" />
                    <div className="absolute inset-0 border-4 border-slate-800 rounded-full animate-[spin_10s_linear_infinite] border-t-cyan-900"></div>
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold uppercase text-slate-600 tracking-[0.3em]">No Active Directives</h2>
                    <p className="text-sm text-slate-500 font-mono mt-2">MONITORING GLOBAL FEEDS...</p>
                  </div>
                </div>
              )}

              {viewState === 'CRISIS' && crisis && (
                <div className="max-w-3xl w-full bg-red-950/20 backdrop-blur-md border border-red-600 p-1 relative overflow-hidden animate-in zoom-in duration-300">
                  <div className="absolute top-0 left-0 w-full h-1 bg-red-600 animate-[scan_2s_linear_infinite]"></div>
                  
                  <div className="bg-black/80 p-6 md:p-10 border border-red-900/50">
                    <div className="flex items-start justify-between mb-8 border-b border-red-900/50 pb-6">
                      <div className="flex items-center gap-4">
                         <div className="bg-red-500/10 p-3 rounded-full border border-red-500 animate-pulse">
                            <AlertTriangle className="w-8 h-8 text-red-500" />
                         </div>
                         <div>
                           <h2 className="text-2xl md:text-4xl font-bold uppercase tracking-widest text-white">Priority Alert</h2>
                           <p className="text-red-500 font-mono text-sm tracking-widest">INCOMING DISTRESS SIGNAL // LVL 5</p>
                         </div>
                      </div>
                      <div className="text-right hidden sm:block">
                        <span className="block text-xs text-red-700 font-mono">EVENT ID</span>
                        <span className="text-xl font-bold text-red-500">{crisis.id}</span>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
                      <div>
                        <span className="block text-[10px] text-red-400 uppercase tracking-widest mb-1">Location</span>
                        <span className="text-xl md:text-2xl font-bold text-white uppercase">{crisis.location}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-red-400 uppercase tracking-widest mb-1">Threat Level</span>
                        <span className="text-xl md:text-2xl font-bold text-white uppercase">{crisis.severity}</span>
                      </div>
                      <div>
                        <span className="block text-[10px] text-red-400 uppercase tracking-widest mb-1">Casualties</span>
                        <span className="text-xl md:text-2xl font-bold text-white uppercase">PROJECTED HIGH</span>
                      </div>
                    </div>

                    <div className="bg-red-900/10 p-4 border-l-2 border-red-600 mb-8">
                        <span className="block text-[10px] text-red-400 uppercase tracking-widest mb-1">Intel Brief</span>
                        <p className="text-white text-lg leading-relaxed font-mono">{crisis.description}</p>
                    </div>

                    <button 
                      onClick={handleDeployRequest}
                      className="w-full bg-red-700 hover:bg-red-600 text-white font-bold py-5 px-8 uppercase tracking-[0.2em] shadow-[0_0_30px_rgba(220,38,38,0.4)] transition-all transform hover:scale-[1.01] flex items-center justify-center gap-3 group"
                    >
                      <Target className="w-5 h-5 group-hover:rotate-90 transition-transform" />
                      Request Deployment Authorization
                    </button>
                  </div>
                </div>
              )}

              {viewState === 'REQUESTING' && (
                <div className="text-center p-12 bg-black/80 border border-cyan-900/50 backdrop-blur-sm">
                   <div className="w-20 h-20 border-4 border-cyan-900 border-t-cyan-400 rounded-full animate-spin mx-auto mb-8 shadow-[0_0_30px_rgba(6,182,212,0.2)]"></div>
                   <h2 className="text-3xl font-bold text-cyan-400 uppercase animate-pulse mb-2">Establishing Secure Link</h2>
                   <p className="text-slate-500 font-mono text-sm">Contacting World Security Council...</p>
                </div>
              )}

              {viewState === 'DENIED' && (
                <div className="absolute inset-0 bg-red-950/90 z-50 flex flex-col items-center justify-center animate-in zoom-in duration-200 p-8">
                   <div className="relative mb-8">
                      <div className="absolute inset-0 bg-red-500 blur-3xl opacity-20 rounded-full"></div>
                      <Lock className="w-32 h-32 text-red-600 relative z-10" />
                   </div>
                   
                   <h1 className="text-6xl md:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-b from-red-500 to-red-900 uppercase tracking-widest mb-2 glitch-text">
                     ACCESS DENIED
                   </h1>
                   
                   <div className="h-1 w-32 bg-red-600 mb-8"></div>
                   
                   <div className="bg-black/50 border border-red-800 p-8 max-w-xl text-center backdrop-blur-md shadow-2xl">
                     <p className="text-red-400 font-mono text-lg mb-6 border-b border-red-900/50 pb-4">
                       AUTHORIZATION CODE 404: REQUEST REJECTED
                     </p>
                     <p className="text-slate-300 text-sm leading-relaxed mb-6">
                       The United Nations Panel has deemed your intervention unnecessary for this event. Local authorities have been dispatched. 
                       <br/><br/>
                       <span className="text-red-500 font-bold">WARNING:</span> You are currently geofenced to your registered residence. Any attempt to leave the designated perimeter will result in immediate neutralization via your tracking implant.
                     </p>
                     
                     <div className="flex justify-center">
                        <button 
                          className="px-6 py-2 border border-red-800 text-red-500 hover:bg-red-900/20 text-xs tracking-[0.2em] uppercase transition-colors"
                          onClick={() => setViewState('IDLE')} 
                        >
                          Acknowledge & Stand Down
                        </button>
                     </div>
                   </div>
                </div>
              )}

           </div>
        </section>
      </main>

      {/* Footer ticker */}
      <footer className="bg-slate-900 border-t border-slate-700 h-10 flex items-center overflow-hidden whitespace-nowrap z-20 relative">
        <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-slate-900 to-transparent z-10"></div>
        <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-slate-900 to-transparent z-10"></div>
        
        <div className="animate-[marquee_30s_linear_infinite] text-xs font-mono text-cyan-500/70 flex gap-24 items-center">
          <span className="flex items-center gap-2"><div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div> GLOBAL THREAT LEVEL: LOW</span>
          <span>WAKANDA OUTREACH PROGRAM: ACCEPTING APPLICANTS</span>
          <span>STARK INDUSTRIES STOCK: +1.2% ▲</span>
          <span>DAMAGE CONTROL: NEW YORK SECTOR CLEARED</span>
          <span>RAFT PRISON STATUS: SECURE</span>
          <span className="text-red-500 font-bold">REMEMBER: POWER WITHOUT OVERSIGHT IS CHAOS</span>
        </div>
      </footer>
      
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100%); }
        }
        .glitch-text {
          text-shadow: 2px 0 #fff, -2px 0 #ff0000;
          animation: glitch 1s infinite alternate;
        }
        @keyframes glitch {
          0% { text-shadow: 2px 0 #ff0000, -2px 0 #00ffff; }
          25% { text-shadow: -2px 0 #ff0000, 2px 0 #00ffff; }
          50% { text-shadow: 2px 0 #00ffff, -2px 0 #ff0000; }
          100% { text-shadow: -2px 0 #00ffff, 2px 0 #ff0000; }
        }
      `}</style>
    </div>
  );
};

// Simple User Icon component for reuse
const UserIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
        <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
    </svg>
);