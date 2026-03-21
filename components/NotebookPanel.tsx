'use client';

import React, { useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import { motion, AnimatePresence } from 'framer-motion';
import { TerminalSquare, ChevronLeft } from 'lucide-react';

export default function NotebookPanel() {
  const { notes, updateNotes } = useGameStore();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed left-0 top-1/2 -translate-y-1/2 bg-[#FDFDB1] text-ink-black p-2 rounded-r-md hover:bg-[#E5E598] transition-all shadow-[2px_0_10px_rgba(0,0,0,0.3)] border-y border-r border-[#D5D588] z-40 hidden md:flex flex-col items-center gap-2 group"
      >
        <TerminalSquare size={20} className="group-hover:text-ink-red transition-colors" />
        <span className="font-typewriter font-bold text-xs uppercase tracking-widest rotate-180" style={{ writingMode: 'vertical-rl' }}>Anotações</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed left-0 top-0 bottom-0 w-80 bg-[#FDFDB1] border-r-2 border-l-[30px] border-[#D5D588] border-l-ink-red/20 shadow-[5px_0_30px_rgba(0,0,0,0.5)] z-[70] flex flex-col"
          >
            <div className="bg-[#E5E598] text-ink-black p-4 flex justify-between items-center border-b border-[#D5D588]">
              <div className="flex items-center gap-3">
                <TerminalSquare size={18} className="text-ink-red" />
                <h2 className="font-typewriter text-sm font-bold tracking-widest uppercase">Bloco Legal</h2>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:text-ink-red transition-colors p-1">
                <ChevronLeft size={20} />
              </button>
            </div>

            <div className="flex-1 p-5 pt-8 relative">
               <textarea 
                 value={notes}
                 onChange={(e) => updateNotes(e.target.value)}
                 className="w-full h-full bg-transparent resize-none outline-none font-handwritten text-xl leading-relaxed text-ink-black placeholder-ink-black/40 custom-scrollbar"
                 placeholder="Faça anotações aqui..."
                 spellCheck="false"
               />
               <div className="absolute top-0 left-0 right-0 bottom-0 pointer-events-none opacity-20" 
                    style={{ backgroundImage: 'repeating-linear-gradient(transparent, transparent 31px, #111111 31px, #111111 32px)', backgroundPositionY: '2rem' }} 
               />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
