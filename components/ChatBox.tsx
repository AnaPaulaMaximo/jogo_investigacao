'use client';

import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useDragControls } from 'framer-motion';
import { Suspect, useGameStore } from '@/store/gameStore';
import { X, Send, Loader2, Terminal } from 'lucide-react';

interface Props {
  suspect: Suspect;
  onClose: () => void;
}

export default function ChatBox({ suspect, onClose }: Props) {
  const { chatHistory, addChatMessage, caseData } = useGameStore();
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const dragControls = useDragControls();
  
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
        dragControls={dragControls}
        dragListener={false}
        dragMomentum={false}
        className="fixed bottom-10 right-10 w-96 max-w-[90vw] h-[500px] border border-ink-black/20 shadow-[0_10px_40px_rgba(0,0,0,0.5)] bg-paper flex flex-col z-[70] overflow-hidden vintage-glow"
      >
        <div 
          onPointerDown={(e) => dragControls.start(e, { snapToCursor: false })}
          style={{ touchAction: "none" }}
          className="bg-paper-dark text-ink-black p-3 flex justify-between items-center cursor-grab active:cursor-grabbing shrink-0 border-b border-ink-black/20"
        >
          <div className="flex items-center gap-2">
            <Terminal size={16} className="text-ink-red" />
            <div>
              <h3 className="font-bold font-typewriter tracking-wide uppercase text-[13px]">{suspect.nome}</h3>
              <p className="text-[10px] text-ink-red tracking-widest uppercase opacity-90 font-bold">{suspect.ocupacao}</p>
            </div>
          </div>
          <button 
            onClick={onClose} 
            onPointerDown={(e) => e.stopPropagation()}
            style={{ touchAction: "auto" }}
            className="p-2 hover:text-ink-red transition-colors relative z-10 hover:bg-black/5 rounded-full cursor-pointer"
          >
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 font-typewriter custom-scrollbar relative">
          <div className="absolute top-0 left-0 right-0 bottom-0 pointer-events-none opacity-5" 
               style={{ backgroundImage: 'repeating-linear-gradient(transparent, transparent 1px, #000 1px, #000 2px)', backgroundSize: '100% 4px' }} 
          />

          {history.length === 0 && (
            <div className="text-center text-xs text-ink-black mt-10 border border-ink-black/20 p-4 bg-white/40 shadow-inner relative z-10 w-full max-w-xs mx-auto transform -rotate-1">
              <span className="text-ink-red font-bold block mb-2 uppercase">Transcrição Oficial Iniciada</span>
              Faça perguntas sobre sua relação com a vítima, seus objetivos e principalmente sobre o seu álibi: <br/><br/>
              <span className="text-ink-faded italic block border-l-2 border-ink-red/50 pl-2">"{suspect.alibi}"</span>
            </div>
          )}
          
          {history.map((msg, idx) => (
            <div key={idx} className={`flex relative z-10 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`p-3 max-w-[85%] text-[11px] leading-relaxed shadow-sm ${
                msg.role === 'user' 
                  ? 'bg-black/5 text-ink-black font-bold border border-ink-black/20 rounded font-sans' 
                  : 'bg-transparent text-ink-black italic border-l-4 border-l-ink-red rounded-none pl-3'
              }`}>
                {msg.role === 'user' ? `Q: ${msg.content}` : `R: ${msg.content}`}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start relative z-10">
              <div className="p-3 bg-transparent text-ink-red italic border-l-4 border-l-ink-red pl-3 flex items-center justify-center">
                <Loader2 size={16} className="animate-spin mr-2" /> (Datilografando...)
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <form onSubmit={handleSend} className="p-3 bg-paper-dark border-t border-ink-black/30 flex gap-2 shrink-0">
          <input 
            type="text" 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="[ Digite sua pergunta ]"
            className="flex-1 px-3 py-2 border border-ink-black/30 shadow-inner bg-white/50 text-ink-black focus:outline-none focus:border-ink-red font-typewriter text-xs placeholder-ink-black/50"
            disabled={isLoading}
          />
          <button 
            type="submit" 
            className="bg-wood text-paper border border-wood-light p-2 hover:bg-wood-dark transition-colors disabled:opacity-50 shadow-md"
            disabled={isLoading || !input.trim()}
          >
            <Send size={18} />
          </button>
        </form>
      </motion.div>
    </AnimatePresence>
  );
}
