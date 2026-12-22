import api from './api';

export async function getPortfolios() {
  const { data } = await api.get('/portfolio/get.php');
  return data.portfolios;
}

export async function getPortfolio(id) {
  const { data } = await api.get('/portfolio/get.php', { params: { id } });
  return data.portfolio;
}

export async function createPortfolio(form) {
  const { data } = await api.post('/portfolio/create.php', form);
  return data.portfolio;
}

export async function updatePortfolio(portfolio) {
  const { data } = await api.put('/portfolio/update.php', portfolio);
  return data.portfolio;
}

export function deletePortfolio(id) {
  return api.delete('/portfolio/delete.php', { params: { id } });
}
