import { useState } from 'react';
import Button from './Button';
import Modal from './Modal';

export default function ConfirmModal({ title, text, confirmLabel, onConfirm, onClose }) {
  const [busy, setBusy] = useState(false);

  async function handleConfirm() {
    setBusy(true);
    await onConfirm();
    setBusy(false);
  }

  return (
    <Modal title={title} onClose={onClose}>
      <p>{text}</p>
      <div className="modal-actions">
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button variant="danger" loading={busy} onClick={handleConfirm}>{confirmLabel}</Button>
      </div>
    </Modal>
  );
}
