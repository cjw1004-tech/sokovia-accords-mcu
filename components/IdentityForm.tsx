import React, { useState } from 'react';
import { UserProfile } from '../types';
import { User, MapPin, Zap, Globe } from 'lucide-react';

interface Props {
  onNext: (data: UserProfile) => void;
}

export const IdentityForm: React.FC<Props> = ({ onNext }) => {
  const [formData, setFormData] = useState<UserProfile>({
    heroName: '',
    realName: '',
    origin: '',
    powers: '',
    residence: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const isValid = Object.values(formData).every((val) => (val as string).trim().length > 0);

  return (
    <div className="max-w-3xl mx-auto p-4 w-full animate-in slide-in-from-right-10 duration-500">
      
      {/* Title Block */}
      <div className="flex items-center gap-4 mb-8 border-b border-slate-800 pb-4">
        <div className="bg-cyan-900/30 p-3 rounded border border-cyan-500/30">
           <User className="w-8 h-8 text-cyan-400" />
        </div>
        <div>
          <h2 className="text-3xl font-bold uppercase tracking-widest text-white">Identity Intake</h2>
          <p className="text-cyan-500/60 font-mono text-xs uppercase tracking-wider">Level 1 Clearance // Mandatory Disclosure</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Left Column */}
        <div className="space-y-6">
          <div className="group">
            <label className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-cyan-400 mb-2">
              <Zap className="w-3 h-3" /> Codename / Alias
            </label>
            <input 
              name="heroName"
              value={formData.heroName}
              onChange={handleChange}
              type="text" 
              className="tech-input w-full p-4 rounded-sm text-lg uppercase"
              placeholder="UNKNOWN"
            />
          </div>

          <div className="group">
            <label className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-cyan-400 mb-2">
              <User className="w-3 h-3" /> Legal Name
            </label>
            <input 
              name="realName"
              value={formData.realName}
              onChange={handleChange}
              type="text" 
              className="tech-input w-full p-4 rounded-sm text-lg uppercase"
              placeholder="FULL NAME"
            />
          </div>

          <div className="group">
            <label className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-cyan-400 mb-2">
              <Globe className="w-3 h-3" /> Place of Origin
            </label>
            <input 
              name="origin"
              value={formData.origin}
              onChange={handleChange}
              type="text" 
              className="tech-input w-full p-4 rounded-sm text-lg uppercase"
              placeholder="CITY / PLANET"
            />
          </div>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          <div className="group">
            <label className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-cyan-400 mb-2">
              <MapPin className="w-3 h-3" /> Primary Residence
            </label>
            <input 
              name="residence"
              value={formData.residence}
              onChange={handleChange}
              type="text" 
              className="tech-input w-full p-4 rounded-sm text-lg uppercase"
              placeholder="COORDINATES / ADDRESS"
            />
          </div>

          <div className="group flex-grow flex flex-col h-full">
            <label className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-cyan-400 mb-2">
              <span className="animate-pulse bg-red-500 w-2 h-2 rounded-full inline-block"></span> 
              Power Classification
            </label>
            <textarea 
              name="powers"
              value={formData.powers}
              onChange={handleChange}
              className="tech-input w-full p-4 rounded-sm text-sm uppercase flex-grow min-h-[140px]"
              placeholder="DESCRIBE ABILITIES, SOURCE OF ENHANCEMENT, AND POTENTIAL LETHALITY..."
            />
          </div>
        </div>
      </div>

      <div className="mt-10 flex items-center justify-between border-t border-slate-800 pt-6">
        <div className="text-[10px] text-slate-500 font-mono">
           INPUT VERIFICATION: {isValid ? <span className="text-green-500">PASSED</span> : <span className="text-red-500">PENDING</span>}
        </div>
        <button 
          onClick={() => onNext(formData)}
          disabled={!isValid}
          className={`px-10 py-3 uppercase tracking-widest font-bold text-sm clip-corner transition-all duration-300 ${
            isValid 
            ? 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-[0_0_20px_rgba(6,182,212,0.5)]' 
            : 'bg-slate-800 text-slate-600 cursor-not-allowed border border-slate-700'
          }`}
          style={{ clipPath: 'polygon(10px 0, 100% 0, 100% calc(100% - 10px), calc(100% - 10px) 100%, 0 100%, 0 10px)' }}
        >
          Initialize Biometric Scan
        </button>
      </div>
    </div>
  );
};