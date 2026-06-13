// componentes/equipe/ItemMembro.js
// Card de cada membro da equipe:
// [Avatar] [Nome do membro]  [⋮ botão de opções → Remover Membro]

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import cores  from '../../constantes/cores';
import Avatar from '../base/Avatar';

export default function ItemMembro({ membro, aoRemover }) {
  const [menuAberto, setMenuAberto] = useState(false);

  function confirmarRemocao() {
    setMenuAberto(false);

    Alert.alert(
      'Remover Membro',
      `Deseja remover ${membro.nome} da equipe?`,
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Remover',
          style: 'destructive',
          onPress: () => aoRemover(membro.id),
        },
      ]
    );
  }

  return (
    <View style={estilos.container}>

      <View style={estilos.card}>
        <Avatar nome={membro.nome} tamanho={44} />

        <Text style={estilos.nome}>{membro.nome}</Text>

        <TouchableOpacity
          style={estilos.btnOpcoes}
          onPress={() => setMenuAberto(!menuAberto)}
        >
          <Text style={estilos.pontos}>⋮</Text>
        </TouchableOpacity>
      </View>

      {/* Menu dropdown — aparece ao clicar em ⋮ */}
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
    position: 'relative',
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
    flex: 1,
    fontSize: 14,
    color: cores.textoPrincipal,
    fontFamily: 'Courier New',
  },
  btnOpcoes: {
    padding: 6,
    borderRadius: 6,
  },
  pontos: {
    fontSize: 20,
    color: cores.textoSuave,
    lineHeight: 22,
  },
  menuOpcoes: {
    position: 'absolute',
    right: 10,
    top: 58,
    backgroundColor: cores.branco,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: cores.bordaCard,
    paddingVertical: 4,
    minWidth: 160,
    zIndex: 10,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  textoRemover: {
    padding: 10,
    fontSize: 13,
    color: cores.textoDestructivo,
    fontFamily: 'Courier New',
  },
});
