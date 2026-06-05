import Constants from 'expo-constants';

const host = Constants.expoConfig?.hostUri?.split(':')[0] || 'localhost';

export const API_URL = `http://${host}:3000`;

export async function listarCategorias() {
  const response = await fetch(`${API_URL}/categories`);
  return response.json();
}

export async function criarCategoria(categoria) {
  const response = await fetch(`${API_URL}/categories`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(categoria),
  });

  return response.json();
}

export async function listarTransacoes() {
  const response = await fetch(`${API_URL}/transactions`);
  return response.json();
}

export async function criarTransacao(transacao) {
  const response = await fetch(`${API_URL}/transactions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(transacao),
  });

  return response.json();
}

export async function atualizarTransacao(id, transacao) {
  const response = await fetch(`${API_URL}/transactions/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(transacao),
  });

  return response.json();
}

export async function excluirTransacao(id) {
  await fetch(`${API_URL}/transactions/${id}`, {
    method: 'DELETE',
  });
}