import React, { useState } from 'react';
import { Radio, Crosshair, Lock, Wifi } from 'lucide-react';

interface Props {
  onNext: () => void;
}

export const TrackerSetup: React.FC<Props> = ({ onNext }) => {
  const [active, setActive] = useState(false);
  const [step, setStep] = useState(0); // 0: idle, 1: connecting, 2: triangulating, 3: locked
  const [log, setLog] = useState<string[]>([]);

  const addLog = (msg: string) => setLog(prev => [...prev.slice(-4), msg]);

  const activateTracker = () => {
    setStep(1);
    addLog("INITIATING HANDSHAKE WITH US-SAT-42...");
    
    setTimeout(() => {
      setStep(2);
      addLog("UPLINK ESTABLISHED.");
      addLog("TRIANGULATING BIOSIGNAL...");
      
      setTimeout(() => {
        setStep(3);
        setActive(true);
        addLog("LOCK CONFIRMED.");
        addLog("DEVICE ARMED.");
      }, 2000);
    }, 2000);
  };

  return (
    <div className="max-w-2xl mx-auto p-4 w-full animate-in zoom-in-95 duration-500">
      
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold uppercase tracking-widest text-white mb-2">Surveillance Protocol</h2>
        <p className="text-slate-400 text-sm font-mono uppercase tracking-wider">Step 4/4: Mandatory Tracking Device</p>
      </div>

      {/* Main Device Visualizer */}
      <div className="relative bg-slate-950 border border-slate-700 h-[400px] rounded-lg overflow-hidden mb-8 shadow-2xl">
        
        {/* Background Grid Map */}
        <div className="absolute inset-0 opacity-20" style={{ 
          backgroundImage: 'radial-gradient(circle, #3b82f6 1px, transparent 1px)', 
          backgroundSize: '30px 30px' 
        }}></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(15,23,42,0.8),rgba(15,23,42,0.8))]" />

        {/* Central HUD */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
            
            {/* Spinning Reticle */}
            <div className={`relative w-48 h-48 flex items-center justify-center transition-all duration-500 ${step === 3 ? 'scale-110' : 'scale-100'}`}>
                <div className={`absolute inset-0 border-2 border-slate-700 rounded-full ${step > 0 && step < 3 ? 'animate-ping opacity-20' : ''}`}></div>
                <div className={`absolute inset-0 border border-dashed rounded-full transition-colors duration-500 ${step === 3 ? 'border-green-500 animate-none' : 'border-red-500 animate-[spin_4s_linear_infinite]'}`}></div>
                
                {step === 3 ? (
                   <Lock className="w-16 h-16 text-green-500 drop-shadow-[0_0_15px_rgba(34,197,94,0.8)]" />
                ) : (
                   <Crosshair className={`w-16 h-16 transition-colors duration-300 ${step > 0 ? 'text-yellow-500' : 'text-red-500'}`} />
                )}
            </div>

            {/* Status Text */}
            <div className="mt-8 font-mono text-center">
                <div className={`text-2xl font-bold mb-2 uppercase tracking-widest ${
                  step === 3 ? 'text-green-500' : (step > 0 ? 'text-yellow-400' : 'text-red-500')
                }`}>
                  {step === 0 && "DEVICE OFFLINE"}
                  {step === 1 && "CONNECTING..."}
                  {step === 2 && "TRIANGULATING..."}
                  {step === 3 && "SIGNAL LOCKED"}
                </div>
                <div className="text-xs text-slate-500 space-y-1">
                   {log.map((l, i) => <div key={i}>{l}</div>)}
                </div>
            </div>
        </div>

        {/* Decorative HUD Elements */}
        <div className="absolute top-4 left-4 text-xs font-mono text-slate-600">
           SAT: US-NORTH-04 <br/> FREQ: 492.22 GHz
        </div>
        <div className="absolute bottom-4 right-4 text-xs font-mono text-slate-600 text-right">
           LAT: 40.7128 N <br/> LNG: 74.0060 W
        </div>
      </div>

      {!active ? (
        <button 
          onClick={activateTracker}
          disabled={step > 0}
          className="w-full py-5 uppercase tracking-[0.2em] font-bold text-lg bg-red-900/50 hover:bg-red-900/80 border border-red-600 text-red-100 transition-all duration-300 relative overflow-hidden group"
        >
          <span className="relative z-10 flex items-center justify-center gap-2">
            <Wifi className="w-5 h-5 animate-pulse" />
            {step === 0 ? "Activate Neural Link" : "Initialization in progress..."}
          </span>
          <div className="absolute inset-0 bg-red-600/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
        </button>
      ) : (
        <button 
          onClick={onNext}
          className="w-full py-5 uppercase tracking-[0.2em] font-bold text-lg bg-green-700 hover:bg-green-600 text-white shadow-[0_0_30px_rgba(21,128,61,0.5)] transition-all duration-300 animate-in slide-in-from-bottom-2"
        >
          Enter Monitoring Dashboard
        </button>
      )}
    </div>
  );
};