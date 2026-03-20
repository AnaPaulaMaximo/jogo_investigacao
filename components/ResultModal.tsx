'use client';

import React from 'react';
import { useGameStore } from '@/store/gameStore';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, RotateCcw } from 'lucide-react';

export default function ResultModal() {
  const { accusationResult, resetGame } = useGameStore();

  if (!accusationResult) return null;

  const isSuccess = accusationResult.success;

  return (
    <div className="fixed inset-0 bg-black/90 z-[60] flex items-center justify-center p-4 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className={`bg-white p-8 max-w-2xl w-full text-center relative border-8 ${isSuccess ? 'border-green-600' : 'border-red-700'} shadow-[0_0_50px_rgba(0,0,0,0.5)] transform -rotate-1`}
      >
        <div className="flex justify-center mb-6">
          {isSuccess ? (
             <CheckCircle size={80} className="text-green-600" />
          ) : (
             <XCircle size={80} className="text-red-700" />
          )}
        </div>

        <h1 className={`text-5xl font-typewriter font-bold uppercase mb-4 ${isSuccess ? 'text-green-700' : 'text-red-800'}`}>
          {isSuccess ? "Caso Encerrado" : "Caso Arquivado"}
        </h1>

        <div className="my-8 text-left bg-gray-100 p-6 font-typewriter text-lg leading-relaxed text-gray-800 border-l-4 border-gray-400 whitespace-pre-wrap">
          {accusationResult.message}
        </div>

        <button 
          onClick={resetGame}
          className="bg-slate-900 hover:bg-black text-white px-8 py-4 font-sans text-lg font-bold uppercase flex items-center justify-center gap-3 w-full transition-colors shadow-lg"
        >
          <RotateCcw size={24} />
          Investigar Novo Caso
        </button>
      </motion.div>
    </div>
  );
}
