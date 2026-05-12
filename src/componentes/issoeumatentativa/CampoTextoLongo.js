// componentes/CampoTextoLongo.js
// Campo de texto para conteúdos maiores (ex: Descrição da tarefa)

import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import cores from '../../constantes/cores';

export default function CampoTextoLongo({ rotulo, placeholder, valor, aoMudar }) {
  return (
    <View style={estilos.grupo}>

      {rotulo ? <Text style={estilos.rotulo}>{rotulo}</Text> : null}

      <TextInput
        style={estilos.input}
        placeholder={placeholder}
        placeholderTextColor="#bca090"
        value={valor}
        onChangeText={aoMudar}
        multiline={true}          // permite quebrar linha
        numberOfLines={4}         // altura inicial
        textAlignVertical="top"   // cursor começa no topo
      />
    </View>
  );
}

const estilos = StyleSheet.create({
  grupo: {
    marginBottom: 4,
  },
  rotulo: {
    fontSize: 13,
    fontWeight: 'bold',
    color: cores.textoPrincipal,
    marginBottom: 6,
    fontFamily: 'Courier New',
  },
  input: {
    backgroundColor: cores.inputFundo,
    borderWidth: 1.5,
    borderColor: cores.inputBorda,
    borderRadius: 12,
    padding: 14,
    fontSize: 14,
    color: cores.textoPrincipal,
    fontFamily: 'Courier New',
    minHeight: 100, // altura mínima para o campo de descrição
  },
});