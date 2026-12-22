import api from './api';

export async function getSkills(portfolioId) {
  const { data } = await api.get('/skills/get.php', { params: { portfolio_id: portfolioId } });
  return data.skills;
}

export async function addSkill(portfolioId, skillName) {
  const { data } = await api.post('/skills/add.php', { portfolio_id: portfolioId, skill_name: skillName });
  return data.skill;
}

export function deleteSkill(id) {
  return api.delete('/skills/delete.php', { params: { id } });
}
