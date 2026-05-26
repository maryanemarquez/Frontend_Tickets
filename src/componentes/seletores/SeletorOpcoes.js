// componentes/seletores/SeletorOpcoes.js
// Dropdown de seleção genérico (Prioridade, Status, Membro, Função).
// Instale antes: npx expo install @react-native-picker/picker

import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import cores from '../../constantes/cores';

export default function SeletorOpcoes({ rotulo, opcoes, valorSelecionado, aoMudar }) {
  return (
    <View style={estilos.grupo}>

      {rotulo ? <Text style={estilos.rotulo}>{rotulo}</Text> : null}

      <View style={estilos.caixaSeletor}>
        <Picker
          selectedValue={valorSelecionado}
          onValueChange={aoMudar}
          style={estilos.picker}
        >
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
    overflow: 'hidden',
  },
  picker: {
    color: cores.textoPrincipal,
    fontFamily: 'Courier New',
  },
});
