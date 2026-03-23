# HumanAI — Humanizador de Textos com IA

Site completo para humanizar textos gerados por inteligência artificial, powered by Claude AI.

---

## 📁 Estrutura do projeto

```
humanai-v2/
├── index.html                   ← Site completo (frontend)
├── netlify.toml                 ← Configuração de deploy
├── netlify/
│   └── functions/
│       └── humanize.js          ← Função serverless (proxy seguro da API)
└── README.md
```

---

## 🚀 Deploy no Netlify via GitHub (RECOMENDADO)

### Passo 1 — Suba para o GitHub
1. Crie um repositório no GitHub
2. Faça upload de **todos os arquivos** mantendo a estrutura de pastas acima
3. Confirme que `netlify/functions/humanize.js` está no lugar certo

### Passo 2 — Conecte ao Netlify
1. Acesse [app.netlify.com](https://app.netlify.com) e faça login
2. Clique em **"Add new site" → "Import an existing project"**
3. Escolha **GitHub** e selecione o repositório

### Passo 3 — Configurações de build
Preencha **exatamente** assim:

| Campo | Valor |
|-------|-------|
| Branch to deploy | `main` |
| Base directory | *(deixe vazio)* |
| Build command | *(deixe vazio)* |
| Publish directory | *(deixe vazio)* |
| Functions directory | `netlify/functions` |

### Passo 4 — Deploy!
Clique em **"Deploy site"** e aguarde ~30 segundos.

---

## 🔧 Deploy via Drag & Drop (mais rápido)

1. Acesse [app.netlify.com](https://app.netlify.com)
2. Na página inicial, arraste a **pasta inteira `humanai-v2/`** para a área de deploy
3. Pronto! O Netlify detecta automaticamente o `netlify.toml`

---

## 🔑 Configuração da API (opcional)

Você pode configurar a chave da Anthropic como **variável de ambiente** no Netlify:

1. No Netlify: **Site settings → Environment variables**
2. Clique em **"Add variable"**
3. Nome: `ANTHROPIC_API_KEY`
4. Valor: sua chave `sk-ant-...`

Com isso, os visitantes **não precisam inserir a chave** — ela fica segura no servidor.

Se não configurar, cada usuário insere a própria chave no site.

---

## ✨ Funcionalidades

- 🎭 **6 tons** de escrita (natural, formal, casual, acadêmico, criativo, jornalístico)
- ⚖️ **3 níveis** de intensidade (leve, moderado, intenso)
- 🌍 **3 idiomas** (Português, English, Español)
- 🔒 **Proxy serverless** — sem CORS, sem exposição de chave
- 📊 Estatísticas de palavras e variação
- 📋 Copiar com um clique
- ❓ Seção FAQ interativa
- 📱 100% responsivo (mobile-friendly)

---

## 🛠️ Desenvolvimento local

```bash
npm install -g netlify-cli
netlify login
netlify dev
```

Acesse em `http://localhost:8888`
