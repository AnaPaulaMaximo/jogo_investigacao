'use client';

import React, { useState } from 'react';
import { useGameStore, Suspect } from '@/store/gameStore';
import SuspectCard from './SuspectCard';
import ClueCard from './ClueCard';
import ConnectionLayer from './ConnectionLayer';
import { Xwrapper } from 'react-xarrows';
import ChatBox from './ChatBox';
import BriefingModal from './BriefingModal';
import { FileText } from 'lucide-react';

export default function InvestigationBoard() {
  const { caseData, addConnection, setShowBriefing } = useGameStore();
  const [connectingFrom, setConnectingFrom] = useState<string | null>(null);
  const [activeInterrogation, setActiveInterrogation] = useState<Suspect | null>(null);

  const handlePinClick = (id: string) => {
    if (connectingFrom === null) {
      setConnectingFrom(id);
    } else {
      if (connectingFrom !== id) {
        addConnection(connectingFrom, id);
      }
      setConnectingFrom(null);
    }
  };

  const handleBoardClick = () => {
    // Cancela a seleção de conexão se clicar no fundo
    if (connectingFrom) setConnectingFrom(null);
  };

  if (!caseData) return null;

  return (
    <>
      {/* Header Fixo */}
      <div className="fixed top-0 left-0 right-0 z-[60] bg-wood backdrop-blur-md border-b-[8px] border-wood-dark p-4 md:p-6 flex flex-col md:flex-row justify-between items-center pointer-events-auto shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
        <div>
          <h1 className="text-xl md:text-3xl font-sans font-black text-paper tracking-[0.2em] uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
            ARQUIVO: <span className="text-brass-light">{caseData.titulo}</span>
          </h1>
          <p className="font-typewriter font-bold text-[10px] md:text-xs text-paper/70 mt-2 md:mt-0">
            &gt; Fixe os painéis | &gt; Conecte os nós de lã | &gt; Interrogue os alvos
          </p>
        </div>
        <button 
           onClick={() => setShowBriefing(true)}
           className="mt-4 md:mt-0 flex items-center gap-2 bg-paper text-ink-black hover:bg-paper-dark border-2 border-ink-black/20 px-4 py-2 rounded-sm font-sans font-bold text-[10px] uppercase tracking-widest transition-all shadow-md group"
        >
           <FileText size={16} className="text-ink-red group-hover:scale-110 transition-transform" /> Ver Briefing Inicial
        </button>
      </div>

      <div 
        className="relative w-[300vw] h-[300vh] min-w-[3000px] min-h-[3000px] cork-bg overflow-hidden p-8 pt-32 cursor-default"
        onPointerDown={handleBoardClick}
      >
        {/* Background gradients */}
        <div className="absolute inset-0 bg-black/40 pointer-events-none z-0 shadow-[inset_0_0_200px_rgba(0,0,0,0.9)]" />

      <Xwrapper>
        {caseData.suspeitos.map(suspect => (
          <SuspectCard 
            key={suspect.id} 
            suspect={suspect} 
            isConnecting={connectingFrom === suspect.id}
            onPinClick={() => handlePinClick(suspect.id)}
            onChatClick={() => setActiveInterrogation(suspect)}
          />
        ))}

        {caseData.pistas.map(clue => (
          <ClueCard 
            key={clue.id} 
            clue={clue} 
            isConnecting={connectingFrom === clue.id}
            onPinClick={() => handlePinClick(clue.id)}
          />
        ))}
        
        <ConnectionLayer />
      </Xwrapper>

      {/* Modais */}
      {activeInterrogation && (
          <ChatBox 
             suspect={activeInterrogation} 
             onClose={() => setActiveInterrogation(null)} 
          />
      )}
      <BriefingModal />
    </div>
    </>
  );
}
