// componentes/BotaoSecundario.js
// Botão com fundo claro e borda laranja — usado para ações secundárias.
// Ex: "Cadastre-se" na tela de Login.
//
// Diferença para o BotaoPrimario:
//   BotaoPrimario  → fundo laranja sólido   = ação principal
//   BotaoSecundario → fundo peach + borda   = ação secundária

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
    backgroundColor: cores.botaoSecFundo, // fundo peach suave
    borderWidth: 2,
    borderColor: cores.botaoSecBorda,     // borda laranja em destaque
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  texto: {
    color: cores.botaoSecTexto,           // texto laranja escuro
    fontWeight: 'bold',
    fontSize: 13,
    fontFamily: 'Courier New',
    letterSpacing: 0.2,
  },
});