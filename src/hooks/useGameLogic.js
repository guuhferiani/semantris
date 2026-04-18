import { useState, useEffect, useCallback, useMemo } from 'react';
import { useNLPEngine } from './useNLPEngine';
import { WORD_DATABASE } from '../data/wordDatabase';
import { cosineSimilarity } from '../utils/math';
import { db } from '../db/table';
import * as audio from '../utils/audio';

export const useGameLogic = () => {
  const { isReady, loadingProgress, getEmbedding } = useNLPEngine();
  
  // 1. Definição dos Estados principais
  const [blocks, setBlocks] = useState([]);
  const [score, setScore] = useState(0);
  const [history, setHistory] = useState([]);
  const [gameOver, setGameOver] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  
  // Estados Derivados
  const level = useMemo(() => Math.floor(score / 5000) + 1, [score]);
  const spawnRate = useMemo(() => Math.max(2000, 6000 - (level * 800)), [level]);
  const MAX_BLOCKS = 10;

  // 2. Funções Principais de Ação

  // Reiniciar partida
  const restart = useCallback(() => {
    setBlocks([]);
    setScore(0);
    setHistory([]);
    setGameOver(false);
    setIsProcessing(false);
    // Nota: Em uma aplicação real, você pode querer resetar states específicos
  }, []);

  // Adicionar um novo bloco ao tabuleiro
  const spawnBlock = useCallback(async () => {
    if (!isReady || gameOver || blocks.length >= MAX_BLOCKS) {
      if (blocks.length >= MAX_BLOCKS) setGameOver(true);
      return;
    }

    // Filtra palavras pela dificuldade do nível
    const available = WORD_DATABASE.filter(w => {
      if (level === 1) return w.dificuldade === 'fácil';
      if (level === 2) return w.dificuldade !== 'difícil';
      return true;
    });

    const item = available[Math.floor(Math.random() * available.length)];
    const vector = await getEmbedding(item.palavra.toLowerCase());
    
    setBlocks(prev => [...prev, { 
      id: Math.random(), 
      word: item.palavra, 
      vector,
      timestamp: Date.now()
    }]);
  }, [isReady, gameOver, blocks.length, level, getEmbedding]);

  // Processar o palpite do jogador
  const submitGuess = useCallback(async (input) => {
    if (!input.trim() || isProcessing || !isReady || gameOver) return;

    setIsProcessing(true);
    try {
      const inputVector = await getEmbedding(input.toLowerCase());
      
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

      // Se houver uma correspondência mínima (threshold)
      if (bestMatch && maxSim > 0.3) {
        const pointsGained = Math.floor(maxSim * 1000 * level);
        
        // Tocar som de sucesso
        if (!isMuted) audio.playSuccessSound();

        // Atualizar Pontos
        setScore(prev => prev + pointsGained);

        // Atualizar Histórico (limita em 5 itens)
        setHistory(prev => [{
          input,
          match: bestMatch.word,
          points: pointsGained,
          id: Date.now()
        }, ...prev].slice(0, 5));

        // Remover bloco do tabuleiro
        setBlocks(prev => prev.filter(b => b.id !== bestMatch.id));
      }
    } catch (error) {
      console.error("Erro no processamento semântico:", error);
    } finally {
      setIsProcessing(false);
    }
  }, [isReady, isProcessing, gameOver, blocks, level, getEmbedding]);

  // 3. Efeitos (Side Effects)

  // Salvar recorde no Banco local ao terminar
  useEffect(() => {
    if (gameOver && score > 0) {
      db.scores.add({ score, date: new Date() });
      if (!isMuted) audio.playGameOverSound();
    }
  }, [gameOver, score, isMuted]);

  // Som de Level Up
  useEffect(() => {
    if (level > 1 && !isMuted) {
        audio.playLevelUpSound();
    }
  }, [level, isMuted]);

  // Loop de surgimento de palavras
  useEffect(() => {
    if (!isReady || gameOver) return;
    const interval = setInterval(spawnBlock, spawnRate);
    return () => clearInterval(interval);
  }, [isReady, gameOver, spawnBlock, spawnRate]);

  // Carregamento inicial de palavras
  useEffect(() => {
    if (isReady && blocks.length === 0 && !gameOver) {
      spawnBlock();
      spawnBlock();
    }
  }, [isReady, spawnBlock]); // Roda apenas quando o motor está pronto

  return {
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
  };
};
