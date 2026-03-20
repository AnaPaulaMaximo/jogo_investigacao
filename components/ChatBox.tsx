'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Suspect, useGameStore } from '@/store/gameStore';
import { X, Send, Loader2 } from 'lucide-react';

interface Props {
  suspect: Suspect;
  onClose: () => void;
}

export default function ChatBox({ suspect, onClose }: Props) {
  const { chatHistory, addChatMessage, caseData } = useGameStore();
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const history = chatHistory[suspect.id] || [];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [history]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    addChatMessage(suspect.id, { role: 'user', content: userMessage });
    setInput('');
    setIsLoading(true);

    try {
      const res = await fetch('/api/interrogate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          suspeito: suspect,
          caso: caseData,
          pergunta: userMessage,
          historico: history,
        }),
      });

      const data = await res.json();
      
      if (res.ok && data.resposta) {
        addChatMessage(suspect.id, { role: 'suspect', content: data.resposta });
      } else {
        addChatMessage(suspect.id, { role: 'suspect', content: "(Parece relutar em falar... Tente novamente)" });
      }
    } catch (error) {
      addChatMessage(suspect.id, { role: 'suspect', content: "(Falha na comunicação)" });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 50, scale: 0.95 }}
        drag
        dragMomentum={false}
        className="fixed bottom-10 right-10 w-96 max-w-[90vw] h-[500px] border border-gray-300 shadow-2xl rounded-lg bg-white flex flex-col z-50 overflow-hidden"
      >
        <div className="bg-slate-800 text-white p-3 flex justify-between items-center cursor-grab active:cursor-grabbing shrink-0">
          <div>
            <h3 className="font-bold">{suspect.nome}</h3>
            <p className="text-xs text-slate-300">{suspect.ocupacao}</p>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-slate-700 rounded-full transition-colors">
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 bg-slate-50 flex flex-col gap-3 font-sans custom-scrollbar">
          {history.length === 0 && (
            <div className="text-center text-sm text-gray-500 italic mt-10">
              Faça perguntas sobre sua relação com a vítima, seus objetivos e principalmente sobre o seu álibi: "{suspect.alibi}"
            </div>
          )}
          
          {history.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`p-3 max-w-[85%] text-sm rounded-lg shadow-sm border ${
                msg.role === 'user' 
                  ? 'bg-blue-600 text-white border-blue-700 rounded-br-none' 
                  : 'bg-white text-gray-800 border-gray-200 rounded-bl-none'
              }`}>
                {msg.content}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="p-3 max-w-[85%] rounded-lg bg-white border border-gray-200 shadow-sm flex items-center justify-center rounded-bl-none">
                <Loader2 size={16} className="animate-spin text-gray-500" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSend} className="p-3 bg-gray-100 border-t flex gap-2 shrink-0">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Pergunte algo..."
            className="flex-1 px-3 py-2 rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 font-sans text-sm"
            disabled={isLoading}
          />
          <button 
            type="submit" 
            className="bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 transition-colors disabled:opacity-50"
            disabled={isLoading || !input.trim()}
          >
            <Send size={18} />
          </button>
        </form>
      </motion.div>
    </AnimatePresence>
  );
}
