// componentes/layout/ModalBase.js
// Estrutura base de qualquer modal do app:
// fundo escuro semitransparente + painel que sobe de baixo.

import React from 'react';
import { Modal, View, StyleSheet, TouchableWithoutFeedback } from 'react-native';
import cores from '../../constantes/cores';

export default function ModalBase({ visivel, aoFechar, children }) {
  return (
    <Modal
      visible={visivel}
      transparent={true}
      animationType="slide"
      onRequestClose={aoFechar}
    >
      {/* Toque fora do painel fecha o modal */}
      <TouchableWithoutFeedback onPress={aoFechar}>
        <View style={estilos.fundo} />
      </TouchableWithoutFeedback>

      <View style={estilos.painel}>
        {children}
      </View>

    </Modal>
  );
}

const estilos = StyleSheet.create({
  fundo: {
    flex: 1,
    backgroundColor: 'rgba(30, 10, 0, 0.55)',
  },
  painel: {
    backgroundColor: cores.fundoCard,
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    padding: 20,
    paddingBottom: 32,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
});
