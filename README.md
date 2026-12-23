# 🇲🇿 PoupaMoz - Gestão Financeira Pessoal para Moçambique

[![React](https://img.shields.io/badge/React-18.2-blue.svg)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-blue.svg)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8.svg)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-5.0-646cff.svg)](https://vitejs.dev/)

Dashboard moderno e completo de gestão financeira pessoal, desenvolvido especialmente para o contexto moçambicano. Gerencie suas despesas, receitas, metas de poupança e xitiques de forma simples e intuitiva.

![PoupaMoz Dashboard](https://via.placeholder.com/1200x600/22c55e/ffffff?text=PoupaMoz+Dashboard)

## ✨ Funcionalidades

### 🔐 Sistema de Autenticação
- **Login e Registro** com validação completa
- **Proteção de rotas** - acesso apenas para usuários autenticados
- **Menu de usuário** com avatar e logout
- **Persistência de sessão** no localStorage

### 📊 Dashboard Principal
- **Overview financeiro** com cards animados de receitas, despesas e poupança
- **Gráficos interativos** mostrando tendências mensais
- **Análise de gastos** por categoria com visualizações em pizza e barra
- **Transações recentes** com filtros e busca avançada
- **Indicadores de tendência** comparando com mês anterior

### 💰 Gestão de Transações
- Registro completo de receitas e despesas
- **Categorias localizadas** (Habitação, Chapa, EDM, Vodacom/Movitel, etc.)
- **Métodos de pagamento** moçambicanos (M-Pesa, e-Mola, Mkesh)
- Filtros avançados por tipo, categoria e data
- Tabela responsiva com ordenação

### 📈 Analytics & Insights
- **Taxa de poupança** mensal
- **Gasto diário médio**
- **Comparação com salário mínimo** moçambicano
- **Maior despesa** do mês
- **Insights inteligentes** com recomendações personalizadas
- Gráficos de despesas por categoria

### 🎯 Metas de Poupança
- Criação e acompanhamento de metas financeiras
- **Progress bars animadas** para cada meta
- Cálculo automático de valores restantes
- Status visual de metas concluídas
- Categorias de metas (Emergência, Viagem, Tecnologia, Educação)

### 👥 Gestão de Xitique
- Gerenciamento de **grupos de poupança rotativos**
- Tracking de membros e quem já recebeu
- **Calendário de rondas**
- Cálculo automático de valores totais
- Histórico completo de cada grupo

### ⚙️ Configurações
- Suporte para múltiplas moedas (MZN, USD, EUR, ZAR)
- Tema claro e escuro
- Preferências personalizáveis
- Interface em Português de Moçambique

## 🚀 Tecnologias

- **React 18** - Framework UI
- **TypeScript** - Tipagem estática
- **Vite** - Build tool ultrarrápido
- **Tailwind CSS** - Styling utility-first
- **Zustand** - State management leve e performático
- **Recharts** - Visualização de dados
- **React Router** - Navegação
- **React Hook Form + Zod** - Formulários e validação
- **Lucide React** - Ícones modernos
- **date-fns** - Manipulação de datas

## 📦 Instalação

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/poupamoz.git

# Entre na pasta
cd poupamoz

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

O aplicativo estará disponível em `http://localhost:5173`

## 🛠️ Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev

# Build para produção
npm run build

# Preview da build
npm run preview

# Lint
npm run lint
```

## 📱 Responsividade

PoupaMoz é totalmente responsivo e funciona perfeitamente em:
- 💻 Desktop
- 📱 Tablets
- 📱 Smartphones

## 🎨 Contexto Moçambicano

### Categorias Localizadas
- 🏠 Habitação (Renda, EDM, Água)
- 🚗 Transporte (Chapa, TPM, My Love)
- 🍽️ Alimentação (Shoprite, Supermercado, Mercado)
- 📱 Comunicação (Vodacom, Movitel, Tmcel)
- 🏥 Saúde (Hospital, Farmácia)
- 🎓 Educação (Propinas, Material escolar)
- 👨‍👩‍👧 Família (Apoio familiar)
- 💼 Negócios (Licenças, taxas)
- 🎉 Eventos (Lobolo, festas, cerimónias)

### Métodos de Pagamento
- 💵 Dinheiro
- 📱 M-Pesa
- 📱 e-Mola
- 📱 Mkesh
- 💳 Cartão Bancário
- 🏦 Transferência Bancária

### Moedas Suportadas
- 🇲🇿 Metical (MT)
- 💵 Dólar Americano ($)
- 💶 Euro (€)
- 🇿🇦 Rand Sul-Africano (R)

## 📊 Dados Mock

O projeto inclui dados mock realistas para demonstração, incluindo:
- Transações dos últimos 6 meses
- Despesas típicas moçambicanas (renda, EDM, chapa, supermercado, etc.)
- Metas de poupança variadas
- Grupos de xitique activos

## 🤝 Contribuindo

Contribuições são bem-vindas! Sintam-se à vontade para:

1. Fazer fork do projeto
2. Criar uma branch para sua feature (`git checkout -b feature/MinhaFeature`)
3. Commit suas mudanças (`git commit -m 'Adiciona MinhaFeature'`)
4. Push para a branch (`git push origin feature/MinhaFeature`)
5. Abrir um Pull Request

## 📝 Roadmap

- [ ] Exportação de relatórios em PDF/CSV
- [ ] Gráficos de projeções futuras
- [ ] Notificações de vencimento de contas
- [ ] Calculadora de lobolo
- [ ] Integração com APIs bancárias moçambicanas
- [ ] App mobile (React Native)
- [ ] Modo offline com sincronização
- [ ] Backup na nuvem



## 👨‍💻 Autor

Desenvolvido por DevStack Foundation

---

🇲🇿 **PoupaMoz** - Gestão Financeira Feita em Moçambique, para Moçambicanos!
