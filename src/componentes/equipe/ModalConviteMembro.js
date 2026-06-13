// componentes/equipe/ModalConviteMembro.js
// Modal para adicionar um novo membro — chama POST /api/users via TelaEquipe.

import React, { useState } from 'react';
import { View, Alert, StyleSheet } from 'react-native';

import ModalBase      from '../layout/ModalBase';
import CabecalhoModal from '../layout/CabecalhoModal';
import CampoTexto     from '../campos/CampoTexto';
import CampoSenha     from '../campos/CampoSenha';
import SeletorOpcoes  from '../seletores/SeletorOpcoes';
import BotaoPrimario  from '../base/BotaoPrimario';

const opcoesFuncao = [
  { texto: 'Membro', valor: 'user'  },
  { texto: 'Admin',  valor: 'admin' },
];

export default function ModalConviteMembro({ visivel, aoFechar, aoConvidar }) {

  const [nome,   setNome]   = useState('');
  const [email,  setEmail]  = useState('');
  const [senha,  setSenha]  = useState('');
  const [funcao, setFuncao] = useState('user');

  function handleFechar() {
    setNome('');
    setEmail('');
    setSenha('');
    setFuncao('user');
    aoFechar();
  }

  async function handleEnviarConvite() {

    if (!nome.trim()) {
      Alert.alert('Campo obrigatório', 'Por favor, informe o nome do membro.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      Alert.alert('E-mail inválido', 'Por favor, informe um e-mail válido.');
      return;
    }
    if (!senha || senha.length < 4) {
      Alert.alert('Senha inválida', 'A senha deve ter pelo menos 4 caracteres.');
      return;
    }

    //await aoConvidar({
    //  nome:  nome.trim(),
    //  email: email.trim(),
    //  senha,
    //  funcao,
    //});

    try{
      await aoConvidar({
        nome:  nome.trim(),
        email: email.trim(),
        senha,
        funcao,
      });

      handleFechar();
      Alert.alert('✅ Membro adicionado!', `${nome} foi adicionado à equipe.`);
    } catch (error) {
      Alert.alert('❌ Erro ao adicionar membro', 'Não foi possível adicionar o membro. Por favor, tente novamente.');
    }
  }

  return (
    <ModalBase visivel={visivel} aoFechar={handleFechar}>

      <CabecalhoModal titulo="Adicionar Membro" aoFechar={handleFechar} />

      <CampoTexto
        rotulo="Nome"
        placeholder="Nome completo"
        valor={nome}
        aoMudar={setNome}
      />

      <View style={estilos.espaco} />

      <CampoTexto
        rotulo="Email"
        placeholder="email@exemplo.com"
        valor={email}
        aoMudar={setEmail}
      />

      <View style={estilos.espaco} />

      <CampoSenha
        rotulo="Senha inicial"
        placeholder="Mínimo 4 caracteres"
        valor={senha}
        aoMudar={setSenha}
      />

      <View style={estilos.espaco} />

      <SeletorOpcoes
        rotulo="Função"
        opcoes={opcoesFuncao}
        valorSelecionado={funcao}
        aoMudar={setFuncao}
      />

      <View style={estilos.espacoGrande} />

      <BotaoPrimario
        texto="✉️  Adicionar Membro"
        aoClicar={handleEnviarConvite}
      />

    </ModalBase>
  );
}

const estilos = StyleSheet.create({
  espaco:       { height: 14 },
  espacoGrande: { height: 24 },
});
