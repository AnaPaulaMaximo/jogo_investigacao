import React, { useState } from 'react';
import Xarrow from 'react-xarrows';
import { useGameStore } from '@/store/gameStore';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2 } from 'lucide-react';

export default function ConnectionLayer() {
  const { connections, removeConnection } = useGameStore();
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);

  const handleDelete = () => {
    if (confirmDelete) {
      removeConnection(confirmDelete);
      setConfirmDelete(null);
    }
  };

  return (
    <>
      <div className="absolute inset-0 pointer-events-none z-0">
        {connections.map((conn) => (
          <Xarrow
            key={conn.id}
            start={conn.fromId}
            end={conn.toId}
            color="#8B0000"
            strokeWidth={3}
            path="straight"
            showHead={false}
            startAnchor="top"
            endAnchor="top"
            passProps={{
              style: { filter: "drop-shadow(2px 4px 5px rgba(0, 0, 0, 0.6))" },
              className: "opacity-90 transition-all duration-300 pointer-events-auto cursor-pointer hover:stroke-[5px] hover:stroke-[#B22222]",
              onClick: () => {
                setConfirmDelete(conn.id);
              }
            }}
          />
        ))}
      </div>

      <AnimatePresence>
        {confirmDelete && (
          <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center pointer-events-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="bg-slate-900 border border-slate-700/80 p-8 rounded-lg shadow-[0_0_50px_rgba(239,68,68,0.2)] max-w-sm w-full flex flex-col gap-5 text-center glass-panel"
            >
               <div className="w-16 h-16 bg-red-950/50 text-accent-red rounded-full flex items-center justify-center mx-auto border border-red-500/30">
                 <Trash2 size={28} className="drop-shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
               </div>
               <div>
                 <h3 className="text-white font-sans font-bold tracking-widest uppercase mb-2">Remover Ligação</h3>
                 <p className="text-slate-400 font-typewriter text-xs">Tem certeza que deseja apagar essa conexão do quadro de investigação?</p>
               </div>
               <div className="flex gap-3 justify-center mt-4">
                 <button 
                   onClick={() => setConfirmDelete(null)}
                   className="px-4 py-3 border border-slate-600 hover:bg-slate-800 text-slate-300 rounded text-xs font-bold uppercase tracking-widest transition-colors flex-1"
                 >
                   Cancelar
                 </button>
                 <button 
                   onClick={handleDelete}
                   className="px-4 py-3 bg-red-900/40 hover:bg-red-800 border border-red-500/50 hover:border-accent-red text-white rounded text-xs font-bold uppercase tracking-widest transition-colors flex-1"
                 >
                   Remover
                 </button>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
