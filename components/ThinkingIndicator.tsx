import React from 'react';

const ThinkingIndicator: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-4 animate-pulse">
      <div className="relative w-16 h-16">
        <div className="absolute top-0 left-0 w-full h-full border-4 border-indigo-500/30 rounded-full"></div>
        <div className="absolute top-0 left-0 w-full h-full border-4 border-t-indigo-500 rounded-full animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
        </div>
      </div>
      <p className="text-indigo-300 font-medium text-lg">AI Analyst is Thinking...</p>
      <p className="text-slate-400 text-sm">Reviewing business models, risk factors, and hidden rules.</p>
    </div>
  );
};

export default ThinkingIndicator;