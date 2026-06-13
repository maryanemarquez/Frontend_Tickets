// componentes/campos/CampoBusca.js
// Barra de busca com ícone de lupa — usada na TelaTarefas.

import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import cores from '../../constantes/cores';

export default function CampoBusca({ valor, aoMudar }) {
  return (
    <View style={estilos.caixa}>
      <TextInput
        style={estilos.input}
        placeholder="🔍  Buscar tarefas..."
        placeholderTextColor={cores.placeholder}
        value={valor}
        onChangeText={aoMudar}
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  caixa: {
    backgroundColor: cores.branco,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: cores.bordaCard,
  },
  input: {
    padding: 12,
    fontSize: 13,
    color: cores.textoPrincipal,
    fontFamily: 'Courier New',
  },
});
