import React, { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import PalmScanner from './components/PalmScanner';
import Dashboard from './components/Dashboard';
import { LoadingIcon } from './constants';
import { PalmLine, Predictions } from './types';
import { analyzePalm, getPredictions, resetKagaChat, removeBackground } from './services/geminiService';

type AppState = 'welcome' | 'scanning' | 'analyzing' | 'predicting' | 'dashboard';

const App: React.FC = () => {
    const [appState, setAppState] = useState<AppState>('welcome');
    const [palmImage, setPalmImage] = useState<string | null>(null);
    const [palmLines, setPalmLines] = useState<PalmLine[]>([]);
    const [predictions, setPredictions] = useState<Predictions | null>(null);
    const [error, setError] = useState<string | null>(null);

    const handleStart = () => {
        setError(null);
        setAppState('scanning');
    };
    
    const handleCapture = async (imageDataUrl: string) => {
        setAppState('analyzing');
        setError(null);
        try {
            const processedImage = await removeBackground(imageDataUrl);
            setPalmImage(processedImage);

            const lines = await analyzePalm(processedImage);
            setPalmLines(lines);
            
            // Automatically get predictions
            setAppState('predicting');
            const preds = await getPredictions(lines);
            setPredictions(preds);
            
            setAppState('dashboard');
        } catch (e: any) {
            console.error("API call failed:", e);
            setError(e.message || "An error occurred. Please try again.");
            setAppState('scanning');
        }
    };

    const handleRestart = () => {
        setPalmImage(null);
        setPalmLines([]);
        setPredictions(null);
        setError(null);
        resetKagaChat();
        setAppState('welcome');
    };

    const renderContent = () => {
        switch (appState) {
            case 'welcome':
                return <WelcomeScreen onStart={handleStart} />;
            case 'scanning':
                return <PalmScanner onCapture={handleCapture} onBack={handleRestart} />;
            case 'analyzing':
            case 'predicting':
                return (
                    <div className="flex items-center justify-center min-h-screen">
                        <div className="text-center p-16 md:p-20 bg-gradient-to-br from-slate-800/80 to-indigo-900/50 rounded-3xl shadow-2xl border-2 border-amber-300/30 flex flex-col items-center animate-fade-in max-w-3xl mx-auto">
                            <div className="w-28 h-28 md:w-32 md:h-32 mb-8">
                                <div className="w-full h-full rounded-full border-4 border-amber-400 border-t-transparent animate-spin"></div>
                            </div>
                            <h2 className="text-3xl md:text-4xl font-cinzel text-amber-300 mb-4">
                                {appState === 'analyzing' ? 'Reading Your Palm...' : 'Consulting the Stars...'}
                            </h2>
                            <p className="text-purple-300 text-lg md:text-xl">
                                {appState === 'analyzing' 
                                    ? 'Kaga is studying the lines in your palm' 
                                    : 'Preparing your personalized predictions'}
                            </p>
                            <div className="mt-8 flex gap-3">
                                <div className="w-3 h-3 bg-amber-400 rounded-full animate-bounce"></div>
                                <div className="w-3 h-3 bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                                <div className="w-3 h-3 bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                            </div>
                        </div>
                    </div>
                );
            case 'dashboard':
                return (
                    <Dashboard
                        palmImage={palmImage}
                        palmLines={palmLines}
                        predictions={predictions}
                        onStartReading={handleRestart}
                    />
                );
            default:
                return <WelcomeScreen onStart={handleStart} />;
        }
    };

    if (appState === 'dashboard') {
        return (
            <>
                {error && (
                    <div className="bg-gradient-to-r from-red-900/90 to-red-800/90 border-2 border-red-500 text-red-100 px-6 py-4 rounded-xl text-center z-50 fixed top-4 left-1/2 transform -translate-x-1/2 max-w-2xl shadow-2xl backdrop-blur-sm animate-fade-in">
                        <strong className="font-bold">⚠️ </strong>
                        <span className="block sm:inline">{error}</span>
                    </div>
                )}
                {renderContent()}
            </>
        );
    }

    return (
        <div className="bg-gradient-to-br from-[#0a0c27] via-[#1a1a3b] to-[#000000] text-white min-h-screen font-sans relative overflow-hidden">
            {/* Mystical background effects */}
            <div className="fixed inset-0 opacity-20 pointer-events-none">
                <div className="absolute top-20 left-10 w-64 h-64 bg-purple-500 rounded-full filter blur-3xl animate-pulse"></div>
                <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-500 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
                <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-amber-500 rounded-full filter blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
            </div>
            
            <main className="w-full mx-auto transition-all duration-300 relative z-10 max-w-7xl min-h-screen flex items-center justify-center p-4 md:p-8">
                {error && (
                    <div className="bg-gradient-to-r from-red-900/90 to-red-800/90 border-2 border-red-500 text-red-100 px-6 py-4 rounded-xl relative mb-4 text-center z-50 fixed top-4 left-1/2 transform -translate-x-1/2 max-w-2xl shadow-2xl backdrop-blur-sm animate-fade-in">
                        <strong className="font-bold">⚠️ </strong>
                        <span className="block sm:inline">{error}</span>
                    </div>
                )}
                <div className="w-full">
                    {renderContent()}
                </div>
            </main>
        </div>
    );
};

export default App;
