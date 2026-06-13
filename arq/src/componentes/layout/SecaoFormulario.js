// componentes/layout/SecaoFormulario.js
// Card branco com ícone + título de seção no topo,
// seguido de qualquer conteúdo passado como filho (children).
//
// Usado na TelaConta:
//   → "Nome de usuário"
//   → "E-mail da conta"
//   → "Alterar senha"

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import cores from '../../constantes/cores';

export default function SecaoFormulario({ icone, titulo, children }) {
  return (
    <View style={estilos.card}>

      <View style={estilos.cabecalho}>
        <Text style={estilos.icone}>{icone}</Text>
        <Text style={estilos.titulo}>{titulo}</Text>
      </View>

      <View style={estilos.conteudo}>
        {children}
      </View>

    </View>
  );
}

const estilos = StyleSheet.create({
  card: {
    backgroundColor: cores.branco,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: cores.bordaCard,
    gap: 10,
  },
  cabecalho: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  icone: {
    fontSize: 16,
  },
  titulo: {
    fontSize: 13,
    fontWeight: 'bold',
    color: cores.textoPrincipal,
    fontFamily: 'Courier New',
  },
  conteudo: {
    gap: 10,
  },
});
