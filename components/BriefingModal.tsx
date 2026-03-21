'use client';

import React from 'react';
import { useGameStore } from '@/store/gameStore';
import { motion, AnimatePresence } from 'framer-motion';
import { X, FileText } from 'lucide-react';

export default function BriefingModal() {
  const { caseData, showBriefing, setShowBriefing } = useGameStore();

  if (!caseData) return null;

  return (
    <AnimatePresence>
      {showBriefing && (
        <div className="fixed inset-0 bg-black/80 z-[70] flex items-center justify-center p-4 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="paper-card text-ink-black w-full max-w-3xl relative shadow-[0_10px_40px_rgba(0,0,0,0.6)] border-2 border-ink-black/20 flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="bg-paper-dark/80 text-ink-black p-5 flex justify-between items-center border-b-2 border-ink-black/20">
              <div className="flex items-center gap-3">
                <FileText size={20} className="text-ink-red" />
                <h2 className="font-typewriter text-lg font-bold tracking-[0.2em] uppercase text-ink-black drop-shadow-sm">
                  Briefing Inicial do Caso
                </h2>
              </div>
              <button 
                onClick={() => setShowBriefing(false)} 
                className="p-1 hover:text-ink-red transition-colors bg-white/20 rounded-full border border-ink-black/20 hover:border-ink-red"
              >
                <X size={20} />
              </button>
            </div>

            {/* Content */}
            <div className="p-8 overflow-y-auto custom-scrollbar flex-1 bg-transparent font-typewriter space-y-6 relative">
              <div className="absolute top-8 right-8 wax-seal w-12 h-12 flex items-center justify-center opacity-80" style={{ transform: 'rotate(-15deg)' }}>
                  <span className="font-sans font-bold text-[#F4E4C1] text-[10px]">OFICIAL</span>
              </div>

              <div className="border-l-4 border-ink-red pl-4">
                <p className="text-xs text-ink-faded uppercase font-sans tracking-widest font-bold mb-1">Vítima Identificada</p>
                <p className="text-lg text-ink-black font-bold">{caseData.vitima.nome}, {caseData.vitima.idade} anos</p>
                <p className="text-sm text-ink-faded mt-1">{caseData.vitima.descricao}</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/40 p-4 border border-ink-black/20 shadow-inner">
                  <p className="text-[10px] text-ink-faded uppercase font-sans tracking-widest font-bold mb-1 line-clamp-1">Local do Crime</p>
                  <p className="text-sm text-ink-black font-bold truncate" title={caseData.vitima.local_do_crime}>{caseData.vitima.local_do_crime}</p>
                </div>
                <div className="bg-white/40 p-4 border border-ink-black/20 shadow-inner">
                  <p className="text-[10px] text-ink-faded uppercase font-sans tracking-widest font-bold mb-1 line-clamp-1">Causa da Morte Estimada</p>
                  <p className="text-sm text-ink-red font-bold truncate" title={caseData.vitima.causa_da_morte}>{caseData.vitima.causa_da_morte}</p>
                </div>
              </div>

              <div>
                <p className="text-xs text-ink-faded uppercase font-sans tracking-widest font-bold mb-2 border-b-2 border-ink-black/10 pb-2">Relatório da Cena</p>
                <p className="text-sm leading-relaxed text-ink-black font-bold whitespace-pre-wrap">
                  {caseData.vitima.historia_background || "Nenhum relatório detalhado foi fornecido pela inteligência pericial. Inicie a dedução pelos nós visuais."}
                </p>
              </div>
            </div>
            
            <div className="p-4 bg-paper-dark border-t border-ink-black/20">
                <button 
                  onClick={() => setShowBriefing(false)}
                  className="w-full bg-wood hover:bg-wood-dark text-paper border border-wood-light py-3 font-sans font-bold text-sm tracking-widest uppercase transition-all shadow-md group"
                >
                  Confirmar Leitura e Iniciar
                </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
