// telas/TelaCadastro.js
// Tela de cadastro de novo usuário — nome, e-mail e senha via API.

import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity,
  ScrollView, StyleSheet,
  SafeAreaView, Alert, ActivityIndicator,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import cores           from '../constantes/cores';
import CampoTexto      from '../componentes/campos/CampoTexto';
import CampoSenha      from '../componentes/campos/CampoSenha';
import BotaoPrimario   from '../componentes/base/BotaoPrimario';
import BotaoSecundario from '../componentes/base/BotaoSecundario';
import { cadastrarApi } from '../api/apiService';
import { useAuth }      from '../contextos/AuthContext';

export default function TelaCadastro({ navigation }) {

  const [nome,             setNome]             = useState('');
  const [email,            setEmail]            = useState('');
  const [senha,            setSenha]            = useState('');
  const [confirmarSenha,   setConfirmarSenha]   = useState('');
  const [carregando,       setCarregando]       = useState(false);

  const { login } = useAuth();

  async function handleCadastrar() {

    if (!nome.trim()) {
      Alert.alert('Campo obrigatório', 'Por favor, informe seu nome.');
      return;
    }
    if (!email.trim()) {
      Alert.alert('Campo obrigatório', 'Por favor, informe seu e-mail.');
      return;
    }
    if (!email.includes('@')) {
      Alert.alert('E-mail inválido', 'Por favor, informe um e-mail válido.');
      return;
    }
    if (!senha) {
      Alert.alert('Campo obrigatório', 'Por favor, informe uma senha.');
      return;
    }
    if (senha.length < 6) {
      Alert.alert('Senha fraca', 'A senha deve ter pelo menos 6 caracteres.');
      return;
    }
    if (senha !== confirmarSenha) {
      Alert.alert('Senhas diferentes', 'A confirmação de senha não confere.');
      return;
    }

    setCarregando(true);
    try {
      const dados = await cadastrarApi(nome.trim(), email.trim(), senha);
      login(dados);
      navigation.replace('Abas');
    } catch (erro) {
      const msg = erro.response?.data?.message
        ?? 'Não foi possível criar a conta. Tente novamente.';
      Alert.alert('Erro no cadastro', msg);
    } finally {
      setCarregando(false);
    }
  }

  function handleVoltar() {
    navigation.goBack();
  }

  return (
    <SafeAreaView style={estilos.tela}>
      <ScrollView
        contentContainerStyle={estilos.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >

        {/* ── 1. Header laranja com ícone e título ── */}
        <View style={estilos.header}>
          <View style={estilos.logoBox}>
            <Ionicons name="person-add-outline" size={34} color={cores.branco} />
          </View>
          <Text style={estilos.appNome}>Criar Conta</Text>
          <Text style={estilos.appSub}>Preencha os dados para se cadastrar</Text>
        </View>

        {/* ── 2. Corpo com o formulário de cadastro ── */}
        <View style={estilos.corpo}>

          <Text style={estilos.boasVindas}>Bem-vindo! 🎉</Text>
          <Text style={estilos.instrucao}>Crie sua conta gratuitamente</Text>

          <View style={estilos.espacoMedio} />

          <CampoTexto
            rotulo="Nome"
            placeholder="Seu nome completo"
            valor={nome}
            aoMudar={setNome}
          />

          <View style={estilos.espacoPequeno} />

          <CampoTexto
            rotulo="E-mail"
            placeholder="seu@email.com"
            valor={email}
            aoMudar={setEmail}
          />

          <View style={estilos.espacoPequeno} />

          <CampoSenha
            rotulo="Senha"
            placeholder="Crie uma senha (mín. 6 caracteres)"
            valor={senha}
            aoMudar={setSenha}
          />

          <View style={estilos.espacoPequeno} />

          <CampoSenha
            rotulo="Confirmar senha"
            placeholder="Repita a senha"
            valor={confirmarSenha}
            aoMudar={setConfirmarSenha}
          />

          <View style={estilos.espacoMedio} />

          {carregando ? (
            <ActivityIndicator size="large" color={cores.primaria} />
          ) : (
            <BotaoPrimario texto="✔  Criar conta" aoClicar={handleCadastrar} />
          )}

          <View style={estilos.espacoMedio} />

          <View style={estilos.divisorLinha}>
            <View style={estilos.linha} />
            <Text style={estilos.divisorTexto}>ou</Text>
            <View style={estilos.linha} />
          </View>

          <View style={estilos.espacoPequeno} />

          <View style={estilos.loginRow}>
            <Text style={estilos.loginTexto}>Já tem uma conta?</Text>
            <BotaoSecundario texto="Entrar" aoClicar={handleVoltar} />
          </View>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  tela:   { flex: 1, backgroundColor: cores.laranja },
  scroll: { flexGrow: 1 },

  header: {
    backgroundColor: cores.laranja,
    paddingTop: 52,
    paddingBottom: 52,
    alignItems: 'center',
    gap: 10,
  },
  logoBox: {
    width: 72, height: 72,
    backgroundColor: 'rgba(255,255,255,0.28)',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  appNome: {
    color: cores.branco, fontSize: 24, fontWeight: 'bold',
    fontFamily: 'Courier New', letterSpacing: 0.5,
  },
  appSub: {
    color: 'rgba(255,255,255,0.84)', fontSize: 13,
    fontFamily: 'Courier New', textAlign: 'center',
  },

  corpo: {
    flex: 1,
    backgroundColor: cores.fundoCard,
    borderTopLeftRadius: 26, borderTopRightRadius: 26,
    marginTop: -18, padding: 28, paddingTop: 32,
  },
  boasVindas: {
    fontSize: 21, fontWeight: 'bold',
    color: cores.textoPrincipal, fontFamily: 'Courier New',
  },
  instrucao: {
    fontSize: 13, color: cores.textoSuave,
    fontFamily: 'Courier New', marginTop: 4,
  },

  divisorLinha: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  linha:        { flex: 1, height: 1, backgroundColor: cores.bordaCard },
  divisorTexto: { fontSize: 12, color: cores.placeholder, fontFamily: 'Courier New' },

  loginRow: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', gap: 10, flexWrap: 'wrap',
  },
  loginTexto: { fontSize: 13, color: cores.textoSuave, fontFamily: 'Courier New' },

  espacoPequeno: { height: 10 },
  espacoMedio:   { height: 18 },
});
