# 📁 Estrutura do Projeto PoupaMoz

## 🗂️ Visão Geral

```
PoupaMoz/
├── public/                 # Arquivos públicos estáticos
│   └── logo.svg           # Logo do aplicativo
├── src/                   # Código fonte
│   ├── components/        # Componentes React
│   │   ├── dashboard/    # Componentes do Dashboard
│   │   ├── layout/       # Layout (Sidebar, Header)
│   │   └── ui/           # Componentes UI reutilizáveis
│   ├── data/             # Dados mock
│   ├── lib/              # Utilitários e constantes
│   ├── pages/            # Páginas da aplicação
│   ├── store/            # State management (Zustand)
│   ├── types/            # Tipos TypeScript
│   ├── App.tsx           # Componente principal
│   ├── main.tsx          # Entry point
│   └── index.css         # Estilos globais
├── .env.example          # Exemplo de variáveis de ambiente
├── .eslintrc.cjs         # Configuração ESLint
├── .gitignore            # Arquivos ignorados pelo Git
├── .prettierrc           # Configuração Prettier
├── CONTRIBUTING.md       # Guia de contribuição
├── INSTALL.md            # Guia de instalação
├── LICENSE               # Licença MIT
├── README.md             # Documentação principal
├── package.json          # Dependências e scripts
├── postcss.config.js     # Configuração PostCSS
├── tailwind.config.js    # Configuração Tailwind CSS
├── tsconfig.json         # Configuração TypeScript
├── tsconfig.node.json    # TypeScript config para Vite
└── vite.config.ts        # Configuração Vite
```

## 📄 Descrição dos Arquivos Principais

### `/src/components/`

#### Dashboard Components
- **ExpensesByCategory.tsx** - Gráfico de pizza com despesas por categoria
- **MonthlyOverview.tsx** - Gráfico de linhas com overview mensal
- **RecentTransactions.tsx** - Lista das transações mais recentes
- **StatCard.tsx** - Cards de estatísticas com ícones e tendências

#### Layout Components
- **Layout.tsx** - Layout principal da aplicação
- **Sidebar.tsx** - Menu lateral de navegação
- **Header.tsx** - Cabeçalho com tema e informações do usuário

#### UI Components
- **Badge.tsx** - Badges/etiquetas para categorias e status
- **Button.tsx** - Botão reutilizável com variantes
- **Card.tsx** - Card container com header, content, footer
- **Input.tsx** - Input de texto estilizado
- **Label.tsx** - Label para formulários
- **Select.tsx** - Dropdown select estilizado

### `/src/pages/`

- **Dashboard.tsx** - Página principal com overview financeiro
- **Transactions.tsx** - Gestão de transações com filtros e tabela
- **Analytics.tsx** - Análises detalhadas e insights
- **Goals.tsx** - Gestão de metas de poupança
- **Xitique.tsx** - Gestão de grupos de xitique
- **Settings.tsx** - Configurações do app (moeda, tema)

### `/src/data/`

- **mockData.ts** - Dados de exemplo (transações, metas, xitiqu es)

### `/src/lib/`

- **constants.ts** - Constantes (categorias, moedas, providers)
- **utils.ts** - Funções utilitárias (formatação, cálculos)

### `/src/store/`

- **useStore.ts** - State global usando Zustand com persistência

### `/src/types/`

- **index.ts** - Tipos TypeScript para Transaction, Goal, Xitique, etc.

## 🎨 Padrões de Design

### Componentes
- **Funcionais** com hooks
- **Props tipadas** com TypeScript
- **Composição** sobre herança
- **Componentes pequenos** e focados

### Estilização
- **Tailwind CSS** para styling
- **Classes utilitárias** responsivas
- **Dark mode** support
- **Design system** consistente

### Estado
- **Zustand** para estado global
- **LocalStorage** para persistência
- **React hooks** para estado local

### Roteamento
- **React Router v6**
- **Layout** com Outlet
- **Navegação** programática

## 🔄 Fluxo de Dados

```
User Action
    ↓
Component Event Handler
    ↓
Zustand Store Action
    ↓
State Update
    ↓
Component Re-render
    ↓
LocalStorage Sync (persist middleware)
```

## 📊 Features Implementadas

✅ Dashboard com overview financeiro
✅ Gestão de transações (CRUD)
✅ Analytics e insights
✅ Metas de poupança
✅ Gestão de xitique
✅ Configurações (moeda, tema)
✅ Dark mode
✅ Responsividade completa
✅ Dados mock realistas
✅ Gráficos interativos
✅ Filtros e busca
✅ Persistência local
✅ Tipos TypeScript completos

## 🚀 Próximas Features (Roadmap)

- [ ] Formulários para adicionar/editar dados
- [ ] Exportação de relatórios (PDF/CSV)
- [ ] Notificações
- [ ] PWA (Progressive Web App)
- [ ] Backend integration
- [ ] Autenticação
- [ ] Multi-usuários
- [ ] Sincronização cloud

## 🛠️ Stack Tecnológica

| Tecnologia | Versão | Uso |
|------------|--------|-----|
| React | 18.2 | UI Framework |
| TypeScript | 5.2 | Tipagem |
| Vite | 5.0 | Build tool |
| Tailwind CSS | 3.4 | Styling |
| Zustand | 4.4 | State management |
| React Router | 6.20 | Routing |
| Recharts | 2.10 | Charts |
| React Hook Form | 7.49 | Forms |
| Zod | 3.22 | Validation |
| Lucide React | 0.294 | Icons |
| date-fns | 3.0 | Date utils |

## 📝 Convenções de Código

### Nomes
- Componentes: `PascalCase`
- Funções/variáveis: `camelCase`
- Constantes: `UPPER_SNAKE_CASE`
- Tipos/Interfaces: `PascalCase`

### Arquivos
- Componentes: `.tsx`
- Utilitários: `.ts`
- Estilos: `.css`
- Config: `.js` ou `.ts`

### Imports
```typescript
// 1. External libraries
import { useState } from 'react'

// 2. Internal components/utils
import { Card } from '@/components/ui/Card'

// 3. Types
import { Transaction } from '@/types'

// 4. Relative imports
import { formatCurrency } from '../utils'
```

## 🎯 Boas Práticas

1. **Componentes pequenos e focados**
2. **Props bem tipadas**
3. **Hooks customizados** quando necessário
4. **Memoização** para performance
5. **Comentários** em lógica complexa
6. **Testes** (a implementar)
7. **Commits semânticos**

---

🇲🇿 Feito com ❤️ para Moçambique
