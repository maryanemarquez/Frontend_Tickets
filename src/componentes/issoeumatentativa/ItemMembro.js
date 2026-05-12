// componentes/ItemMembro.js
// Card de cada membro da equipe:
// [Avatar] [Nome do membro]  [⋮ botão de opções]

import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity,
  StyleSheet, Alert
} from 'react-native';
import cores  from '../../constantes/cores';
import Avatar from '../../componentes/issoeumatentativa/Avatar';

export default function ItemMembro({ membro, aoRemover }) {

  // Controla se o menu de opções está visível
  const [menuAberto, setMenuAberto] = useState(false);

  // Abre um Alert de confirmação antes de remover
  function confirmarRemocao() {
    setMenuAberto(false); // fecha o menu

    Alert.alert(
      'Remover Membro',                          // título do alerta
      `Deseja remover ${membro.nome} da equipe?`, // mensagem
      [
        { text: 'Cancelar', style: 'cancel' },    // botão cancelar
        {
          text: 'Remover',
          style: 'destructive',                    // texto fica vermelho no iOS
          onPress: () => aoRemover(membro.id),     // confirma a remoção
        },
      ]
    );
  }

  return (
    <View style={estilos.container}>

      {/* Card do membro */}
      <View style={estilos.card}>

        {/* Avatar com as iniciais */}
        <Avatar nome={membro.nome} tamanho={44} />

        {/* Nome do membro */}
        <Text style={estilos.nome}>{membro.nome}</Text>

        {/* Botão de três pontos ⋮ */}
        <TouchableOpacity
          style={estilos.btnOpcoes}
          onPress={() => setMenuAberto(!menuAberto)}
        >
          <Text style={estilos.pontos}>⋮</Text>
        </TouchableOpacity>
      </View>

      {/* Menu dropdown — aparece só quando menuAberto for true */}
      {menuAberto && (
        <TouchableOpacity
          style={estilos.menuOpcoes}
          onPress={confirmarRemocao}
          activeOpacity={0.8}
        >
          <Text style={estilos.textoRemover}>🗑  Remover Membro</Text>
        </TouchableOpacity>
      )}

    </View>
  );
}

const estilos = StyleSheet.create({
  container: {
    position: 'relative', // necessário para o menu flutuar abaixo do card
    marginBottom: 10,
  },
  card: {
    backgroundColor: cores.branco,
    borderRadius: 14,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    borderWidth: 1,
    borderColor: cores.bordaCard,
  },
  nome: {
    flex: 1,              // ocupa o espaço entre o avatar e o botão
    fontSize: 14,
    color: cores.textoPrincipal,
    fontFamily: 'Courier New',
  },
  btnOpcoes: {
    padding: 6,           // área de toque maior
    borderRadius: 6,
  },
  pontos: {
    fontSize: 20,
    color: cores.textoSuave,
    lineHeight: 22,
  },

  // Menu que aparece abaixo do card ao clicar em ⋮
  menuOpcoes: {
    position: 'absolute',
    right: 10,
    top: 58,              // posicionado logo abaixo do botão ⋮
    backgroundColor: cores.branco,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: cores.bordaCard,
    paddingVertical: 4,
    minWidth: 160,
    zIndex: 10,           // fica acima dos outros cards
    elevation: 4,         // sombra no Android
    shadowColor: '#000',  // sombra no iOS
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  textoRemover: {
    padding: 10,
    fontSize: 13,
    color: '#c03020',     // vermelho para indicar ação destrutiva
    fontFamily: 'Courier New',
  },
});