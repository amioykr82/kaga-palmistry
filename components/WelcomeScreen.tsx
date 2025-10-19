import React from 'react';

interface WelcomeScreenProps {
  onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
  return (
    <div className="text-center p-8 md:p-12 lg:p-16 bg-gradient-to-br from-slate-800/80 to-indigo-900/50 rounded-3xl shadow-2xl border-2 border-amber-300/30 flex flex-col items-center animate-fade-in max-w-5xl mx-auto">
      {/* Kaga Avatar */}
      <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-amber-400 shadow-xl mb-6 bg-gradient-to-br from-indigo-900 to-purple-900">
        <div className="w-full h-full flex items-center justify-center text-amber-300 font-bold text-5xl md:text-6xl">
          K
        </div>
      </div>
      
      <h1 className="text-5xl md:text-6xl lg:text-7xl font-cinzel text-amber-300 mb-3">Kaga Palmistry</h1>
      <p className="text-2xl md:text-3xl text-purple-300 mb-3 italic">Master of Ancient Palm Reading</p>
      <div className="w-48 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent mb-10"></div>
      
      <div className="max-w-3xl mx-auto text-gray-200 space-y-6 mb-10">
        <p className="text-xl md:text-2xl leading-relaxed">
          Welcome, seeker. I am Kaga, and for over four decades I have studied the ancient art of palmistry across India, China, and the West.
        </p>
        <p className="text-lg md:text-xl leading-relaxed">
          Your palm holds the map of your life—past, present, and future. The lines etched in your hand reveal your emotional nature, intellectual gifts, vitality, and destiny.
        </p>
        <p className="text-lg md:text-xl leading-relaxed">
          Allow me to read your palm and provide you with personalized guidance for today, tomorrow, this week, and this month.
        </p>
      </div>

      <div className="bg-purple-900/30 border border-purple-400/30 rounded-lg p-6 mb-10 max-w-2xl">
        <p className="text-purple-200 text-base md:text-lg">
          ✨ <strong>What you'll receive:</strong><br/>
          • Detailed analysis of your major palm lines<br/>
          • Personalized daily & weekly predictions<br/>
          • Direct consultation with Kaga
        </p>
      </div>
      
      <button
        onClick={onStart}
        className="px-16 py-5 bg-gradient-to-r from-amber-500 to-amber-400 text-indigo-950 font-bold text-xl md:text-2xl rounded-full hover:from-amber-400 hover:to-amber-300 transition-all duration-300 transform hover:scale-105 shadow-2xl shadow-amber-500/40"
      >
        🔮 Begin Your Palm Reading
      </button>
      
      <p className="text-gray-400 text-sm mt-8">Your privacy is sacred. Images are processed securely.</p>
    </div>
  );
};

export default WelcomeScreen;