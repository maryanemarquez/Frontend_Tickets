// componentes/ModalNovaTarefa.js
// Modal completo de criação de tarefa.
// Reúne todos os componentes de formulário em um único lugar.

import React, { useState } from 'react';
import { View, ScrollView, Alert, StyleSheet } from 'react-native';

// Importando todos os componentes que vamos usar dentro do modal
import ModalBase       from '../../componentes/issoeumatentativa/ModalBase';
import CabecalhoModal  from '../../componentes/issoeumatentativa/CabecalhoModal';
import CampoTexto      from '../../componentes/issoeumatentativa/CampoTexto';
import CampoTextoLongo from '../../componentes/issoeumatentativa/CampoTextoLongo';
import SeletorOpcoes   from '../../componentes/issoeumatentativa/SeletorOpcoes';
import CampoData       from '../../componentes/issoeumatentativa/CampoData';
import BotaoPrimario   from '../../componentes/issoeumatentativa/BotaoPrimario';

// ─────────────────────────────────────────────
// Listas de opções dos seletores
// ─────────────────────────────────────────────
const opcoesPrioridade = [
  { texto: 'Baixa',  valor: 'baixa'  },
  { texto: 'Média',  valor: 'media'  },
  { texto: 'Alta',   valor: 'alta'   },
];

const opcoesStatus = [
  { texto: 'Pendente',     valor: 'Pendente'     },
  { texto: 'Em Progresso', valor: 'Em Progresso' },
  { texto: 'Finalizado',   valor: 'Finalizado'   },
];

const opcoesMembros = [
  { texto: 'Selecione um membro', valor: ''              },
  { texto: 'João Pereira',        valor: 'João P.'       },
  { texto: 'Ana Santos',          valor: 'Ana S.'        },
  { texto: 'Carlos Mendes',       valor: 'Carlos M.'     },
  { texto: 'Maria Lima',          valor: 'Maria L.'      },
  { texto: 'Pedro Rocha',         valor: 'Pedro R.'      },
];

// ─────────────────────────────────────────────
// Componente principal do modal
// ─────────────────────────────────────────────
export default function ModalNovaTarefa({ visivel, aoFechar, aoCriarTarefa }) {

  // Estado de cada campo do formulário
  const [titulo,      setTitulo]      = useState('');
  const [descricao,   setDescricao]   = useState('');
  const [prioridade,  setPrioridade]  = useState('media');
  const [status,      setStatus]      = useState('Pendente');
  const [dataLimite,  setDataLimite]  = useState(null);
  const [responsavel, setResponsavel] = useState('');

  // Limpa todos os campos (chamado após criar ou fechar)
  function limparFormulario() {
    setTitulo('');
    setDescricao('');
    setPrioridade('media');
    setStatus('Pendente');
    setDataLimite(null);
    setResponsavel('');
  }

  // Fecha o modal e limpa o formulário
  function handleFechar() {
    limparFormulario();
    aoFechar();
  }

  // Valida e envia a nova tarefa
  function handleCriarTarefa() {
    // Validação simples: título e data são obrigatórios
    if (!titulo.trim()) {
      Alert.alert('Campo obrigatório', 'Por favor, preencha o título da tarefa.');
      return;
    }
    if (!dataLimite) {
      Alert.alert('Campo obrigatório', 'Por favor, selecione a data limite.');
      return;
    }

    // Monta o objeto da nova tarefa com todos os dados
    const novaTarefa = {
      id:          String(Date.now()), // ID temporário baseado no horário
      titulo:      titulo.trim(),
      descricao:   descricao.trim(),
      prioridade,
      status,
      dataLimite:  dataLimite.toLocaleDateString('pt-BR'),
      responsavel: responsavel || 'Não atribuído',
    };

    // Passa a tarefa criada para a tela pai (TelaTarefas)
    aoCriarTarefa(novaTarefa);

    // Limpa o formulário e fecha o modal
    limparFormulario();
    aoFechar();
  }

  return (
    <ModalBase visivel={visivel} aoFechar={handleFechar}>

      {/* ScrollView permite rolar o conteúdo se a tela for pequena */}
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* ── Cabeçalho: título + botão fechar ── */}
        <CabecalhoModal
          titulo="📋 Nova Tarefa"
          aoFechar={handleFechar}
        />

        {/* ── Campo: Título (obrigatório) ── */}
        <CampoTexto
          rotulo="Título *"
          placeholder="Ex: Revisar relatório mensal"
          valor={titulo}
          aoMudar={setTitulo}
        />

        <View style={estilos.espaco} />

        {/* ── Campo: Descrição ── */}
        <CampoTextoLongo
          rotulo="Descrição"
          placeholder="Adicione detalhes sobre a tarefa..."
          valor={descricao}
          aoMudar={setDescricao}
        />

        <View style={estilos.espaco} />

        {/* ── Linha com dois seletores lado a lado ── */}
        <View style={estilos.linhaDupla}>

          {/* Seletor de Prioridade */}
          <View style={estilos.metade}>
            <SeletorOpcoes
              rotulo="Prioridade"
              opcoes={opcoesPrioridade}
              valorSelecionado={prioridade}
              aoMudar={setPrioridade}
            />
          </View>

          {/* Seletor de Status */}
          <View style={estilos.metade}>
            <SeletorOpcoes
              rotulo="Status"
              opcoes={opcoesStatus}
              valorSelecionado={status}
              aoMudar={setStatus}
            />
          </View>

        </View>

        <View style={estilos.espaco} />

        {/* ── Campo: Data Limite (obrigatório) ── */}
        <CampoData
          rotulo="Data Limite *"
          valor={dataLimite}
          aoMudar={setDataLimite}
        />

        <View style={estilos.espaco} />

        {/* ── Seletor: Atribuir a (membro da equipe) ── */}
        <SeletorOpcoes
          rotulo="Atribuir a"
          opcoes={opcoesMembros}
          valorSelecionado={responsavel}
          aoMudar={setResponsavel}
        />

        <View style={estilos.espacoGrande} />

        {/* ── Botão: Criar Tarefa ── */}
        <BotaoPrimario
          texto="📋  Criar Tarefa"
          aoClicar={handleCriarTarefa}
        />

      </ScrollView>
    </ModalBase>
  );
}

const estilos = StyleSheet.create({
  espaco: {
    height: 14, // espaçamento entre os campos
  },
  espacoGrande: {
    height: 24,
  },
  linhaDupla: {
    flexDirection: 'row',
    gap: 10,
  },
  metade: {
    flex: 1, // cada seletor ocupa metade da largura
  },
});