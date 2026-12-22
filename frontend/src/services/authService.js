import api from './api';

export async function checkSession() {
  const { data } = await api.get('/auth/checkSession.php');
  return data.user;
}

export async function register(form) {
  const { data } = await api.post('/auth/register.php', form);
  return data.user;
}

export async function login(form) {
  const { data } = await api.post('/auth/login.php', form);
  return data.user;
}

export function logout() {
  return api.post('/auth/logout.php', {});
}
