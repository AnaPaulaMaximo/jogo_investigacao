import { motion } from 'framer-motion';
import { Clue, useGameStore } from '@/store/gameStore';
import { FileText, Image as ImageIcon, Briefcase, FileSignature } from 'lucide-react';

interface Props {
  clue: Clue;
  isConnecting: boolean;
  onPinClick: () => void;
}

export default function ClueCard({ clue, isConnecting, onPinClick }: Props) {
  const { positions, updatePosition } = useGameStore();
  const position = positions[clue.id] || { x: 200, y: 200 };

  const getStyleClasses = () => {
    switch(clue.tipo) {
        case 'document':
            return 'bg-paper text-gray-900 border border-gray-300 shadow-md font-typewriter -rotate-1';
        case 'note':
            return 'bg-paper-yellow text-gray-900 shadow-lg font-handwritten rotate-2';
        case 'photo':
            return 'bg-white p-2 border-2 text-gray-800 shadow-xl rotate-3';
        case 'object':
            return 'bg-paper-green text-gray-900 shadow-md rounded-sm font-sans -rotate-2';
        default:
            return 'bg-paper text-gray-900 shadow-md font-sans';
    }
  };

  const Icon = () => {
      switch(clue.tipo) {
          case 'document': return <FileSignature size={16} className="text-gray-500" />;
          case 'photo': return <ImageIcon size={16} className="text-gray-500" />;
          case 'note': return <FileText size={16} className="text-gray-500" />;
          case 'object': return <Briefcase size={16} className="text-gray-500" />;
          default: return null;
      }
  }

  return (
    <motion.div
      id={clue.id}
      className={`absolute z-10 w-56 p-4 cursor-grab active:cursor-grabbing ${getStyleClasses()} ${isConnecting ? 'ring-4 ring-offset-2 ring-accent-red ring-offset-cork-dark' : ''}`}
      style={{ x: position.x, y: position.y }}
      drag
      dragMomentum={false}
      onDragEnd={(e, info) => {
        updatePosition(clue.id, { x: position.x + info.offset.x, y: position.y + info.offset.y });
      }}
    >
      <div className="flex justify-center -mt-7">
        <button 
          onClick={onPinClick}
          onPointerDown={(e) => e.stopPropagation()}
          className="w-5 h-5 rounded-full bg-blue-600 shadow-sm border border-blue-800 flex items-center justify-center hover:scale-110 transition-transform z-20 cursor-crosshair"
          title="Conectar linha"
        />
      </div>

      <div className="flex items-center gap-2 mb-2 mt-1 border-b border-gray-400/30 pb-1">
          <Icon />
          <h4 className="font-bold text-sm tracking-tight">{clue.titulo}</h4>
      </div>
      
      <p className="text-sm leading-snug">{clue.descricao}</p>
      
      {clue.conteudo_visual && (
          <div className="mt-3 p-2 bg-black/5 text-xs italic font-typewriter border-l-2 border-gray-400">
              "{clue.conteudo_visual}"
          </div>
      )}
    </motion.div>
  );
}
