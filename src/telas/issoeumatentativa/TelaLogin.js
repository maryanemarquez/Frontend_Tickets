// telas/TelaLogin.js
// Primeira tela do app — autenticação do usuário.
// Composta por: header laranja + formulário de login.

import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity,
  ScrollView, StyleSheet,
  SafeAreaView, Alert,
} from 'react-native';

// Componentes reutilizados de outras telas
import cores           from '../../constantes/cores';
import CampoTexto      from '../../componentes/issoeumatentativa/CampoTexto';
import CampoSenha      from '../../componentes/issoeumatentativa/CampoSenha';
import BotaoPrimario   from '../../componentes/issoeumatentativa/BotaoPrimario';
import BotaoSecundario from '../../componentes/issoeumatentativa/BotaoSecundario';

export default function TelaLogin({ navigation }) {

  // ── Estado dos campos ────────────────────────────
  const [email, setEmail]   = useState('');
  const [senha, setSenha]   = useState('');

  // ── Validação e login ────────────────────────────
  function handleEntrar() {

    // Validação simples dos campos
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

    // Aqui futuramente chamará a API de autenticação
    // Por enquanto, navega diretamente para as abas principais
    navigation.replace('Abas'); // substitui o login pelas abas (sem voltar)
  }

  // ── Navega para a tela de cadastro ──────────────
  function handleCadastrar() {
    navigation.navigate('Cadastro');
  }

  // ── Esqueci a senha ─────────────────────────────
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

          {/* Logo — quadrado arredondado com ícone */}
          <View style={estilos.logoBox}>
            {/* Substitua pelo ícone real do seu app */}
            <Text style={estilos.logoIcone}>📋</Text>
          </View>

          <Text style={estilos.appNome}>TaskFlow</Text>
          <Text style={estilos.appSub}>Gerencie suas tarefas com facilidade</Text>

        </View>

        {/* ── 2. Corpo branco com o formulário ── */}
        <View style={estilos.corpo}>

          {/* Boas-vindas */}
          <Text style={estilos.boasVindas}>Bem-vindo de volta! 👋</Text>
          <Text style={estilos.instrucao}>Faça login para continuar</Text>

          <View style={estilos.espacoMedio} />

          {/* Campo: E-mail */}
          <CampoTexto
            rotulo="E-mail"
            placeholder="seu@email.com"
            valor={email}
            aoMudar={setEmail}
          />

          <View style={estilos.espacoPequeno} />

          {/* Campo: Senha com olho */}
          <CampoSenha
            rotulo="Senha"
            placeholder="Digite sua senha"
            valor={senha}
            aoMudar={setSenha}
          />

          {/* Link: Esqueci minha senha */}
          <TouchableOpacity
            onPress={handleEsqueciSenha}
            style={estilos.linkEsqueci}
          >
            <Text style={estilos.textoEsqueci}>Esqueci minha senha</Text>
          </TouchableOpacity>

          <View style={estilos.espacoMedio} />

          {/* ── Botão ENTRAR — destaque principal ── */}
          <BotaoPrimario
            texto="→  Entrar"
            aoClicar={handleEntrar}
          />

          <View style={estilos.espacoMedio} />

          {/* Divisor "ou" */}
          <View style={estilos.divisorLinha}>
            <View style={estilos.linha} />
            <Text style={estilos.divisorTexto}>ou</Text>
            <View style={estilos.linha} />
          </View>

          <View style={estilos.espacoPequeno} />

          {/* ── Botão CADASTRE-SE — destaque secundário ── */}
          <View style={estilos.cadastroRow}>
            <Text style={estilos.cadastroTexto}>Não tem uma conta?</Text>
            <BotaoSecundario
              texto="Cadastre-se"
              aoClicar={handleCadastrar}
            />
          </View>

        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({

  // ── Estrutura geral ──────────────────────────────
  tela: {
    flex: 1,
    backgroundColor: cores.laranja, // laranja aparece atrás do header
  },
  scroll: {
    flexGrow: 1,
  },

  // ── Header laranja ───────────────────────────────
  header: {
    backgroundColor: cores.laranja,
    paddingTop: 52,
    paddingBottom: 52,
    alignItems: 'center',
    gap: 10,
  },
  logoBox: {
    width: 72,
    height: 72,
    backgroundColor: 'rgba(255,255,255,0.28)',
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  logoIcone: {
    fontSize: 34,
  },
  appNome: {
    color: cores.branco,
    fontSize: 24,
    fontWeight: 'bold',
    fontFamily: 'Courier New',
    letterSpacing: 0.5,
  },
  appSub: {
    color: 'rgba(255,255,255,0.84)',
    fontSize: 13,
    fontFamily: 'Courier New',
    textAlign: 'center',
  },

  // ── Corpo do formulário ──────────────────────────
  corpo: {
    flex: 1,
    backgroundColor: cores.fundoCard,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    marginTop: -18,          // sobe sobre o header
    padding: 28,
    paddingTop: 32,
  },
  boasVindas: {
    fontSize: 21,
    fontWeight: 'bold',
    color: cores.textoPrincipal,
    fontFamily: 'Courier New',
  },
  instrucao: {
    fontSize: 13,
    color: cores.textoSuave,
    fontFamily: 'Courier New',
    marginTop: 4,
  },

  // ── Link esqueci a senha ─────────────────────────
  linkEsqueci: {
    alignSelf: 'flex-end', // alinha à direita
    marginTop: 8,
  },
  textoEsqueci: {
    fontSize: 12,
    color: cores.textoLink,
    textDecorationLine: 'underline',
    fontFamily: 'Courier New',
  },

  // ── Divisor "ou" ─────────────────────────────────
  divisorLinha: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  linha: {
    flex: 1,
    height: 1,
    backgroundColor: cores.bordaCard,
  },
  divisorTexto: {
    fontSize: 12,
    color: '#bca090',
    fontFamily: 'Courier New',
  },

  // ── Linha do cadastro ────────────────────────────
  cadastroRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    flexWrap: 'wrap',
  },
  cadastroTexto: {
    fontSize: 13,
    color: cores.textoSuave,
    fontFamily: 'Courier New',
  },

  // ── Espaçamentos ─────────────────────────────────
  espacoPequeno: { height: 10 },
  espacoMedio:   { height: 18 },
});