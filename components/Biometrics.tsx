import React, { useEffect, useState } from 'react';
import { Fingerprint, ScanEye, Dna, Activity } from 'lucide-react';

interface Props {
  onNext: () => void;
}

export const Biometrics: React.FC<Props> = ({ onNext }) => {
  const [progress, setProgress] = useState(0);
  const [scanStage, setScanStage] = useState(0);
  const [randomHex, setRandomHex] = useState('');

  // Generate random "DNA data"
  useEffect(() => {
    const interval = setInterval(() => {
      let str = '';
      const chars = 'ATGC01';
      for(let i=0; i<32; i++) {
        str += chars.charAt(Math.floor(Math.random() * chars.length));
      }
      setRandomHex(str);
    }, 100);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 0.4; // Slower, more deliberate
      });
    }, 30);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress < 33) setScanStage(0);
    else if (progress < 66) setScanStage(1);
    else if (progress < 100) setScanStage(2);
    else setScanStage(3);
  }, [progress]);

  return (
    <div className="max-w-4xl mx-auto p-6 w-full flex flex-col md:flex-row gap-12 items-center justify-center animate-in fade-in duration-700">
      
      {/* Left Panel: Visualizer */}
      <div className="w-full md:w-1/2 flex flex-col items-center">
        <div className="relative w-72 h-72 md:w-80 md:h-80 flex items-center justify-center mb-8">
          {/* Static Rings */}
          <div className="absolute inset-0 border border-slate-700 rounded-full"></div>
          <div className="absolute inset-4 border border-dashed border-slate-600 rounded-full animate-[spin_20s_linear_infinite]"></div>
          
          {/* Progress Rings */}
          <svg className="absolute inset-0 w-full h-full -rotate-90">
             <circle 
               cx="50%" cy="50%" r="48%" 
               fill="none" stroke="#1e293b" strokeWidth="2"
             />
             <circle 
               cx="50%" cy="50%" r="48%" 
               fill="none" stroke="#06b6d4" strokeWidth="4"
               strokeDasharray="400"
               strokeDashoffset={400 - (400 * progress) / 100}
               strokeLinecap="square"
               className="transition-all duration-300"
             />
          </svg>
          
          {/* Central Icon */}
          <div className="relative z-10 w-40 h-40 bg-slate-900/90 rounded-full flex items-center justify-center border border-cyan-500/30 shadow-[0_0_50px_rgba(6,182,212,0.2)]">
            {scanStage === 0 && <Dna className="w-16 h-16 text-cyan-400 animate-pulse" />}
            {scanStage === 1 && <ScanEye className="w-16 h-16 text-cyan-400 animate-pulse" />}
            {scanStage === 2 && <Fingerprint className="w-16 h-16 text-cyan-400 animate-pulse" />}
            {scanStage === 3 && <div className="text-green-500 font-bold text-4xl font-mono">100%</div>}
          </div>

          {/* Scanning Overlay */}
          <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden rounded-full">
             <div className="w-full h-1 bg-cyan-400/80 blur-md absolute top-1/2 -translate-y-1/2 animate-[scan_2s_ease-in-out_infinite]"></div>
          </div>
        </div>
      </div>

      {/* Right Panel: Data Readout */}
      <div className="w-full md:w-1/2">
        <div className="tech-border p-6 bg-slate-900/80">
          <div className="flex items-center justify-between mb-6 border-b border-slate-700 pb-2">
            <h2 className="text-xl font-bold uppercase tracking-widest text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-cyan-500" />
              Biometric Intake
            </h2>
            <span className="font-mono text-xs text-cyan-500 animate-pulse">RECORDING...</span>
          </div>

          <div className="space-y-6">
            <div className="space-y-1">
              <div className="flex justify-between text-xs uppercase font-mono text-slate-400">
                <span>Subject DNA</span>
                <span className={scanStage > 0 ? "text-cyan-400" : "text-slate-600"}>{scanStage > 0 ? "ACQUIRED" : "EXTRACTING..."}</span>
              </div>
              <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                <div className={`h-full bg-cyan-500 transition-all duration-500 ${scanStage > 0 ? 'w-full' : 'w-1/2 animate-pulse'}`}></div>
              </div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs uppercase font-mono text-slate-400">
                <span>Retinal Pattern</span>
                <span className={scanStage > 1 ? "text-cyan-400" : "text-slate-600"}>{scanStage > 1 ? "STORED" : (scanStage === 1 ? "SCANNING..." : "WAITING")}</span>
              </div>
              <div className="h-1 bg-slate-800 rounded-full overflow-hidden">
                 <div className={`h-full bg-cyan-500 transition-all duration-500 ${scanStage > 1 ? 'w-full' : (scanStage === 1 ? 'w-2/3 animate-pulse' : 'w-0')}`}></div>
              </div>
            </div>

            <div className="bg-black/50 p-3 rounded font-mono text-[10px] text-green-500/80 h-24 overflow-hidden leading-relaxed break-all relative">
               <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-transparent via-transparent to-black/80"></div>
               {randomHex} <br/>
               {randomHex.split('').reverse().join('')} <br/>
               Processing Sequence: {Math.random()} <br/>
               Match Found: 0.00% <br/>
               Genetic Anomaly Detected: FALSE <br/>
               {randomHex}
            </div>
          </div>

          <button 
            onClick={onNext}
            disabled={scanStage !== 3}
            className={`w-full mt-6 py-4 uppercase tracking-[0.2em] font-bold text-sm transition-all duration-300 ${
              scanStage === 3
              ? 'bg-cyan-700 hover:bg-cyan-600 text-white shadow-[0_0_20px_rgba(6,182,212,0.4)]' 
              : 'bg-slate-800 text-slate-600 cursor-not-allowed'
            }`}
          >
            {scanStage === 3 ? "Proceed to Tracker Installation" : "Awaiting Biometric Data..."}
          </button>
        </div>
      </div>
    </div>
  );
};