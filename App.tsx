import React, { useState, useEffect } from 'react';
import { Agreement } from './components/Agreement';
import { IdentityForm } from './components/IdentityForm';
import { Biometrics } from './components/Biometrics';
import { TrackerSetup } from './components/TrackerSetup';
import { RestrictedDashboard } from './components/RestrictedDashboard';
import { AppStep, UserProfile } from './types';

const App: React.FC = () => {
  const [currentStep, setCurrentStep] = useState<AppStep>(AppStep.AGREEMENT);
  const [booting, setBooting] = useState(true);
  const [userProfile, setUserProfile] = useState<UserProfile>({
    heroName: 'Unknown',
    realName: 'Unknown',
    origin: 'Unknown',
    powers: 'Unknown',
    residence: 'Unknown'
  });

  useEffect(() => {
    // Fake boot sequence
    const timer = setTimeout(() => setBooting(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const nextStep = () => {
    setCurrentStep(prev => prev + 1);
  };

  const handleIdentitySubmit = (data: UserProfile) => {
    setUserProfile(data);
    nextStep();
  };

  if (booting) {
    return (
      <div className="h-screen bg-black flex flex-col items-center justify-center font-mono text-cyan-500">
         <div className="w-64 h-1 bg-slate-800 rounded overflow-hidden mb-4">
            <div className="h-full bg-cyan-500 animate-[width_2s_ease-out_forwards]" style={{width: '100%'}}></div>
         </div>
         <div className="text-xs tracking-widest animate-pulse">INITIALIZING SECURE PROTOCOLS...</div>
         <style>{`@keyframes width { 0% { width: 0; } 100% { width: 100%; } }`}</style>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col relative overflow-hidden bg-tech-grid">
      <div className="scanlines"></div>
      
      {currentStep !== AppStep.DASHBOARD && (
        <header className="p-6 border-b border-cyan-900/30 bg-slate-900/80 backdrop-blur-md z-20">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <div className="text-cyan-500/80 font-mono text-[10px] md:text-xs uppercase tracking-[0.2em] flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              SECURE CONNECTION // PROTOCOL 19-B
            </div>
            
            <div className="flex gap-1 md:gap-2">
              {[0, 1, 2, 3].map(step => (
                <div 
                  key={step} 
                  className={`h-1 w-8 md:w-16 transition-all duration-500 skew-x-[-20deg] ${
                    currentStep >= step 
                    ? 'bg-cyan-500 shadow-[0_0_10px_rgba(6,182,212,0.5)]' 
                    : 'bg-slate-800'
                  }`}
                />
              ))}
            </div>
          </div>
        </header>
      )}

      <main className="flex-grow flex flex-col justify-center relative z-10">
        {currentStep === AppStep.AGREEMENT && (
          <Agreement onNext={nextStep} />
        )}
        
        {currentStep === AppStep.IDENTITY && (
          <IdentityForm onNext={handleIdentitySubmit} />
        )}
        
        {currentStep === AppStep.BIOMETRICS && (
          <Biometrics onNext={nextStep} />
        )}

        {currentStep === AppStep.TRACKING && (
          <TrackerSetup onNext={nextStep} />
        )}

        {currentStep === AppStep.DASHBOARD && (
          <RestrictedDashboard profile={userProfile} />
        )}
      </main>
      
      {/* Decorative corner accents for non-dashboard screens */}
      {currentStep !== AppStep.DASHBOARD && (
        <>
          <div className="fixed top-20 left-4 w-1 h-32 bg-gradient-to-b from-cyan-900 to-transparent opacity-50"></div>
          <div className="fixed bottom-4 right-4 w-32 h-1 bg-gradient-to-l from-cyan-900 to-transparent opacity-50"></div>
        </>
      )}
    </div>
  );
};

export default App;