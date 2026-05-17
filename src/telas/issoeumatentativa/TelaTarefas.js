// telas/TelaTarefas.js
// Tela de Tarefas — carrega tickets da API e permite criar novos.

import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, FlatList,
  TouchableOpacity, StyleSheet, SafeAreaView,
  ActivityIndicator, Alert,
} from 'react-native';

import cores           from '../../constantes/cores';
import CabecalhoTela   from '../../componentes/issoeumatentativa/CabecalhoTela';
import CampoBusca      from '../../componentes/issoeumatentativa/CampoBusca';
import CartaoTarefa    from '../../componentes/issoeumatentativa/CartaoTarefa';
import ModalNovaTarefa from '../../componentes/issoeumatentativa/ModalNovaTarefa';
import { useAuth }     from '../../contextos/AuthContext';
import { listarTickets, criarTicket } from '../../api/apiService';

function calcularEstatisticas(tarefas) {
  return {
    total:       tarefas.length,
    pendentes:   tarefas.filter(t => t.status === 'Pendente').length,
    emProgresso: tarefas.filter(t => t.status === 'Em Progresso').length,
    finalizadas: tarefas.filter(t => t.status === 'Finalizado').length,
  };
}

export default function TelaTarefas() {

  const { usuario }  = useAuth();

  const [tarefas,     setTarefas]     = useState([]);
  const [textoBusca,  setTextoBusca]  = useState('');
  const [modalAberto, setModalAberto] = useState(false);
  const [carregando,  setCarregando]  = useState(true);

  // ── Carrega tickets da API ao montar a tela ───────────────────────────────
  const carregarTarefas = useCallback(async () => {
    setCarregando(true);
    try {
      const dados = await listarTickets();
      // Normaliza o campo "id" para string (FlatList precisa de string no keyExtractor)
      setTarefas(dados.map(t => ({ ...t, id: String(t.id) })));
    } catch (erro) {
      Alert.alert('Erro', 'Não foi possível carregar as tarefas.');
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    carregarTarefas();
  }, [carregarTarefas]);

  // ── Cria nova tarefa via API e atualiza a lista ───────────────────────────
  async function adicionarTarefa(dadosFormulario) {
    try {
      const criada = await criarTicket({
        titulo:        dadosFormulario.titulo,
        descricao:     dadosFormulario.descricao,
        prioridade:    dadosFormulario.prioridade,
        status:        dadosFormulario.status,
        responsavelId: dadosFormulario.responsavelId,  // int
        dataLimite:    dadosFormulario.dataLimite,      // "dd/MM/yyyy"
      });

      // Adiciona o ticket retornado pela API no topo da lista
      setTarefas(anteriores => [
        { ...criada, id: String(criada.id) },
        ...anteriores,
      ]);
    } catch (erro) {
      Alert.alert('Erro', 'Não foi possível criar a tarefa. Tente novamente.');
    }
  }

  const tarefasFiltradas = tarefas.filter(tarefa =>
    tarefa.titulo.toLowerCase().includes(textoBusca.toLowerCase())
  );

  const estatisticas = calcularEstatisticas(tarefas);

  return (
    <SafeAreaView style={estilos.tela}>

      <CabecalhoTela
        nomeUsuario={usuario?.nome ?? 'Usuário'}
        estatisticas={estatisticas}
      />

      <View style={estilos.corpo}>
        <View style={estilos.linhaTitulo}>
          <Text style={estilos.tituloSecao}>Tarefas</Text>
          <TouchableOpacity
            style={estilos.botaoNova}
            onPress={() => setModalAberto(true)}
          >
            <Text style={estilos.textoBotaoNova}>+ Nova Tarefa</Text>
          </TouchableOpacity>
        </View>

        <CampoBusca valor={textoBusca} aoMudar={setTextoBusca} />

        {carregando ? (
          <ActivityIndicator
            size="large"
            color={cores.primaria}
            style={{ marginTop: 40 }}
          />
        ) : (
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
              <Text style={estilos.semResultados}>Nenhuma tarefa encontrada.</Text>
            }
            showsVerticalScrollIndicator={false}
            contentContainerStyle={{ paddingBottom: 20 }}
          />
        )}
      </View>

      <ModalNovaTarefa
        visivel={modalAberto}
        aoFechar={() => setModalAberto(false)}
        aoCriarTarefa={adicionarTarefa}
      />

    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  tela: { flex: 1, backgroundColor: cores.laranja },
  corpo: {
    flex: 1,
    backgroundColor: cores.fundoCard,
    borderTopLeftRadius: 22, borderTopRightRadius: 22,
    marginTop: -12, paddingTop: 18, paddingHorizontal: 16, gap: 12,
  },
  linhaTitulo: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  tituloSecao: {
    fontSize: 18, fontWeight: 'bold',
    color: cores.textoPrincipal, fontFamily: 'Courier New',
  },
  botaoNova: {
    backgroundColor: cores.laranjaBotao,
    borderRadius: 10, paddingVertical: 8, paddingHorizontal: 12,
  },
  textoBotaoNova: {
    color: cores.branco, fontWeight: 'bold', fontSize: 12, fontFamily: 'Courier New',
  },
  semResultados: {
    textAlign: 'center', color: cores.textoSuave, marginTop: 32, fontFamily: 'Courier New',
  },
});
