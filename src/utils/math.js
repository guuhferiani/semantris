/**
 * Calcula a similaridade de cosseno entre dois vetores.
 * @param {number[]} vecA 
 * @param {number[]} vecB 
 * @returns {number} Valor entre -1 e 1 (onde 1 é idêntico)
 */
export const cosineSimilarity = (vecA, vecB) => {
    let dotProduct = 0;
    let normA = 0;
    let normB = 0;
    
    for (let i = 0; i < vecA.length; i++) {
        dotProduct += vecA[i] * vecB[i];
        normA += vecA[i] * vecA[i];
        normB += vecB[i] * vecB[i];
    }
    
    return dotProduct / (Math.sqrt(normA) * Math.sqrt(normB));
};
