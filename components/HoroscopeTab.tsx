import React, { useState } from 'react';
import { Predictions, PalmLine } from '../types';

interface HoroscopeTabProps {
  predictions: Predictions | null;
  palmLines: PalmLine[];
  onStartReading: () => void;
}

type TimeFrame = 'today' | 'tomorrow' | 'weekly' | 'monthly';

const HoroscopeTab: React.FC<HoroscopeTabProps> = ({ predictions, palmLines, onStartReading }) => {
  const [activeTimeFrame, setActiveTimeFrame] = useState<TimeFrame>('today');

  // Get formatted dates
  const getDateInfo = () => {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    const weekEnd = new Date(today);
    weekEnd.setDate(weekEnd.getDate() + 6);
    
    const monthName = today.toLocaleString('default', { month: 'long', year: 'numeric' });
    
    const formatDate = (date: Date) => {
      return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    };
    
    const formatShortDate = (date: Date) => {
      return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };
    
    return {
      today: formatDate(today),
      tomorrow: formatDate(tomorrow),
      weekRange: `${formatShortDate(today)} - ${formatShortDate(weekEnd)}`,
      month: monthName
    };
  };
  
  const dateInfo = getDateInfo();

  if (!predictions) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="text-center max-w-2xl">
          <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-br from-amber-500/20 to-purple-500/20 flex items-center justify-center border-4 border-amber-400/30">
            <span className="text-6xl">🔮</span>
          </div>
          <h2 className="text-4xl font-cinzel text-amber-300 mb-4">Your Personalized Horoscope</h2>
          <p className="text-gray-300 text-lg mb-8 leading-relaxed">
            Based on your palm reading, I will provide you with personalized predictions for today, tomorrow,
            this week, and this month. Your palm lines reveal the cosmic energies surrounding you.
          </p>
          <button
            onClick={onStartReading}
            className="px-12 py-4 bg-gradient-to-r from-amber-500 to-amber-400 text-indigo-950 font-bold text-xl rounded-full hover:from-amber-400 hover:to-amber-300 transition-all transform hover:scale-105 shadow-2xl"
          >
            Get Your Horoscope
          </button>
        </div>
      </div>
    );
  }

  const timeFrames = [
    { key: 'today' as TimeFrame, label: 'Today', icon: '🌅', description: 'Current Day Guidance', date: dateInfo.today },
    { key: 'tomorrow' as TimeFrame, label: 'Tomorrow', icon: '🌄', description: 'Next Day Insights', date: dateInfo.tomorrow },
    { key: 'weekly' as TimeFrame, label: 'This Week', icon: '📅', description: 'Weekly Forecast', date: dateInfo.weekRange },
    { key: 'monthly' as TimeFrame, label: 'This Month', icon: '🌙', description: 'Monthly Overview', date: dateInfo.month }
  ];

  const getContent = () => {
    return predictions[activeTimeFrame];
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Kaga's Introduction */}
      <div className="bg-gradient-to-r from-indigo-900/50 to-purple-900/50 rounded-2xl p-8 border-2 border-amber-300/30">
        <div className="flex items-start gap-6">
          <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-amber-400 shadow-xl bg-gradient-to-br from-indigo-900 via-purple-800 to-indigo-900 flex-shrink-0 relative">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-transparent"></div>
            <div className="w-full h-full flex items-center justify-center text-amber-300 font-bold text-3xl font-cinzel relative z-10">
              K
            </div>
          </div>
          <div className="flex-1">
            <h2 className="text-3xl font-cinzel text-amber-300 mb-2">Your Personalized Horoscope</h2>
            <p className="text-purple-200 text-lg leading-relaxed">
              Based on the unique patterns in your palm, I have consulted the cosmic energies to provide you with guidance.
              These predictions are specifically tailored to your life path as revealed by your palm lines.
            </p>
          </div>
        </div>
      </div>

      {/* Time Frame Selector */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {timeFrames.map((tf) => (
          <button
            key={tf.key}
            onClick={() => setActiveTimeFrame(tf.key)}
            className={`p-6 rounded-xl transition-all transform hover:scale-105 ${
              activeTimeFrame === tf.key
                ? 'bg-gradient-to-br from-amber-500 to-amber-400 text-indigo-950 shadow-2xl'
                : 'bg-slate-800/50 text-amber-200 hover:bg-slate-700/50 border-2 border-amber-300/20'
            }`}
          >
            <div className="text-4xl mb-2">{tf.icon}</div>
            <div className="font-bold text-lg mb-1">{tf.label}</div>
            <div className={`text-xs mb-2 font-semibold ${activeTimeFrame === tf.key ? 'text-indigo-800' : 'text-amber-300'}`}>
              {tf.date}
            </div>
            <div className={`text-sm ${activeTimeFrame === tf.key ? 'text-indigo-900' : 'text-gray-400'}`}>
              {tf.description}
            </div>
          </button>
        ))}
      </div>

      {/* Prediction Content */}
      <div className="bg-gradient-to-br from-slate-800/80 to-indigo-900/50 rounded-2xl p-10 border-2 border-amber-300/30 min-h-[400px]">
        <div className="flex items-center gap-4 mb-8 pb-6 border-b-2 border-amber-300/20">
          <span className="text-5xl">
            {timeFrames.find(tf => tf.key === activeTimeFrame)?.icon}
          </span>
          <div>
            <h3 className="text-3xl font-cinzel text-amber-300">
              {timeFrames.find(tf => tf.key === activeTimeFrame)?.label}
            </h3>
            <p className="text-amber-200 font-semibold text-lg">
              {timeFrames.find(tf => tf.key === activeTimeFrame)?.date}
            </p>
            <p className="text-purple-300 text-sm">
              {timeFrames.find(tf => tf.key === activeTimeFrame)?.description}
            </p>
          </div>
        </div>

        <div className="prose prose-invert prose-lg max-w-none">
          <div className="bg-indigo-900/30 rounded-xl p-8 border-l-4 border-amber-400">
            <p className="text-gray-200 text-xl leading-relaxed whitespace-pre-wrap animate-fade-in-fast">
              {getContent()}
            </p>
          </div>
        </div>

        <div className="mt-8 flex items-start gap-4 p-6 bg-purple-900/30 rounded-xl border border-purple-400/30">
          <span className="text-2xl">💡</span>
          <div>
            <h4 className="text-amber-300 font-semibold mb-2">Kaga's Wisdom</h4>
            <p className="text-purple-200 text-sm">
              These predictions are drawn from the ancient art of palmistry combined with astrological insights.
              Use this guidance to navigate your path with awareness and intention.
            </p>
          </div>
        </div>
      </div>

      {/* Palm Lines Reference */}
      {palmLines.length > 0 && (
        <div className="bg-slate-800/50 rounded-xl p-6 border border-amber-300/20">
          <h4 className="text-lg font-semibold text-amber-300 mb-4">Based on Your Palm Lines:</h4>
          <div className="grid md:grid-cols-2 gap-4">
            {palmLines.map((line) => (
              <div key={line.id} className="flex items-center gap-3 p-3 bg-slate-700/50 rounded-lg">
                <div className="w-4 h-4 rounded-full flex-shrink-0" style={{ backgroundColor: line.color }}></div>
                <span className="text-gray-300 text-sm">{line.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default HoroscopeTab;
