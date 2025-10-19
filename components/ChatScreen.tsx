
import React, { useState, useRef, useEffect } from 'react';
import { getKagaResponse } from '../services/geminiService';
import { ChatMessage } from '../types';
import { LoadingIcon, KagaAvatar } from '../constants';

interface ChatScreenProps {
  palmImage: string;
  onEndChat: () => void;
}

const ChatScreen: React.FC<ChatScreenProps> = ({ palmImage, onEndChat }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { sender: 'kaga', text: "Greetings, dear seeker. I have studied your palm carefully. The lines speak of your unique journey. What questions weigh upon your heart? I am here to guide you." }
  ]);
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async () => {
    if (!userInput.trim() || isLoading) return;

    const newMessages: ChatMessage[] = [...messages, { sender: 'user', text: userInput }];
    setMessages(newMessages);
    setUserInput('');
    setIsLoading(true);

    try {
      const kagaResponse = await getKagaResponse(newMessages, userInput);
      setMessages(prev => [...prev, { sender: 'kaga', text: kagaResponse }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, { sender: 'kaga', text: "Forgive me, seeker. A moment of interference. Please share your question once more." }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full animate-fade-in w-full bg-gradient-to-b from-[#0a0c27] via-[#1a1a3b] to-[#0a0c27]">
      {/* Header */}
      <header className="flex items-center p-6 md:p-8 border-b border-amber-300/20 flex-shrink-0 bg-gradient-to-r from-indigo-950/80 to-purple-950/80 backdrop-blur-sm">
        <div className="flex items-center gap-4 md:gap-6">
          <div className="w-14 h-14 md:w-16 md:h-16 rounded-full overflow-hidden border-4 border-amber-400 flex-shrink-0 bg-gradient-to-br from-indigo-900 via-purple-800 to-indigo-900 shadow-lg relative">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-transparent"></div>
            <div className="w-full h-full flex items-center justify-center text-amber-300 font-bold text-2xl md:text-3xl font-cinzel relative z-10">
              K
            </div>
            <div className="absolute inset-0 border-2 border-amber-400/30 rounded-full animate-pulse"></div>
          </div>
          <div>
            <h2 className="text-2xl md:text-3xl font-cinzel text-amber-300">Kaga</h2>
            <p className="text-sm md:text-base text-purple-300">Master Palmist • Online</p>
          </div>
        </div>
        <div className="ml-auto flex items-center gap-4 md:gap-6">
          <img src={palmImage} alt="Your Palm" className="w-12 h-12 md:w-16 md:h-16 rounded-lg object-cover transform -scale-x-100 border-2 border-amber-400/50" />
          <button onClick={onEndChat} className="text-sm md:text-base text-gray-400 hover:text-amber-300 transition-colors px-5 py-3 rounded-full hover:bg-slate-700/50">
            End Session
          </button>
        </div>
      </header>

      {/* Message Area */}
      <main className="flex-grow overflow-y-auto p-6 md:p-10 space-y-6 bg-[#0a0c27]/50 max-w-6xl mx-auto w-full">
        {messages.map((msg, index) => (
          <div key={index} className={`flex items-start gap-4 md:gap-6 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in-fast`}>
            {msg.sender === 'kaga' && (
              <div className="w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden border-2 border-amber-400 flex-shrink-0 bg-gradient-to-br from-indigo-900 via-purple-800 to-indigo-900 shadow-lg relative">
                <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-transparent"></div>
                <div className="w-full h-full flex items-center justify-center text-amber-300 font-bold text-xl font-cinzel relative z-10">
                  K
                </div>
                <div className="absolute inset-0 border-2 border-amber-400/30 rounded-full animate-pulse"></div>
              </div>
            )}
            <div className={`max-w-md md:max-w-2xl lg:max-w-3xl p-5 md:p-6 rounded-2xl shadow-lg ${
              msg.sender === 'user' 
                ? 'bg-gradient-to-br from-indigo-600 to-indigo-500 text-white rounded-br-none' 
                : 'bg-gradient-to-br from-slate-800 to-slate-700 text-gray-100 rounded-bl-none border border-amber-300/20'
            }`}>
              {msg.sender === 'kaga' && <p className="font-bold text-amber-300 text-sm mb-2 uppercase tracking-wide">Kaga</p>}
              <p className="text-base md:text-lg leading-relaxed">{msg.text}</p>
            </div>
            {msg.sender === 'user' && (
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                U
              </div>
            )}
          </div>
        ))}
        {isLoading && (
            <div className="flex items-start gap-4 md:gap-6 justify-start animate-fade-in-fast">
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden border-2 border-amber-400 flex-shrink-0 bg-gradient-to-br from-indigo-900 via-purple-800 to-indigo-900 shadow-lg relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-amber-400/20 to-transparent"></div>
                  <div className="w-full h-full flex items-center justify-center text-amber-300 font-bold text-xl font-cinzel relative z-10">
                    K
                  </div>
                  <div className="absolute inset-0 border-2 border-amber-400/30 rounded-full animate-pulse"></div>
                </div>
                <div className="max-w-md md:max-w-2xl p-5 md:p-6 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-700 border border-amber-300/20 rounded-bl-none flex items-center gap-3">
                    <LoadingIcon/>
                    <span className="text-gray-400 text-base md:text-lg">Kaga is reflecting...</span>
                </div>
            </div>
        )}
        <div ref={chatEndRef} />
      </main>

      {/* Input Footer */}
      <footer className="p-6 md:p-8 border-t border-amber-300/20 flex-shrink-0 bg-gradient-to-r from-indigo-950/80 to-purple-950/80 backdrop-blur-sm">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center gap-3 bg-slate-900/70 rounded-full border border-amber-300/30 overflow-hidden">
            <input
              type="text"
              value={userInput}
              onChange={(e) => setUserInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask Kaga about your palm, life, or destiny..."
              className="flex-grow bg-transparent py-4 px-6 text-base md:text-lg text-white placeholder-gray-400 focus:outline-none"
              disabled={isLoading}
            />
            <button 
              onClick={handleSend} 
              disabled={isLoading || !userInput.trim()} 
              className="bg-gradient-to-r from-amber-500 to-amber-400 text-indigo-950 font-bold px-8 py-4 text-base md:text-lg rounded-full hover:from-amber-400 hover:to-amber-300 disabled:from-gray-600 disabled:to-gray-500 disabled:cursor-not-allowed transition-all mr-2"
            >
              {isLoading ? '...' : 'Send'}
            </button>
          </div>
          <p className="text-center text-sm md:text-base text-gray-500 mt-3">Kaga draws upon 40 years of palmistry wisdom</p>
        </div>
      </footer>
    </div>
  );
};

export default ChatScreen;
