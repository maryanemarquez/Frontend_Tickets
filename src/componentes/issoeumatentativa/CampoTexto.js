// componentes/CampoTexto.js
// Campo de texto simples com rótulo opcional acima

import React from 'react';
import { View, Text, TextInput, StyleSheet } from 'react-native';
import cores from '../../constantes/cores';

export default function CampoTexto({ rotulo, placeholder, valor, aoMudar }) {
  return (
    <View style={estilos.grupo}>

      {/* Só exibe o rótulo se ele existir */}
      {rotulo ? <Text style={estilos.rotulo}>{rotulo}</Text> : null}

      <TextInput
        style={estilos.input}
        placeholder={placeholder}
        placeholderTextColor="#bca090"
        value={valor}
        onChangeText={aoMudar}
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
  },
});