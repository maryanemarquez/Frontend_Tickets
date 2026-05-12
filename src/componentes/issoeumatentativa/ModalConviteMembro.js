// componentes/ModalConviteMembro.js
// Modal para convidar um novo membro para a equipe.
// Campos: Email + Função (Membro ou Admin)

import React, { useState } from 'react';
import { Alert } from 'react-native';

// Componentes já criados sendo reutilizados
import ModalBase      from '../../componentes/issoeumatentativa/ModalBase';
import CabecalhoModal from '../../componentes/issoeumatentativa/CabecalhoModal';
import CampoTexto     from '../../componentes/issoeumatentativa/CampoTexto';
import SeletorOpcoes  from '../../componentes/issoeumatentativa/SeletorOpcoes';
import BotaoPrimario  from '../../componentes/issoeumatentativa/BotaoPrimario';

// Opções do seletor de função
const opcoesFuncao = [
  { texto: 'Membro', valor: 'membro' },
  { texto: 'Admin',  valor: 'admin'  },
];

export default function ModalConviteMembro({ visivel, aoFechar, aoConvidar }) {

  // Estado dos campos do formulário
  const [email,  setEmail]  = useState('');
  const [funcao, setFuncao] = useState('membro');

  // Limpa o formulário ao fechar
  function handleFechar() {
    setEmail('');
    setFuncao('membro');
    aoFechar();
  }

  // Valida e envia o convite
  function handleEnviarConvite() {

    // Validação simples de email
    if (!email.trim()) {
      Alert.alert('Campo obrigatório', 'Por favor, informe o e-mail do membro.');
      return;
    }
    if (!email.includes('@')) {
      Alert.alert('E-mail inválido', 'Por favor, informe um e-mail válido.');
      return;
    }

    // Chama a função da tela pai passando os dados do convite
    aoConvidar({ email: email.trim(), funcao });

    // Limpa e fecha
    handleFechar();

    // Confirmação visual para o usuário
    Alert.alert('Convite enviado!', `Um convite foi enviado para ${email}.`);
  }

  return (
    <ModalBase visivel={visivel} aoFechar={handleFechar}>

      {/* Cabeçalho: título + botão ✕ */}
      <CabecalhoModal
        titulo="Convidar Membro"
        aoFechar={handleFechar}
      />

      {/* Campo: Email */}
      <CampoTexto
        rotulo="Email"
        placeholder="email@exemplo.com"
        valor={email}
        aoMudar={setEmail}
      />

      {/* Seletor: Função (Membro ou Admin) */}
      <SeletorOpcoes
        rotulo="Função"
        opcoes={opcoesFuncao}
        valorSelecionado={funcao}
        aoMudar={setFuncao}
      />

      {/* Botão: Enviar Convite */}
      <BotaoPrimario
        texto="✉️  Enviar Convite"
        aoClicar={handleEnviarConvite}
      />

    </ModalBase>
  );
}