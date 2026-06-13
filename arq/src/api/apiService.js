import { Platform } from 'react-native';
import axios from 'axios';

// Base URL da API, conforme Postman_Collection.json:
//   GET/POST/PUT/DELETE /api/users  e /api/tickets
const BASE_HOST = Platform.OS === 'android'
  ? 'http://10.0.2.2:8081'
  : 'http://localhost:8081';
const BASE_URL = `${BASE_HOST}/api`;

export const api = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// ── Auth ──────────────────────────────────────────────────────────────────────
// POST /api/auth/login
// Body:    { email: string, senha: string }
// Retorna: { id, nome, email, permissoes[] }
export async function loginApi(email, senha) {
  const resposta = await api.post('/auth/login', { email, senha });
  return resposta.data;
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
export async function cadastrarApi(nome, email, senha) {
  const resposta = await api.post('/users', {
    nome,
    email,
    senha,
    permissoes: ['user'],
  });
  return resposta.data;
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
