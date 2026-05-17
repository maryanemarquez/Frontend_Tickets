// telas/TelaEquipe.js
// Tela de equipe — carrega membros da API, remove e convida via API.

import React, { useState, useEffect, useCallback } from 'react';
import {
  View, Text, FlatList,
  TouchableOpacity, StyleSheet, SafeAreaView,
  ActivityIndicator, Alert,
} from 'react-native';

import cores              from '../../constantes/cores';
import ItemMembro         from '../../componentes/issoeumatentativa/ItemMembro';
import ModalConviteMembro from '../../componentes/issoeumatentativa/ModalConviteMembro';
import { listarUsuarios, criarUsuario, deletarUsuario } from '../../api/apiService';

export default function TelaEquipe() {

  const [membros,     setMembros]     = useState([]);
  const [modalAberto, setModalAberto] = useState(false);
  const [carregando,  setCarregando]  = useState(true);

  // ── Carrega usuários da API ao montar ─────────────────────────────────────
  const carregarMembros = useCallback(async () => {
    setCarregando(true);
    try {
      const dados = await listarUsuarios();
      setMembros(dados.map(u => ({ ...u, id: String(u.id) })));
    } catch (erro) {
      Alert.alert('Erro', 'Não foi possível carregar a equipe.');
    } finally {
      setCarregando(false);
    }
  }, []);

  useEffect(() => {
    carregarMembros();
  }, [carregarMembros]);

  // ── Remove membro via DELETE /api/users/{id} ──────────────────────────────
  async function removerMembro(idMembro) {
    Alert.alert(
      'Remover membro',
      'Tem certeza que deseja remover este membro da equipe?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Remover',
          style: 'destructive',
          onPress: async () => {
            try {
              await deletarUsuario(idMembro);
              setMembros(atuais => atuais.filter(m => m.id !== idMembro));
            } catch (erro) {
              Alert.alert('Erro', 'Não foi possível remover o membro.');
            }
          },
        },
      ]
    );
  }

  // ── Cria novo usuário via POST /api/users ─────────────────────────────────
  async function adicionarMembro(dadosConvite) {
    // dadosConvite: { nome, email, senha, funcao }
    try {
      const permissoes = dadosConvite.funcao === 'admin' ? ['admin'] : ['user'];
      const criado = await criarUsuario({
        nome:       dadosConvite.nome,
        email:      dadosConvite.email,
        senha:      dadosConvite.senha,
        permissoes,
      });
      setMembros(atuais => [...atuais, { ...criado, id: String(criado.id) }]);
    } catch (erro) {
      const msg = erro.response?.data?.message ?? 'Não foi possível adicionar o membro.';
      Alert.alert('Erro', msg);
    }
  }

  return (
    <SafeAreaView style={estilos.tela}>

      {/* ── Cabeçalho: título + botão Convidar ── */}
      <View style={estilos.cabecalho}>
        <Text style={estilos.titulo}>Equipe</Text>

        <TouchableOpacity
          style={estilos.btnConvidar}
          onPress={() => setModalAberto(true)}
        >
          <Text style={estilos.iconeBtnConvidar}>👥</Text>
          <Text style={estilos.textoBtnConvidar}>Convidar</Text>
        </TouchableOpacity>
      </View>

      {/* ── Lista de membros ou loading ── */}
      {carregando ? (
        <ActivityIndicator size="large" color={cores.primaria} style={{ marginTop: 40 }} />
      ) : (
        <FlatList
          data={membros}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <ItemMembro
              membro={item}
              aoRemover={removerMembro}
            />
          )}
          contentContainerStyle={estilos.lista}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <Text style={estilos.listaVazia}>
              Nenhum membro na equipe ainda.{'\n'}
              Convide alguém! 👆
            </Text>
          }
        />
      )}

      {/* ── Modal de Convidar Membro ── */}
      <ModalConviteMembro
        visivel={modalAberto}
        aoFechar={() => setModalAberto(false)}
        aoConvidar={adicionarMembro}
      />

    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundoPeach,
  },
  cabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 28,
    paddingBottom: 16,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: cores.textoPrincipal,
    fontFamily: 'Courier New',
  },
  btnConvidar: {
    backgroundColor: cores.laranjaBotao,
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  iconeBtnConvidar: { fontSize: 14 },
  textoBtnConvidar: {
    color: cores.branco,
    fontWeight: 'bold',
    fontSize: 13,
    fontFamily: 'Courier New',
  },
  lista: {
    paddingHorizontal: 16,
    paddingBottom: 20,
  },
  listaVazia: {
    textAlign: 'center',
    color: cores.textoSuave,
    marginTop: 60,
    fontSize: 14,
    lineHeight: 24,
    fontFamily: 'Courier New',
  },
});
