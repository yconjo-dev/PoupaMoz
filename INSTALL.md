# 📦 Guia de Instalação - PoupaMoz

Este guia vai ajudá-lo a configurar e executar o PoupaMoz no seu computador.

## 📋 Pré-requisitos

Antes de começar, certifique-se de ter instalado:

### 1. Node.js (v18 ou superior)

**Windows:**
- Baixe o instalador em: https://nodejs.org/
- Execute o instalador e siga as instruções
- Reinicie o terminal após a instalação

**Verificar instalação:**
```bash
node --version
npm --version
```

## 🚀 Instalação

### Passo 1: Instalar Dependências

Abra o terminal na pasta do projeto e execute:

```bash
npm install
```

Este comando vai instalar todas as bibliotecas necessárias. Pode demorar alguns minutos.

### Passo 2: Iniciar o Servidor de Desenvolvimento

Após a instalação, execute:

```bash
npm run dev
```

### Passo 3: Abrir no Navegador

O terminal vai mostrar algo como:

```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

Abra o navegador e acesse: **http://localhost:5173/**

## 🎉 Pronto!

O PoupaMoz agora está rodando no seu computador!

## 🔧 Comandos Úteis

```bash
# Iniciar servidor de desenvolvimento
npm run dev

# Criar versão de produção
npm run build

# Visualizar versão de produção
npm run preview

# Verificar erros de código
npm run lint
```

## ❓ Problemas Comuns

### Erro: "command not found: npm"
- Instale o Node.js conforme instruções acima

### Erro durante npm install
- Delete a pasta `node_modules` e o ficheiro `package-lock.json`
- Execute `npm install` novamente

### Porta 5173 já está em uso
- Feche outras aplicações que possam estar usando a porta
- Ou o Vite automaticamente usará outra porta (5174, 5175, etc.)

### Erros de TypeScript
- Execute `npm run build` para ver todos os erros
- Verifique se todos os ficheiros foram criados correctamente

## 📱 Acesso em Dispositivos Móveis

Para testar em smartphone/tablet na mesma rede:

```bash
npm run dev -- --host
```

O terminal mostrará o endereço de rede (ex: http://192.168.1.100:5173/)

## 🏗️ Build para Produção

Para criar uma versão optimizada:

```bash
npm run build
```

Os ficheiros serão gerados na pasta `dist/`

## 🌐 Deploy

Pode fazer deploy gratuito em:

- **Vercel**: https://vercel.com
- **Netlify**: https://netlify.com
- **GitHub Pages**: https://pages.github.com

## 💡 Dicas

1. Use um editor de código moderno como VS Code
2. Instale extensões úteis:
   - ESLint
   - Prettier
   - Tailwind CSS IntelliSense
3. Mantenha o Node.js actualizado

## 📞 Suporte

Se encontrar problemas, verifique:
- README.md para documentação completa
- Logs de erro no terminal
- Console do navegador (F12)

---

🇲🇿 Feito com ❤️ para Moçambique
