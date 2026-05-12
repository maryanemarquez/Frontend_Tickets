// componentes/SeloPrioridade.js
// Badge colorido: ALTA (laranja), MÉDIA (amarelo), BAIXA (verde)

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Cada nível tem sua própria cor de fundo e de texto
const cores = {
  alta:  { fundo: '#e8956a', texto: '#5a1a00' },
  media: { fundo: '#f5c46a', texto: '#5a3a00' },
  baixa: { fundo: '#a8c8a0', texto: '#1a4010' },
};

export default function SeloPrioridade({ nivel }) {
  // Garante que funciona mesmo se vier como "Alta" ou "ALTA"
  const chave = nivel?.toLowerCase() || 'media';
  const cor = cores[chave] || cores.media;

  return (
    <View style={[estilos.selo, { backgroundColor: cor.fundo }]}>
      <Text style={[estilos.texto, { color: cor.texto }]}>
        {nivel?.toUpperCase()}
      </Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  selo: {
    borderRadius: 6,
    paddingVertical: 3,
    paddingHorizontal: 8,
  },
  texto: {
    fontSize: 10,
    fontWeight: 'bold',
    fontFamily: 'Courier New',
  },
});