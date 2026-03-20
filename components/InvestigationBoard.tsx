'use client';

import React, { useState } from 'react';
import { useGameStore, Suspect } from '@/store/gameStore';
import SuspectCard from './SuspectCard';
import ClueCard from './ClueCard';
import ConnectionLayer from './ConnectionLayer';
import { Xwrapper } from 'react-xarrows';
import ChatBox from './ChatBox';

export default function InvestigationBoard() {
  const { caseData, addConnection } = useGameStore();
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
    <div 
      className="relative w-[150vw] h-[150vh] bg-corkboard-pattern overflow-hidden p-8 shadow-inner cursor-default"
      onPointerDown={handleBoardClick}
    >
      {/* Instruções silenciosas no fundo */}
      <h1 className="absolute top-8 left-8 text-4xl font-typewriter text-cork-dark opacity-30 select-none">
        CASO: {caseData.titulo.toUpperCase()}
      </h1>
      
      <p className="absolute top-20 left-8 max-w-lg text-lg font-handwritten text-cork-dark opacity-40 select-none">
        Arraste notas e suspeitos para organizá-los. Clique nos alfinetes para criar conexões de lógica. Interrogue os suspeitos para descobrir furos.
      </p>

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

      {/* Chat flutuante aberto */}
      {activeInterrogation && (
          <ChatBox 
             suspect={activeInterrogation} 
             onClose={() => setActiveInterrogation(null)} 
          />
      )}
    </div>
  );
}
