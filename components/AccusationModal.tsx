'use client';

import React, { useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Gavel } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function AccusationModal({ isOpen, onClose }: Props) {
  const { caseData, makeAccusation } = useGameStore();
  const [selectedSuspect, setSelectedSuspect] = useState('');
  const [motive, setMotive] = useState('');
  const [showConfirm, setShowConfirm] = useState(false);

  if (!caseData || !isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSuspect || !motive) return;
    setShowConfirm(true);
  };

  const handleFinalConfirm = () => {
    makeAccusation(selectedSuspect, motive);
    setShowConfirm(false);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/80 z-[100] flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="paper-card text-ink-black p-8 w-full max-w-2xl relative shadow-[0_10px_40px_rgba(0,0,0,0.6)] border-2 border-ink-red/50"
        >
          {showConfirm ? (
            <div className="text-center space-y-6 py-4">
               <div className="w-16 h-16 wax-seal text-paper flex items-center justify-center mx-auto">
                 <Gavel size={28} className="drop-shadow-md" />
               </div>
               <h2 className="text-2xl font-typewriter tracking-[0.2em] font-bold uppercase text-ink-red">Último Aviso</h2>
               <p className="font-typewriter text-ink-black font-bold text-lg">Atenção, detetive! Você tem certeza? Esta acusação finalizará o caso permanentemente!</p>
               <div className="flex gap-4 justify-center mt-8">
                  <button 
                    onClick={() => setShowConfirm(false)} 
                    className="px-6 py-3 border-2 border-ink-black/40 hover:bg-black/5 text-ink-black font-sans uppercase font-bold text-xs tracking-widest transition-colors flex-1"
                  >
                    Revisar
                  </button>
                  <button 
                    onClick={handleFinalConfirm} 
                    className="px-6 py-3 bg-ink-red hover:bg-red-900 border border-red-500 text-paper font-sans uppercase font-bold text-xs tracking-widest transition-colors shadow-md flex-1"
                  >
                    Confirmar Acusação
                  </button>
               </div>
            </div>
          ) : (
            <>
              <button onClick={onClose} className="absolute top-4 right-4 text-ink-faded hover:text-ink-red transition-colors">
                <X size={24} />
              </button>

              <h2 className="text-xl md:text-2xl font-typewriter tracking-widest font-bold uppercase mb-6 flex items-center gap-3 border-b-2 border-ink-black/20 pb-4 text-ink-black">
                <Gavel size={28} className="text-ink-red" /> Relatório Formal de Acusação
              </h2>

              <form onSubmit={handleSubmit} className="space-y-6 font-sans">
                <div>
                  <label className="block font-bold mb-2 uppercase text-xs tracking-widest text-ink-faded">Acuso Formalmente:</label>
                  <select 
                    value={selectedSuspect}
                    onChange={(e) => setSelectedSuspect(e.target.value)}
                    className="w-full p-3 border-2 border-ink-black/20 bg-white/50 text-ink-black focus:outline-none focus:border-ink-red transition-colors text-sm uppercase tracking-wider font-bold shadow-inner"
                    required
                  >
                    <option value="" disabled>Selecione um alvo...</option>
                    {caseData.suspeitos.map(s => (
                      <option key={s.id} value={s.id}>{s.nome}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block font-bold mb-2 uppercase text-xs tracking-widest text-ink-faded">Motivação para o crime:</label>
                  <textarea 
                    value={motive}
                    onChange={(e) => setMotive(e.target.value)}
                    className="w-full p-4 h-32 border-2 border-ink-black/20 bg-white/50 text-ink-black font-handwritten text-xl leading-relaxed resize-none focus:outline-none focus:border-ink-red custom-scrollbar placeholder-ink-black/30 shadow-inner"
                    placeholder="[ Insira sua dedução e provas conectadas... ]"
                    required
                  />
                </div>

                <button 
                  type="submit"
                  disabled={!selectedSuspect || !motive.trim()}
                  className="w-full bg-ink-red hover:bg-red-900 text-paper py-4 font-sans font-bold text-sm uppercase tracking-[0.2em] transition-all shadow-[2px_4px_10px_rgba(139,0,0,0.4)] disabled:opacity-50 disabled:cursor-not-allowed group border border-red-500"
                >
                  <span className="relative z-10">Executar Mandado de Prisão</span>
                </button>
              </form>
            </>
          )}

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
