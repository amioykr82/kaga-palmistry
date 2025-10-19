import React, { useRef, useEffect, useState, useCallback } from 'react';

interface PalmScannerProps {
  onCapture: (imageDataUrl: string) => void;
  onBack: () => void;
}

const PalmScanner: React.FC<PalmScannerProps> = ({ onCapture, onBack }) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const countdownIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const [error, setError] = useState<string | null>(null);
  const [isCameraReady, setIsCameraReady] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);

  const stopCountdown = useCallback(() => {
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }
  }, []);

  const handleCapture = useCallback(() => {
    if (videoRef.current && canvasRef.current) {
      stopCountdown(); // Ensure no other captures are triggered
      const video = videoRef.current;
      const canvas = canvasRef.current;
      
      if (!video.videoWidth || !video.videoHeight) {
        console.error("Capture failed: video dimensions are zero.");
        setError("Capture failed. The camera did not provide a valid image. Please try again.");
        return;
      }

      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const context = canvas.getContext('2d');
      if (context) {
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/png');
        if (dataUrl.length < 200) {
             console.error("Capture failed: generated data URL is too short.", dataUrl);
             setError("A blank image was captured. Please ensure the camera is not covered and try again.");
             return;
        }
        onCapture(dataUrl);
      } else {
          setError("An unexpected error occurred while preparing the image. Your browser might be too old.");
      }
    }
  }, [onCapture, stopCountdown]);

  useEffect(() => {
    const videoElement = videoRef.current;
    if (!videoElement) return;

    let cameraInitialized = false;

    const attemptToFinalizeSetup = () => {
        if (videoElement && videoElement.readyState >= 3 && videoElement.videoWidth > 0 && !cameraInitialized) {
            cameraInitialized = true;
            setIsCameraReady(true);
        }
    };

    const startCamera = async () => {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { 
            facingMode: "user",
            width: { ideal: 720 },
            height: { ideal: 1280 }
          } 
        });
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.addEventListener('loadedmetadata', attemptToFinalizeSetup);
          videoRef.current.addEventListener('canplay', attemptToFinalizeSetup);
        }
      } catch (err) {
        console.error("Error accessing camera:", err);
        setError("Camera access was denied. Please enable it in your browser settings to continue.");
      }
    };

    startCamera();

    return () => {
      stopCountdown();
      if (videoRef.current) {
        videoRef.current.removeEventListener('loadedmetadata', attemptToFinalizeSetup);
        videoRef.current.removeEventListener('canplay', attemptToFinalizeSetup);
        if (videoRef.current.srcObject) {
            const stream = videoRef.current.srcObject as MediaStream;
            stream.getTracks().forEach(track => track.stop());
        }
      }
    };
  }, [stopCountdown]);

  useEffect(() => {
    if (isCameraReady && !error) {
      setCountdown(3);
      countdownIntervalRef.current = setInterval(() => {
        setCountdown(prev => {
          if (prev === null || prev <= 1) {
            stopCountdown();
            setTimeout(() => handleCapture(), 100); 
            return null;
          }
          return prev - 1;
        });
      }, 1000);
    }
  }, [isCameraReady, error, handleCapture, stopCountdown]);
  
  const handleBackClick = () => {
      stopCountdown();
      onBack();
  }

  return (
    <div className="p-6 md:p-10 bg-gradient-to-br from-slate-800/80 to-indigo-900/50 rounded-3xl shadow-2xl border-2 border-amber-300/30 flex flex-col items-center animate-fade-in w-full max-w-6xl mx-auto">
        <div className="text-center mb-8">
            <h2 className="text-4xl md:text-5xl font-cinzel text-amber-300 mb-3">Palm Scan</h2>
            <p className="text-purple-300 text-lg md:text-xl">Position your palm within the guide</p>
        </div>
        
        <div className="relative w-full max-w-2xl aspect-[3/4] rounded-2xl overflow-hidden border-4 border-amber-300/50 shadow-2xl mystical-glow">
            <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover transform -scale-x-100"></video>
            
            {/* Palm guide overlay */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <svg viewBox="0 0 100 133.33" className="w-3/4 h-3/4 text-amber-400/40">
                    <path d="M 50 128 C 40 128 20 122 15 100 C 10 78 10 52 15 30 C 20 8 25 2 35 2 C 45 2 47 8 47 22 S 53 8 60 2 C 70 2 75 8 80 30 C 85 52 85 78 80 100 C 75 122 60 128 50 128 Z" 
                          fill="none" 
                          stroke="currentColor" 
                          strokeWidth="2" 
                          strokeLinejoin="round"
                          strokeDasharray="5,5"
                          className="animate-pulse" />
                </svg>
            </div>
            
            {/* Countdown overlay */}
            {countdown !== null && (
                <div className="absolute inset-0 bg-gradient-to-b from-black/70 to-black/50 backdrop-blur-sm flex flex-col items-center justify-center transition-all duration-300">
                    <div className="text-amber-300 text-8xl font-bold font-cinzel animate-ping-once drop-shadow-2xl">{countdown}</div>
                    <p className="text-amber-200 mt-4 text-xl font-semibold">Hold steady...</p>
                    <div className="mt-4 flex gap-2">
                        <div className="w-3 h-3 bg-amber-400 rounded-full animate-bounce"></div>
                        <div className="w-3 h-3 bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                        <div className="w-3 h-3 bg-amber-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                </div>
            )}
            
            {/* Loading overlay */}
            {!isCameraReady && !error && (
                <div className="absolute inset-0 bg-gradient-to-br from-slate-900/95 to-indigo-900/95 flex flex-col items-center justify-center">
                    <div className="w-16 h-16 border-4 border-amber-400 border-t-transparent rounded-full animate-spin mb-4"></div>
                    <p className="text-amber-300 text-lg">Preparing camera...</p>
                </div>
            )}
        </div>
        
        {/* Instructions */}
        <div className="mt-8 p-6 bg-purple-900/30 border border-purple-400/30 rounded-lg max-w-3xl">
            <p className="text-purple-200 text-base md:text-lg text-center">
                📱 <strong>Tips for best results:</strong><br/>
                • Use bright, even lighting (natural light is best)<br/>
                • Keep your hand flat and steady<br/>
                • Fill the guide with your palm only<br/>
                • Use a plain, simple background<br/>
                • Show only your palm (no face or body)
            </p>
        </div>
        
        {error && (
            <div className="mt-6 p-6 bg-red-900/50 border border-red-500/50 rounded-lg max-w-3xl">
                <p className="text-red-200 text-base text-center">{error}</p>
            </div>
        )}
        
        <canvas ref={canvasRef} className="hidden"></canvas>
        
        <div className="flex w-full justify-center mt-8">
            <button 
                onClick={handleBackClick} 
                className="px-12 py-4 text-lg bg-slate-700/70 text-gray-300 rounded-full hover:bg-slate-600/70 transition-colors border border-slate-500"
            >
                ← Back
            </button>
        </div>
    </div>
  );
};

export default PalmScanner;