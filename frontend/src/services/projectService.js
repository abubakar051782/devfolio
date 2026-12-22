import api from './api';

export async function getProjects(portfolioId) {
  const { data } = await api.get('/projects/get.php', { params: { portfolio_id: portfolioId } });
  return data.projects;
}

export async function addProject(portfolioId, form) {
  const { data } = await api.post('/projects/add.php', { ...form, portfolio_id: portfolioId });
  return data.project;
}

export async function updateProject(form) {
  const { data } = await api.put('/projects/update.php', form);
  return data.project;
}

export function deleteProject(id) {
  return api.delete('/projects/delete.php', { params: { id } });
}
