import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Suspect {
  id: string;
  nome: string;
  idade: number;
  descricao: string;
  ocupacao: string;
  relacao_vitima: string;
  motivo: string;
  alibi: string;
  isCulprit: boolean;
}

export interface Clue {
  id: string;
  titulo: string;
  descricao: string;
  tipo: 'document' | 'photo' | 'note' | 'object';
  conteudo_visual?: string;
}

export interface CaseData {
  titulo: string;
  dificuldade: string;
  vitima: {
    nome: string;
    idade: number;
    descricao: string;
    causa_da_morte: string;
    local_do_crime: string;
    historia_background: string;
  };
  suspeitos: Suspect[];
  pistas: Clue[];
}

export interface Position {
  x: number;
  y: number;
}

export type ChatMessage = { role: 'user' | 'suspect'; content: string };

export interface Connection {
  id: string;
  fromId: string;
  toId: string;
}

interface GameState {
  status: 'idle' | 'generating' | 'playing' | 'finished';
  caseData: CaseData | null;
  positions: Record<string, Position>;
  connections: Connection[];
  notes: string;
  chatHistory: Record<string, ChatMessage[]>;
  accusationResult: { success: boolean; message: string } | null;
  showBriefing: boolean;

  // Actions
  setStatus: (status: GameState['status']) => void;
  setShowBriefing: (show: boolean) => void;
  setCaseData: (data: CaseData) => void;
  updatePosition: (id: string, pos: Position) => void;
  addConnection: (fromId: string, toId: string) => void;
  removeConnection: (id: string) => void;
  updateNotes: (notes: string) => void;
  addChatMessage: (suspectId: string, msg: ChatMessage) => void;
  makeAccusation: (suspectId: string, motive: string) => void;
  resetGame: () => void;
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      status: 'idle',
      caseData: null,
      positions: {},
      connections: [],
      notes: '',
      chatHistory: {},
      accusationResult: null,
      showBriefing: false,

      setStatus: (status) => set({ status }),
      setShowBriefing: (show) => set({ showBriefing: show }),
      setCaseData: (data) => {
        // Inicializa posições aleatórias viáveis para visualização inicial no quadro
        const positions: Record<string, Position> = {};
        data.suspeitos.forEach((s, idx) => {
           positions[s.id] = { x: 50 + ((idx % 3) * 260), y: 50 + Math.floor(idx / 3) * 350 };
        });
        data.pistas.forEach((p, idx) => {
           positions[p.id] = { x: 50 + ((idx % 4) * 220), y: 400 + Math.floor(idx / 4) * 250 };
        });

        set({ caseData: data, positions, status: 'playing', connections: [], notes: '', chatHistory: {}, accusationResult: null, showBriefing: true });
      },
      updatePosition: (id, pos) => set((state) => ({
        positions: { ...state.positions, [id]: pos }
      })),
      addConnection: (fromId, toId) => set((state) => {
        if (fromId === toId) return state;
        const exists = state.connections.some(c => 
          (c.fromId === fromId && c.toId === toId) || 
          (c.fromId === toId && c.toId === fromId)
        );
        if (exists) return state;

        return {
          connections: [...state.connections, { id: `${fromId}-${toId}`, fromId, toId }]
        };
      }),
      removeConnection: (id) => set((state) => ({
        connections: state.connections.filter(c => c.id !== id)
      })),
      updateNotes: (notes) => set({ notes }),
      addChatMessage: (suspectId, msg) => set((state) => {
        const history = state.chatHistory[suspectId] || [];
        return {
          chatHistory: {
            ...state.chatHistory,
            [suspectId]: [...history, msg]
          }
        };
      }),
      makeAccusation: (suspectId, motive) => {
        const { caseData } = get();
        if (!caseData) return;

        const culprit = caseData.suspeitos.find(s => s.isCulprit);
        const success = culprit?.id === suspectId;
        
        let message = '';
        if (success) {
          message = `Parabéns, detetive! Você desvendou o caso baseando-se nas pistas e quebrando o álibi.\n\nO culpado era realmente ${culprit?.nome}. O motivo do crime foi: ${culprit?.motivo}.`;
        } else {
          message = `Você errou a dedução! Você acusou um inocente, enquanto ${culprit?.nome} escapou impune.\n\nO verdadeiro motivo do assassino era: ${culprit?.motivo}. Reveja suas anotações na próxima vez.`;
        }

        set({ 
          status: 'finished',
          accusationResult: { success, message }
        });
      },
      resetGame: () => set({
        status: 'idle',
        caseData: null,
        positions: {},
        connections: [],
        notes: '',
        chatHistory: {},
        accusationResult: null
      })
    }),
    {
      name: 'investigation-game-storage',
    }
  )
);
