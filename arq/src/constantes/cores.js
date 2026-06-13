// constantes/cores.js
// Paleta de cores centralizada do TaskFlow.
// Todos os componentes e telas importam cores daqui —
// para mudar a aparência do app, basta alterar este arquivo.

const cores = {

  // ── Identidade visual ─────────────────────────────────────────────────────
  primaria:         '#d46240',   // cor principal do app (ativa, indicadores)
  laranja:          '#d46240',   // fundo do cabeçalho e da tela de login
  laranjaBotao:     '#d46240',   // fundo do BotaoPrimario

  // ── Fundos ────────────────────────────────────────────────────────────────
  fundoPeach:       '#f5e8de',   // fundo das telas autenticadas (Tarefas, Equipe, Conta)
  fundoCard:        '#fdf8f4',   // fundo de cards, modais e corpo de formulários
  branco:           '#ffffff',   // branco puro (cards, tab bar)

  // ── Campos de entrada ─────────────────────────────────────────────────────
  inputFundo:       '#fdf4ef',   // fundo dos campos de texto
  inputBorda:       '#e8c8b0',   // borda dos campos de texto

  // ── Cards e divisores ─────────────────────────────────────────────────────
  bordaCard:        '#ecddd4',   // borda de cards e linha divisória da tab bar

  // ── Textos ────────────────────────────────────────────────────────────────
  textoPrincipal:   '#2d1a10',   // texto escuro principal
  textoSuave:       '#9a7060',   // texto secundário e ícones inativos
  textoLink:        '#c05030',   // links e ações em texto
  placeholder:      '#bca090',   // texto de placeholder dos campos de entrada
  textoDestructivo: '#c03020',   // textos de ações destrutivas (ex: remover membro)

  // ── Botão secundário ──────────────────────────────────────────────────────
  botaoSecFundo:    '#fdf0e8',   // fundo do BotaoSecundario
  botaoSecBorda:    '#d46240',   // borda do BotaoSecundario
  botaoSecTexto:    '#a03818',   // texto do BotaoSecundario

  // ── Componentes específicos ───────────────────────────────────────────────
  avatarFundo:      '#e8956a',   // fundo do Avatar (círculo de iniciais)

  // ── Badges de prioridade (usados em SeletorPrioridade) ───────────────────
  prioridade: {
    alta:  { fundo: '#e8956a', texto: '#5a1a00' },
    media: { fundo: '#f5c46a', texto: '#5a3a00' },
    baixa: { fundo: '#a8c8a0', texto: '#1a4010' },
  },

  // ── Badges de status (usados em SeletorStatus) ───────────────────────────
  status: {
    em_progresso: { fundo: '#e8e0f8', texto: '#4a2890', icone: '🕐' },
    pendente:     { fundo: '#fde8c8', texto: '#7a4010', icone: '⚠️' },
    finalizado:   { fundo: '#c8e8c0', texto: '#1a4810', icone: '✅' },
  },

};

export default cores;
