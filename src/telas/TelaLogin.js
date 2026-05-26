// telas/TelaLogin.js
// Primeira tela do app — autenticação do usuário.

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
import { loginApi }    from '../api/apiService';
import { useAuth }     from '../contextos/AuthContext';

export default function TelaLogin({ navigation }) {

  const [email,      setEmail]      = useState('');
  const [senha,      setSenha]      = useState('');
  const [carregando, setCarregando] = useState(false);

  const { login } = useAuth();

  async function handleEntrar() {

    if (!email.trim()) {
      Alert.alert('Campo obrigatório', 'Por favor, informe seu e-mail.');
      return;
    }
    if (!email.includes('@')) {
      Alert.alert('E-mail inválido', 'Por favor, informe um e-mail válido.');
      return;
    }
    if (!senha) {
      Alert.alert('Campo obrigatório', 'Por favor, informe sua senha.');
      return;
    }

    setCarregando(true);
    try {
      const dados = await loginApi(email.trim(), senha);
      login(dados);
      navigation.replace('Abas');
    } catch (erro) {
      const msg = erro.response?.data?.message
        ?? 'Verifique suas credenciais e tente novamente.';
      Alert.alert('Falha no login', msg);
    } finally {
      setCarregando(false);
    }
  }

  function handleCadastrar() {
    navigation.navigate('Cadastro');
  }

  function handleEsqueciSenha() {
    Alert.alert(
      'Recuperar senha',
      'Informe seu e-mail e enviaremos um link de recuperação.',
      [{ text: 'Ok' }]
    );
  }

  return (
    <SafeAreaView style={estilos.tela}>
      <ScrollView
        contentContainerStyle={estilos.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >

        {/* ── 1. Header laranja com logo e nome do app ── */}
        <View style={estilos.header}>
          <View style={estilos.logoBox}>
            <Ionicons name="card-outline" size={34} color={cores.branco} />
          </View>
          <Text style={estilos.appNome}>TaskFlow</Text>
          <Text style={estilos.appSub}>Gerencie suas tarefas com facilidade</Text>
        </View>

        {/* ── 2. Corpo com o formulário de login ── */}
        <View style={estilos.corpo}>

          <Text style={estilos.boasVindas}>Bem-vindo de volta! 👋</Text>
          <Text style={estilos.instrucao}>Faça login para continuar</Text>

          <View style={estilos.espacoMedio} />

          <CampoTexto
            rotulo="E-mail"
            placeholder="seu@email.com"
            valor={email}
            aoMudar={setEmail}
          />

          <View style={estilos.espacoPequeno} />

          <CampoSenha
            rotulo="Senha"
            placeholder="Digite sua senha"
            valor={senha}
            aoMudar={setSenha}
          />

          <TouchableOpacity onPress={handleEsqueciSenha} style={estilos.linkEsqueci}>
            <Text style={estilos.textoEsqueci}>Esqueci minha senha</Text>
          </TouchableOpacity>

          <View style={estilos.espacoMedio} />

          {carregando ? (
            <ActivityIndicator size="large" color={cores.primaria} />
          ) : (
            <BotaoPrimario texto="→  Entrar" aoClicar={handleEntrar} />
          )}

          <View style={estilos.espacoMedio} />

          <View style={estilos.divisorLinha}>
            <View style={estilos.linha} />
            <Text style={estilos.divisorTexto}>ou</Text>
            <View style={estilos.linha} />
          </View>

          <View style={estilos.espacoPequeno} />

          <View style={estilos.cadastroRow}>
            <Text style={estilos.cadastroTexto}>Não tem uma conta?</Text>
            <BotaoSecundario texto="Cadastre-se" aoClicar={handleCadastrar} />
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

  linkEsqueci:  { alignSelf: 'flex-end', marginTop: 8 },
  textoEsqueci: {
    fontSize: 12, color: cores.textoLink,
    textDecorationLine: 'underline', fontFamily: 'Courier New',
  },

  divisorLinha: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  linha:        { flex: 1, height: 1, backgroundColor: cores.bordaCard },
  divisorTexto: { fontSize: 12, color: cores.placeholder, fontFamily: 'Courier New' },

  cadastroRow: {
    flexDirection: 'row', alignItems: 'center',
    justifyContent: 'center', gap: 10, flexWrap: 'wrap',
  },
  cadastroTexto: { fontSize: 13, color: cores.textoSuave, fontFamily: 'Courier New' },

  espacoPequeno: { height: 10 },
  espacoMedio:   { height: 18 },
});
