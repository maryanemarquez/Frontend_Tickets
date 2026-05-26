// componentes/base/BotaoSecundario.js
// Botão com fundo claro e borda laranja — ação secundária.
//
// BotaoPrimario  → fundo laranja sólido  = ação principal
// BotaoSecundario → fundo peach + borda  = ação secundária

import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import cores from '../../constantes/cores';

export default function BotaoSecundario({ texto, aoClicar }) {
  return (
    <TouchableOpacity
      style={estilos.botao}
      onPress={aoClicar}
      activeOpacity={0.8}
    >
      <Text style={estilos.texto}>{texto}</Text>
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  botao: {
    backgroundColor: cores.botaoSecFundo,
    borderWidth: 2,
    borderColor: cores.botaoSecBorda,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  texto: {
    color: cores.botaoSecTexto,
    fontWeight: 'bold',
    fontSize: 13,
    fontFamily: 'Courier New',
    letterSpacing: 0.2,
  },
});
