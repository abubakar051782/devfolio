import api from './api';

export async function getEducation(portfolioId) {
  const { data } = await api.get('/education/get.php', { params: { portfolio_id: portfolioId } });
  return data.education;
}

export async function addEducation(portfolioId, form) {
  const { data } = await api.post('/education/add.php', { ...form, portfolio_id: portfolioId });
  return data.education;
}

export async function updateEducation(form) {
  const { data } = await api.put('/education/update.php', form);
  return data.education;
}

export function deleteEducation(id) {
  return api.delete('/education/delete.php', { params: { id } });
}
