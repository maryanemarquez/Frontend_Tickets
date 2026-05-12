// telas/TelaEquipe.js
// Tela de equipe — lista os membros com opção de remover
// e permite convidar novos membros pelo modal

import React, { useState } from 'react';
import {
  View, Text, FlatList,
  TouchableOpacity, StyleSheet, SafeAreaView,
} from 'react-native';

import cores               from '../../constantes/cores';
import ItemMembro          from '../../componentes/issoeumatentativa/ItemMembro';
import ModalConviteMembro  from '../../componentes/issoeumatentativa/ModalConviteMembro';

// ─────────────────────────────────────────────
// Dados de exemplo (futuramente virão da API)
// ─────────────────────────────────────────────
const membrosIniciais = [
  { id: '1', nome: 'João Pereira' },
  { id: '2', nome: 'Ana Santos'   },
  { id: '3', nome: 'Carlos Mendes'},
  { id: '4', nome: 'Maria Lima'   },
  { id: '5', nome: 'Pedro Rocha'  },
];

// ─────────────────────────────────────────────
// Componente da tela
// ─────────────────────────────────────────────
export default function TelaEquipe() {

  // Lista de membros da equipe
  const [membros, setMembros] = useState(membrosIniciais);

  // Controla se o modal de convite está aberto
  const [modalAberto, setModalAberto] = useState(false);

  // Remove um membro da lista pelo ID
  function removerMembro(idMembro) {
    setMembros(membrosAtuais =>
      membrosAtuais.filter(m => m.id !== idMembro)
    );
  }

  // Adiciona um novo membro na lista após o convite
  function adicionarMembro(dadosConvite) {
    const novoMembro = {
      id:   String(Date.now()),         // ID temporário
      nome: dadosConvite.email,         // usa o email como nome por enquanto
    };
    setMembros(membrosAtuais => [...membrosAtuais, novoMembro]);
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
          {/* Ícone de adicionar pessoa */}
          <Text style={estilos.iconeBtnConvidar}>👥</Text>
          <Text style={estilos.textoBtnConvidar}>Convidar</Text>
        </TouchableOpacity>
      </View>

      {/* ── Lista de membros ── */}
      <FlatList
        data={membros}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ItemMembro
            membro={item}
            aoRemover={removerMembro}  // passa a função de remoção
          />
        )}
        contentContainerStyle={estilos.lista}
        showsVerticalScrollIndicator={false}
        // Mensagem quando a lista está vazia
        ListEmptyComponent={
          <Text style={estilos.listaVazia}>
            Nenhum membro na equipe ainda.{'\n'}
            Convide alguém! 👆
          </Text>
        }
      />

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
    borderRadius: 20,           // bem arredondado — igual ao layout
    paddingVertical: 8,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  iconeBtnConvidar: {
    fontSize: 14,
  },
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