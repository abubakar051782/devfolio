import api, { API_URL } from './api';

export async function uploadImage(file) {
  const form = new FormData();
  form.append('image', file);
  const { data } = await api.post('/uploads/upload.php', form);
  return data.file; // file name to store in MySQL
}

export function getImageUrl(fileName) {
  return `${API_URL}/uploads/image.php?file=${encodeURIComponent(fileName)}`;
}

// Downloads an uploaded image so it can be copied into the exported HTML file.
export async function getImageBlob(fileName) {
  const { data } = await api.get('/uploads/image.php', { params: { file: fileName }, responseType: 'blob' });
  return data;
}
