// componentes/base/Avatar.js
// Círculo com as iniciais do nome do membro.
// Ex: "João Pereira" → exibe "JP" dentro do círculo.

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import cores from '../../constantes/cores';

function pegarIniciais(nomeCompleto) {
  const partes = nomeCompleto.trim().split(' ');
  const primeira = partes[0]?.[0] || '';
  const ultima   = partes[partes.length - 1]?.[0] || '';
  return (primeira + ultima).toUpperCase();
}

export default function Avatar({ nome, tamanho = 44 }) {
  return (
    <View style={[
      estilos.circulo,
      { width: tamanho, height: tamanho, borderRadius: tamanho / 2 },
    ]}>
      <Text style={estilos.iniciais}>
        {pegarIniciais(nome)}
      </Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  circulo: {
    backgroundColor: cores.avatarFundo,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iniciais: {
    color: cores.branco,
    fontWeight: 'bold',
    fontSize: 14,
    fontFamily: 'Courier New',
  },
});
