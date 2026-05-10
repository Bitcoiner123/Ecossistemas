# Ecossistemas — App de Estudo

Guia de estudo interativo sobre ecossistemas com teoria, simulações, quizzes gerados por IA e tutor especializado.

## Estrutura do projeto

```
ecossistemas/
├── app/
│   ├── api/
│   │   └── claude/
│   │       └── route.js        ← proxy seguro para a API da Anthropic
│   ├── components/
│   │   └── EcossistemaApp.jsx  ← app principal (todo o código React)
│   ├── layout.jsx
│   └── page.jsx
├── .env.local                  ← sua chave de API (NÃO sobe para o GitHub)
├── .env.local.example          ← modelo do .env
├── next.config.js
└── package.json
```

## Como rodar localmente

### 1. Instalar dependências
```bash
npm install
```

### 2. Configurar a chave da API
```bash
cp .env.local.example .env.local
```
Edite o `.env.local` e substitua `AIzaSUA_CHAVE_AQUI` pela sua chave real.
Crie uma gratuitamente em: https://aistudio.google.com → Get API key

### 3. Rodar em modo desenvolvimento
```bash
npm run dev
```
Acesse em: http://localhost:3000

---

## Como publicar no Vercel (grátis)

1. Crie uma conta em https://vercel.com
2. Suba o projeto para um repositório no GitHub
3. No Vercel, clique em "Import Project" e selecione o repositório
4. Em "Environment Variables", adicione:
   - Nome: `GEMINI_API_KEY`
   - Valor: sua chave do Google AI Studio
5. Clique em "Deploy"

Pronto — o app ficará online em uma URL pública do tipo `ecossistemas.vercel.app`.

**Importante:** o arquivo `.env.local` NUNCA deve ser enviado ao GitHub.
Adicione ao `.gitignore`:
```
.env.local
```

---

## Funcionalidades

- 9 módulos cobrindo todos os aspectos da ecologia de ecossistemas
- Teoria aprofundada de nível universitário (4–5 seções por módulo)
- Simulações interativas: Lotka-Volterra (predador-presa) e Pirâmide de energia
- Quiz de 4 questões gerado dinamicamente por IA (nível avançado)
- Tutor IA especializado por módulo
- Progresso e histórico do tutor salvos no localStorage do navegador
