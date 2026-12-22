import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getErrorMessage, getFieldErrors } from '../services/api';
import { createPortfolio } from '../services/portfolioService';
import { samplePortfolio } from '../templates/sample';
import Button from './Button';
import Field from './Field';
import Modal from './Modal';
import TemplatePicker from './TemplatePicker';

export default function CreatePortfolioModal({ startTemplate = 'minimal', onClose }) {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [template, setTemplate] = useState(startTemplate);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    if (!title.trim()) {
      setError('Give your portfolio a name.');
      return;
    }
    setBusy(true);
    try {
      const portfolio = await createPortfolio({ title, template });
      navigate(`/portfolio/${portfolio.id}/edit`);
    } catch (requestError) {
      setError(getFieldErrors(requestError).title ?? getErrorMessage(requestError));
      setBusy(false);
    }
  }

  return (
    <Modal title="Create a portfolio" onClose={onClose}>
      <form onSubmit={handleSubmit} noValidate>
        <Field label="Portfolio name" hint="Only you see this name." placeholder="Internship applications" autoFocus
          maxLength={100} value={title} error={error} onChange={(event) => { setTitle(event.target.value); setError(''); }} />
        <p className="label">Template</p>
        <TemplatePicker portfolio={samplePortfolio} value={template} onChange={setTemplate} />
        <div className="modal-actions">
          <Button variant="secondary" onClick={onClose}>Cancel</Button>
          <Button type="submit" loading={busy}>Create portfolio</Button>
        </div>
      </form>
    </Modal>
  );
}
