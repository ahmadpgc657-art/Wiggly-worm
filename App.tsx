import React, { useState, useEffect } from 'react';
import WarningOverlay from './components/WarningOverlay';
import WormCanvas from './components/WormCanvas';
import { audioEngine } from './utils/audio';

const App: React.FC = () => {
  const [hasEntered, setHasEntered] = useState(false);

  const handleEnter = () => {
    // Initialize audio context on user gesture
    audioEngine.init();
    setHasEntered(true);
  };

  // Cleanup audio on unmount
  useEffect(() => {
    return () => {
      audioEngine.stop();
    };
  }, []);

  return (
    <div className="w-full h-screen overflow-hidden bg-black select-none">
      {!hasEntered ? (
        <WarningOverlay onEnter={handleEnter} />
      ) : (
        <div className="w-full h-full animate-fade-in relative">
            <WormCanvas />
            
            {/* Instruction Overlay - fades out or stays subtle */}
            <div className="absolute bottom-8 left-0 right-0 text-center pointer-events-none opacity-50 mix-blend-difference text-white">
                <p className="text-sm font-mono uppercase tracking-widest">
                    Shake vigorously
                </p>
            </div>
        </div>
      )}
    </div>
  );
};

export default App;