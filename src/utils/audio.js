/**
 * Motor de Áudio Procedural (Sintetizador)
 * Gera sons via código usando a Web Audio API.
 */

let audioCtx = null;

const getAudioContext = () => {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
};

/**
 * Toca um tom curto com frequência e tipo de onda específicos
 */
const playTone = (freq, type, duration, volume = 0.1) => {
  try {
    const ctx = getAudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) {
    console.warn("Áudio bloqueado ou não suportado", e);
  }
};

// Som de Acerto (Sucesso)
export const playSuccessSound = () => {
  playTone(880, 'sine', 0.2, 0.1); // Nota Lá (A5)
  setTimeout(() => playTone(1320, 'sine', 0.3, 0.05), 50); // Harmônico
};

// Som de Erro / Associação Fraca
export const playErrorSound = () => {
  playTone(220, 'triangle', 0.3, 0.1); // Nota Lá grave (A3)
};

// Som de Subida de Nível (Level Up)
export const playLevelUpSound = () => {
  const ctx = getAudioContext();
  const now = ctx.currentTime;
  [440, 554, 659, 880].forEach((f, i) => {
    setTimeout(() => playTone(f, 'square', 0.4, 0.05), i * 100);
  });
};

// Som de Fim de Jogo (GameOver)
export const playGameOverSound = () => {
  [440, 349, 293, 220].forEach((f, i) => {
    setTimeout(() => playTone(f, 'sawtooth', 0.8, 0.05), i * 200);
  });
};
