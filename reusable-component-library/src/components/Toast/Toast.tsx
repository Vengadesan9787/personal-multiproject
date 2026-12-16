import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, Info, X, XCircle } from 'lucide-react';

export type ToastVariant = 'success' | 'error' | 'info';

export interface ToastMessage {
  id: number;
  title: string;
  description?: string;
  variant: ToastVariant;
}

interface ToastContextValue {
  notify: (message: Omit<ToastMessage, 'id'>) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

const variantStyles: Record<ToastVariant, { icon: React.ReactNode; classes: string }> = {
  success: {
    icon: <CheckCircle2 className="h-5 w-5" aria-hidden="true" />,
    classes: 'border-emerald-500/30 text-emerald-300'
  },
  error: {
    icon: <XCircle className="h-5 w-5" aria-hidden="true" />,
    classes: 'border-red-500/30 text-red-300'
  },
  info: {
    icon: <Info className="h-5 w-5" aria-hidden="true" />,
    classes: 'border-blue-500/30 text-blue-300'
  }
};

export function ToastProvider({ children, duration = 5000 }: {
  children: React.ReactNode;
  duration?: number;
}) {
  const [messages, setMessages] = useState<ToastMessage[]>([]);
  const nextId = useRef(0);
  const timers = useRef(new Map<number, number>());
  const dismiss = useCallback((id: number) => {
    const timer = timers.current.get(id);
    if (timer !== undefined) {
      window.clearTimeout(timer);
      timers.current.delete(id);
    }
    setMessages((current) => current.filter((message) => message.id !== id));
  }, []);

  const notify = useCallback((message: Omit<ToastMessage, 'id'>) => {
    const id = ++nextId.current;
    setMessages((current) => [...current, { ...message, id }]);
    const timer = window.setTimeout(() => dismiss(id), duration);
    timers.current.set(id, timer);
  }, [dismiss, duration]);

  useEffect(() => () => {
    timers.current.forEach((timer) => window.clearTimeout(timer));
    timers.current.clear();
  }, []);

  const contextValue = useMemo(() => ({ notify }), [notify]);

  return (
    <ToastContext.Provider value={contextValue}>
      {children}
      <div className="fixed right-4 top-4 z-[100] flex w-[min(24rem,calc(100vw-2rem))] flex-col gap-3" aria-label="Notifications">
        {messages.map((message) => {
          const style = variantStyles[message.variant];
          return (
            <div
              key={message.id}
              role={message.variant === 'error' ? 'alert' : 'status'}
              aria-live={message.variant === 'error' ? 'assertive' : 'polite'}
              className={`flex items-start gap-3 rounded-xl border bg-slate-900 p-4 shadow-xl ${style.classes}`}
            >
              <span className="mt-0.5">{style.icon}</span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-white">{message.title}</p>
                {message.description && <p className="mt-1 text-sm text-slate-300">{message.description}</p>}
              </div>
              <button
                type="button"
                onClick={() => dismiss(message.id)}
                aria-label={`Dismiss ${message.title}`}
                className="rounded p-1 text-slate-400 hover:bg-slate-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
}
