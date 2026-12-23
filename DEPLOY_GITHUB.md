# 🚀 Como Enviar PoupaMoz para o GitHub

Guia completo para colocar o projeto no GitHub e compartilhar com sua equipe.

---

## 📋 Pré-requisitos

### **1. Ter Git Instalado**

**Verificar se tem Git:**
```bash
git --version
```

**Se não tiver, baixe aqui:**
- Windows: https://git-scm.com/download/win
- Instale com configurações padrão

### **2. Ter Conta no GitHub**

Se não tiver:
- Acesse: https://github.com
- Clique em "Sign up"
- Crie sua conta gratuitamente

---

## 🎯 Passo a Passo

### **OPÇÃO 1: Script Automático (Mais Fácil) ⭐**

```powershell
# 1. Permitir execução de scripts
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass

# 2. Executar script
.\deploy-github.ps1
```

Depois siga as instruções que aparecerem.

---

### **OPÇÃO 2: Manual (Passo a Passo)**

#### **Passo 1: Criar Repositório no GitHub**

1. Acesse: https://github.com
2. Faça login
3. Clique no **"+"** (canto superior direito)
4. Selecione **"New repository"**

**Configurações:**
- **Repository name:** `PoupaMoz`
- **Description:** `Dashboard de Gestão Financeira para Moçambique 🇲🇿`
- **Visibilidade:**
  - **Public** = Qualquer pessoa pode ver
  - **Private** = Só você e quem você convidar
- **NÃO marque:** README, .gitignore, license (já temos tudo)

5. Clique em **"Create repository"**
6. **COPIE A URL** que aparece (algo como: `https://github.com/seu-usuario/PoupaMoz.git`)

---

#### **Passo 2: Inicializar Git Local**

Abra o PowerShell na pasta do projeto:

```powershell
# 1. Inicializar repositório
git init

# 2. Adicionar todos os arquivos
git add .

# 3. Criar primeiro commit
git commit -m "feat: projeto PoupaMoz completo com autenticacao e CRUD"

# 4. Renomear branch para main
git branch -M main
```

---

#### **Passo 3: Conectar com GitHub**

**Substitua** `SEU_USUARIO` pelo seu usuário do GitHub:

```bash
# Adicionar repositório remoto
git remote add origin https://github.com/SEU_USUARIO/PoupaMoz.git

# Enviar código
git push -u origin main
```

**Se pedir credenciais:**
- Username: seu usuário do GitHub
- Password: **NÃO** é sua senha! É um **Personal Access Token**

---

#### **Passo 4: Criar Personal Access Token (Se Necessário)**

Se pedir senha e não funcionar:

1. GitHub → **Settings** (seu perfil)
2. **Developer settings** (fim da barra lateral)
3. **Personal access tokens** → **Tokens (classic)**
4. **Generate new token** → **Generate new token (classic)**
5. **Note:** "PoupaMoz Token"
6. **Expiration:** 90 days
7. **Marque:** `repo` (todas as opções)
8. **Generate token**
9. **COPIE O TOKEN** (não vai ver novamente!)
10. Use o token como senha quando Git pedir

---

## 🎉 Pronto! Projeto no GitHub!

Agora acesse:
```
https://github.com/SEU_USUARIO/PoupaMoz
```

Você verá todos os arquivos lá! 🎊

---

## 👥 Como Compartilhar com a Equipe

### **Se Repositório é Public:**

Basta enviar o link:
```
https://github.com/SEU_USUARIO/PoupaMoz
```

Eles podem:
- Ver o código
- Clonar: `git clone https://github.com/SEU_USUARIO/PoupaMoz.git`
- Fazer fork

---

### **Se Repositório é Private:**

#### **Opção A: Adicionar Colaboradores**

1. GitHub → Seu repositório
2. **Settings** → **Collaborators**
3. **Add people**
4. Digite username ou email deles
5. Envie convite
6. Eles aceitam e têm acesso

#### **Opção B: Adicionar à Organização**

Se sua empresa tem organização GitHub:
1. Crie repositório na organização
2. Configure permissões por equipe

---

## 🔄 Atualizações Futuras

Quando fizer mudanças:

```bash
# 1. Ver o que mudou
git status

# 2. Adicionar mudanças
git add .

# 3. Criar commit
git commit -m "feat: adiciona nova funcionalidade X"

# 4. Enviar para GitHub
git push
```

---

## 📝 Mensagens de Commit

