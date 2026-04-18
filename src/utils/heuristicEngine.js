/**
 * Motor Semântico Heurístico (Baseado em Metadados)
 * Desenvolvido para fins didáticos.
 */

/**
 * Funções Auxiliares: Normalização de Texto
 * Remove acentos, espaços extras e converte para minúsculas.
 */
export const normalizeText = (text) => {
    return text
        .toLowerCase()
        .trim()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, ""); // Remove acentos
};

/**
 * Estratégia de Comparação:
 * 1. Match Direto (Palavra exata): 10 pontos
 * 2. Match em Tags: 5 pontos
 * 3. Match em Palavras Relacionadas: 3 pontos
 * 4. Match em Categoria: 1 ponto
 */
const WEIGHTS = {
    EXACT: 10,
    TAG: 5,
    RELATED: 3,
    CATEGORY: 1
};

/**
 * Função Principal de Comparação
 * @param {string} input - O que o jogador digitou
 * @param {Array} boardBlocks - Blocos que estão atualmente na tela
 * @param {Array} fullDatabase - A base de dados completa (wordDatabase.js)
 * @returns {Object|null} Melhor correspondência e justificativa
 */
export const findHeuristicMatch = (input, boardBlocks, fullDatabase) => {
    const cleanInput = normalizeText(input);
    if (!cleanInput) return null;

    let bestMatch = null;
    let maxScore = 0;
    let justification = "";

    // Para cada bloco no tabuleiro, vamos buscar seus metadados na base completa
    boardBlocks.forEach(block => {
        const metadata = fullDatabase.find(item => item.palavra === block.word);
        if (!metadata) return;

        let currentScore = 0;
        let reason = "";

        // 1. Verificar Palavra Exata
        if (normalizeText(metadata.palavra) === cleanInput) {
            currentScore += WEIGHTS.EXACT;
            reason = "Correspondência exata encontrada";
        }

        // 2. Verificar nas Tags
        if (metadata.tags.some(tag => normalizeText(tag).includes(cleanInput))) {
            currentScore += WEIGHTS.TAG;
            reason = `Relacionado através das tags: ${metadata.tags.join(", ")}`;
        }

        // 3. Verificar nas Palavras Relacionadas
        if (metadata.palavras_relacionadas.some(rel => normalizeText(rel).includes(cleanInput))) {
            currentScore += WEIGHTS.RELATED;
            reason = `Encontrado em termos relacionados: ${metadata.palavras_relacionadas.join(", ")}`;
        }

        // 4. Verificar Categoria
        if (normalizeText(metadata.categoria).includes(cleanInput)) {
            currentScore += WEIGHTS.CATEGORY;
            reason = `Pertence à categoria: ${metadata.categoria}`;
        }

        // Atualizar se for o melhor score até agora
        if (currentScore > maxScore) {
            maxScore = currentScore;
            bestMatch = block;
            justification = reason;
        }
    });

    if (maxScore > 0) {
        return {
            block: bestMatch,
            score: maxScore,
            justification: justification
        };
    }

    return null;
};
