import React from 'react';
import Xarrow from 'react-xarrows';
import { useGameStore } from '@/store/gameStore';

export default function ConnectionLayer() {
  const { connections } = useGameStore();

  return (
    <div className="absolute inset-0 pointer-events-none z-0">
      {connections.map((conn) => (
        <Xarrow
          key={conn.id}
          start={conn.fromId}
          end={conn.toId}
          color="#b30000"
          strokeWidth={3}
          path="straight" // Linhas retas imitando a linha esticada
          showHead={false} // Quadro de investigação normalmente só usa uma linha normal
          startAnchor="top"
          endAnchor="top"
          passProps={{
            style: { filter: "drop-shadow(1px 2px 2px rgba(0,0,0,0.4))" },
            className: "opacity-80 transition-all duration-300 pointer-events-auto cursor-pointer hover:stroke-[5px] hover:stroke-red-500",
            onClick: () => {
              // Permitir clicar na linha para remover?
              if (window.confirm("Remover esta ligação?")) {
                 useGameStore.getState().removeConnection(conn.id);
              }
            }
          }}
        />
      ))}
    </div>
  );
}
