'use client';

import React, { useState, useEffect } from 'react';
import { useGameStore } from '@/store/gameStore';
import { Loader2, Search, Type, Hourglass } from 'lucide-react';
import { motion } from 'framer-motion';

export default function StartScreen() {
  const { status, setStatus, setCaseData } = useGameStore();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const generateCase = async () => {
    if (isLoading) return;
    setIsLoading(true);
    setError('');
    setStatus('generating');

    try {
      const res = await fetch('/api/generate-case', { method: 'POST' });
      const data = await res.json();
      
      if (!res.ok) {
        throw new Error(data.error || 'Erro ao gerar caso');
      }

      setCaseData(data);
    } catch (err: any) {
      setError(err.message || 'Falha na conexão com o sistema central.');
      setStatus('idle');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (status === 'idle') {
      generateCase();
    }
  }, []);

  return (
    <div className="fixed inset-0 bg-wood-dark flex items-center justify-center z-50">
      <div className="absolute inset-0 bg-wood-texture opacity-100 pointer-events-none" />
      <div className="absolute inset-0 bg-vintage-wallpaper opacity-30 pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="paper-card p-10 relative max-w-lg w-full text-center z-10 mx-4"
      >
        <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 wax-seal flex items-center justify-center">
           <Search className="text-paper drop-shadow-sm w-8 h-8" />
        </div>

        <div className="mt-8 mb-6 border-b-2 border-ink-faded/20 pb-6 relative">
          <h1 className="text-3xl font-typewriter font-bold text-ink-black mb-2 uppercase tracking-[0.1em] vintage-glow px-2">
            ARQUIVO CONFIDENCIAL
          </h1>
          <h2 className="text-xs font-sans font-bold text-ink-red tracking-widest uppercase mt-4">
            Departamento de Investigação
          </h2>
        </div>

        <div className="bg-paper-dark border border-ink-faded/30 p-5 mb-8 text-left font-typewriter text-ink-faded text-sm h-36 overflow-hidden shadow-inner">
          <div className="flex items-center gap-2 font-bold text-ink-black border-b border-ink-black/20 pb-2 mb-3">
            <Type size={16} />
            <span>TELEGRAMA...</span>
          </div>
          <p className="leading-relaxed text-ink-black/80">
            * Contatando detetive local...<br/>
            * Recolhendo depoimentos e cena do crime...<br/>
            * Preparando quadro de anotações...
          </p>
        </div>

        {error && (
          <div className="bg-ink-red/10 text-ink-red p-4 mb-6 font-typewriter text-xs border border-ink-red/30 flex flex-col items-start gap-3 text-left">
            <span><strong>[FALHA POSTAL]</strong> {error}</span>
            <button 
              onClick={generateCase}
              className="px-4 py-2 bg-ink-red hover:bg-red-900 text-paper transition-colors uppercase tracking-wider font-bold w-full"
            >
              Solicitar Novamente
            </button>
          </div>
        )}

        {(!error || isLoading) && (
          <div className="w-full bg-paper border border-ink-black/30 p-4 font-typewriter font-bold tracking-widest uppercase flex items-center justify-center gap-3 relative shadow-inner text-ink-black">
             <Hourglass className="animate-spin text-ink-red" size={20} />
             <span className="text-sm">Reunindo Evidências...</span>
          </div>
        )}
      </motion.div>
    </div>
  );
}
