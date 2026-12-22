import { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useToast } from '../../context/ToastContext';
import { getErrorMessage, getFieldErrors } from '../../services/api';
import Button from '../Button';
import ConfirmModal from '../ConfirmModal';

// List + form for adding, editing and deleting items.
// Education and Projects both use it. Every change is saved to MySQL right away.
export default function ItemList(props) {
  const { title, text, itemName, items, onChange, emptyItem, form, setForm, onAdd, onUpdate, onDelete, renderItem, renderFields } = props;
  const showToast = useToast();
  const [errors, setErrors] = useState({});
  const [busy, setBusy] = useState(false);
  const [toDelete, setToDelete] = useState(null);

  function openForm(item) {
    setErrors({});
    setForm({ ...item });
  }

  // Creates the props every text field needs.
  const field = (name) => ({
    name,
    value: form[name] ?? '',
    error: errors[name],
    onChange: (event) => setForm({ ...form, [name]: event.target.value }),
  });

  async function handleSubmit(event) {
    event.preventDefault();
    setBusy(true);
    try {
      if (form.id) {
        const saved = await onUpdate(form);
        onChange(items.map((item) => (item.id === saved.id ? saved : item)));
      } else {
        onChange([...items, await onAdd(form)]);
      }
      setForm(null);
    } catch (error) {
      setErrors(getFieldErrors(error));
      showToast(getErrorMessage(error), 'error');
    }
    setBusy(false);
  }

  async function handleDelete() {
    try {
      await onDelete(toDelete.id);
      onChange(items.filter((item) => item.id !== toDelete.id));
    } catch (error) {
      showToast(getErrorMessage(error), 'error');
    }
    setToDelete(null);
  }

  if (form) {
    return (
      <form onSubmit={handleSubmit} noValidate>
        <h2>{form.id ? 'Edit' : 'Add'} {itemName}</h2>
        {renderFields(field)}
        <div className="form-actions">
          <Button type="submit" loading={busy}>Save {itemName}</Button>
          <Button variant="secondary" onClick={() => setForm(null)}>Cancel</Button>
        </div>
      </form>
    );
  }

  return (
    <>
      <h2>{title}</h2>
      <p className="panel-text">{text}</p>
      {items.length > 0 && (
        <ul className="item-list">
          {items.map((item) => (
            <li key={item.id}>
              <div>{renderItem(item)}</div>
              <button type="button" className="icon-button" onClick={() => openForm(item)} aria-label={`Edit ${itemName}`}><Pencil size={17} /></button>
              <button type="button" className="icon-button danger" onClick={() => setToDelete(item)} aria-label={`Delete ${itemName}`}><Trash2 size={17} /></button>
            </li>
          ))}
        </ul>
      )}
      <Button variant="secondary" className="add-button" onClick={() => openForm(emptyItem)}><Plus size={18} /> Add {itemName}</Button>
      {toDelete && (
        <ConfirmModal title={`Delete this ${itemName}?`} text="It will be removed from your portfolio. This cannot be undone."
          confirmLabel="Delete" onConfirm={handleDelete} onClose={() => setToDelete(null)} />
      )}
    </>
  );
}
