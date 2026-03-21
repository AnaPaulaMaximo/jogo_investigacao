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
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className={`glass-panel p-10 max-w-2xl w-full text-center relative border ${isSuccess ? 'border-emerald-500/50 shadow-[0_0_50px_rgba(16,185,129,0.3)]' : 'border-red-500/50 shadow-[0_0_50px_rgba(239,68,68,0.3)]'} rounded-xl z-10`}
      >
        <div className="flex justify-center mb-6 relative">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
             {isSuccess 
               ? <div className="w-24 h-24 bg-emerald-500/20 rounded-full blur-xl animate-pulse" />
               : <div className="w-24 h-24 bg-red-500/20 rounded-full blur-xl animate-pulse" />
             }
          </div>
          {isSuccess ? (
             <CheckCircle size={64} className="text-emerald-400 relative z-10" />
          ) : (
             <XCircle size={64} className="text-accent-red relative z-10" />
          )}
        </div>

        <h1 className={`text-3xl font-sans tracking-[0.2em] font-black uppercase mb-4 ${isSuccess ? 'text-emerald-400' : 'text-accent-red'}`}>
          {isSuccess ? "Caso Encerrado" : "Caso Arquivado"}
        </h1>

        <div className="my-8 text-left bg-slate-900/80 p-6 font-typewriter text-[13px] leading-relaxed text-slate-300 border border-slate-700 rounded whitespace-pre-wrap relative overflow-hidden">
          <div className={`absolute top-0 left-0 bottom-0 w-1 ${isSuccess ? 'bg-emerald-500' : 'bg-accent-red'}`} />
          {accusationResult.message}
        </div>

        <button 
          onClick={resetGame}
          className="bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 hover:border-slate-500 px-8 py-4 rounded font-sans text-xs font-bold tracking-[0.2em] uppercase flex items-center justify-center gap-3 w-full transition-all shadow-md group"
        >
          <RotateCcw size={18} className="group-hover:-rotate-180 transition-transform duration-500 relative z-10" />
          <span className="relative z-10">Iniciar Nova Investigação</span>
        </button>
      </motion.div>
    </div>
  );
}
