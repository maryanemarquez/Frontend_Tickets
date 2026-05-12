// componentes/SeletorOpcoes.js
// Dropdown de seleção (Prioridade, Status, Membro)
// Instale antes: npx expo install @react-native-picker/picker

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import cores from '../../constantes/cores';

export default function SeletorOpcoes({ rotulo, opcoes, valorSelecionado, aoMudar }) {
  return (
    <View style={estilos.grupo}>

      {rotulo ? <Text style={estilos.rotulo}>{rotulo}</Text> : null}

      {/* Caixa que envolve o Picker para aplicar o estilo */}
      <View style={estilos.caixaSeletor}>
        <Picker
          selectedValue={valorSelecionado}
          onValueChange={aoMudar}
          style={estilos.picker}
        >
          {/* Percorre a lista de opções e cria cada item */}
          {opcoes.map((op) => (
            <Picker.Item
              key={op.valor}
              label={op.texto}
              value={op.valor}
            />
          ))}
        </Picker>
      </View>

    </View>
  );
}

const estilos = StyleSheet.create({
  grupo: {
    marginBottom: 4,
  },
  rotulo: {
    fontSize: 13,
    fontWeight: 'bold',
    color: cores.textoPrincipal,
    marginBottom: 6,
    fontFamily: 'Courier New',
  },
  caixaSeletor: {
    backgroundColor: cores.inputFundo,
    borderWidth: 1.5,
    borderColor: cores.inputBorda,
    borderRadius: 12,
    overflow: 'hidden', // garante que o Picker respeite o border-radius
  },
  picker: {
    color: cores.textoPrincipal,
    fontFamily: 'Courier New',
  },
});