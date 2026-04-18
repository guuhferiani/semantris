import React, { useState } from 'react';
import NeuralBackground from './components/NeuralBackground';
import ArcadeMode from './components/ArcadeMode';
import { db } from './db/table';
import { useLiveQuery } from 'dexie-react-hooks';
import { Terminal, BrainCircuit, Play, Medal } from 'lucide-react';

function App() {
  const [gameState, setGameState] = useState('menu'); // 'menu', 'arcade', 'blocks'
  
  const highScores = useLiveQuery(
    () => db.scores.orderBy('score').reverse().limit(1).toArray()
  );

  const bestScore = highScores?.[0]?.score || 0;

  return (
    <div className="relative min-h-screen text-slate-100 font-mono overflow-hidden">
      {/* Background e Efeitos Visuais */}
      <NeuralBackground />
      <div className="scanlines"></div>

      {/* Interface Principal */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen p-4">
        
        {gameState === 'menu' && (
          <div className="text-center w-full max-w-4xl px-4 animate-in fade-in zoom-in duration-700">
            <h1 className="text-5xl sm:text-7xl md:text-9xl font-bold tracking-widest mb-4 neon-text leading-tight">
              SEMANTRI<span className="text-neon-blue">S</span>
            </h1>
            <p className="text-sm md:text-base text-slate-400 mb-6 tracking-[0.3em] uppercase">
              Jogos de associação semântica via IA local
            </p>

            {bestScore > 0 && (
              <div className="mb-12 flex items-center justify-center gap-2 text-yellow-500/80 tracking-[0.2em] text-xs font-bold animate-pulse">
                <Medal size={14} />
                RECORDE: {bestScore}
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-8 w-full">
              {/* Opção Arcade */}
              <div className="group border-t border-slate-700 pt-6 flex flex-col items-center">
                <h2 className="text-xl tracking-widest mb-4 group-hover:text-neon-blue transition-colors">ARCADE</h2>
                <p className="text-xs text-slate-500 mb-6 h-8">Pense rápido, digite rápido!</p>
                <button 
                  onClick={() => setGameState('arcade')}
                  className="w-full py-4 border border-neon-blue bg-transparent hover:bg-neon-blue/10 transition-all duration-300 neon-border flex items-center justify-center gap-2 group"
                >
                  <Play size={18} className="fill-current" />
                  JOGAR ARCADE
                </button>
              </div>

              {/* Opção Blocks */}
              <div className="group border-t border-slate-700 pt-6 flex flex-col items-center opacity-60">
                <h2 className="text-xl tracking-widest mb-4">BLOCKS</h2>
                <p className="text-xs text-slate-500 mb-6 h-8">Sem pressa, resolva o quebra-cabeça!</p>
                <button 
                  disabled
                  className="w-full py-4 border border-slate-700 text-slate-600 cursor-not-allowed"
                >
                  EM BREVE
                </button>
              </div>
            </div>

            <div className="mt-16 flex items-center justify-center gap-8 text-[10px] text-slate-600 tracking-widest uppercase">
              <span className="flex items-center gap-1"><BrainCircuit size={12}/> AI: Portuguese-Multilingual</span>
              <span className="flex items-center gap-1"><Terminal size={12}/> v1.0.0</span>
            </div>
          </div>
        )}

        {gameState === 'arcade' && (
          <div className="w-full max-w-2xl h-[95vh] sm:h-[80vh] flex flex-col border border-slate-800 bg-slate-900/50 backdrop-blur-sm relative animate-in slide-in-from-bottom duration-500 rounded-none sm:rounded-xl">
             <button 
               onClick={() => setGameState('menu')}
               className="absolute -top-8 sm:-top-10 left-2 sm:left-0 text-slate-500 hover:text-white transition-colors text-[10px] tracking-widest uppercase"
             >
               ← Voltar
             </button>
             
             <ArcadeMode />
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
