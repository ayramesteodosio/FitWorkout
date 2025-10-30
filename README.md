# 🏋️ FitWorkout

Aplicativo completo e responsivo para acompanhar seu progresso fitness, consumo de água e treinos.

## ✨ Funcionalidades

### 🏠 Home
- Nome do projeto com design gradiente moderno
- Card de progresso de consumo de água com porcentagem visual
- Visualização dos treinos de hoje (status completo/pendente)
- Cards de estatísticas: treinos na semana e treinos criados
- Botões de ação rápida para registrar água e ver treinos

### 💧 Água
- Acompanhamento do consumo diário de água
- Meta diária personalizável (padrão: 2L)
- Barra de progresso visual
- Botões rápidos (250ml, 500ml, 1L)
- Histórico de consumo do dia

### 🏋️ Treinos
- Criar, editar e remover treinos
- Checklist de exercícios dentro de cada treino
- Registro de séries, repetições e peso
- Marcar exercícios como concluídos
- Visualização de treinos por data

### 📅 Calendário
- Visualização mensal de treinos
- Indicadores visuais nos dias com treinos
- Detalhes dos treinos ao selecionar um dia
- Status de conclusão dos exercícios

## 🚀 Como rodar

```bash
# Instalar dependências
npm install

# Iniciar servidor de desenvolvimento
npm run dev

# Build para produção
npm run build
```

## �� Design

- Layout moderno e sofisticado com gradientes azuis
- Totalmente responsivo (mobile-first)
- Navbar inferior para fácil navegação no celular
- Animações suaves e transições elegantes
- Modo escuro otimizado

## 💾 Armazenamento

Os dados são salvos localmente no navegador usando `localStorage`:
- ✅ Funciona offline
- ✅ Sem necessidade de servidor
- ✅ Dados persistem entre sessões

## 🔮 Próximos passos sugeridos

- Migrar para IndexedDB para grandes volumes de dados
- Adicionar autenticação de usuário
- Sincronização com backend/cloud
- Notificações para lembrete de água
- Gráficos de progresso e estatísticas
- Exportar dados (CSV/JSON)
- Tema claro/escuro
- PWA (Progressive Web App) com instalação

---

## Stack Técnico

- **React** 19.1 + **TypeScript**
- **Vite** para build rápido
- **CSS3** com variáveis CSS e gradientes
- **localStorage** para persistência
