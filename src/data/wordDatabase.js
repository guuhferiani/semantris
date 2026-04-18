export const WORD_DATABASE = [
  // NATUREZA
  { id: 1, palavra: "Floresta", categoria: "Natureza", dificuldade: "fácil", tags: ["árvores", "verde", "mata"], palavras_relacionadas: ["selva", "flora", "parque"], peso: 1.0 },
  { id: 2, palavra: "Oceano", categoria: "Natureza", dificuldade: "fácil", tags: ["água", "azul", "mar"], palavras_relacionadas: ["praia", "peixe", "abismo"], peso: 1.0 },
  { id: 3, palavra: "Montanha", categoria: "Natureza", dificuldade: "fácil", tags: ["pico", "altitude", "rocha"], palavras_relacionadas: ["escalada", "neve", "monte"], peso: 1.2 },
  { id: 4, palavra: "Vulcão", categoria: "Natureza", dificuldade: "médio", tags: ["lava", "fogo", "erupção"], palavras_relacionadas: ["magma", "cinzas", "ilhas"], peso: 1.5 },
  { id: 5, palavra: "Geleira", categoria: "Natureza", dificuldade: "difícil", tags: ["gelo", "frio", "antártida"], palavras_relacionadas: ["clima", "derretimento", "iceberg"], peso: 1.8 },
  
  // TECNOLOGIA
  { id: 6, palavra: "Computador", categoria: "Tecnologia", dificuldade: "fácil", tags: ["pc", "estudo", "trabalho"], palavras_relacionadas: ["teclado", "mouse", "monitor"], peso: 1.0 },
  { id: 7, palavra: "Internet", categoria: "Tecnologia", dificuldade: "fácil", tags: ["web", "online", "conexão"], palavras_relacionadas: ["wi-fi", "rede", "social"], peso: 1.1 },
  { id: 8, palavra: "Smartphone", categoria: "Tecnologia", dificuldade: "fácil", tags: ["celular", "mobile", "app"], palavras_relacionadas: ["ligação", "mensagem", "camera"], peso: 1.2 },
  { id: 9, palavra: "Algoritmo", categoria: "Tecnologia", dificuldade: "difícil", tags: ["código", "lógica", "programação"], palavras_relacionadas: ["matemática", "processo", "ia"], peso: 2.0 },
  { id: 10, palavra: "Satélite", categoria: "Tecnologia", dificuldade: "médio", tags: ["espaço", "sinal", "gps"], palavras_relacionadas: ["órbita", "comunicação", "astro"], peso: 1.5 },

  // ALIMENTOS
  { id: 11, palavra: "Pizza", categoria: "Alimentos", dificuldade: "fácil", tags: ["queijo", "massa", "jantar"], palavras_relacionadas: ["italiana", "fatia", "calabresa"], peso: 1.0 },
  { id: 12, palavra: "Chocolate", categoria: "Alimentos", dificuldade: "fácil", tags: ["doces", "cacau", "sobremesa"], palavras_relacionadas: ["bombom", "amargo", "leite"], peso: 1.0 },
  { id: 13, palavra: "Salada", categoria: "Alimentos", dificuldade: "fácil", tags: ["saudável", "folhas", "alface"], palavras_relacionadas: ["vegetais", "dieta", "molho"], peso: 1.1 },
  { id: 14, palavra: "Banquete", categoria: "Alimentos", dificuldade: "médio", tags: ["festa", "abundância", "jantar"], palavras_relacionadas: ["fartura", "reunião", "comida"], peso: 1.4 },
  { id: 15, palavra: "Especiaria", categoria: "Alimentos", dificuldade: "difícil", tags: ["temperos", "sabor", "pimenta"], palavras_relacionadas: ["canela", "cravo", "aroma"], peso: 1.8 },

  // SENTIMENTOS / ABSTRATOS
  { id: 16, palavra: "Felicidade", categoria: "Sentimentos", dificuldade: "fácil", tags: ["alegria", "sorriso", "bem-estar"], palavras_relacionadas: ["contentamento", "paz", "emoção"], peso: 1.0 },
  { id: 17, palavra: "Tristeza", categoria: "Sentimentos", dificuldade: "fácil", tags: ["choro", "melancolia", "baixo-astral"], palavras_relacionadas: ["angústia", "solidão", "fase"], peso: 1.0 },
  { id: 18, palavra: "Saudade", categoria: "Sentimentos", dificuldade: "médio", tags: ["distância", "lembrança", "querer"], palavras_relacionadas: ["passado", "ausência", "tempo"], peso: 1.5 },
  { id: 19, palavra: "Esperança", categoria: "Sentimentos", dificuldade: "médio", tags: ["fé", "amanhã", "positivo"], palavras_relacionadas: ["desejo", "otimismo", "luz"], peso: 1.4 },
  { id: 20, palavra: "Ansiedade", categoria: "Sentimentos", dificuldade: "difícil", tags: ["pressa", "nervoso", "medo"], palavras_relacionadas: ["estresse", "preocupação", "respiração"], peso: 1.9 },

  // OBJETOS COTIDIANOS
  { id: 21, palavra: "Cadeira", categoria: "Objetos", dificuldade: "fácil", tags: ["sentar", "móvel", "conforto"], palavras_relacionadas: ["mesa", "escritório", "madeira"], peso: 1.0 },
  { id: 22, palavra: "Relógio", categoria: "Objetos", dificuldade: "fácil", tags: ["tempo", "hora", "pulso"], palavras_relacionadas: ["minutos", "cronômetro", "alarme"], peso: 1.2 },
  { id: 23, palavra: "Espelho", categoria: "Objetos", dificuldade: "fácil", tags: ["reflexo", "vidro", "imagem"], palavras_relacionadas: ["vaidade", "banheiro", "moldura"], peso: 1.1 },
  { id: 24, palavra: "Calculadora", categoria: "Objetos", dificuldade: "médio", tags: ["números", "conta", "matemática"], palavras_relacionadas: ["equação", "soma", "financeiro"], peso: 1.4 },
  { id: 25, palavra: "Telescópio", categoria: "Objetos", dificuldade: "difícil", tags: ["estrelas", "espaço", "lentes"], palavras_relacionadas: ["planetas", "galáxia", "astronomia"], peso: 1.8 },

  // LUGARES
  { id: 26, palavra: "Escola", categoria: "Lugares", dificuldade: "fácil", tags: ["estudo", "crianças", "ensino"], palavras_relacionadas: ["professor", "livro", "aula"], peso: 1.0 },
  { id: 27, palavra: "Hospital", categoria: "Lugares", dificuldade: "fácil", tags: ["saúde", "médico", "cura"], palavras_relacionadas: ["doença", "exame", "remédio"], peso: 1.1 },
  { id: 28, palavra: "Aeroporto", categoria: "Lugares", dificuldade: "médio", tags: ["viagem", "avião", "embarque"], palavras_relacionadas: ["passaporte", "mala", "turismo"], peso: 1.4 },
  { id: 29, palavra: "Biblioteca", categoria: "Lugares", dificuldade: "médio", tags: ["livros", "silêncio", "leitura"], palavras_relacionadas: ["pesquisa", "arquivo", "conhecimento"], peso: 1.3 },
  { id: 30, palavra: "Metrópole", categoria: "Lugares", dificuldade: "difícil", tags: ["cidade", "prédios", "grande"], palavras_relacionadas: ["trânsito", "urbano", "capital"], peso: 1.7 },

  // ANIMAIS
  { id: 31, palavra: "Cachorro", categoria: "Animais", dificuldade: "fácil", tags: ["amigo", "pet", "leal"], palavras_relacionadas: ["lobo", "latido", "coleira"], peso: 1.0 },
  { id: 32, palavra: "Leão", categoria: "Animais", dificuldade: "fácil", tags: ["rei", "selva", "safári"], palavras_relacionadas: ["juba", "rugido", "predador"], peso: 1.2 },
  { id: 33, palavra: "Tartaruga", categoria: "Animais", dificuldade: "fácil", tags: ["devagar", "casco", "mar"], palavras_relacionadas: ["longevidade", "réptil", "areia"], peso: 1.1 },
  { id: 34, palavra: "Camaleão", categoria: "Animais", dificuldade: "médio", tags: ["cores", "disfarce", "língua"], palavras_relacionadas: ["adaptação", "natureza", "olhos"], peso: 1.6 },
  { id: 35, palavra: "Ornitorrinco", categoria: "Animais", dificuldade: "difícil", tags: ["estranho", "bico", "mamífero"], palavras_relacionadas: ["austrália", "ovos", "biologia"], peso: 2.5 },

  // AÇÕES / VERBOS
  { id: 36, palavra: "Dançar", categoria: "Ações", dificuldade: "fácil", tags: ["música", "corpo", "ritmo"], palavras_relacionadas: ["festa", "balé", "alegria"], peso: 1.0 },
  { id: 37, palavra: "Viajar", categoria: "Ações", dificuldade: "fácil", tags: ["partida", "conhecer", "mundo"], palavras_relacionadas: ["turismo", "mapa", "descoberta"], peso: 1.1 },
  { id: 38, palavra: "Cozinhar", categoria: "Ações", dificuldade: "fácil", tags: ["comida", "receita", "fogo"], palavras_relacionadas: ["chef", "sabor", "ingredientes"], peso: 1.1 },
  { id: 39, palavra: "Procrastinar", categoria: "Ações", dificuldade: "difícil", tags: ["adiar", "preguiça", "tempo"], palavras_relacionadas: ["tarefa", "foco", "amanhã"], peso: 2.0 },
  { id: 40, palavra: "Meditar", categoria: "Ações", dificuldade: "médio", tags: ["paz", "mente", "respiração"], palavras_relacionadas: ["foco", "yoga", "calma"], peso: 1.5 },

  // ESPORTES / LAZER
  { id: 41, palavra: "Futebol", categoria: "Esportes", dificuldade: "fácil", tags: ["bola", "gol", "estádio"], palavras_relacionadas: ["seleção", "campo", "torcida"], peso: 1.0 },
  { id: 42, palavra: "Natação", categoria: "Esportes", dificuldade: "fácil", tags: ["piscina", "água", "nadar"], palavras_relacionadas: ["mergulho", "fôlego", "maratona"], peso: 1.1 },
  { id: 43, palavra: "Cinema", categoria: "Lazer", dificuldade: "fácil", tags: ["filme", "pipoca", "tela"], palavras_relacionadas: ["ator", "diretor", "bilheteria"], peso: 1.1 },
  { id: 44, palavra: "Acampamento", categoria: "Lazer", dificuldade: "médio", tags: ["barraca", "fogueira", "noite"], palavras_relacionadas: ["floresta", "trilha", "natureza"], peso: 1.4 },
  { id: 45, palavra: "Paraquedismo", categoria: "Esportes", dificuldade: "difícil", tags: ["salto", "céu", "adrenalina"], palavras_relacionadas: ["queda-livre", "altura", "avião"], peso: 2.2 },

  // OUTROS / VARIADOS
  { id: 46, palavra: "Astronauta", categoria: "Profissões", dificuldade: "fácil", tags: ["espaço", "foguete", "lua"], palavras_relacionadas: ["nasa", "universo", "astro"], peso: 1.3 },
  { id: 47, palavra: "Arqueólogo", categoria: "Profissões", dificuldade: "difícil", tags: ["fósseis", "história", "escavação"], palavras_relacionadas: ["dinossauro", "passado", "museu"], peso: 1.9 },
  { id: 48, palavra: "Caleidoscópio", categoria: "Objetos", dificuldade: "difícil", tags: ["cores", "formas", "brinquedo"], palavras_relacionadas: ["visão", "luz", "padrão"], peso: 2.3 },
  { id: 49, palavra: "Labirinto", categoria: "Conceitos", dificuldade: "médio", tags: ["caminho", "perdido", "saída"], palavras_relacionadas: ["quebra-cabeça", "desafio", "enigma"], peso: 1.6 },
  { id: 50, palavra: "Sustentabilidade", categoria: "Conceitos", dificuldade: "médio", tags: ["verde", "futuro", "ecologia"], palavras_relacionadas: ["reciclagem", "natureza", "equilíbrio"], peso: 1.5 },
  { id: 51, palavra: "Eletricidade", categoria: "Ciência", dificuldade: "fácil", tags: ["energia", "luz", "choque"], palavras_relacionadas: ["fio", "tomada", "eletron"], peso: 1.2 },
  { id: 52, palavra: "Magnetismo", categoria: "Ciência", dificuldade: "médio", tags: ["imã", "atração", "campo"], palavras_relacionadas: ["física", "norte", "metal"], peso: 1.6 },
  { id: 53, palavra: "Democracia", categoria: "Conceitos", dificuldade: "médio", tags: ["voto", "liberdade", "povo"], palavras_relacionadas: ["política", "direito", "sociedade"], peso: 1.5 },
  { id: 54, palavra: "Arquivista", categoria: "Profissões", dificuldade: "difícil", tags: ["documentos", "organização", "papel"], palavras_relacionadas: ["memória", "história", "fichário"], peso: 1.8 },
  { id: 55, palavra: "Metaverso", categoria: "Tecnologia", dificuldade: "médio", tags: ["virtual", "digital", "avatar"], palavras_relacionadas: ["futuro", "internet", "realidade"], peso: 1.6 },
  { id: 56, palavra: "Bússola", categoria: "Objetos", dificuldade: "fácil", tags: ["norte", "direção", "orientação"], palavras_relacionadas: ["mapa", "marujo", "trilha"], peso: 1.2 },
  { id: 57, palavra: "Alquimia", categoria: "História", dificuldade: "difícil", tags: ["ouro", "química", "antigo"], palavras_relacionadas: ["misticismo", "ciência", "transmutação"], peso: 2.0 },
  { id: 58, palavra: "Melodia", categoria: "Arte", dificuldade: "fácil", tags: ["som", "música", "notas"], palavras_relacionadas: ["harmonia", "ritmo", "canção"], peso: 1.1 },
  { id: 59, palavra: "Inovação", categoria: "Conceitos", dificuldade: "médio", tags: ["novo", "ideia", "futuro"], palavras_relacionadas: ["criatividade", "mudança", "mercado"], peso: 1.3 },
  { id: 60, palavra: "Gentileza", categoria: "Sentimentos", dificuldade: "fácil", tags: ["educação", "bondade", "ação"], palavras_relacionadas: ["respeito", "empatia", "amor"], peso: 1.0 }
];
