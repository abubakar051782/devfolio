import { useId, useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

// A label, an input (or textarea) and its error message.
export default function Field({ label, error, hint, optional = false, multiline = false, type = 'text', ...props }) {
  const id = useId();
  const [visible, setVisible] = useState(false);
  const isPassword = type === 'password';
  const Input = multiline ? 'textarea' : 'input';
  const note = error || hint;

  return (
    <div className={`field ${error ? 'has-error' : ''}`}>
      <label htmlFor={id}>{label}{optional && <span> (optional)</span>}</label>
      <div className="field-box">
        <Input
          id={id}
          type={multiline ? undefined : isPassword && visible ? 'text' : type}
          aria-invalid={Boolean(error)}
          aria-describedby={note ? `${id}-note` : undefined}
          {...props}
        />
        {isPassword && (
          <button type="button" onClick={() => setVisible(!visible)} aria-label={visible ? 'Hide password' : 'Show password'}>
            {visible ? <EyeOff size={19} /> : <Eye size={19} />}
          </button>
        )}
      </div>
      {note && <p id={`${id}-note`} className="field-note">{note}</p>}
    </div>
  );
}
