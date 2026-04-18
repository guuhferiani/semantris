# Semantris Local (Português-BR) 🧠🚀

Uma aplicação web inspirada no jogo **Semantris**, desenvolvida em **React** e **Vite**, que utiliza Inteligência Artificial local para processamento de linguagem natural.

![Semantris Preview](https://github.com/guuhferiani/semantris/raw/main/public/preview.png) *(Substitua por um print real após o deploy)*

## ✨ Funcionalidades

- **IA 100% Local**: Utiliza a biblioteca `Transformers.js` para rodar modelos de IA diretamente no navegador. Funciona totalmente offline após o download inicial do modelo.
- **Associação Semântica**: O sistema identifica a relação de significado entre a palavra digitada e as palavras no tabuleiro usando *Cosine Similarity*.
- **Visual Cyberpunk**: Interface inspirada no Semantris original com background animado de rede neural, efeitos neon e scanlines.
- **Base de Dados Rica**: Mais de 60 palavras categorizadas em Português-BR com diferentes níveis de dificuldade.
- **Persistência Local**: Recordes salvos automaticamente através do `IndexedDB`.
- **Arquitetura Modular**: Desenvolvido com foco em ensino, utilizando componentes React pequenos e reutilizáveis.

## 🛠️ Tecnologias Utilizadas

- **React + Vite** (Framework & Build)
- **Tailwind CSS v4** (Estilização)
- **Transformers.js** (IA Local - Modelo Multilingue)
- **Framer Motion** (Animações)
- **Dexie.js** (Banco de dados no navegador)
- **Lucide React** (Ícones)

## 🚀 Como Executar Localmente

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/guuhferiani/semantris.git
   cd semantris
   ```

2. **Instale as dependências:**
   ```bash
   npm install
   ```

3. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

4. **Acesse no navegador:**
   `http://localhost:5173`

> [!NOTE]
> No primeiro carregamento do Modo Arcade, o navegador baixará o modelo de IA (~120MB). O progresso será exibido na tela. Nas próximas vezes, o carregamento será instantâneo graças ao Cache Storage.

## 📁 Estrutura do Projeto

- `src/services/nlpWorker.js`: Web Worker para processamento pesado de IA.
- `src/data/wordDatabase.js`: Base de dados estruturada das palavras.
- `src/components/game/`: Componentes modulares da interface de jogo.
- `src/hooks/useNLPEngine.js`: Hook para interação simplificada com a IA.

## 📄 Licença

Este projeto está sob a licença [MIT](LICENSE).

---
Desenvolvido com foco no aprendizado de IA e Desenvolvimento Web Moderno.
