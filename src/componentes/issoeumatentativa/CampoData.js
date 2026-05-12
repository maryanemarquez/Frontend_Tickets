// componentes/CampoData.js
// Campo para selecionar uma data com calendário nativo
// Instale antes: npx expo install @react-native-community/datetimepicker

import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import cores from '../../constantes/cores';

export default function CampoData({ rotulo, valor, aoMudar }) {
  // Controla se o calendário está aberto ou fechado
  const [mostrarCalendario, setMostrarCalendario] = useState(false);

  // Formata a data para exibir em português (ex: 17/03/2025)
  const textoData = valor
    ? valor.toLocaleDateString('pt-BR')
    : 'dd/mm/aaaa';

  // Função chamada quando o usuário escolhe uma data
  function aoEscolherData(evento, dataSelecionada) {
    setMostrarCalendario(false); // fecha o calendário
    if (dataSelecionada) {
      aoMudar(dataSelecionada); // passa a data para o componente pai
    }
  }

  return (
    <View style={estilos.grupo}>

      {rotulo ? <Text style={estilos.rotulo}>{rotulo}</Text> : null}

      {/* Toque nesse campo abre o calendário */}
      <TouchableOpacity
        style={estilos.campo}
        onPress={() => setMostrarCalendario(true)}
      >
        <Text style={valor ? estilos.textoData : estilos.placeholder}>
          {textoData}
        </Text>
        <Text style={estilos.icone}>📅</Text>
      </TouchableOpacity>

      {/* Calendário nativo — aparece só quando mostrarCalendario for true */}
      {mostrarCalendario && (
        <DateTimePicker
          value={valor || new Date()}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={aoEscolherData}
          locale="pt-BR"
        />
      )}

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
  campo: {
    backgroundColor: cores.inputFundo,
    borderWidth: 1.5,
    borderColor: cores.inputBorda,
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  textoData: {
    fontSize: 14,
    color: cores.textoPrincipal,
    fontFamily: 'Courier New',
  },
  placeholder: {
    fontSize: 14,
    color: '#bca090',
    fontFamily: 'Courier New',
  },
  icone: {
    fontSize: 16,
  },
});