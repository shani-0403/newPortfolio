import { useState, useEffect, useCallback } from 'react';
import { CheckCircle, AlertCircle, X } from 'lucide-react';

let toastId = 0;

export function useToast() {
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback((message, type = 'success', duration = 4000) => {
    const id = ++toastId;
    setToasts(prev => [...prev, { id, message, type, exiting: false }]);
    setTimeout(() => {
      setToasts(prev => prev.map(t => t.id === id ? { ...t, exiting: true } : t));
      setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 300);
    }, duration);
  }, []);

  const removeToast = useCallback((id) => {
    setToasts(prev => prev.map(t => t.id === id ? { ...t, exiting: true } : t));
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 300);
  }, []);

  return { toasts, addToast, removeToast };
}

export default function ToastContainer({ toasts, onRemove }) {
  return (
    <div className="fixed bottom-6 right-6 z-[200] flex flex-col gap-3 pointer-events-none">
      {toasts.map(toast => (
        <div
          key={toast.id}
          className={`
            glass rounded-xl px-5 py-4 flex items-center gap-3 min-w-[300px] max-w-[420px]
            pointer-events-auto shadow-2xl
            ${toast.exiting ? 'toast-exit' : 'toast-enter'}
          `}
        >
          {toast.type === 'success' ? (
            <CheckCircle size={20} className="text-accent-emerald shrink-0" />
          ) : (
            <AlertCircle size={20} className="text-accent-rose shrink-0" />
          )}
          <p className="text-sm text-text-primary flex-1">{toast.message}</p>
          <button
            onClick={() => onRemove(toast.id)}
            className="text-text-muted hover:text-text-primary transition-colors shrink-0"
          >
            <X size={16} />
          </button>
        </div>
      ))}
    </div>
  );
}
