// componentes/ModalBase.js
// Estrutura base de qualquer modal do app:
// fundo escuro semitransparente + painel branco que sobe de baixo

import React from 'react';
import { Modal, View, StyleSheet, TouchableWithoutFeedback } from 'react-native';
import cores from '../../constantes/cores';

export default function ModalBase({ visivel, aoFechar, children }) {
  return (
    <Modal
      visible={visivel}
      transparent={true}       // deixa o fundo da tela aparecer atrás
      animationType="slide"    // painel sobe de baixo para cima
      onRequestClose={aoFechar} // botão físico "voltar" no Android fecha o modal
    >
      {/* Fundo escuro — toque fora fecha o modal */}
      <TouchableWithoutFeedback onPress={aoFechar}>
        <View style={estilos.fundo} />
      </TouchableWithoutFeedback>

      {/* Painel branco com o conteúdo do modal */}
      <View style={estilos.painel}>
        {children}
      </View>

    </Modal>
  );
}

const estilos = StyleSheet.create({
  fundo: {
    flex: 1,
    backgroundColor: 'rgba(30, 10, 0, 0.55)', // fundo escuro semitransparente
  },
  painel: {
    backgroundColor: '#fdf8f4',
    borderTopLeftRadius: 22,
    borderTopRightRadius: 22,
    padding: 20,
    paddingBottom: 32,
    // Sombra leve no topo do painel (apenas iOS)
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
});