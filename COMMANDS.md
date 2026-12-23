# 🔧 Comandos Úteis - PoupaMoz

Referência rápida de comandos para trabalhar com o projeto.

## 📦 Instalação e Setup

```bash
# Instalar dependências
npm install

# Instalar dependência específica
npm install nome-do-pacote

# Instalar dependência de desenvolvimento
npm install -D nome-do-pacote

# Atualizar dependências
npm update

# Verificar pacotes desatualizados
npm outdated
```

## 🚀 Desenvolvimento

```bash
# Iniciar servidor de desenvolvimento
npm run dev

# Iniciar com porta específica
npm run dev -- --port 3000

# Iniciar e abrir no navegador
npm run dev -- --open

# Iniciar com acesso na rede local
npm run dev -- --host
```

## 🏗️ Build

```bash
# Criar build de produção
npm run build

# Preview da build
npm run preview

# Build e preview
npm run build && npm run preview
```

## 🧹 Linting e Formatação

```bash
# Executar ESLint
npm run lint

# Executar ESLint e corrigir automaticamente
npm run lint -- --fix

# Formatar com Prettier (se configurado)
npx prettier --write .

# Verificar formatação
npx prettier --check .
```

## 🧪 TypeScript

```bash
# Verificar erros de TypeScript
npx tsc --noEmit

# Verificar específico
npx tsc --noEmit src/pages/Dashboard.tsx

# Watch mode
npx tsc --noEmit --watch
```

## 📊 Análise e Performance

```bash
# Analisar tamanho do bundle
npm run build -- --analyze

# Verificar dependências não usadas
npx depcheck

# Audit de segurança
npm audit

# Corrigir vulnerabilidades
npm audit fix
```

## 🧰 Git

```bash
# Inicializar repositório
git init

# Adicionar todos os arquivos
git add .

# Commit
git commit -m "feat: mensagem do commit"

# Push para o GitHub
git remote add origin https://github.com/seu-usuario/poupamoz.git
git branch -M main
git push -u origin main

# Ver status
git status

# Ver histórico
git log --oneline
```

## 🌐 Deploy

### Vercel
```bash
# Instalar Vercel CLI
npm i -g vercel

# Deploy
vercel

# Deploy em produção
vercel --prod
```

### Netlify
```bash
# Instalar Netlify CLI
npm i -g netlify-cli

# Deploy
netlify deploy

# Deploy em produção
netlify deploy --prod
```

### GitHub Pages
```bash
# Adicionar script no package.json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}

# Instalar gh-pages
npm install -D gh-pages

# Deploy
npm run deploy
```

## 🔍 Debugging

```bash
# Ver versões
node --version
npm --version

# Limpar cache do npm
npm cache clean --force

# Remover node_modules e reinstalar
rm -rf node_modules package-lock.json
npm install

# Ver configuração do npm
npm config list
```

## 📱 Testes (Mobile/Responsive)

```bash
# Iniciar com host para testar em mobile
npm run dev -- --host

# O terminal mostrará algo como:
# Network: http://192.168.1.100:5173/
# Use esse endereço no seu smartphone
```

## 🧩 Adicionar Novas Dependências

```bash
# React Icons
npm install react-icons

# Axios para HTTP
npm install axios

# React Query
npm install @tanstack/react-query

# Framer Motion para animações
npm install framer-motion

# React Toastify para notificações
npm install react-toastify
```

## 🛠️ Manutenção

```bash
# Verificar integridade do projeto
npm doctor

# Listar scripts disponíveis
npm run

# Ver informações do pacote
npm view poupamoz

# Ver árvore de dependências
npm list --depth=0
```

## 📝 Scripts Personalizados

Adicione ao `package.json`:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "preview": "vite preview",
    "lint": "eslint . --ext ts,tsx",
    "lint:fix": "eslint . --ext ts,tsx --fix",
    "format": "prettier --write .",
    "type-check": "tsc --noEmit",
    "clean": "rm -rf dist node_modules",
    "reinstall": "npm run clean && npm install"
  }
}
```

## 🎯 Atalhos VS Code

```
Ctrl + ` - Abrir terminal integrado
Ctrl + P - Buscar arquivo
Ctrl + Shift + P - Command Palette
Ctrl + B - Toggle sidebar
F5 - Debug
Ctrl + K, Ctrl + 0 - Fechar todos os folders
```

## 📚 Recursos Úteis

```bash
# Documentação do React
open https://react.dev

# Documentação do TypeScript
open https://www.typescriptlang.org/docs

# Tailwind CSS docs
open https://tailwindcss.com/docs

# Recharts examples
open https://recharts.org/en-US/examples
```

## 🆘 Troubleshooting

```bash
# Porta em uso
# Fechar processo na porta 5173
# Windows:
netstat -ano | findstr :5173
taskkill /PID <PID> /F

# Problemas de permissão (Linux/Mac)
sudo npm install

# Limpar tudo e recomeçar
rm -rf node_modules package-lock.json dist
npm cache clean --force
npm install
```

---

💡 **Dica**: Adicione estes comandos ao seu favoritos ou crie aliases no seu shell para acesso rápido!

🇲🇿 Feito com ❤️ para Moçambique
