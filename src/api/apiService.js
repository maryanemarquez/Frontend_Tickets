import { Platform } from 'react-native';
import axios from 'axios';

// Base URL da API, conforme Postman_Collection.json:
//   GET/POST/PUT/DELETE /api/users  e /api/tickets
const BASE_HOST = Platform.OS === 'android'
  ? 'http://10.0.2.2:8081'
  : Platform.OS === 'web'
    ? ''
    : 'http://localhost:8081';
const BASE_URL = `${BASE_HOST}/api`.replace(/\/api\/api$/, '/api');

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// ── Auth ──────────────────────────────────────────────────────────────────────
// POST /api/auth/login
// Body:    { email: string, senha: string }
// Retorna: { id, nome, email, permissoes[] }
// export async function loginApi(email, senha) {
//  const resposta = await api.post('/auth/login', { email, senha });
//  return resposta.data;
//}

// ── Auth ──────────────────────────────────────────────────────────────────────
export async function loginApi(email, senha) {
  const resposta = await api.get('/users');
  const usuarios = resposta.data;

  // Procura um usuário que tenha o mesmo email E a mesma senha
  const usuarioEncontrado = usuarios.find(
    (u) => u.email === email && u.senha === senha
  );

  if (!usuarioEncontrado) {
    // Simula o mesmo formato de erro que o axios lançaria numa API real
    const erro = new Error('Credenciais inválidas');
    erro.response = { data: { message: 'E-mail ou senha incorretos.' } };
    throw erro;
  }

  return usuarioEncontrado;
}


// ── Tickets ───────────────────────────────────────────────────────────────────
// GET /api/tickets
// Retorna: array de tickets
export async function listarTickets() {
  const resposta = await api.get('/tickets');
  return resposta.data;
}

// POST /api/tickets
// Body: { titulo, descricao, prioridade, status, responsavelId, dataLimite }
// dataLimite DEVE estar no formato "dd/MM/yyyy"
export async function criarTicket(dados) {
  const resposta = await api.post('/tickets', dados);
  return resposta.data;
}

// PUT /api/tickets/{id}
export async function atualizarTicket(id, dados) {
  const resposta = await api.put(`/tickets/${id}`, dados);
  return resposta.data;
}

// DELETE /api/tickets/{id}
export async function deletarTicket(id) {
  await api.delete(`/tickets/${id}`);
}

// ── Usuários ──────────────────────────────────────────────────────────────────
// GET /api/users
// Retorna: array de usuários
export async function listarUsuarios() {
  const resposta = await api.get('/users');
  return resposta.data;
}

// POST /api/users
// Body: { nome, email, senha, permissoes[] }
export async function criarUsuario(dados) {
  const resposta = await api.post('/users', dados);
  return resposta.data;
}

// Helper específico para o cadastro da tela de cadastro.
// Mantém o payload compatível com a collection Postman: nome, email, senha,
// tarefasAtribuidas e permissoes.
export async function cadastrarApi(nome, email, senha) {
  return criarUsuario({
    nome,
    email,
    senha,
    tarefasAtribuidas: [],
    permissoes: ['user'],
  });
}

// PUT /api/users/{id}
// Body: { nome, email, senha }  (senha opcional — envie vazia se não quiser alterar)
export async function atualizarUsuario(id, dados) {
  const resposta = await api.put(`/users/${id}`, dados);
  return resposta.data;
}

// DELETE /api/users/{id}
export async function deletarUsuario(id) {
  await api.delete(`/users/${id}`);
}
