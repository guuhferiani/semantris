import React, { useState } from 'react';
import { useGameLogic } from '../hooks/useGameLogic';

// Importando componentes modulares
import StatsPanel from './game/StatsPanel';
import WordBoard from './game/WordBoard';
import InputController from './game/InputController';
import HistoryPanel from './game/HistoryPanel';
import GameOverOverlay from './game/GameOverOverlay';
import { Loader2, Volume2, VolumeX } from 'lucide-react';

const ArcadeMode = () => {
    const [userInput, setUserInput] = useState('');
    
    // Consumindo Toda a Lógica do Hook Customizado
    const {
        blocks,
        score,
        level,
        history,
        gameOver,
        isProcessing,
        isReady,
        loadingProgress,
        isMuted,
        setIsMuted,
        submitGuess,
        restart
    } = useGameLogic();

    // Enviar palpite
    const handleAction = () => {
        submitGuess(userInput);
        setUserInput('');
    };

    // Caso o motor ainda esteja baixando os modelos de IA
    if (!isReady) {
        return (
            <div className="flex flex-col items-center justify-center h-full p-12 text-center">
                <Loader2 className="animate-spin text-neon-blue mb-6" size={50} />
                <h2 className="text-2xl font-black neon-text mb-2 uppercase italic">Sincronizando Rede Neural</h2>
                <div className="w-full max-w-xs bg-slate-900 h-1.5 rounded-full overflow-hidden">
                    <div className="h-full bg-neon-blue shadow-[0_0_10px_#0ea5e9]" 
                         style={{ width: `${loadingProgress}%` }}></div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full relative p-2 sm:p-6 overflow-hidden">
            {/* Overlay de Fim de Jogo */}
            {gameOver && <GameOverOverlay score={score} onRestart={restart} />}

            {/* Painéis de Status (Pontos e Nível) */}
            <div className="flex justify-between items-center mb-2 sm:mb-4">
              <StatsPanel score={score} level={level} />
              <button 
                  onClick={() => setIsMuted(!isMuted)}
                  className="p-2 sm:p-3 rounded-full bg-slate-900 border border-slate-800 hover:border-neon-blue transition-all text-slate-300 shadow-xl"
                  title={isMuted ? "Ativar Som" : "Desativar Som"}
              >
                  {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
              </button>
            </div>

            {/* Tabuleiro de Palavras */}
            <div className="flex-1 bg-slate-900/30 border border-slate-800/50 rounded-lg sm:rounded-xl flex flex-col overflow-hidden">
                <WordBoard blocks={blocks} />
            </div>

            {/* Barra de Entrada de Texto */}
            <div className="mt-2 sm:mt-4">
                <InputController 
                    value={userInput}
                    onChange={setUserInput}
                    onSubmit={handleAction}
                    isProcessing={isProcessing}
                    disabled={gameOver}
                />
            </div>

            {/* Painel de Histórico - Oculto em telas muito pequenas ou reduzido */}
            <div className="hidden sm:block">
                <HistoryPanel history={history} />
            </div>
            
            <div className="mt-4 flex justify-center">
                 <button 
                    onClick={restart}
                    className="text-[10px] text-slate-600 hover:text-slate-400 transition-colors uppercase tracking-[0.2em]"
                >
                    Reiniciar Partida
                </button>
            </div>
        </div>
    );
};

export default ArcadeMode;
