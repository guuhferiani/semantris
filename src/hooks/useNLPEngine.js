import { useState, useEffect, useRef, useCallback } from 'react';

export const useNLPEngine = () => {
  const [isReady, setIsReady] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const worker = useRef(null);
  const resolvers = useRef(new Map());

  useEffect(() => {
    // Inicializar o worker
    worker.current = new Worker(new URL('../services/nlpWorker.js', import.meta.url), {
      type: 'module'
    });

    worker.current.onmessage = (event) => {
      const { type, payload } = event.data;

      if (type === 'progress') {
        if (payload.status === 'progress') {
          setLoadingProgress(payload.progress);
        }
      } else if (type === 'loaded') {
        setIsReady(true);
      } else if (type === 'embedding') {
        const resolve = resolvers.current.get(payload.text);
        if (resolve) {
          resolve(payload.vector);
          resolvers.current.delete(payload.text);
        }
      } else if (type === 'error') {
        console.error('NLP Worker Error:', payload);
      }
    };

    // Solicitar carregamento do modelo
    worker.current.postMessage({ type: 'load' });

    return () => {
      worker.current.terminate();
    };
  }, []);

  const getEmbedding = useCallback((text) => {
    return new Promise((resolve) => {
      resolvers.current.set(text, resolve);
      worker.current.postMessage({ type: 'embed', payload: text });
    });
  }, []);

  return { isReady, loadingProgress, getEmbedding };
};
