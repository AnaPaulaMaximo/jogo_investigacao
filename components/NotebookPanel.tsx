'use client';

import React, { useState } from 'react';
import { useGameStore } from '@/store/gameStore';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, X, ChevronRight, ChevronLeft } from 'lucide-react';

export default function NotebookPanel() {
  const { notes, updateNotes } = useGameStore();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed left-0 top-1/2 -translate-y-1/2 bg-yellow-600 text-white p-2 rounded-r-md hover:bg-yellow-700 transition-all shadow-xl z-40 hidden md:flex flex-col items-center gap-2 border-y-2 border-r-2 border-yellow-800"
      >
        <BookOpen size={24} />
        <span className="font-handwritten text-lg rotate-180" style={{ writingMode: 'vertical-rl' }}>Anotações</span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed left-0 top-0 bottom-0 w-80 bg-[#f4e285] border-r-4 border-yellow-700 shadow-2xl z-50 flex flex-col"
          >
            <div className="bg-yellow-700 text-yellow-50 p-3 flex justify-between items-center bg-opacity-90">
              <div className="flex items-center gap-2">
                <BookOpen size={20} />
                <h2 className="font-handwritten text-2xl font-bold tracking-wider">Meu Bloco</h2>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:text-white p-1">
                <ChevronLeft size={24} />
              </button>
            </div>

            <div className="flex-1 p-4 relative" style={{ backgroundImage: 'linear-gradient(transparent 95%, #e1c05d 5%)', backgroundSize: '100% 2rem' }}>
               <textarea 
                 value={notes}
                 onChange={(e) => updateNotes(e.target.value)}
                 className="w-full h-full bg-transparent resize-none outline-none font-handwritten text-2xl leading-[2rem] text-gray-800"
                 placeholder="Faça suas anotações aqui... (O assassino sempre erra)"
                 spellCheck="false"
               />
            </div>
            
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
