// componentes/seletores/SeletorStatus.js
// Badge arredondado de status: Em Progresso (roxo), Pendente (laranja), Finalizado (verde).
// As cores de cada status vêm de constantes/cores.js (cores.status).

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import cores from '../../constantes/cores';

export default function SeletorStatus({ status }) {
  // Transforma "Em Progresso" → "em_progresso"
  const chave = status?.toLowerCase().replace(' ', '_') || 'pendente';
  const cor = cores.status[chave] || cores.status.pendente;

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
