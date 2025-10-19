import React, { useState } from 'react';
import PalmReadingTab from './PalmReadingTab';
import HoroscopeTab from './HoroscopeTab';
import KagaChatTab from './KagaChatTab';
import { PalmLine, Predictions } from '../types';

interface DashboardProps {
  palmImage: string | null;
  palmLines: PalmLine[];
  predictions: Predictions | null;
  onStartReading: () => void;
}

type TabType = 'palm' | 'horoscope' | 'chat';

const Dashboard: React.FC<DashboardProps> = ({ palmImage, palmLines, predictions, onStartReading }) => {
  const [activeTab, setActiveTab] = useState<TabType>('palm');

  const TabButton: React.FC<{ tab: TabType; icon: string; label: string }> = ({ tab, icon, label }) => (
    <button
      onClick={() => setActiveTab(tab)}
      className={`flex-1 py-4 px-6 text-base md:text-lg font-semibold transition-all duration-300 flex items-center justify-center gap-3 ${
        activeTab === tab
          ? 'bg-gradient-to-r from-amber-500 to-amber-400 text-indigo-950 shadow-lg'
          : 'bg-slate-800/50 text-amber-200/70 hover:text-amber-200 hover:bg-slate-700/50'
      }`}
    >
      <span className="text-2xl">{icon}</span>
      <span className="hidden sm:inline">{label}</span>
    </button>
  );

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-[#0a0c27] via-[#1a1a3b] to-[#000000]">
      {/* Header */}
      <header className="bg-gradient-to-r from-indigo-950/90 to-purple-950/90 border-b-2 border-amber-400/30 shadow-2xl">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border-4 border-amber-400 shadow-xl bg-gradient-to-br from-indigo-900 via-purple-800 to-indigo-900 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-transparent"></div>
                <div className="w-full h-full flex items-center justify-center text-amber-300 font-bold text-3xl md:text-4xl font-cinzel relative z-10">
                  K
                </div>
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-cinzel text-amber-300">Kaga Palmistry</h1>
                <p className="text-purple-300 text-sm md:text-base">Master Palmist • 40 Years Experience</p>
              </div>
            </div>
            {palmImage && (
              <button
                onClick={onStartReading}
                className="px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-500 text-white rounded-full hover:from-purple-500 hover:to-purple-400 transition-all text-sm md:text-base"
              >
                New Reading
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Tab Navigation */}
      <nav className="bg-slate-900/80 border-b border-amber-300/20 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex">
          <TabButton tab="palm" icon="🖐️" label="Palm Reading" />
          <TabButton tab="horoscope" icon="🔮" label="Horoscope" />
          <TabButton tab="chat" icon="💬" label="Ask Kaga" />
        </div>
      </nav>

      {/* Tab Content */}
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-7xl mx-auto p-4 md:p-8">
          {activeTab === 'palm' && (
            <PalmReadingTab
              palmImage={palmImage}
              palmLines={palmLines}
              onStartReading={onStartReading}
            />
          )}
          {activeTab === 'horoscope' && (
            <HoroscopeTab
              predictions={predictions}
              palmLines={palmLines}
              onStartReading={onStartReading}
            />
          )}
          {activeTab === 'chat' && (
            <KagaChatTab
              palmImage={palmImage}
              palmLines={palmLines}
              onStartReading={onStartReading}
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
