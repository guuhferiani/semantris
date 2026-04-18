import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNLPEngine } from '../hooks/useNLPEngine';
import { WORD_DATABASE } from '../data/wordDatabase';
import { cosineSimilarity } from '../utils/math';
import { db } from '../db/table';

// Importando componentes modulares
import StatsPanel from './game/StatsPanel';
import WordBoard from './game/WordBoard';
import InputController from './game/InputController';
import HistoryPanel from './game/HistoryPanel';
import GameOverOverlay from './game/GameOverOverlay';
import { Loader2 } from 'lucide-react';

const ArcadeMode = () => {
    const { isReady, loadingProgress, getEmbedding } = useNLPEngine();
    
    // Estados do Jogo
    const [blocks, setBlocks] = useState([]);
    const [userInput, setUserInput] = useState('');
    const [score, setScore] = useState(0);
    const [history, setHistory] = useState([]);
    const [gameOver, setGameOver] = useState(false);
    const [isProcessing, setIsProcessing] = useState(false);
    
    // Cálculo do Nível baseado na pontuação
    const level = useMemo(() => Math.floor(score / 5000) + 1, [score]);
    const spawnRate = useMemo(() => Math.max(2000, 6000 - (level * 800)), [level]);
    const MAX_BLOCKS = 10;

    // Função para reiniciar partida
    const restartGame = () => {
        setBlocks([]);
        setScore(0);
        setHistory([]);
        setGameOver(p => false); 
        window.location.reload(); // Simplificado para garantir reset total do worker se necessário
    };

    // Inicializar blocos
    useEffect(() => {
        if (!isReady) return;
        
        const init = async () => {
            // No início, pega apenas palavras fáceis
            const easyWords = WORD_DATABASE.filter(w => w.dificuldade === 'fácil');
            const initial = easyWords.sort(() => Math.random() - 0.5).slice(0, 3);
            
            const withVectors = await Promise.all(initial.map(async item => ({
                id: Math.random(),
                word: item.palavra,
                vector: await getEmbedding(item.palavra.toLowerCase())
            })));
            setBlocks(withVectors);
        };
        init();
    }, [isReady, getEmbedding]);

    // Loop de spawn
    useEffect(() => {
        if (!isReady || gameOver) return;

        const timer = setInterval(async () => {
            if (blocks.length >= MAX_BLOCKS) {
                setGameOver(true);
                return;
            }

            // Filtra palavras com base no nível atual
            const availableWords = WORD_DATABASE.filter(w => {
                if (level === 1) return w.dificuldade === 'fácil';
                if (level === 2) return w.dificuldade !== 'difícil';
                return true; // Nível 3+ libera tudo
            });

            const item = availableWords[Math.floor(Math.random() * availableWords.length)];
            const vector = await getEmbedding(item.palavra.toLowerCase());
            setBlocks(prev => [...prev, { id: Math.random(), word: item.palavra, vector }]);
        }, spawnRate);

        return () => clearInterval(timer);
    }, [isReady, blocks.length, gameOver, spawnRate, getEmbedding]);

    // Salvar recorde
    useEffect(() => {
        if (gameOver && score > 0) {
            db.scores.add({ score, date: new Date() });
        }
    }, [gameOver, score]);

    // Lógica principal de processamento
    const handleMatch = async () => {
        if (!userInput.trim() || isProcessing || !isReady) return;

        setIsProcessing(true);
        try {
            const inputVector = await getEmbedding(userInput.toLowerCase());
            
            let bestMatch = null;
            let maxSim = -Infinity;

            blocks.forEach(block => {
                if (!block.vector) return;
                const sim = cosineSimilarity(inputVector, block.vector);
                if (sim > maxSim) {
                    maxSim = sim;
                    bestMatch = block;
                }
            });

            if (bestMatch && maxSim > 0.3) {
                const pointsGained = Math.floor(maxSim * 1000 * level);
                
                // Atualizar histórico
                setHistory(prev => [{
                    input: userInput,
                    match: bestMatch.word,
                    points: pointsGained
                }, ...prev].slice(0, 5));

                // Remover bloco e subir pontos
                setBlocks(prev => prev.filter(b => b.id !== bestMatch.id));
                setScore(prev => prev + pointsGained);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setUserInput('');
            setIsProcessing(false);
        }
    };

    if (!isReady) {
        return (
            <div className="flex flex-col items-center justify-center h-full p-12 text-center">
                <Loader2 className="animate-spin text-neon-blue mb-6" size={50} />
                <h2 className="text-2xl font-black neon-text mb-2 uppercase italic">Sincronizando Rede Neural</h2>
                <p className="text-slate-500 text-xs tracking-widest mb-6">CARREGANDO MODELO PORTUGUÊS-BR</p>
                <div className="w-full max-w-xs bg-slate-900 h-1.5 rounded-full overflow-hidden">
                    <div className="h-full bg-neon-blue shadow-[0_0_10px_#0ea5e9]" style={{ width: `${loadingProgress}%` }}></div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col h-full relative p-4 sm:p-6 overflow-hidden">
            {gameOver && <GameOverOverlay score={score} onRestart={restartGame} />}

            {/* Cabeçalho de Status */}
            <StatsPanel score={score} level={level} />

            {/* Tabuleiro Central */}
            <div className="flex-1 bg-slate-900/30 border border-slate-800/50 rounded-xl flex flex-col overflow-hidden">
                <WordBoard blocks={blocks} />
            </div>

            {/* Controles e Entrada */}
            <InputController 
                value={userInput}
                onChange={setUserInput}
                onSubmit={handleMatch}
                isProcessing={isProcessing}
                disabled={gameOver}
            />

            {/* Histórico Lateral/Inferior */}
            <HistoryPanel history={history} />
            
            <div className="mt-4 flex justify-center">
                 <button 
                    onClick={restartGame}
                    className="text-[10px] text-slate-600 hover:text-slate-400 transition-colors uppercase tracking-[0.2em]"
                >
                    Reiniciar Partida manualmente
                </button>
            </div>
        </div>
    );
};

export default ArcadeMode;
