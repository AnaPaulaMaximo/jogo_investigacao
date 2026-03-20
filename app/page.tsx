'use client';

import React, { useState, useEffect } from 'react';
import { useGameStore } from '@/store/gameStore';
import InvestigationBoard from '@/components/InvestigationBoard';
import StartScreen from '@/components/StartScreen';
import NotebookPanel from '@/components/NotebookPanel';
import AccusationModal from '@/components/AccusationModal';
import ResultModal from '@/components/ResultModal';
import { Gavel } from 'lucide-react';

export default function Home() {
  const { status } = useGameStore();
  const [isAccusing, setIsAccusing] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  // Evita hidration mismatches com o zustand persist
  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <main className="w-screen h-screen overflow-hidden bg-corkboard-pattern relative text-foreground">
      {status === 'idle' || status === 'generating' ? (
        <StartScreen />
      ) : null}

      {status === 'playing' && (
        <>
           {/* Permite navegação na área gigante do quadro */}
          <div className="w-full h-full overflow-auto custom-scrollbar relative">
            <InvestigationBoard />
          </div>
          
          <NotebookPanel />
          
          <button 
            onClick={() => setIsAccusing(true)}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 bg-red-800 hover:bg-red-900 text-white px-8 py-3 rounded-md font-typewriter text-xl tracking-widest uppercase shadow-[0_4px_14px_rgba(0,0,0,0.5)] flex items-center gap-3 border-2 border-red-950 transition-transform hover:scale-105"
          >
            <Gavel size={24} />
            Efetuar Acusação
          </button>
        </>
      )}

      {status === 'finished' && <ResultModal />}
      
      <AccusationModal 
        isOpen={isAccusing} 
        onClose={() => setIsAccusing(false)} 
      />
    </main>
  );
}
