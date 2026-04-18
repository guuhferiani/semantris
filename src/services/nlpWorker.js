// Este arquivo roda em segundo plano para não travar a interface do usuário
// enquanto a Inteligência Artificial calcula os vetores (embeddings) das palavras.
import { pipeline, env } from "@xenova/transformers";

// Desabilitar carregamento local de arquivos (vai baixar do Hugging Face e cachear no browser)
env.allowLocalModels = false;
env.useBrowserCache = true;

class NLPManager {
    static instance = null;
    static model = 'Xenova/paraphrase-multilingual-MiniLM-L12-v2';

    static async getInstance(progress_callback = null) {
        if (this.instance === null) {
            this.instance = pipeline('feature-extraction', this.model, { progress_callback });
        }
        return this.instance;
    }
}

// Escutar mensagens do thread principal
self.onmessage = async (event) => {
    const { type, payload } = event.data;

    try {
        if (type === 'load') {
            const extractor = await NLPManager.getInstance((data) => {
                self.postMessage({ type: 'progress', payload: data });
            });
            self.postMessage({ type: 'loaded' });
        }

        if (type === 'embed') {
            const extractor = await NLPManager.getInstance();
            // Transforma o texto em um vetor numérico (matemática pura!)
            const output = await extractor(payload, { pooling: 'mean', normalize: true });
            
            // Retorna o tensor como um array regular (float32)
            self.postMessage({ 
                type: 'embedding', 
                payload: { 
                    text: payload, 
                    vector: Array.from(output.data) 
                } 
            });
        }
    } catch (error) {
        self.postMessage({ type: 'error', payload: error.message });
    }
};
