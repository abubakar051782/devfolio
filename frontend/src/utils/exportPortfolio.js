import { getPortfolio } from '../services/portfolioService';
import { getImageBlob } from '../services/uploadService';
import { renderPortfolio } from '../templates';

function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

// Changes a file name into the image itself, so the HTML file needs no server.
async function embedImage(fileName) {
  return fileName ? blobToDataUrl(await getImageBlob(fileName)) : '';
}

function makeFileName(name) {
  const slug = name.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
  return `${slug || 'my'}-portfolio.html`;
}

// Loads the latest saved portfolio, builds the page and downloads it.
export async function downloadPortfolio(id) {
  const portfolio = await getPortfolio(id);
  portfolio.profile_image = await embedImage(portfolio.profile_image);
  for (const project of portfolio.projects) {
    project.image = await embedImage(project.image);
  }

  const file = new Blob([renderPortfolio(portfolio)], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(file);
  const link = document.createElement('a');
  link.href = url;
  link.download = makeFileName(portfolio.full_name);
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
