// componentes/tarefas/ModalNovaTarefa.js
// Modal de criação de tarefa — carrega membros via GET /api/users.

import React, { useState, useEffect } from 'react';
import { View, ScrollView, Alert, StyleSheet, ActivityIndicator } from 'react-native';

import ModalBase       from '../layout/ModalBase';
import CabecalhoModal  from '../layout/CabecalhoModal';
import CampoTexto      from '../campos/CampoTexto';
import CampoTextoLongo from '../campos/CampoTextoLongo';
import SeletorOpcoes   from '../seletores/SeletorOpcoes';
import CampoData       from '../campos/CampoData';
import BotaoPrimario   from '../base/BotaoPrimario';
import { listarUsuarios } from '../../api/apiService';
import cores           from '../../constantes/cores';

const opcoesPrioridade = [
  { texto: 'Baixa', valor: 'baixa' },
  { texto: 'Média', valor: 'media' },
  { texto: 'Alta',  valor: 'alta'  },
];

const opcoesStatus = [
  { texto: 'Pendente',     valor: 'Pendente'     },
  { texto: 'Em Progresso', valor: 'Em Progresso' },
  { texto: 'Finalizado',   valor: 'Finalizado'   },
];

export default function ModalNovaTarefa({ visivel, aoFechar, aoCriarTarefa }) {

  const [titulo,        setTitulo]        = useState('');
  const [descricao,     setDescricao]     = useState('');
  const [prioridade,    setPrioridade]    = useState('media');
  const [status,        setStatus]        = useState('Pendente');
  const [dataLimite,    setDataLimite]    = useState(null);
  const [responsavelId, setResponsavelId] = useState('0');

  const [opcoesMembros,     setOpcoesMembros]     = useState([{ texto: 'Carregando...', valor: '0' }]);
  const [mapaAbreviado,     setMapaAbreviado]     = useState({});
  const [carregandoMembros, setCarregandoMembros] = useState(false);

  useEffect(() => {
    if (!visivel) return;

    async function buscarMembros() {
      setCarregandoMembros(true);
      try {
        const usuarios = await listarUsuarios();

        const opcoes = [
          { texto: 'Selecione um membro', valor: '0' },
          ...usuarios.map(u => ({ texto: u.nome, valor: String(u.id) })),
        ];

        const mapa = {};
        usuarios.forEach(u => {
          const partes = u.nome.trim().split(' ');
          mapa[String(u.id)] = partes.length > 1
            ? `${partes[0]} ${partes[1][0]}.`
            : partes[0];
        });

        setOpcoesMembros(opcoes);
        setMapaAbreviado(mapa);
      } catch (erro) {
        setOpcoesMembros([{ texto: 'Erro ao carregar', valor: '0' }]);
      } finally {
        setCarregandoMembros(false);
      }
    }

    buscarMembros();
  }, [visivel]);

  function limparFormulario() {
    setTitulo('');
    setDescricao('');
    setPrioridade('media');
    setStatus('Pendente');
    setDataLimite(null);
    setResponsavelId('0');
  }

  function handleFechar() {
    limparFormulario();
    aoFechar();
  }

  function handleCriarTarefa() {
    if (!titulo.trim()) {
      Alert.alert('Campo obrigatório', 'Por favor, preencha o título da tarefa.');
      return;
    }
    if (!dataLimite) {
      Alert.alert('Campo obrigatório', 'Por favor, selecione a data limite.');
      return;
    }

    const idNumerico   = parseInt(responsavelId, 10) || 0;
    const nomeExibicao = mapaAbreviado[responsavelId] ?? 'Não atribuído';

    aoCriarTarefa({
      titulo:        titulo.trim(),
      descricao:     descricao.trim(),
      prioridade,
      status,
      dataLimite:    dataLimite.toLocaleDateString('pt-BR'),
      responsavelId: idNumerico,
      responsavel:   nomeExibicao,
    });

    limparFormulario();
    aoFechar();
  }

  return (
    <ModalBase visivel={visivel} aoFechar={handleFechar}>
      <ScrollView showsVerticalScrollIndicator={false}>

        <CabecalhoModal titulo="📋 Nova Tarefa" aoFechar={handleFechar} />

        <CampoTexto
          rotulo="Título *"
          placeholder="Ex: Revisar relatório mensal"
          valor={titulo}
          aoMudar={setTitulo}
        />

        <View style={estilos.espaco} />

        <CampoTextoLongo
          rotulo="Descrição"
          placeholder="Adicione detalhes sobre a tarefa..."
          valor={descricao}
          aoMudar={setDescricao}
        />

        <View style={estilos.espaco} />

        <View style={estilos.linhaDupla}>
          <View style={estilos.metade}>
            <SeletorOpcoes
              rotulo="Prioridade"
              opcoes={opcoesPrioridade}
              valorSelecionado={prioridade}
              aoMudar={setPrioridade}
            />
          </View>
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

        <CampoData
          rotulo="Data Limite *"
          valor={dataLimite}
          aoMudar={setDataLimite}
        />

        <View style={estilos.espaco} />

        {carregandoMembros ? (
          <ActivityIndicator size="small" color={cores.primaria} style={{ marginVertical: 8 }} />
        ) : (
          <SeletorOpcoes
            rotulo="Atribuir a"
            opcoes={opcoesMembros}
            valorSelecionado={responsavelId}
            aoMudar={setResponsavelId}
          />
        )}

        <View style={estilos.espacoGrande} />

        <BotaoPrimario
          texto="📋  Criar Tarefa"
          aoClicar={handleCriarTarefa}
        />

      </ScrollView>
    </ModalBase>
  );
}

const estilos = StyleSheet.create({
  espaco:      { height: 14 },
  espacoGrande: { height: 24 },
  linhaDupla:  { flexDirection: 'row', gap: 10 },
  metade:      { flex: 1 },
});
