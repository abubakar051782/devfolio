import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { CircleAlert, CircleCheck } from 'lucide-react';

const ToastContext = createContext(null);

// Shows a short message at the bottom of the screen.
// Usage: const showToast = useToast(); showToast('Saved.'); showToast('Failed.', 'error');
export function ToastProvider({ children }) {
  const [toast, setToast] = useState(null);

  const showToast = useCallback((message, type = 'success') => setToast({ message, type }), []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), toast.type === 'error' ? 6000 : 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  return (
    <ToastContext.Provider value={showToast}>
      {children}
      <div className="toast-area" role="status">
        {toast && (
          <div className={`toast ${toast.type}`}>
            {toast.type === 'error' ? <CircleAlert size={18} /> : <CircleCheck size={18} />}
            {toast.message}
          </div>
        )}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
