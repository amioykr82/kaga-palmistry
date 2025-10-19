import React, { useState, useRef, useEffect } from 'react';
import { getKagaResponse } from '../services/geminiService';
import { ChatMessage, PalmLine } from '../types';
import { LoadingIcon } from '../constants';

interface KagaChatTabProps {
  palmImage: string | null;
  palmLines: PalmLine[];
  onStartReading: () => void;
}

const KagaChatTab: React.FC<KagaChatTabProps> = ({ palmImage, palmLines, onStartReading }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      sender: 'kaga',
      text: palmImage
        ? "Greetings, dear seeker. I have studied your palm carefully and the lines speak volumes about your journey. What questions weigh upon your heart? I am here to provide guidance and clarity."
        : "Welcome, seeker. To provide you with personalized guidance, I first need to read your palm. Once I have studied your palm lines, I will be able to answer your questions with deep insight into your unique path."
    }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!userInput.trim() || isLoading) return;

    if (!palmImage) {
      setMessages(prev => [...prev,
        { sender: 'user', text: userInput },
        { sender: 'kaga', text: "I appreciate your eagerness to seek guidance, dear one. However, I must first read your palm to provide you with accurate and personalized insights. Please start a palm reading so I may study the lines that hold your story." }
      ]);
      setUserInput('');
      return;
    }

    const newMessages: ChatMessage[] = [...messages, { sender: 'user', text: userInput }];
    setMessages(newMessages);
    setUserInput('');
    setIsLoading(true);

    try {
      const kagaResponse = await getKagaResponse(newMessages, userInput);
      setMessages(prev => [...prev, { sender: 'kaga', text: kagaResponse }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, {
        sender: 'kaga',
        text: "Forgive me, seeker. A moment of cosmic interference has clouded my connection. Please share your question once more."
      }]);
    } finally {
      setIsLoading(false);
      inputRef.current?.focus();
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const suggestedQuestions = [
    "What gemstones should I wear based on my palm lines?",
    "Can you suggest remedies to improve my career prospects?",
    "What cosmic solutions can help my love life?",
    "Are there any mantras or rituals for my life challenges?",
    "Which days are most auspicious for me based on my palm?",
    "What colors should I wear to strengthen my weak lines?"
  ];

  return (
    <div className="grid lg:grid-cols-3 gap-6 h-[calc(100vh-280px)] animate-fade-in">
      {/* Chat Area */}
      <div className="lg:col-span-2 flex flex-col bg-gradient-to-br from-slate-800/80 to-indigo-900/50 rounded-2xl border-2 border-amber-300/30 overflow-hidden">
        {/* Chat Header */}
        <div className="bg-gradient-to-r from-indigo-900/80 to-purple-900/80 p-6 border-b-2 border-amber-300/20">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full overflow-hidden border-4 border-amber-400 shadow-xl bg-gradient-to-br from-indigo-900 via-purple-800 to-indigo-900 relative flex-shrink-0">
              <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-transparent"></div>
              <div className="w-full h-full flex items-center justify-center text-amber-300 font-bold text-2xl font-cinzel relative z-10">
                K
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-cinzel text-amber-300">Kaga</h3>
              <p className="text-purple-300 flex items-center gap-2">
                <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                Available for Consultation
              </p>
            </div>
            {palmImage && (
              <img
                src={palmImage}
                alt="Your Palm"
                className="w-16 h-16 rounded-lg object-cover transform -scale-x-100 border-2 border-amber-400/50"
              />
            )}
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 bg-[#0a0c27]/30">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex items-start gap-4 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in-fast`}
            >
              {msg.sender === 'kaga' && (
                <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-amber-400 flex-shrink-0 bg-gradient-to-br from-indigo-900 via-purple-800 to-indigo-900 relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-transparent"></div>
                  <div className="w-full h-full flex items-center justify-center text-amber-300 font-bold text-lg font-cinzel relative z-10">
                    K
                  </div>
                </div>
              )}
              <div
                className={`max-w-2xl p-5 rounded-2xl shadow-lg ${
                  msg.sender === 'user'
                    ? 'bg-gradient-to-br from-indigo-600 to-indigo-500 text-white rounded-br-none'
                    : 'bg-gradient-to-br from-slate-800 to-slate-700 text-gray-100 rounded-bl-none border border-amber-300/20'
                }`}
              >
                {msg.sender === 'kaga' && (
                  <p className="font-bold text-amber-300 text-xs mb-2 uppercase tracking-wide">Kaga</p>
                )}
                <p className="text-base leading-relaxed">{msg.text}</p>
              </div>
              {msg.sender === 'user' && (
                <div className="w-12 h-12 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                  U
                </div>
              )}
            </div>
          ))}
          {isLoading && (
            <div className="flex items-start gap-4 justify-start animate-fade-in-fast">
              <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-amber-400 flex-shrink-0 bg-gradient-to-br from-indigo-900 via-purple-800 to-indigo-900 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-transparent"></div>
                <div className="w-full h-full flex items-center justify-center text-amber-300 font-bold text-lg font-cinzel relative z-10">
                  K
                </div>
              </div>
              <div className="max-w-2xl p-5 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-700 border border-amber-300/20 rounded-bl-none flex items-center gap-3">
                <LoadingIcon />
                <span className="text-gray-400">Kaga is reflecting...</span>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-6 bg-gradient-to-r from-indigo-950/80 to-purple-950/80 border-t-2 border-amber-300/20">
          <div className="flex items-center gap-3 bg-slate-900/70 rounded-full border-2 border-amber-300/30 overflow-hidden">
            <input
              ref={inputRef}
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask Kaga about your palm, life, or destiny..."
              className="flex-grow bg-transparent py-4 px-6 text-base text-white placeholder-gray-400 focus:outline-none"
              disabled={isLoading}
            />
            <button
              onClick={handleSend}
              disabled={isLoading || !userInput.trim()}
              className="bg-gradient-to-r from-amber-500 to-amber-400 text-indigo-950 font-bold px-8 py-4 rounded-full hover:from-amber-400 hover:to-amber-300 disabled:from-gray-600 disabled:to-gray-500 disabled:cursor-not-allowed transition-all mr-2"
            >
              {isLoading ? '...' : 'Send'}
            </button>
          </div>
          <p className="text-center text-xs text-gray-500 mt-3">
            Kaga draws upon 40 years of palmistry wisdom
          </p>
        </div>
      </div>

      {/* Sidebar */}
      <div className="space-y-6">
        {/* About Kaga */}
        <div className="bg-gradient-to-br from-slate-800/80 to-indigo-900/50 rounded-2xl p-6 border-2 border-amber-300/30">
          <h4 className="text-xl font-cinzel text-amber-300 mb-4">About Kaga</h4>
          <p className="text-gray-300 text-sm leading-relaxed mb-4">
            Master palmist with over 40 years of experience in Indian, Chinese, and Western palmistry traditions.
            Expert in Vedic astrology, gemstone therapy, cosmic remedies, and spiritual healing practices.
            Kaga provides personalized guidance and specific solutions based on your unique palm patterns.
          </p>
          {!palmImage && (
            <button
              onClick={onStartReading}
              className="w-full px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-500 text-white rounded-full hover:from-purple-500 hover:to-purple-400 transition-all text-sm font-semibold"
            >
              Start Palm Reading First
            </button>
          )}
        </div>

        {/* Suggested Questions */}
        {palmImage && (
          <>
            <div className="bg-gradient-to-br from-slate-800/80 to-indigo-900/50 rounded-2xl p-6 border-2 border-amber-300/30">
              <h4 className="text-lg font-semibold text-amber-300 mb-4">Ask Kaga About</h4>
              <div className="space-y-2">
                {suggestedQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => setUserInput(question)}
                    className="w-full text-left p-3 bg-slate-700/50 hover:bg-slate-600/50 rounded-lg text-sm text-gray-300 transition-colors border border-transparent hover:border-amber-400/30"
                  >
                    {question}
                  </button>
                ))}
              </div>
            </div>

            {/* Remedy Categories */}
            <div className="bg-gradient-to-br from-amber-900/20 to-orange-900/20 rounded-2xl p-6 border-2 border-amber-400/30">
              <h4 className="text-lg font-semibold text-amber-300 mb-3">🔮 Cosmic Solutions</h4>
              <div className="space-y-2 text-sm text-amber-200/80">
                <div className="flex items-start gap-2">
                  <span className="text-amber-400">💎</span>
                  <span>Gemstones & Crystals</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-amber-400">🕉️</span>
                  <span>Mantras & Affirmations</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-amber-400">🎨</span>
                  <span>Color Therapy</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-amber-400">📿</span>
                  <span>Rituals & Practices</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-amber-400">🧭</span>
                  <span>Directional Remedies</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-amber-400">⏰</span>
                  <span>Auspicious Timing</span>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Tips */}
        <div className="bg-purple-900/30 border-2 border-purple-400/30 rounded-xl p-6">
          <h4 className="text-lg font-semibold text-purple-200 mb-3">💡 What Kaga Can Help With</h4>
          <ul className="text-purple-200/80 text-sm space-y-2">
            <li>• Gemstone and crystal recommendations</li>
            <li>• Mantras and meditation practices</li>
            <li>• Auspicious days and timing guidance</li>
            <li>• Color therapy and chakra balancing</li>
            <li>• Career, love, and prosperity rituals</li>
            <li>• Specific cosmic remedies for challenges</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default KagaChatTab;
