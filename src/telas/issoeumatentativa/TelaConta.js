// telas/TelaConta.js
// Tela de conta do usuário — permite editar nome, e-mail e senha

import React, { useState } from 'react';
import {
  View, Text, ScrollView,
  StyleSheet, SafeAreaView, Alert,
} from 'react-native';

// Importando todos os componentes necessários
import cores            from '../../constantes/cores';
import SecaoFormulario  from '../../componentes/issoeumatentativa/SecaoFormulario';
import CampoTexto       from '../../componentes/issoeumatentativa/CampoTexto';
import CampoSenha       from '../../componentes/issoeumatentativa/CampoSenha';
import BotaoPrimario    from '../../componentes/issoeumatentativa/BotaoPrimario';

export default function TelaConta() {

  // ── Estado de cada campo editável ──────────────────────────
  const [nomeUsuario,  setNomeUsuario]  = useState('joao.pereira');
  const [email,        setEmail]        = useState('usuario@email.com');
  const [senhaAtual,   setSenhaAtual]   = useState('');
  const [novaSenha,    setNovaSenha]    = useState('');

  // ── Validação e salvamento ──────────────────────────────────
  function handleSalvar() {

    // Verifica se o nome de usuário está preenchido
    if (!nomeUsuario.trim()) {
      Alert.alert('Campo obrigatório', 'O nome de usuário não pode ficar vazio.');
      return;
    }

    // Verifica se o e-mail é válido
    if (!email.includes('@')) {
      Alert.alert('E-mail inválido', 'Por favor, informe um e-mail válido.');
      return;
    }

    // Se preencheu algum campo de senha, os dois devem ser preenchidos
    if (senhaAtual && !novaSenha) {
      Alert.alert('Campo obrigatório', 'Por favor, informe a nova senha.');
      return;
    }
    if (!senhaAtual && novaSenha) {
      Alert.alert('Campo obrigatório', 'Por favor, informe a senha atual.');
      return;
    }

    // Tudo válido — aqui futuramente chamará a API
    Alert.alert('✅ Salvo!', 'Suas alterações foram salvas com sucesso.');

    // Limpa os campos de senha após salvar
    setSenhaAtual('');
    setNovaSenha('');
  }

  return (
    <SafeAreaView style={estilos.tela}>

      {/*
        ScrollView permite rolar a tela caso o teclado
        empurre o conteúdo para baixo
      */}
      <ScrollView
        contentContainerStyle={estilos.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >

        {/* ── Título da tela ── */}
        <View style={estilos.topo}>
          <Text style={estilos.titulo}>Conta</Text>
          <Text style={estilos.subtitulo}>Gerencie seu e-mail e senha</Text>
        </View>

        {/* ── Seção 1: Nome de usuário ── */}
        <SecaoFormulario icone="👤" titulo="Nome de usuário">
          <CampoTexto
            placeholder="Seu nome de usuário"
            valor={nomeUsuario}
            aoMudar={setNomeUsuario}
          />
        </SecaoFormulario>

        {/* ── Seção 2: E-mail da conta ── */}
        <SecaoFormulario icone="✉️" titulo="E-mail da conta">
          <CampoTexto
            placeholder="seu@email.com"
            valor={email}
            aoMudar={setEmail}
          />
        </SecaoFormulario>

        {/* ── Seção 3: Alterar senha ── */}
        <SecaoFormulario icone="🔒" titulo="Alterar senha">

          {/* Campo: Senha atual */}
          <CampoSenha
            placeholder="Senha atual"
            valor={senhaAtual}
            aoMudar={setSenhaAtual}
          />

          {/* Campo: Nova senha */}
          <CampoSenha
            placeholder="Nova senha"
            valor={novaSenha}
            aoMudar={setNovaSenha}
          />

        </SecaoFormulario>

        {/* ── Botão: Salvar Alterações ── */}
        <BotaoPrimario
          texto="💾  Salvar Alterações"
          aoClicar={handleSalvar}
        />

      </ScrollView>
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  tela: {
    flex: 1,
    backgroundColor: cores.fundoPeach,
  },
  scroll: {
    padding: 20,
    paddingTop: 28,
    gap: 14,
  },
  topo: {
    marginBottom: 6,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: cores.textoPrincipal,
    fontFamily: 'Courier New',
  },
  subtitulo: {
    fontSize: 13,
    color: cores.textoSuave,
    marginTop: 4,
    fontFamily: 'Courier New',
  },
});