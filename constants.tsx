import React from 'react';

export const LoadingIcon = () => (
  <svg className="animate-spin h-5 w-5 text-amber-300" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
  </svg>
);

export const KagaAvatar: React.FC = () => (
  <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-amber-400 flex-shrink-0 bg-gradient-to-br from-indigo-900 via-purple-800 to-indigo-900 shadow-lg relative">
    <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-transparent"></div>
    <div className="w-full h-full flex items-center justify-center text-amber-300 font-bold text-xl font-cinzel relative z-10">
      K
    </div>
    <div className="absolute inset-0 border-2 border-amber-400/30 rounded-full animate-pulse"></div>
  </div>
);
