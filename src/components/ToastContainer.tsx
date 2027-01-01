'use client';

import Icon from '@/components/Icon';
import { useApp } from '@/context/AppContext';

export default function ToastContainer() {
  const { toasts } = useApp();

  return (
    <div className="fixed bottom-24 right-2 z-50 flex flex-col gap-3 pointer-events-none max-w-sm w-full px-4">
      {toasts.map(toast => (
        <div
          key={toast.id}
          className="flex items-center gap-3 bg-stone-900/95 text-stone-100 px-4 py-3 rounded-xl shadow-lg backdrop-blur-md border border-stone-800 pointer-events-auto animate-fade-in-up"
        >
          <Icon name="check" className="w-5 h-5 text-amber-300" />
          <p className="text-sm font-medium">{toast.message}</p>
        </div>
      ))}
    </div>
  );
}
