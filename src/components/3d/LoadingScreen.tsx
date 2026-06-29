import React from 'react';
import { Html, useProgress } from '@react-three/drei';

export const LoadingScreen: React.FC = () => {
  const { progress } = useProgress();

  return (
    <Html center>
      <div className="flex flex-col items-center justify-center bg-slate-950/80 backdrop-blur-xl border border-slate-800/80 p-8 rounded-2xl w-80 text-center shadow-neon-glow-strong select-none">
        {/* Glowing loader circle */}
        <div className="relative w-20 h-20 mb-6 flex items-center justify-center">
          <div className="absolute inset-0 rounded-full border-4 border-slate-900"></div>
          <div 
            className="absolute inset-0 rounded-full border-4 border-neon-cyan border-t-transparent animate-spin"
            style={{ animationDuration: '1s' }}
          ></div>
          <span className="text-neon-cyan font-mono font-bold text-lg">
            {Math.round(progress)}%
          </span>
        </div>

        {/* Status text */}
        <h3 className="text-slate-100 font-semibold tracking-wider uppercase text-sm mb-2">
          Orchestrator Booting
        </h3>
        <p className="text-slate-500 font-mono text-xs animate-pulse">
          {progress < 30 && 'Initializing WebGL Context...'}
          {progress >= 30 && progress < 70 && 'Configuring Gravity Matrices...'}
          {progress >= 70 && progress < 100 && 'Binding Telemetry Sockets...'}
          {progress === 100 && 'Deploying Dashboard...'}
        </p>

        {/* Progress bar */}
        <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden mt-4 border border-slate-800">
          <div 
            className="bg-gradient-to-r from-neon-cyan to-neon-purple h-full transition-all duration-300 ease-out shadow-[0_0_8px_rgba(6,182,212,0.5)]"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
      </div>
    </Html>
  );
};
