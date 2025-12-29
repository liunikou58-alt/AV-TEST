
import React, { useState, useRef, useEffect } from 'react';
import { gemini } from '../services/geminiService';
import { Send, Bot, User, Sparkles, AlertCircle, RefreshCcw } from 'lucide-react';
import { ChatMessage } from '../types';

const GeminiQA: React.FC = () => {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg: ChatMessage = { role: 'user', text: input };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsLoading(true);

    try {
      const response = await gemini.askTechnicalQuestion(input);
      const botMsg: ChatMessage = { role: 'model', text: response || '抱歉，我無法處理這個請求。' };
      setMessages(prev => [...prev, botMsg]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'model', text: '發生了一些錯誤，請確認 API Key 是否設定正確。' }]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearChat = () => {
    setMessages([]);
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h2 className="text-3xl font-bold flex items-center gap-3">
            <Sparkles className="text-blue-500" />
            AI 技術問答助理
          </h2>
          <p className="text-slate-400">獲取專業、精準的 AV 系統架構與排除故障建議</p>
        </div>
        <button 
          onClick={clearChat}
          className="flex items-center gap-2 px-4 py-2 text-slate-400 hover:text-white bg-slate-800 rounded-lg text-sm transition-all"
        >
          <RefreshCcw size={16} /> 重置對話
        </button>
      </div>

      <div className="bg-slate-900/50 rounded-3xl border border-slate-800 flex flex-col h-[600px] overflow-hidden shadow-2xl">
        {/* Messages area */}
        <div ref={scrollRef} className="flex-grow overflow-y-auto p-6 space-y-6">
          {messages.length === 0 && (
            <div className="h-full flex flex-col items-center justify-center text-center opacity-60 px-4">
              <div className="w-16 h-16 bg-blue-600/20 text-blue-500 rounded-2xl flex items-center justify-center mb-6">
                <Bot size={32} />
              </div>
              <h3 className="text-xl font-bold mb-2">你好！我是您的 AV 技術專家</h3>
              <p className="max-w-md text-slate-400">
                您可以問我任何問題，例如：<br />
                "如何設定 Shure MXA920 的控制邏輯？"<br />
                "Crestron NVX 網路交換器最佳設定是什麼？"
              </p>
            </div>
          )}
          
          {messages.map((msg, i) => (
            <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-in slide-in-from-bottom-2`}>
              <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${
                  msg.role === 'user' ? 'bg-indigo-600 text-white' : 'bg-blue-600 text-white'
                }`}>
                  {msg.role === 'user' ? <User size={18} /> : <Bot size={18} />}
                </div>
                <div className={`p-4 rounded-2xl text-sm leading-relaxed ${
                  msg.role === 'user' 
                    ? 'bg-blue-600 text-white rounded-tr-none' 
                    : 'bg-slate-800 text-slate-100 border border-slate-700 rounded-tl-none whitespace-pre-wrap'
                }`}>
                  {msg.text}
                </div>
              </div>
            </div>
          ))}

          {isLoading && (
            <div className="flex justify-start animate-pulse">
              <div className="flex gap-3 max-w-[85%]">
                <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
                  <Bot size={18} className="text-white" />
                </div>
                <div className="p-4 rounded-2xl bg-slate-800 text-slate-400 text-sm italic">
                  正在思考技術細節...
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Input area */}
        <div className="p-4 bg-slate-900 border-t border-slate-800">
          <div className="flex gap-4">
            <input 
              type="text"
              placeholder="輸入您的技術問題..."
              className="flex-grow bg-slate-800 border border-slate-700 rounded-2xl px-6 py-4 outline-none focus:ring-2 focus:ring-blue-500 text-white placeholder:text-slate-500 transition-all"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            />
            <button 
              onClick={handleSend}
              disabled={isLoading || !input.trim()}
              className="px-6 py-4 bg-blue-600 hover:bg-blue-500 text-white rounded-2xl font-bold shadow-lg shadow-blue-900/40 transition-all active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send size={24} />
            </button>
          </div>
          <div className="mt-2 flex items-center gap-2 text-[10px] text-slate-500 uppercase tracking-widest font-bold px-2">
            <AlertCircle size={12} /> Powered by Gemini-3 Flash (Experimental)
          </div>
        </div>
      </div>
    </div>
  );
};

export default GeminiQA;
