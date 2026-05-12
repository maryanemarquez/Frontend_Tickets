// componentes/CampoSenha.js
// Campo de senha com botão de olho para mostrar/esconder o texto
// Usado na tela de Conta (Senha atual e Nova senha) e na tela de Login

import React, { useState } from 'react';
import {
  View, Text, TextInput,
  TouchableOpacity, StyleSheet,
} from 'react-native';
import cores from '../../constantes/cores';

export default function CampoSenha({ rotulo, placeholder, valor, aoMudar }) {

  // Controla se a senha está visível ou oculta
  const [senhaVisivel, setSenhaVisivel] = useState(false);

  return (
    <View style={estilos.grupo}>

      {/* Rótulo acima do campo — só aparece se for passado */}
      {rotulo ? <Text style={estilos.rotulo}>{rotulo}</Text> : null}

      {/* Linha com o campo de texto + botão do olho */}
      <View style={estilos.linha}>

        <TextInput
          style={estilos.input}
          placeholder={placeholder}
          placeholderTextColor="#bca090"
          value={valor}
          onChangeText={aoMudar}
          secureTextEntry={!senhaVisivel} // true = oculta, false = mostra
        />

        {/* Botão de olho: alterna entre ver e ocultar a senha */}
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
    flex: 1,              // ocupa todo o espaço menos o botão do olho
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