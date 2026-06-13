// telas/TelaConta.js
// Tela de conta do usuário — edita nome, e-mail e senha via API.

import React, { useState } from 'react';
import {
  View, Text, ScrollView,
  StyleSheet, SafeAreaView, Alert, TouchableOpacity,
  ActivityIndicator,
} from 'react-native';
import { useNavigation, CommonActions } from '@react-navigation/native';

import cores           from '../constantes/cores';
import SecaoFormulario from '../componentes/layout/SecaoFormulario';
import CampoTexto      from '../componentes/campos/CampoTexto';
import CampoSenha      from '../componentes/campos/CampoSenha';
import BotaoPrimario   from '../componentes/base/BotaoPrimario';
import { useAuth }     from '../contextos/AuthContext';
import { atualizarUsuario } from '../api/apiService';

export default function TelaConta() {

  const { usuario, logout } = useAuth();
  const navigation = useNavigation();

  const [nomeUsuario, setNomeUsuario] = useState(usuario?.nome  ?? '');
  const [email,       setEmail]       = useState(usuario?.email ?? '');
  const [senhaAtual,  setSenhaAtual]  = useState('');
  const [novaSenha,   setNovaSenha]   = useState('');
  const [salvando,    setSalvando]    = useState(false);

  async function handleSalvar() {
    if (!nomeUsuario.trim()) {
      Alert.alert('Campo obrigatório', 'O nome de usuário não pode ficar vazio.');
      return;
    }
    if (!email.includes('@')) {
      Alert.alert('E-mail inválido', 'Por favor, informe um e-mail válido.');
      return;
    }
    if (senhaAtual && !novaSenha) {
      Alert.alert('Campo obrigatório', 'Por favor, informe a nova senha.');
      return;
    }
    if (!senhaAtual && novaSenha) {
      Alert.alert('Campo obrigatório', 'Por favor, informe a senha atual para confirmar.');
      return;
    }

    const payload = {
      nome:  nomeUsuario.trim(),
      email: email.trim(),
      senha: novaSenha || senhaAtual || '',
    };

    setSalvando(true);
    try {
      await atualizarUsuario(usuario.id, payload);
      Alert.alert('✅ Salvo!', 'Suas alterações foram salvas com sucesso.');
      setSenhaAtual('');
      setNovaSenha('');
    } catch (erro) {
      const msg = erro.response?.data?.message ?? 'Não foi possível salvar as alterações.';
      Alert.alert('Erro', msg);
    } finally {
      setSalvando(false);
    }
  }

  function handleSair() {
    Alert.alert(
      'Sair da conta',
      'Tem certeza que deseja sair?',
      [
        { text: 'Cancelar', style: 'cancel' },
        {
          text: 'Sair',
          style: 'destructive',
          onPress: () => {
            logout();
            navigation.dispatch(
              CommonActions.reset({ index: 0, routes: [{ name: 'Login' }] })
            );
          },
        },
      ]
    );
  }

  return (
    <SafeAreaView style={estilos.tela}>
      <ScrollView
        contentContainerStyle={estilos.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >

        <View style={estilos.topo}>
          <Text style={estilos.titulo}>Conta</Text>
          <Text style={estilos.subtitulo}>Gerencie seu e-mail e senha</Text>
        </View>

        <SecaoFormulario icone="👤" titulo="Nome de usuário">
          <CampoTexto
            placeholder="Seu nome de usuário"
            valor={nomeUsuario}
            aoMudar={setNomeUsuario}
          />
        </SecaoFormulario>

        <SecaoFormulario icone="✉️" titulo="E-mail da conta">
          <CampoTexto
            placeholder="seu@email.com"
            valor={email}
            aoMudar={setEmail}
          />
        </SecaoFormulario>

        <SecaoFormulario icone="🔒" titulo="Alterar senha">
          <CampoSenha
            placeholder="Senha atual"
            valor={senhaAtual}
            aoMudar={setSenhaAtual}
          />
          <CampoSenha
            placeholder="Nova senha"
            valor={novaSenha}
            aoMudar={setNovaSenha}
          />
        </SecaoFormulario>

        {salvando ? (
          <ActivityIndicator size="large" color={cores.primaria} style={{ marginVertical: 16 }} />
        ) : (
          <BotaoPrimario
            texto="💾  Salvar Alterações"
            aoClicar={handleSalvar}
          />
        )}

        <TouchableOpacity style={estilos.botaoSair} onPress={handleSair}>
          <Text style={estilos.textoBotaoSair}>↩  Sair da conta</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  tela:   { flex: 1, backgroundColor: cores.fundoPeach },
  scroll: { padding: 20, paddingTop: 28, gap: 14 },
  topo:   { marginBottom: 6 },
  titulo: {
    fontSize: 22, fontWeight: 'bold',
    color: cores.textoPrincipal, fontFamily: 'Courier New',
  },
  subtitulo: {
    fontSize: 13, color: cores.textoSuave,
    marginTop: 4, fontFamily: 'Courier New',
  },
  botaoSair: {
    borderWidth: 1.5,
    borderColor: cores.botaoSecBorda,
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
    marginTop: 4,
  },
  textoBotaoSair: {
    color: cores.botaoSecTexto,
    fontWeight: 'bold',
    fontSize: 14,
    fontFamily: 'Courier New',
  },
});
