import { motion } from 'framer-motion';
import { Suspect, useGameStore } from '@/store/gameStore';
import { User, MessageCircle } from 'lucide-react';

interface Props {
  suspect: Suspect;
  isConnecting: boolean;
  onPinClick: () => void;
  onChatClick: () => void;
}

export default function SuspectCard({ suspect, isConnecting, onPinClick, onChatClick }: Props) {
  const { positions, updatePosition } = useGameStore();
  const position = positions[suspect.id] || { x: 50, y: 50 };

  return (
    <motion.div
      id={suspect.id}
      className={`absolute z-10 w-64 paper-card p-4 text-ink-black transform transition-shadow cursor-grab active:cursor-grabbing hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)] ${isConnecting ? 'ring-2 ring-offset-2 ring-ink-red ring-offset-wood vintage-glow' : ''}`}
      style={{ x: position.x, y: position.y, rotate: (suspect.id.charCodeAt(0) % 6) - 3 }}
      drag
      dragMomentum={false}
      onDragEnd={(e, info) => {
        updatePosition(suspect.id, { x: position.x + info.offset.x, y: position.y + info.offset.y });
      }}
    >
      <div className="flex justify-center -mt-8 mb-2">
        <button 
          onClick={onPinClick}
          onPointerDown={(e) => e.stopPropagation()}
          className="w-5 h-5 rounded-full bg-brass shadow-[2px_4px_5px_rgba(0,0,0,0.5)] border-[3px] border-brass-light flex items-center justify-center hover:scale-125 transition-all z-20 cursor-crosshair relative"
          title="Conectar fio"
        >
          <div className="w-1 h-1 bg-white/50 rounded-full absolute top-0.5 left-1 pointer-events-none" />
          {isConnecting && <span className="absolute inset-0 rounded-full bg-ink-red animate-ping opacity-75" />}
        </button>
      </div>

      <div className="h-32 bg-paper-dark mt-2 flex items-center justify-center border border-ink-black/20 rounded-sm relative overflow-hidden group sepia-[0.3]">
         <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
         <User size={50} className="text-ink-faded group-hover:text-ink-black transition-colors" />
         <div className="absolute top-0 w-full h-full bg-paper/10 opacity-0 group-hover:opacity-100 transition-opacity" />
      </div>

      <div className="mt-4 text-center relative z-10">
        <h3 className="font-typewriter text-[16px] font-bold text-ink-black tracking-widest uppercase">{suspect.nome}</h3>
        <p className="font-sans text-[10px] text-ink-red font-bold mt-1 uppercase tracking-widest border-b border-ink-faded/20 pb-2">REF: {suspect.ocupacao}</p>
        
        <div className="mt-3 p-2 bg-black/5 rounded-sm border border-ink-black/10 text-left">
          <p className="font-sans text-[9px] text-ink-faded font-bold uppercase tracking-wider">Vínculo Registrado</p>
          <p className="font-typewriter text-[11px] text-ink-black font-bold leading-tight mt-1">{suspect.relacao_vitima}</p>
        </div>
        
        <div className="mt-4">
            <button 
              onClick={onChatClick}
              className="w-full bg-wood hover:bg-wood-dark text-paper border border-wood-light py-2 px-2 rounded-sm font-sans text-[10px] font-bold tracking-widest uppercase transition-all flex items-center justify-center gap-2 shadow-md"
              onPointerDown={(e) => e.stopPropagation()}
            >
              <MessageCircle size={14} className="text-brass" /> Interrogatório
            </button>
        </div>
      </div>
    </motion.div>
  );
}
