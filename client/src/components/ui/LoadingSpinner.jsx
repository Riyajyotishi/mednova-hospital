import React from 'react';

export default function LoadingSpinner({ fullScreen = false, text = 'Loading MedNova Systems...' }) {
  if (fullScreen) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-900/80 backdrop-blur-md text-white">
        <div className="relative w-20 h-20">
          <div className="absolute inset-0 rounded-full border-4 border-primary-500/20 animate-ping"></div>
          <div className="absolute inset-0 rounded-full border-4 border-t-primary-500 border-r-secondary-500 border-b-transparent border-l-transparent animate-spin"></div>
        </div>
        <p className="mt-6 font-sora font-medium tracking-wide text-cyan-300">{text}</p>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center p-8">
      <div className="w-10 h-10 rounded-full border-3 border-t-primary-500 border-r-secondary-500 border-b-slate-200 border-l-slate-200 animate-spin"></div>
    </div>
  );
}
