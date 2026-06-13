// componentes/campos/CampoSenha.js
// Campo de senha com botão de olho para mostrar/esconder o texto.
// Usado na TelaLogin e na TelaConta.

import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import cores from '../../constantes/cores';

export default function CampoSenha({ rotulo, placeholder, valor, aoMudar }) {
  const [senhaVisivel, setSenhaVisivel] = useState(false);

  return (
    <View style={estilos.grupo}>

      {rotulo ? <Text style={estilos.rotulo}>{rotulo}</Text> : null}

      <View style={estilos.linha}>
        <TextInput
          style={estilos.input}
          placeholder={placeholder}
          placeholderTextColor={cores.placeholder}
          value={valor}
          onChangeText={aoMudar}
          secureTextEntry={!senhaVisivel}
        />

        <TouchableOpacity
          style={estilos.btnOlho}
          onPress={() => setSenhaVisivel(!senhaVisivel)}
        >
          <Text style={estilos.iconeOlho}>
            {senhaVisivel ? '🙈' : '👁️'}
          </Text>
        </TouchableOpacity>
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
  linha: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: cores.inputFundo,
    borderWidth: 1.5,
    borderColor: cores.inputBorda,
    borderRadius: 12,
  },
  input: {
    flex: 1,
    padding: 14,
    fontSize: 14,
    color: cores.textoPrincipal,
    fontFamily: 'Courier New',
  },
  btnOlho: {
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  iconeOlho: {
    fontSize: 16,
  },
});
