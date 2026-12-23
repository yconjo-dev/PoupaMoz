# 🤝 Guia de Contribuição

Obrigado por considerar contribuir para o PoupaMoz! 🎉

## 📋 Como Contribuir

### 1. Fork e Clone

```bash
# Fork o repositório no GitHub
# Clone o seu fork
git clone https://github.com/seu-usuario/poupamoz.git
cd poupamoz
```

### 2. Crie uma Branch

```bash
git checkout -b feature/minha-feature
# ou
git checkout -b fix/meu-bugfix
```

### 3. Faça suas Alterações

- Escreva código limpo e bem documentado
- Siga as convenções do projeto
- Teste suas alterações
- Mantenha commits atômicos e descritivos

### 4. Commit

```bash
git add .
git commit -m "feat: adiciona nova funcionalidade X"
```

**Convenções de Commit:**
- `feat:` - Nova funcionalidade
- `fix:` - Correção de bug
- `docs:` - Apenas documentação
- `style:` - Formatação, sem mudança de código
- `refactor:` - Refatoração de código
- `test:` - Adicionar testes
- `chore:` - Manutenção, dependências, etc.

### 5. Push e Pull Request

```bash
git push origin feature/minha-feature
```

Abra um Pull Request no GitHub com:
- Título descritivo
- Descrição detalhada das mudanças
- Screenshots (se aplicável)
- Referência a issues relacionadas

## 🎨 Padrões de Código

### TypeScript
- Use tipagem forte sempre que possível
- Evite `any`
- Prefira interfaces para objetos
- Use enums para valores fixos

### React
- Componentes funcionais com hooks
- Props bem tipadas
- Nomes descritivos
- Componentes pequenos e focados

### Styling
- Use Tailwind CSS classes
- Siga o design system existente
- Mantenha consistência visual
- Responsive-first

### Nomes de Arquivos
- Componentes: `PascalCase.tsx`
- Utilitários: `camelCase.ts`
- Tipos: `index.ts` em pastas de tipos

## 🧪 Testes

Antes de submeter:

```bash
# Verificar erros de TypeScript
npm run build

# Executar linter
npm run lint

# Testar localmente
npm run dev
```

## 📝 Áreas para Contribuir

### 🐛 Bugs
- Reportar bugs com detalhes
- Incluir passos para reproduzir
- Adicionar screenshots se relevante

### ✨ Features
- Propor novas funcionalidades via issues
- Discutir antes de implementar features grandes
- Manter compatibilidade com funcionalidades existentes

### 📚 Documentação
- Melhorar README
- Adicionar comentários no código
- Criar tutoriais e guias

### 🌍 Localização
- Melhorar português de Moçambique
- Corrigir termos locais
- Adicionar expressões moçambicanas

### 🎨 UI/UX
- Melhorar design
- Adicionar animações
- Otimizar responsividade

## 💡 Ideias de Contribuição

- [ ] Adicionar testes unitários
- [ ] Melhorar acessibilidade (a11y)
- [ ] Adicionar modo offline
- [ ] Exportação de relatórios
- [ ] Integração com APIs bancárias
- [ ] Calculadora de investimentos
- [ ] Notificações push
- [ ] App mobile

## ❓ Dúvidas

Se tiver dúvidas:
- Abra uma issue
- Consulte a documentação
- Entre em contacto com os mantenedores

## 📜 Código de Conduta

- Seja respeitoso e inclusivo
- Aceite críticas construtivas
- Foque no que é melhor para o projeto
- Demonstre empatia com outros colaboradores

## 🎉 Reconhecimento

Todos os contribuidores serão reconhecidos no README!

---

🇲🇿 Obrigado por ajudar a fazer o PoupaMoz melhor!
