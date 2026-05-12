// componentes/CartaoEstatistica.js
// Exibe um número + rótulo no cabeçalho (Total, Pendentes, etc.)

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import cores from '../../constantes/cores';

export default function CartaoEstatistica({ rotulo, quantidade, icone, destaque }) {
  return (
    // Se "destaque" for true, o card fica mais claro (igual ao "Total" na tela)
    <View style={[estilos.card, destaque && estilos.cardDestaque]}>
      <Text style={estilos.icone}>{icone}</Text>
      <Text style={estilos.rotulo}>{rotulo}</Text>
      <Text style={estilos.numero}>{quantidade}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.22)',
    borderRadius: 12,
    padding: 10,
    alignItems: 'center',
  },
  cardDestaque: {
    backgroundColor: 'rgba(255,255,255,0.38)', // mais claro = selecionado
  },
  icone: {
    fontSize: 14,
    marginBottom: 2,
  },
  rotulo: {
    fontSize: 9,
    color: 'rgba(255,255,255,0.85)',
    marginBottom: 4,
    textAlign: 'center',
    fontFamily: 'Courier New',
  },
  numero: {
    fontSize: 22,
    fontWeight: 'bold',
    color: cores.branco,
    fontFamily: 'Courier New',
  },
});