// componentes/seletores/SeletorPrioridade.js
// Badge colorido de prioridade: ALTA (laranja), MÉDIA (amarelo), BAIXA (verde).
// As cores de cada nível vêm de constantes/cores.js (cores.prioridade).

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import cores from '../../constantes/cores';

export default function SeletorPrioridade({ nivel }) {
  const chave = nivel?.toLowerCase() || 'media';
  const cor = cores.prioridade[chave] || cores.prioridade.media;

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
