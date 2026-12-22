import { LoaderCircle } from 'lucide-react';

// variant: "primary", "secondary" or "danger"
export default function Button({ variant = 'primary', loading = false, disabled = false, className = '', children, ...props }) {
  return (
    <button type="button" className={`button ${variant} ${className}`} disabled={disabled || loading} {...props}>
      {loading && <LoaderCircle className="spin" size={18} />}
      {children}
    </button>
  );
}
