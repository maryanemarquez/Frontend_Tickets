// componentes/Avatar.js
// Círculo com as iniciais do nome do membro
// Ex: "João Pereira" → exibe "JP" dentro do círculo

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

// Função que extrai as iniciais do nome completo
function pegarIniciais(nomeCompleto) {
  const partes = nomeCompleto.trim().split(' ');
  const primeira = partes[0]?.[0] || '';               // primeira letra do primeiro nome
  const ultima   = partes[partes.length - 1]?.[0] || ''; // primeira letra do último nome
  return (primeira + ultima).toUpperCase();
}

export default function Avatar({ nome, tamanho = 44 }) {
  return (
    <View style={[
      estilos.circulo,
      { width: tamanho, height: tamanho, borderRadius: tamanho / 2 }
    ]}>
      <Text style={estilos.iniciais}>
        {pegarIniciais(nome)}
      </Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  circulo: {
    backgroundColor: '#e8956a', // laranja suave padrão do app
    alignItems: 'center',
    justifyContent: 'center',
  },
  iniciais: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 14,
    fontFamily: 'Courier New',
  },
});