import minimal from './minimal';
import modern from './modern';
import dark from './dark';

// The ids are the same as in the MySQL "template" column.
export const TEMPLATES = [
  { id: 'minimal', name: 'Minimal', color: '#0b7a53', description: 'White page, serif headings and plenty of space. Reads like a well-set résumé.', render: minimal },
  { id: 'modern', name: 'Modern', color: '#e0483e', description: 'A bold gradient hero and large project cards. Best when you have screenshots.', render: modern },
  { id: 'dark', name: 'Developer Dark', color: '#7ee787', description: 'A code editor look with a file sidebar and your profile written as an object.', render: dark },
];

export function getTemplate(id) {
  return TEMPLATES.find((template) => template.id === id) ?? TEMPLATES[0];
}

// Returns the complete HTML page of a portfolio.
export function renderPortfolio(portfolio) {
  return getTemplate(portfolio.template).render(portfolio);
}
