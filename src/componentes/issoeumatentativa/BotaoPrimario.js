// componentes/BotaoPrimario.js
// Botão laranja padrão usado em todas as telas do app

import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import cores from '../../constantes/cores';

export default function BotaoPrimario({ texto, aoClicar, desativado }) {
  return (
    <TouchableOpacity
      style={[estilos.botao, desativado && estilos.desativado]}
      onPress={aoClicar}
      disabled={desativado}
      activeOpacity={0.8}
    >
      <Text style={estilos.texto}>{texto}</Text>
    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  botao: {
    backgroundColor: cores.laranjaBotao,
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
  },
  desativado: {
    backgroundColor: cores.inputBorda, // cor mais apagada quando desativado
  },
  texto: {
    color: cores.branco,
    fontWeight: 'bold',
    fontSize: 15,
    fontFamily: 'Courier New',
  },
});