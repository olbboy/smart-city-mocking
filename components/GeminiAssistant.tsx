import React, { useState, useRef, useEffect } from 'react';
import { chatWithAssistant } from '../services/geminiService';

export const GeminiAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<{ role: 'user' | 'model'; text: string }[]>([
    { role: 'model', text: 'Hello, Operator. How can I assist with the city grid today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;

    const userMsg = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    const response = await chatWithAssistant(messages, userMsg);
    
    setMessages(prev => [...prev, { role: 'model', text: response || "I'm thinking..." }]);
    setLoading(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end pointer-events-none">
      <div 
        className={`pointer-events-auto bg-surface-dark border border-surface-dark-highlight rounded-2xl shadow-2xl w-80 md:w-96 flex flex-col transition-all duration-300 origin-bottom-right mb-4 ${isOpen ? 'opacity-100 scale-100 h-[500px]' : 'opacity-0 scale-95 h-0 overflow-hidden'}`}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-surface-dark-highlight bg-[#151e29] rounded-t-2xl">
          <div className="flex items-center gap-2">
            <div className="size-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white">
              <span className="material-symbols-outlined text-[18px]">spark</span>
            </div>
            <div>
                <h3 className="text-white font-bold text-sm">Gemini Ops Assistant</h3>
                <span className="text-[10px] text-green-400 flex items-center gap-1">
                    <span className="size-1.5 bg-green-400 rounded-full animate-pulse"></span>
                    Online
                </span>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="text-text-secondary hover:text-white p-1 rounded-md hover:bg-white/10"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background-dark/50">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div 
                className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-primary text-white rounded-br-none' 
                    : 'bg-[#233648] text-slate-200 rounded-bl-none'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {loading && (
             <div className="flex justify-start">
             <div className="bg-[#233648] text-slate-400 p-3 rounded-2xl rounded-bl-none text-xs flex gap-1">
               <span className="animate-bounce">●</span>
               <span className="animate-bounce delay-100">●</span>
               <span className="animate-bounce delay-200">●</span>
             </div>
           </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input */}
        <div className="p-3 border-t border-surface-dark-highlight bg-[#151e29] rounded-b-2xl">
          <div className="flex gap-2">
            <input 
              type="text" 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask about incidents, stats..."
              className="flex-1 bg-background-dark border border-surface-dark-highlight rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-primary placeholder-text-secondary"
            />
            <button 
              onClick={handleSend}
              disabled={loading}
              className="size-9 flex items-center justify-center bg-primary text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 transition-colors"
            >
              <span className="material-symbols-outlined text-[20px]">send</span>
            </button>
          </div>
        </div>
      </div>

      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="pointer-events-auto size-14 rounded-full bg-gradient-to-r from-primary to-indigo-600 text-white shadow-lg shadow-primary/30 flex items-center justify-center hover:scale-105 transition-transform group"
      >
        <span className={`material-symbols-outlined text-[28px] transition-transform duration-300 ${isOpen ? 'rotate-180 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'} absolute`}>
            spark
        </span>
        <span className={`material-symbols-outlined text-[28px] transition-transform duration-300 ${!isOpen ? '-rotate-180 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'} absolute`}>
            keyboard_arrow_down
        </span>
      </button>
    </div>
  );
};
