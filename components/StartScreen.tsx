'use client';

import React, { useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import { Loader2, Search } from 'lucide-react';
import { motion } from 'framer-motion';

export default function StartScreen() {
  const { setStatus, setCaseData } = useGameStore();
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const generateCase = async () => {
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
      setError(err.message || 'Falha na conexão com o Gemini API.');
      setStatus('idle');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-corkboard-pattern bg-cover bg-center flex items-center justify-center z-50">
      <div className="absolute inset-0 bg-black/60 pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-paper p-10 rounded-sm shadow-2xl relative max-w-lg w-full text-center border-2 border-gray-300 transform -rotate-1"
      >
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-8 bg-black/10 flex justify-center pt-1 shadow-sm">
           <div className="w-16 h-3 bg-red-800 opacity-60 rounded-full" />
        </div>

        <h1 className="text-5xl font-typewriter font-bold text-gray-900 mb-2 uppercase tracking-tighter">
          Arquivo Confidencial
        </h1>
        <h2 className="text-xl font-handwritten text-accent-red mb-8">
          Departamento de Homicídios
        </h2>

        <p className="text-gray-700 font-sans mb-8">
          Você foi designado para um novo caso. A inteligência artificial irá gerar um cenário de assassinato completamente único agora.
        </p>

        {error && (
          <div className="bg-red-100 text-red-800 p-3 mb-6 font-sans text-sm border-l-4 border-red-600">
            {error}
          </div>
        )}

        <button 
          onClick={generateCase}
          disabled={isLoading}
          className="bg-cork-dark hover:bg-black text-white px-8 py-4 font-typewriter text-lg tracking-widest uppercase flex items-center justify-center gap-3 w-full transition-colors border-2 border-transparent focus:border-white shadow-lg disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <Loader2 className="animate-spin" size={24} />
              Gerando Arquivo...
            </>
          ) : (
             <>
              <Search size={24} />
              Abrir Novo Caso
            </>
          )}
        </button>
      </motion.div>
    </div>
  );
}
