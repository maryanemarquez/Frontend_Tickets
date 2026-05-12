// componentes/CartaoTarefa.js
// Card completo de uma tarefa — usa SeletorProioridade e SeletorStatus internamente

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import cores from '../../constantes/cores';
import SeloPrioridade from '../../componentes/issoeumatentativa/SeletorPrioridade';
import SeloStatus from '../../componentes/issoeumatentativa/SeletorStatus';

export default function CartaoTarefa({ tarefa, aoClicar }) {
  return (
    <TouchableOpacity style={estilos.card} onPress={aoClicar} activeOpacity={0.8}>

      {/* Topo: título + badge de prioridade */}
      <View style={estilos.topo}>
        <Text style={estilos.titulo} numberOfLines={2}>
          {tarefa.titulo}
        </Text>
        <SeloPrioridade nivel={tarefa.prioridade} />
      </View>

      {/* Descrição curta */}
      <Text style={estilos.descricao} numberOfLines={2}>
        {tarefa.descricao}
      </Text>

      {/* Rodapé: status + responsável + data */}
      <View style={estilos.rodape}>
        <SeloStatus status={tarefa.status} />

        <View style={estilos.infoLado}>
          <Text style={estilos.meta}>👤 {tarefa.responsavel}</Text>
          <Text style={estilos.meta}>📅 {tarefa.dataLimite}</Text>
        </View>
      </View>

    </TouchableOpacity>
  );
}

const estilos = StyleSheet.create({
  card: {
    backgroundColor: cores.branco,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: cores.bordaCard,
    marginBottom: 10,
  },
  topo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  titulo: {
    flex: 1,                     // ocupa o espaço disponível
    paddingRight: 8,             // espaço antes do seletor
    fontSize: 13,
    fontWeight: 'bold',
    color: cores.textoPrincipal,
    fontFamily: 'Courier New',
  },
  descricao: {
    fontSize: 11,
    color: cores.textoSuave,
    marginBottom: 10,
    lineHeight: 16,
    fontFamily: 'Courier New',
  },
  rodape: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    flexWrap: 'wrap',
    gap: 6,
  },
  infoLado: {
    flexDirection: 'row',
    gap: 10,
  },
  meta: {
    fontSize: 10,
    color: cores.textoSuave,
    fontFamily: 'Courier New',
  },
});