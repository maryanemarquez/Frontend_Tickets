// telas/TelaTarefas.js
// Versão final: tela de Tarefas com modal de criação integrado

import React, { useState } from 'react';
import {
  View, Text, FlatList,
  TouchableOpacity, StyleSheet, SafeAreaView,
} from 'react-native';

import cores              from '../../constantes/cores';
import CabecalhoTela      from '../../componentes/issoeumatentativa/CabecalhoTela';
import CampoBusca         from '../../componentes/issoeumatentativa/CampoBusca';
import CartaoTarefa       from '../../componentes/issoeumatentativa/CartaoTarefa';
import ModalNovaTarefa    from '../../componentes/issoeumatentativa/ModalNovaTarefa';

// ─────────────────────────────────────────────
// Dados de exemplo (futuramente virão da API)
// ─────────────────────────────────────────────
const tarefasIniciais = [
  {
    id: '1',
    titulo: 'Conciliar extratos bancários de março',
    descricao: 'Conferir e conciliar os extratos de todas as contas bancárias dos clientes',
    prioridade: 'alta',
    status: 'Em Progresso',
    responsavel: 'João P.',
    dataLimite: '17/03/2025',
  },
  {
    id: '2',
    titulo: 'Apurar impostos sobre faturamento',
    descricao: 'Calcular PIS, COFINS e ISS dos clientes do Simples Nacional',
    prioridade: 'alta',
    status: 'Em Progresso',
    responsavel: 'Ana S.',
    dataLimite: '19/03/2025',
  },
  {
    id: '3',
    titulo: 'Emitir notas fiscais do mês',
    descricao: 'Emitir NF-e para todos os serviços prestados no mês de março',
    prioridade: 'media',
    status: 'Pendente',
    responsavel: 'Carlos M.',
    dataLimite: '25/03/2025',
  },
];

// Calcula os números dos cards de estatística
function calcularEstatisticas(tarefas) {
  return {
    total:       tarefas.length,
    pendentes:   tarefas.filter(t => t.status === 'Pendente').length,
    emProgresso: tarefas.filter(t => t.status === 'Em Progresso').length,
    finalizadas: tarefas.filter(t => t.status === 'Finalizado').length,
  };
}

// ─────────────────────────────────────────────
// Componente da tela
// ─────────────────────────────────────────────
export default function TelaTarefas() {
  // Lista de tarefas (começa com os dados de exemplo)
  const [tarefas, setTarefas] = useState(tarefasIniciais);

  // Texto digitado na busca
  const [textoBusca, setTextoBusca] = useState('');

  // Controla se o modal está aberto
  const [modalAberto, setModalAberto] = useState(false);

  // Filtra as tarefas conforme o texto digitado
  const tarefasFiltradas = tarefas.filter(tarefa =>
    tarefa.titulo.toLowerCase().includes(textoBusca.toLowerCase())
  );

  // Estatísticas calculadas com base nas tarefas atuais
  const estatisticas = calcularEstatisticas(tarefas);

  // Função chamada quando o modal cria uma nova tarefa
  function adicionarTarefa(novaTarefa) {
    // Adiciona a nova tarefa no início da lista
    setTarefas(tarefasAntigas => [novaTarefa, ...tarefasAntigas]);
  }

  return (
    <SafeAreaView style={estilos.tela}>

      {/* ── 1. Cabeçalho laranja ── */}
      <CabecalhoTela
        nomeUsuario="João"
        estatisticas={estatisticas}
      />

      {/* ── 2. Corpo da tela ── */}
      <View style={estilos.corpo}>

        {/* Linha: título + botão Nova Tarefa */}
        <View style={estilos.linhaTitulo}>
          <Text style={estilos.tituloSecao}>Tarefas</Text>
          <TouchableOpacity
            style={estilos.botaoNova}
            onPress={() => setModalAberto(true)} // abre o modal
          >
            <Text style={estilos.textoBotaoNova}>+ Nova Tarefa</Text>
          </TouchableOpacity>
        </View>

        {/* Campo de busca */}
        <CampoBusca
          valor={textoBusca}
          aoMudar={setTextoBusca}
        />

        {/* Lista de tarefas filtrada */}
        <FlatList
          data={tarefasFiltradas}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <CartaoTarefa
              tarefa={item}
              aoClicar={() => console.log('Abrir tarefa:', item.titulo)}
            />
          )}
          ListEmptyComponent={
            <Text style={estilos.semResultados}>
              Nenhuma tarefa encontrada.
            </Text>
          }
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      </View>

      {/* ── 3. Modal de Nova Tarefa ── */}
      <ModalNovaTarefa
        visivel={modalAberto}
        aoFechar={() => setModalAberto(false)}
        aoCriarTarefa={adicionarTarefa}   // ← recebe a tarefa criada
      />

    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.laranja,
  },
  corpo: {
    flex: 1,
    backgroundColor: cores.fundoCard,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    marginTop: -12,
    paddingTop: 18,
    paddingHorizontal: 16,
    gap: 12,
  },
  linhaTitulo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tituloSecao: {
    fontSize: 18,
    fontWeight: 'bold',
    color: cores.textoPrincipal,
    fontFamily: 'Courier New',
  },
  botaoNova: {
    backgroundColor: cores.laranjaBotao,
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  textoBotaoNova: {
    color: cores.branco,
    fontWeight: 'bold',
    fontSize: 12,
    fontFamily: 'Courier New',
  },
  semResultados: {
    textAlign: 'center',
    color: cores.textoSuave,
    marginTop: 32,
    fontFamily: 'Courier New',
  },
});