Use convenção semântica:

```bash
feat: nova funcionalidade
fix: correção de bug
docs: apenas documentação
style: formatação de código
refactor: refatoração
test: testes
chore: manutenção
```

**Exemplos:**
```bash
git commit -m "feat: adiciona formulário de categorias"
git commit -m "fix: corrige cálculo de poupança"
git commit -m "docs: atualiza README com instruções"
```

---

## 🌐 Deploy Online (Bonus)

Quer hospedar online? Use um destes (grátis):

### **Vercel (Recomendado):**

1. Acesse: https://vercel.com
2. Login com GitHub
3. **Import Project**
4. Selecione `PoupaMoz`
5. Configurações detectadas automaticamente
6. **Deploy**
7. Pronto! URL tipo: `poupamoz.vercel.app`

### **Netlify:**

1. Acesse: https://netlify.com
2. Login com GitHub
3. **New site from Git**
4. Selecione repositório
5. Build command: `npm run build`
6. Publish directory: `dist`
7. **Deploy**

### **GitHub Pages:**

```bash
# 1. Instalar gh-pages
npm install -D gh-pages

# 2. Adicionar scripts no package.json
"scripts": {
  "predeploy": "npm run build",
  "deploy": "gh-pages -d dist"
}

# 3. Configurar base no vite.config.ts
export default defineConfig({
  base: '/PoupaMoz/',
  // ... resto
})

# 4. Deploy
npm run deploy
```

Acesse em: `https://seu-usuario.github.io/PoupaMoz/`

---

## 📚 Recursos Úteis

**Documentação:**
- Git: https://git-scm.com/doc
- GitHub: https://docs.github.com
- Vercel: https://vercel.com/docs
- Netlify: https://docs.netlify.com

**Tutoriais:**
- Git Basics: https://git-scm.com/book/en/v2/Getting-Started-Git-Basics
- GitHub Flow: https://guides.github.com/introduction/flow/

---

## ❓ Problemas Comuns

### **"git: command not found"**
- Git não está instalado ou não está no PATH
- Instale: https://git-scm.com/download/win
- Reinicie o PowerShell

### **"Permission denied"**
- Use Personal Access Token ao invés de senha
- Ou configure SSH: https://docs.github.com/en/authentication/connecting-to-github-with-ssh

### **"failed to push some refs"**
- Alguém fez mudanças no GitHub
- Faça: `git pull --rebase` depois `git push`

### **Senha não funciona**
- GitHub não aceita mais senha nos comandos git
- Use Personal Access Token (veja Passo 4 acima)

---

## ✅ Checklist

Antes de compartilhar, verifique:

- [ ] README.md atualizado e completo
- [ ] Sem dados sensíveis (senhas, tokens, keys)
- [ ] .gitignore configurado (node_modules ignorado)
- [ ] Projeto funciona (npm install + npm run dev)
- [ ] Instruções claras de instalação
- [ ] Screenshots ou GIF demo (opcional mas impressionante)

---

## 🎨 Melhorar README (Opcional)

Adicione ao README.md:

```markdown
## 📸 Screenshots

### Dashboard
![Dashboard](screenshots/dashboard.png)

### Login
![Login](screenshots/login.png)

## 🚀 Demo Online
Acesse: https://poupamoz.vercel.app

## 👥 Equipe
- Seu Nome - [@seu-github](https://github.com/seu-usuario)
```

---

## 🎯 Resumo dos Comandos

```bash
# Setup inicial
git init
git add .
git commit -m "feat: projeto inicial"
git branch -M main
git remote add origin URL_DO_REPOSITORIO
git push -u origin main

# Atualizações
git add .
git commit -m "feat: descrição da mudança"
git push

# Ver status
git status
git log --oneline

# Desfazer mudanças
git checkout -- arquivo.txt  # Desfazer mudanças não commitadas
git reset HEAD~1              # Desfazer último commit (mantém mudanças)
```

---

## 🏆 Próximo Nível

Depois de dominar o básico:

- [ ] Branches para features (`git checkout -b feature/nova-funcionalidade`)
- [ ] Pull Requests para revisão de código
- [ ] GitHub Actions para CI/CD
- [ ] Issues para tracking de bugs e features
- [ ] Projects para gerenciamento de tarefas
- [ ] Wiki para documentação extensa

---

🇲🇿 **Sucesso no GitHub!** 🚀

**Qualquer dúvida, estou aqui para ajudar!** 💪
