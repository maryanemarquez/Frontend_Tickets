// contextos/AuthContext.js
// Contexto global de autenticação do app.
//
// Guarda os dados do usuário logado em memória durante a sessão:
//   { id, nome, email, permissoes }
//
// Exporta:
//   AuthProvider  → envolve o App inteiro em App.js
//   useAuth()     → hook usado em qualquer tela para ler/alterar o usuário

import React, { createContext, useContext, useState } from 'react';

// ── 1. Cria o contexto (null = nenhum usuário logado) ────────────────────────
const AuthContext = createContext(null);

// ── 2. Provider: envolve o app e disponibiliza o estado para todas as telas ──
export function AuthProvider({ children }) {

  // usuario = null quando deslogado
  // usuario = { id: int, nome: string, email: string, permissoes: string[] }
  const [usuario, setUsuario] = useState(null);

  // Chamado após login bem-sucedido — recebe o LoginResponseDto do backend
  function login(dadosUsuario) {
    setUsuario(dadosUsuario);
  }

  // Chamado ao clicar em "Sair" — limpa os dados e volta para Login
  function logout() {
    setUsuario(null);
  }

  return (
    <AuthContext.Provider value={{ usuario, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// ── 3. Hook de acesso — use em qualquer tela ─────────────────────────────────
// Exemplo de uso:
//   const { usuario, login, logout } = useAuth();
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth deve ser chamado dentro do <AuthProvider>.');
  }
  return ctx;
}
