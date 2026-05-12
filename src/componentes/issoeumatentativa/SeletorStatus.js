// componentes/SeloStatus.js
// Badge arredondado: Em Progresso (roxo), Pendente (laranja), Finalizado (verde)

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const cores = {
  em_progresso: { fundo: '#e8e0f8', texto: '#4a2890', icone: '🕐' },
  pendente:     { fundo: '#fde8c8', texto: '#7a4010', icone: '⚠️' },
  finalizado:   { fundo: '#c8e8c0', texto: '#1a4810', icone: '✅' },
};

export default function SeloStatus({ status }) {
  // Transforma "Em Progresso" → "em_progresso"
  const chave = status?.toLowerCase().replace(' ', '_') || 'pendente';
  const cor = cores[chave] || cores.pendente;

  return (
    <View style={[estilos.selo, { backgroundColor: cor.fundo }]}>
      <Text style={[estilos.texto, { color: cor.texto }]}>
        {cor.icone} {status}
      </Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  selo: {
    borderRadius: 20,
    paddingVertical: 4,
    paddingHorizontal: 10,
  },
  texto: {
    fontSize: 11,
    fontFamily: 'Courier New',
  },
});