

import React, { useState } from 'react';
import { PalmLine, Point } from '../types';

interface AnalysisScreenProps {
  imageSrc: string;
  lines: PalmLine[];
  onComplete: () => void;
  onRetake: () => void;
}

// Helper function to convert an array of points into a smooth SVG path data string
const pointsToPath = (points: Point[]): string => {
  if (!points || points.length < 2) return '';

  let path = `M ${points[0].x} ${points[0].y}`;

  for (let i = 0; i < points.length - 1; i++) {
    const p0 = i > 0 ? points[i - 1] : points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = i < points.length - 2 ? points[i + 2] : p2;

    // Catmull-Rom to Cubic Bezier conversion for smooth curves
    const cp1 = {
      x: p1.x + (p2.x - p0.x) / 6,
      y: p1.y + (p2.y - p0.y) / 6,
    };
    const cp2 = {
      x: p2.x - (p3.x - p1.x) / 6,
      y: p2.y - (p3.y - p1.y) / 6,
    };

    path += ` C ${cp1.x},${cp1.y} ${cp2.x},${cp2.y} ${p2.x},${p2.y}`;
  }
  return path;
};


const AnalysisScreen: React.FC<AnalysisScreenProps> = ({ imageSrc, lines, onComplete, onRetake }) => {
  const [activeLine, setActiveLine] = useState<PalmLine | null>(lines[0] || null);

  return (
    <div className="p-6 md:p-10 bg-gradient-to-br from-slate-800/80 to-indigo-900/50 rounded-3xl shadow-2xl border-2 border-amber-300/30 flex flex-col lg:flex-row items-center lg:items-start gap-8 animate-fade-in max-w-7xl mx-auto">
      <div className="flex-1 flex flex-col items-center">
        <div className="text-center mb-6">
          <h2 className="text-4xl md:text-5xl font-cinzel text-amber-300 mb-3">Your Palm Analysis</h2>
          <p className="text-purple-300 text-lg">Tap each line to reveal its secrets</p>
        </div>
        
        <div className="relative w-full max-w-xl aspect-[3/4] rounded-2xl overflow-hidden border-4 border-amber-300/50 shadow-2xl mb-6">
        <img src={imageSrc} alt="Your Palm" className="w-full h-full object-cover transform -scale-x-100" />
        <svg className="absolute inset-0 w-full h-full transform -scale-x-100" viewBox="0 0 300 400">
          {lines.map((line) => (
            <g key={line.id}>
              <path
                d={pointsToPath(line.points)}
                stroke={line.color}
                strokeWidth={activeLine?.id === line.id ? line.strokeWidth + 3 : line.strokeWidth}
                fill="none"
                className="transition-all duration-300 cursor-pointer"
                style={{ 
                  opacity: activeLine?.id === line.id ? 1 : 0.7,
                  filter: activeLine?.id === line.id ? 'drop-shadow(0 0 8px currentColor)' : 'none'
                }}
                onClick={() => setActiveLine(line)}
              />
            </g>
          ))}
        </svg>
        
        {/* Legend */}
        <div className="absolute bottom-2 left-2 right-2 bg-black/70 backdrop-blur-sm rounded-lg p-2">
          <div className="grid grid-cols-2 gap-1 text-xs">
            {lines.map((line) => (
              <div 
                key={line.id} 
                className={`flex items-center gap-1 cursor-pointer p-1 rounded transition-colors ${
                  activeLine?.id === line.id ? 'bg-white/20' : 'hover:bg-white/10'
                }`}
                onClick={() => setActiveLine(line)}
              >
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: line.color }}></div>
                <span className="text-white text-[10px]">{line.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      </div>

      <div className="flex-1 w-full max-w-2xl space-y-6">
        <div className="min-h-[200px] p-8 bg-gradient-to-br from-indigo-900/60 to-purple-900/40 rounded-xl border-2 border-purple-400/30 shadow-lg">
          {activeLine ? (
            <div className="animate-fade-in-fast">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-6 h-6 rounded-full" style={{ backgroundColor: activeLine.color }}></div>
                <h3 className="font-bold text-2xl md:text-3xl text-amber-300">{activeLine.name}</h3>
              </div>
              <p className="text-base md:text-lg text-gray-200 leading-relaxed">{activeLine.description}</p>
            </div>
          ) : (
            <p className="text-purple-200 text-center text-lg">Tap a line on your palm to read its meaning</p>
          )}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button 
            onClick={onRetake} 
            className="px-8 py-4 text-lg bg-slate-700/70 text-gray-300 rounded-full hover:bg-slate-600/70 transition-colors border border-slate-500"
          >
            ↻ Retake Photo
          </button>
          <button
            onClick={onComplete}
            className="px-12 py-4 text-lg bg-gradient-to-r from-amber-500 to-amber-400 text-indigo-950 font-bold rounded-full hover:from-amber-400 hover:to-amber-300 transition-all duration-300 transform hover:scale-105 shadow-xl shadow-amber-500/30"
          >
            Continue to Predictions →
          </button>
        </div>
      </div>
    </div>
  );
};

export default AnalysisScreen;