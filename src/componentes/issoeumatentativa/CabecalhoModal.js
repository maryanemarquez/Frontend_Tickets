// componentes/CabecalhoModal.js
// Linha do topo dos modais: título à esquerda + botão ✕ à direita

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import cores from '../../constantes/cores';

export default function CabecalhoModal({ titulo, aoFechar }) {
  return (
    <View style={estilos.cabecalho}>
      <Text style={estilos.titulo}>{titulo}</Text>

      <TouchableOpacity onPress={aoFechar} style={estilos.botaoFechar}>
        <Text style={estilos.xFechar}>✕</Text>
      </TouchableOpacity>
    </View>
  );
}

const estilos = StyleSheet.create({
  cabecalho: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  titulo: {
    fontSize: 17,
    fontWeight: 'bold',
    color: cores.textoPrincipal,
    fontFamily: 'Courier New',
  },
  botaoFechar: {
    padding: 4, // área de toque maior
  },
  xFechar: {
    fontSize: 18,
    color: cores.textoSuave,
  },
});