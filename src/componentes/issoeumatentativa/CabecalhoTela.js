// componentes/CabecalhoTela.js
// Parte laranja do topo: saudação + 4 cards de estatísticas

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import cores from '../../constantes/cores';
import CartaoEstatistica from '../../componentes/issoeumatentativa/CartaoEstatistica';

export default function CabecalhoTela({ nomeUsuario, estatisticas }) {
  return (
    <View style={estilos.cabecalho}>

      {/* Saudação ao usuário */}
      <Text style={estilos.ola}>Olá,</Text>
      <Text style={estilos.nome}>{nomeUsuario} 👋</Text>

      {/* Linha com os 4 cards de estatística */}
      <View style={estilos.linha}>
        <CartaoEstatistica
          rotulo="Total"
          quantidade={estatisticas.total}
          icone="📋"
          destaque={true}   // esse fica mais claro
        />
        <CartaoEstatistica
          rotulo="Pendentes"
          quantidade={estatisticas.pendentes}
          icone="⚠️"
        />
        <CartaoEstatistica
          rotulo="Em Progresso"
          quantidade={estatisticas.emProgresso}
          icone="🕐"
        />
        <CartaoEstatistica
          rotulo="Finalizadas"
          quantidade={estatisticas.finalizadas}
          icone="✅"
        />
      </View>

    </View>
  );
}

const estilos = StyleSheet.create({
  cabecalho: {
    backgroundColor: cores.laranja,
    paddingTop: 40,
    paddingHorizontal: 20,
    paddingBottom: 30,
  },
  ola: {
    color: 'rgba(255,255,255,0.85)',
    fontSize: 14,
    fontFamily: 'Courier New',
  },
  nome: {
    color: cores.branco,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    fontFamily: 'Courier New',
  },
  linha: {
    flexDirection: 'row',
    gap: 8,
  },
});