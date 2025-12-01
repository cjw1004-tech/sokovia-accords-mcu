import React, { useState } from 'react';
import { ShieldAlert, Fingerprint, Lock, FileText } from 'lucide-react';

interface Props {
  onNext: () => void;
}

export const Agreement: React.FC<Props> = ({ onNext }) => {
  const [signedName, setSignedName] = useState('');
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8 animate-in fade-in zoom-in-95 duration-700 w-full">
      
      {/* Header Section */}
      <div className="flex flex-col items-center mb-10 relative">
        <div className="absolute inset-0 bg-blue-500/5 blur-3xl rounded-full"></div>
        <div className="w-20 h-20 md:w-28 md:h-28 rounded-full border-2 border-cyan-500/50 flex items-center justify-center mb-6 bg-slate-900/80 relative z-10 shadow-[0_0_30px_rgba(6,182,212,0.3)]">
           <div className="absolute inset-1 border border-cyan-500/30 rounded-full animate-[spin_10s_linear_infinite]"></div>
           <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" className="w-12 h-12 md:w-16 md:h-16 text-cyan-400">
             <circle cx="12" cy="12" r="10" />
             <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
             <path d="M2 12h20" />
          </svg>
        </div>
        <h1 className="text-4xl md:text-5xl font-bold tracking-[0.2em] text-center uppercase text-white mb-2 drop-shadow-lg">
          Sokovia Accords
        </h1>
        <div className="flex items-center gap-2 text-cyan-500/70 text-sm tracking-widest uppercase border px-3 py-1 border-cyan-500/30 rounded bg-cyan-950/20">
          <Lock className="w-3 h-3" />
          <span>Secure Document // UN-Res-117</span>
        </div>
      </div>

      {/* Document Viewer */}
      <div className="tech-border p-1 md:p-2 mb-8 relative">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-cyan-500 to-transparent opacity-50"></div>
        
        <div className="bg-slate-900/90 h-[400px] overflow-y-auto p-8 font-mono text-sm text-slate-300 relative scrollbar-thin scrollbar-thumb-cyan-900 scrollbar-track-slate-900">
          
          {/* Watermark */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
            <svg className="w-96 h-96" viewBox="0 0 24 24" fill="currentColor">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" />
            </svg>
          </div>

          <div className="max-w-3xl mx-auto space-y-6 relative z-10">
            <div className="text-center border-b border-slate-700 pb-6 mb-6">
              <h2 className="text-xl text-white font-bold uppercase tracking-widest mb-2">Framework for the Registration and Deployment of Enhanced Individuals</h2>
              <p className="text-xs text-slate-500">Ratified by 117 Nations • Vienna Conference</p>
            </div>

            <p className="leading-relaxed">
              <span className="text-cyan-400 font-bold mr-2">PREAMBLE:</span>
              In accordance with the document ratified by the United Nations, the undersigned agrees to operate under the supervision of a United Nations panel, only acting when and if that panel deems it necessary. The unrestricted activity of enhanced individuals is hereby declared a threat to global sovereignty.
            </p>

            <div className="pl-4 border-l-2 border-cyan-800 space-y-4">
              <p>
                <strong className="text-white block mb-1">SECTION 1: MANDATORY REGISTRATION</strong>
                Any enhanced individual must provide full biometric data, real identity (including genetic markers), and power classification to the UN. Anonymity is revoked.
              </p>
              <p>
                <strong className="text-white block mb-1">SECTION 2: OVERSIGHT COMMITTEE</strong>
                The Avengers and any registered enhanced individuals shall no longer be a private organization. They shall operate under the supervision of the United Nations.
              </p>
              <p>
                <strong className="text-white block mb-1">SECTION 3: GEOLOCATION & MOVEMENT</strong>
                Registered individuals are subject to 24/7 location tracking via subcutaneous or ankle-monitored devices. Unauthorized travel across borders is strictly prohibited.
              </p>
            </div>

            <div className="bg-red-950/20 border border-red-900/50 p-4 rounded mt-8">
              <div className="flex items-start gap-3">
                <ShieldAlert className="w-6 h-6 text-red-500 shrink-0 mt-1" />
                <div>
                  <h4 className="text-red-400 font-bold text-xs uppercase tracking-wider mb-1">Penalty for Non-Compliance</h4>
                  <p className="text-red-300/80 text-xs">
                    Refusal to sign this document is a violation of international law. Non-compliant enhanced individuals will be classified as hostiles and subject to indefinite detention at the Raft submersible penitentiary without trial.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Footer of Document */}
        <div className="bg-slate-950 border-t border-slate-800 p-4 flex justify-between items-center text-[10px] text-slate-500 font-mono uppercase">
          <span>Page 1 of 1</span>
          <span>Security Clearance: UNCLASSIFIED</span>
        </div>
      </div>

      {/* Signature Area */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-end">
        <div className="space-y-4">
           <div className="flex items-center gap-3 p-4 border border-slate-700 bg-slate-800/50 rounded hover:border-cyan-500/50 transition-colors cursor-pointer group" onClick={() => setAgreed(!agreed)}>
              <div className={`w-6 h-6 border rounded flex items-center justify-center transition-colors ${agreed ? 'bg-cyan-600 border-cyan-600' : 'border-slate-500 bg-slate-900'}`}>
                {agreed && <div className="text-white text-sm">✓</div>}
              </div>
              <span className="text-sm text-slate-300 group-hover:text-cyan-300 transition-colors select-none">
                I acknowledge the terms. I surrender my right to operate autonomously.
              </span>
           </div>
        </div>

        <div className="bg-slate-900/80 border border-slate-700 p-4 rounded relative">
           <label className="block text-[10px] uppercase tracking-widest text-cyan-500 mb-2">Digital Signature</label>
           <div className="relative">
             <input 
               type="text" 
               value={signedName}
               onChange={(e) => setSignedName(e.target.value)}
               placeholder="ENTER LEGAL NAME"
               className="w-full bg-transparent border-b border-slate-600 py-2 text-xl font-mono text-white focus:outline-none focus:border-cyan-500 placeholder-slate-700 uppercase"
             />
             <div className="absolute right-0 bottom-2 text-slate-600">
               <Fingerprint className="w-6 h-6" />
             </div>
           </div>
        </div>
      </div>

      {/* Submit Button */}
      <div className="mt-8">
        <button 
          onClick={onNext}
          disabled={!agreed || signedName.length < 3}
          className={`w-full group relative overflow-hidden py-4 rounded-sm uppercase tracking-[0.2em] font-bold text-lg transition-all duration-300 ${
            agreed && signedName.length >= 3 
            ? 'bg-cyan-700 hover:bg-cyan-600 text-white shadow-[0_0_30px_rgba(6,182,212,0.4)]' 
            : 'bg-slate-900 text-slate-600 border border-slate-800 cursor-not-allowed'
          }`}
        >
          <span className="relative z-10 flex items-center justify-center gap-3">
            <FileText className="w-5 h-5" />
            Submit Ratification
          </span>
          {agreed && signedName.length >= 3 && (
             <div className="absolute inset-0 bg-white/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
          )}
        </button>
      </div>
      
    </div>
  );
};