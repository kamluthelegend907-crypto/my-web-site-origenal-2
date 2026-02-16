
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

const AIChatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<{ role: 'user' | 'ai' | 'thinking'; content: string }[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMessage = input;
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsTyping(true);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      // Determine if query is complex enough for thinking mode
      const isComplex = userMessage.length > 50 || userMessage.toLowerCase().includes('plan') || userMessage.toLowerCase().includes('code');
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: userMessage,
        config: isComplex ? {
          thinkingConfig: { thinkingBudget: 32768 },
          systemInstruction: "You are SwiftWeb Studio's AI assistant. Help users with website design ideas, marketing strategies for restaurants, and technical questions about WhatsApp integration. Be professional and creative."
        } : {
          systemInstruction: "You are SwiftWeb Studio's AI assistant. Give short, fast, helpful answers."
        }
      });

      const aiText = response.text || "I'm sorry, I couldn't process that. Please try again.";
      setMessages(prev => [...prev, { role: 'ai', content: aiText }]);
    } catch (error) {
      console.error("AI Error:", error);
      setMessages(prev => [...prev, { role: 'ai', content: "Something went wrong. My neural circuits are a bit fuzzy right now!" }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="fixed bottom-24 right-8 z-[110]">
      {isOpen ? (
        <div className="bg-card-dark border border-white/10 w-[350px] md:w-[400px] h-[500px] rounded-3xl shadow-2xl flex flex-col overflow-hidden animate-in zoom-in slide-in-from-bottom-10 duration-300">
          <div className="bg-primary p-4 flex justify-between items-center">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-background-dark">smart_toy</span>
              <span className="font-bold text-background-dark">Studio Assistant</span>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-background-dark hover:rotate-90 transition-transform">
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
          
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4 bg-background-dark/50">
            {messages.length === 0 && (
              <div className="text-center py-10">
                <span className="material-symbols-outlined text-primary text-5xl mb-4 opacity-50">auto_awesome</span>
                <p className="text-white/50 text-sm px-10">Ask me anything about restaurant websites, SEO, or SwiftWeb Studio's services!</p>
              </div>
            )}
            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${
                  m.role === 'user' ? 'bg-primary text-background-dark font-medium' : 'bg-white/10 text-white border border-white/5'
                }`}>
                  {m.content}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white/10 p-3 rounded-2xl flex gap-1">
                  <div className="size-1.5 bg-primary/50 rounded-full animate-bounce"></div>
                  <div className="size-1.5 bg-primary/50 rounded-full animate-bounce [animation-delay:0.2s]"></div>
                  <div className="size-1.5 bg-primary/50 rounded-full animate-bounce [animation-delay:0.4s]"></div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 border-t border-white/10 bg-card-dark">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
                placeholder="Ask your assistant..."
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-sm outline-none focus:ring-1 focus:ring-primary"
              />
              <button onClick={sendMessage} className="bg-primary text-background-dark size-10 rounded-xl flex items-center justify-center hover:scale-105 transition-transform">
                <span className="material-symbols-outlined">send</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button 
          onClick={() => setIsOpen(true)}
          className="bg-primary text-background-dark size-14 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 active:scale-95 transition-all animate-bounce-slow"
        >
          <span className="material-symbols-outlined text-3xl">auto_awesome</span>
        </button>
      )}
    </div>
  );
};

export default AIChatbot;
