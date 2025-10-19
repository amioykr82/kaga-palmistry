import React, { useState } from 'react';
import { PalmLine, Point } from '../types';

interface PalmReadingTabProps {
  palmImage: string | null;
  palmLines: PalmLine[];
  onStartReading: () => void;
}

const pointsToPath = (points: Point[]): string => {
  if (!points || points.length < 2) return '';
  let path = `M ${points[0].x} ${points[0].y}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = i > 0 ? points[i - 1] : points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = i < points.length - 2 ? points[i + 2] : p2;
    const cp1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const cp2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    path += ` C ${cp1.x},${cp1.y} ${cp2.x},${cp2.y} ${p2.x},${p2.y}`;
  }
  return path;
};

const PalmReadingTab: React.FC<PalmReadingTabProps> = ({ palmImage, palmLines, onStartReading }) => {
  const [activeLine, setActiveLine] = useState<PalmLine | null>(palmLines[0] || null);

  if (!palmImage || palmLines.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <div className="text-center max-w-2xl">
          <div className="w-32 h-32 mx-auto mb-8 rounded-full bg-gradient-to-br from-amber-500/20 to-purple-500/20 flex items-center justify-center border-4 border-amber-400/30">
            <span className="text-6xl">🖐️</span>
          </div>
          <h2 className="text-4xl font-cinzel text-amber-300 mb-4">Begin Your Palm Reading</h2>
          <p className="text-gray-300 text-lg mb-8 leading-relaxed">
            Let me study the lines in your palm. Each line tells a story of your past, present, and future.
            I will analyze your Heart Line, Head Line, Life Line, and Fate Line to reveal your unique path.
          </p>
          <button
            onClick={onStartReading}
            className="px-12 py-4 bg-gradient-to-r from-amber-500 to-amber-400 text-indigo-950 font-bold text-xl rounded-full hover:from-amber-400 hover:to-amber-300 transition-all transform hover:scale-105 shadow-2xl"
          >
            Start Palm Reading
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="grid lg:grid-cols-2 gap-8 animate-fade-in">
      {/* Palm Image Section */}
      <div className="space-y-6">
        <div className="bg-gradient-to-br from-slate-800/80 to-indigo-900/50 rounded-2xl p-6 border-2 border-amber-300/30">
          <h2 className="text-2xl font-cinzel text-amber-300 mb-4">Your Palm</h2>
          <div className="relative aspect-[3/4] rounded-xl overflow-hidden border-4 border-amber-400/50 shadow-2xl palm-container">
            <img src={palmImage} alt="Your Palm" className="w-full h-full object-contain transform -scale-x-100" style={{ backgroundColor: 'white' }} />
            <svg className="absolute inset-0 w-full h-full transform -scale-x-100" viewBox="0 0 300 400" preserveAspectRatio="xMidYMid meet">
              {palmLines.map((line) => (
                <path
                  key={line.id}
                  d={pointsToPath(line.points)}
                  stroke={line.color}
                  strokeWidth={activeLine?.id === line.id ? line.strokeWidth + 3 : line.strokeWidth}
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="transition-all duration-300 cursor-pointer"
                  style={{
                    opacity: activeLine?.id === line.id ? 1 : 0.8,
                    filter: activeLine?.id === line.id ? 'drop-shadow(0 0 10px currentColor)' : 'drop-shadow(0 0 2px rgba(0,0,0,0.3))'
                  }}
                  onClick={() => setActiveLine(line)}
                />
              ))}
            </svg>
          </div>

          {/* Line Legend */}
          <div className="mt-4 grid grid-cols-2 gap-2">
            {palmLines.map((line) => (
              <button
                key={line.id}
                onClick={() => setActiveLine(line)}
                className={`flex items-center gap-2 p-3 rounded-lg transition-all ${
                  activeLine?.id === line.id
                    ? 'bg-amber-400/20 border-2 border-amber-400'
                    : 'bg-slate-700/50 border-2 border-transparent hover:border-amber-400/30'
                }`}
              >
                <div className="w-4 h-4 rounded-full" style={{ backgroundColor: line.color }}></div>
                <span className="text-sm text-gray-200">{line.name}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Reading Section */}
      <div className="space-y-6">
        <div className="bg-gradient-to-br from-slate-800/80 to-indigo-900/50 rounded-2xl p-8 border-2 border-amber-300/30">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-900 via-purple-800 to-indigo-900 border-2 border-amber-400 flex items-center justify-center">
              <span className="text-amber-300 font-bold text-xl font-cinzel">K</span>
            </div>
            <div>
              <h3 className="text-xl font-cinzel text-amber-300">Kaga's Reading</h3>
              <p className="text-purple-300 text-sm">Master Palmist</p>
            </div>
          </div>

          {activeLine ? (
            <div className="space-y-4 animate-fade-in-fast">
              <div className="flex items-center gap-3 pb-4 border-b border-amber-300/20">
                <div className="w-6 h-6 rounded-full" style={{ backgroundColor: activeLine.color }}></div>
                <h4 className="text-2xl font-bold text-amber-300">{activeLine.name}</h4>
              </div>
              <div className="prose prose-invert max-w-none">
                <p className="text-gray-200 text-lg leading-relaxed">
                  {activeLine.description}
                </p>
              </div>
            </div>
          ) : (
            <p className="text-purple-200 text-center py-8">Select a line to see Kaga's reading</p>
          )}
        </div>

        {/* Palm Reading Info */}
        <div className="bg-purple-900/30 border-2 border-purple-400/30 rounded-xl p-6">
          <h4 className="text-lg font-semibold text-purple-200 mb-3">About Palm Reading</h4>
          <p className="text-purple-200/80 text-sm leading-relaxed">
            Palmistry, also known as chiromancy, is an ancient practice of interpreting the lines, mounts, and shapes of the hand.
            Each line represents different aspects of your life journey, personality, and potential future paths.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PalmReadingTab;
