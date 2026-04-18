import React, { useEffect, useRef } from 'react';
import { Send, Loader2 } from 'lucide-react';

const InputController = ({ value, onChange, onSubmit, isProcessing, disabled }) => {
  const inputRef = useRef(null);

  // Refocar automaticamente quando parar de processar ou ao resetar
  useEffect(() => {
    if (!isProcessing && !disabled) {
      inputRef.current?.focus();
    }
  }, [isProcessing, disabled]);

  return (
    <form onSubmit={(e) => { e.preventDefault(); onSubmit(); }} className="mt-4">
      <div className="relative flex flex-col gap-2">
        <div className="relative group">
          <input
            ref={inputRef}
            type="text"
            autoFocus
            value={value}
            onChange={(e) => onChange(e.target.value)}
            disabled={isProcessing || disabled}
            placeholder="Relacione..."
            className="w-full bg-slate-900 border-2 border-slate-800 p-3 sm:p-4 pr-24 sm:pr-32 rounded-lg outline-none focus:border-neon-blue transition-all uppercase tracking-widest text-sm sm:text-lg disabled:opacity-50"
          />
          
          <div className="absolute right-1 sm:right-2 top-1/2 -translate-y-1/2 flex gap-2">
            <button
              type="submit"
              disabled={isProcessing || !value.trim() || disabled}
              className="px-3 sm:px-4 py-1.5 sm:py-2 bg-neon-blue text-slate-950 font-bold rounded flex items-center gap-2 hover:bg-white transition-colors disabled:bg-slate-700 disabled:text-slate-500 disabled:cursor-not-allowed"
            >
              {isProcessing ? (
                <Loader2 className="animate-spin" size={18} />
              ) : (
                <>
                  <span className="hidden sm:inline">ENVIAR</span>
                  <Send size={18} />
                </>
              )}
            </button>
          </div>
        </div>
        
        <p className="text-[10px] text-slate-500 uppercase tracking-widest px-1">
          Pressione Enter ou clique em Enviar
        </p>
      </div>
    </form>
  );
};

export default InputController;
