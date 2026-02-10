
import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Sparkles, Loader2, Minimize2 } from 'lucide-react';
import { chatWithPro } from '../services/geminiService';
import { ChatMessage } from '../types';

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', text: 'Welcome to the AuraPrompt Garden. I am Aura, your guide. How can I help you nurture your ideas today?' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const history = messages.map(m => ({
        role: m.role,
        parts: [{ text: m.text }]
      }));
      history.push({ role: 'user', parts: [{ text: input }] });

      const reply = await chatWithPro(history);
      setMessages(prev => [...prev, { role: 'model', text: reply || "I'm reflecting on that deeply..." }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'model', text: "The connection to the garden's wisdom is flickering. Let me pause for a moment." }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      {isOpen ? (
        <div className="w-[380px] h-[550px] aura-glass rounded-[2.5rem] flex flex-col shadow-2xl border-white overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
          <div className="p-5 border-b border-stone-100 flex items-center justify-between bg-gradient-to-r from-indigo-50 to-purple-50">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-white shadow-sm flex items-center justify-center text-indigo-500 border border-indigo-50">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-display font-bold text-stone-800">Aura</h3>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                  <span className="text-[10px] text-stone-500 font-bold uppercase tracking-widest">Guide Online</span>
                </div>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white rounded-full transition-colors text-stone-400">
              <Minimize2 className="w-4 h-4" />
            </button>
          </div>

          <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4 no-scrollbar">
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-4 rounded-3xl text-sm leading-relaxed ${
                  m.role === 'user' 
                    ? 'bg-stone-800 text-white shadow-lg' 
                    : 'bg-white border border-stone-100 text-stone-600'
                }`}>
                  {m.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-stone-100 p-4 rounded-3xl shadow-sm flex items-center gap-2">
                  <div className="flex gap-1">
                    <div className="w-1.5 h-1.5 bg-indigo-300 rounded-full animate-bounce"></div>
                    <div className="w-1.5 h-1.5 bg-indigo-300 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-1.5 h-1.5 bg-indigo-300 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-stone-50/50 border-t border-stone-100">
            <div className="flex items-center gap-2 bg-white rounded-2xl p-1.5 border border-stone-200 shadow-sm">
              <input 
                type="text" 
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask Aura anything..."
                className="flex-1 px-4 py-2 outline-none text-sm text-stone-600 bg-transparent"
              />
              <button 
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                className="w-10 h-10 rounded-xl bg-stone-800 flex items-center justify-center text-white hover:bg-stone-900 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="w-16 h-16 rounded-[1.8rem] bg-stone-800 text-white flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all shadow-stone-800/30 group"
        >
          <MessageCircle className="w-7 h-7 group-hover:hidden" />
          <Sparkles className="w-7 h-7 hidden group-hover:block animate-pulse" />
        </button>
      )}
    </div>
  );
};

export default ChatBot;
