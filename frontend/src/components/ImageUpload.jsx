import { useId, useState } from 'react';
import { ImagePlus, LoaderCircle } from 'lucide-react';
import { useToast } from '../context/ToastContext';
import { getErrorMessage } from '../services/api';
import { getImageUrl, uploadImage } from '../services/uploadService';

// Uploads an image to PHP and returns its file name through onChange.
export default function ImageUpload({ label, value, onChange, wide = false }) {
  const id = useId();
  const showToast = useToast();
  const [busy, setBusy] = useState(false);

  async function handleFile(event) {
    const file = event.target.files[0];
    event.target.value = ''; // lets the user pick the same file again
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      showToast('The image must be smaller than 2 MB.', 'error');
      return;
    }
    setBusy(true);
    try {
      onChange(await uploadImage(file));
    } catch (error) {
      showToast(getErrorMessage(error), 'error');
    }
    setBusy(false);
  }

  return (
    <div className={`image-upload ${wide ? 'wide' : ''}`}>
      <div className="image-box">
        {busy ? <LoaderCircle className="spin" /> : value ? <img src={getImageUrl(value)} alt="" /> : <ImagePlus size={26} />}
      </div>
      <div>
        <p className="label">{label} <span>(optional)</span></p>
        <input id={id} type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={handleFile} disabled={busy} />
        <label className="button secondary" htmlFor={id}>{value ? 'Change image' : 'Upload image'}</label>
        {value && <button type="button" className="text-button" onClick={() => onChange('')}>Remove</button>}
        <p className="field-note">JPG, PNG, WebP or GIF, up to 2 MB.</p>
      </div>
    </div>
  );
}
