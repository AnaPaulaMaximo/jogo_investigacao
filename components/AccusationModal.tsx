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

  if (!caseData || !isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedSuspect || !motive) return;

    if (window.confirm("Atenção, detetive! Você tem certeza? Esta acusação finalizará o caso!")) {
        makeAccusation(selectedSuspect, motive);
        onClose();
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          className="bg-paper text-gray-900 p-8 w-full max-w-2xl relative shadow-2xl rounded-sm border-4 border-double border-gray-400"
        >
          <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-black">
            <X size={24} />
          </button>

          <h2 className="text-3xl font-typewriter font-bold uppercase mb-6 flex items-center gap-3 border-b-2 border-black pb-4">
            <Gavel size={32} /> Relatório de Acusação
          </h2>

          <form onSubmit={handleSubmit} className="space-y-6 font-sans">
            <div>
              <label className="block font-bold mb-2 uppercase text-sm tracking-wider">Acuso Formalmente:</label>
              <select 
                value={selectedSuspect}
                onChange={(e) => setSelectedSuspect(e.target.value)}
                className="w-full p-3 border-2 border-gray-300 bg-white focus:outline-none focus:border-red-800"
                required
              >
                <option value="" disabled>Selecione um suspeito...</option>
                {caseData.suspeitos.map(s => (
                  <option key={s.id} value={s.id}>{s.nome}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block font-bold mb-2 uppercase text-sm tracking-wider">Motivação para o crime:</label>
              <textarea 
                value={motive}
                onChange={(e) => setMotive(e.target.value)}
                className="w-full p-3 h-32 border-2 border-gray-300 bg-white font-handwritten text-2xl leading-relaxed resize-none focus:outline-none focus:border-red-800"
                placeholder="Escreva sua dedução sobre o motivo..."
                required
              />
            </div>

            <button 
              type="submit"
              disabled={!selectedSuspect || !motive.trim()}
              className="w-full bg-red-800 hover:bg-red-900 text-white font-typewriter text-xl py-4 uppercase tracking-widest transition-colors shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Assinar Mandado de Prisão
            </button>
          </form>

        </motion.div>
      </div>
    </AnimatePresence>
  );
}
