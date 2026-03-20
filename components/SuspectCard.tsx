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
      className={`absolute z-10 w-64 bg-white p-3 shadow-xl transform rotate-2 cursor-grab active:cursor-grabbing border-4 border-white ${isConnecting ? 'ring-4 ring-offset-2 ring-accent-red ring-offset-cork-dark' : ''}`}
      style={{ x: position.x, y: position.y }}
      drag
      dragMomentum={false}
      onDragEnd={(e, info) => {
        // As Framer Motion updates x/y directly via style, we save the accumulated position using getBoundingClientRect isn't needed, but Framer Motion's info.point can be tricky. Let's just track the delta.
        updatePosition(suspect.id, { x: position.x + info.offset.x, y: position.y + info.offset.y });
      }}
    >
      <div className="flex justify-center -mt-6">
        <button 
          onClick={onPinClick}
          onPointerDown={(e) => e.stopPropagation()}
          className="w-6 h-6 rounded-full bg-red-600 shadow-md border-2 border-red-800 flex items-center justify-center hover:scale-110 transition-transform z-20 cursor-crosshair"
          title="Conectar linha"
        />
      </div>

      <div className="h-40 bg-gray-200 mt-2 flex items-center justify-center border border-gray-300">
         <User size={60} className="text-gray-400" />
      </div>

      <div className="mt-3 text-center">
        <h3 className="font-handwritten text-3xl font-bold text-gray-800">{suspect.nome}</h3>
        <p className="font-typewriter text-xs text-gray-500 mt-1 uppercase font-bold">{suspect.ocupacao}</p>
        <p className="font-typewriter text-[11px] text-gray-600 mt-2 leading-tight text-left border-t border-dashed pt-2">
            Relação: {suspect.relacao_vitima}
        </p>
        
        <div className="mt-4">
            <button 
              onClick={onChatClick}
              className="w-full bg-slate-800 hover:bg-slate-700 text-white py-2 px-2 rounded font-sans text-sm font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm"
              onPointerDown={(e) => e.stopPropagation()}
            >
              <MessageCircle size={16} /> Interrogar
            </button>
        </div>
      </div>
    </motion.div>
  );
}
