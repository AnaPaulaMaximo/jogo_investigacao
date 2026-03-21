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
            return 'paper-card border-x-8 border-x-ink-red/80';
        case 'note':
            return 'bg-[#FDFDB1] text-ink-faded shadow-[2px_4px_8px_rgba(0,0,0,0.3)] border border-[#E5E598] p-4';
        case 'photo':
            return 'bg-[#F4E4C1] p-3 pb-10 shadow-[2px_4px_12px_rgba(0,0,0,0.4)] border border-white/50';
        case 'object':
            return 'paper-card border-2 border-dashed border-ink-black/40';
        default:
            return 'paper-card';
    }
  };

  const Icon = () => {
      switch(clue.tipo) {
          case 'document': return <FileSignature size={16} className="text-ink-red" />;
          case 'photo': return <ImageIcon size={16} className="text-ink-black" />;
          case 'note': return <FileText size={16} className="text-ink-black" />;
          case 'object': return <Briefcase size={16} className="text-wood-dark" />;
          default: return null;
      }
  }

  return (
    <motion.div
      id={clue.id}
      className={`absolute z-10 w-64 p-4 text-ink-black cursor-grab active:cursor-grabbing hover:shadow-[0_10px_20px_rgba(0,0,0,0.5)] transition-shadow ${getStyleClasses()} ${isConnecting ? 'ring-2 ring-offset-2 ring-ink-red ring-offset-wood vintage-glow' : ''}`}
      style={{ x: position.x, y: position.y, rotate: (clue.id.charCodeAt(0) % 8) - 4 }}
      drag
      dragMomentum={false}
      onDragEnd={(e, info) => {
        updatePosition(clue.id, { x: position.x + info.offset.x, y: position.y + info.offset.y });
      }}
    >
      <div className="flex justify-center -mt-7 mb-2">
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

      <div className="flex items-center gap-2 mb-3 border-b border-ink-black/20 pb-2">
          <Icon />
          <h4 className="font-typewriter font-bold text-[12px] tracking-widest uppercase text-ink-black truncate">{clue.titulo}</h4>
      </div>
      
      <p className="font-typewriter font-bold text-[11px] leading-relaxed text-ink-faded/90">{clue.descricao}</p>
      
      {clue.conteudo_visual && (
          <div className="mt-4 p-3 bg-black/5 text-[11px] font-handwritten font-bold text-ink-black border border-ink-black/20 rounded-sm italic shadow-inner">
              <span className="font-bold">{clue.conteudo_visual}</span>
          </div>
      )}
    </motion.div>
  );
}
