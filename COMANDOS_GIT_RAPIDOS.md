# ⚡ Comandos Git Rápidos - PoupaMoz

Referência rápida dos comandos mais usados.

---

## 🚀 Enviar para GitHub (Primeira Vez)

```powershell
# 1. Inicializar Git
git init

# 2. Adicionar todos os arquivos
git add .

# 3. Primeiro commit
git commit -m "feat: projeto PoupaMoz completo"

# 4. Renomear branch para main
git branch -M main

# 5. Adicionar repositório remoto (substitua SEU_USUARIO)
git remote add origin https://github.com/SEU_USUARIO/PoupaMoz.git

# 6. Enviar código
git push -u origin main
```

---

## 🔄 Atualizações (Depois da Primeira Vez)

```bash
# Ver o que mudou
git status

# Adicionar mudanças
git add .

# Criar commit com mensagem
git commit -m "feat: adiciona nova funcionalidade"

# Enviar para GitHub
git push
```

---

## 📝 Tipos de Commit

```bash
# Nova funcionalidade
git commit -m "feat: adiciona formulário de categorias"

# Correção de bug
git commit -m "fix: corrige cálculo de poupança"

# Atualização de documentação
git commit -m "docs: atualiza README"

# Mudanças de estilo/formatação
git commit -m "style: formata código com prettier"

# Refatoração
git commit -m "refactor: reorganiza estrutura de pastas"

# Testes
git commit -m "test: adiciona testes unitários"

# Manutenção
git commit -m "chore: atualiza dependências"
```

---

## 👥 Trabalhar em Equipe

```bash
# Buscar atualizações do GitHub
git pull

# Ver histórico de commits
git log --oneline

# Ver quem mudou o quê
git blame arquivo.tsx

# Ver diferenças
git diff
```

---

## 🌿 Branches (Ramificações)

```bash
# Criar nova branch
git checkout -b feature/nova-funcionalidade

# Ver todas as branches
git branch -a

# Trocar de branch
git checkout main

# Merge (juntar branches)
git merge feature/nova-funcionalidade

# Deletar branch
git branch -d feature/nova-funcionalidade
```

---

## ↩️ Desfazer Mudanças

```bash
# Desfazer mudanças não commitadas em um arquivo
git checkout -- arquivo.tsx

# Desfazer TODAS as mudanças não commitadas
git reset --hard

# Desfazer último commit (mantém mudanças)
git reset HEAD~1

# Desfazer último commit (apaga mudanças)
git reset --hard HEAD~1

# Voltar a um commit específico
git reset --hard HASH_DO_COMMIT
```

---

## 🔍 Informações

```bash
# Ver status atual
git status

# Ver histórico
git log

# Ver histórico resumido
git log --oneline --graph --all

# Ver configurações
git config --list

# Ver repositório remoto
git remote -v
```

---

## ⚙️ Configurações

```bash
# Configurar nome
git config --global user.name "Seu Nome"

# Configurar email
git config --global user.email "seu@email.com"

# Ver configurações
git config --list
```

---

## 🆘 Resolver Conflitos

Quando houver conflitos após `git pull`:

```bash
# 1. Abrir arquivos conflitantes
# 2. Procurar por:
#    <<<<<<< HEAD
#    seu código
#    =======
#    código do outro
#    >>>>>>> branch

# 3. Resolver manualmente (escolher qual manter)

# 4. Adicionar arquivo resolvido
git add arquivo-resolvido.tsx

# 5. Continuar o merge
git commit
```

---

## 🔐 Autenticação

### **Personal Access Token (PAT):**

Quando Git pedir senha:
1. Use o **token** (não a senha do GitHub)
2. Para criar token:
   - GitHub → Settings → Developer settings
   - Personal access tokens → Tokens (classic)
   - Generate new token
   - Marcar: `repo`
   - Copiar token e usar como senha

### **SSH (Alternativa):**

```bash
# 1. Gerar chave SSH
ssh-keygen -t ed25519 -C "seu@email.com"

# 2. Adicionar ao ssh-agent
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519

# 3. Copiar chave pública
cat ~/.ssh/id_ed25519.pub

# 4. Adicionar no GitHub (Settings → SSH keys)

# 5. Usar URL SSH
git remote set-url origin git@github.com:SEU_USUARIO/PoupaMoz.git
```

---

## 📦 Stash (Guardar Mudanças Temporariamente)

```bash
# Guardar mudanças temporariamente
git stash

# Ver stashes guardados
git stash list

# Aplicar último stash
git stash apply

# Aplicar e remover último stash
git stash pop

# Remover stash
git stash drop
```

---

## 🏷️ Tags (Versões)

```bash
# Criar tag
git tag v1.0.0

# Criar tag anotada
git tag -a v1.0.0 -m "Versão 1.0.0 - Release inicial"

# Ver tags
git tag

# Enviar tag para GitHub
git push origin v1.0.0

# Enviar todas as tags
git push --tags
```

---

## 🔄 Fluxo de Trabalho Recomendado

### **Trabalho Individual:**
```bash
git pull              # Atualizar
# fazer mudanças
git add .             # Adicionar
git commit -m "..."   # Commitar
git push              # Enviar
```

### **Trabalho em Equipe:**
```bash
git checkout -b feature/minha-feature  # Nova branch
# fazer mudanças
git add .
git commit -m "feat: minha feature"
git push -u origin feature/minha-feature
# Criar Pull Request no GitHub
# Aguardar revisão e merge
```

---

## 🎯 Comandos Mais Usados (Top 10)

```bash
1. git status          # Ver status
2. git add .           # Adicionar tudo
3. git commit -m "..." # Commitar
4. git push            # Enviar
5. git pull            # Buscar atualizações
6. git log             # Ver histórico
7. git diff            # Ver diferenças
8. git branch          # Ver branches
9. git checkout        # Trocar branch
10. git merge          # Juntar branches
```

---

## 📚 Recursos de Aprendizado

- **Git Book (PT-BR):** https://git-scm.com/book/pt-br/v2
- **GitHub Docs:** https://docs.github.com
- **Git Cheat Sheet:** https://training.github.com/downloads/github-git-cheat-sheet.pdf
- **Learn Git Branching:** https://learngitbranching.js.org/?locale=pt_BR

---

## 💡 Dicas

1. **Commit frequentemente** - pequenos commits são melhores
2. **Mensagens claras** - facilita entender o histórico
3. **Pull antes de Push** - evita conflitos
4. **Use branches** - para novas features
5. **Não commite** - node_modules, .env, arquivos grandes

---

🇲🇿 **Git Simplificado para PoupaMoz!** 🚀
