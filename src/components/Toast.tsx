import React from 'react';
import { CheckCircle2, Heart, ShoppingBag, X } from 'lucide-react';

export interface ToastMessage {
  id: string;
  type: 'cart' | 'wishlist' | 'info';
  title: string;
  subtitle?: string;
  image?: string;
}

interface ToastProps {
  toasts: ToastMessage[];
  onDismiss: (id: string) => void;
}

export const Toast: React.FC<ToastProps> = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-2 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto bg-[#111111] text-white p-3.5 rounded-xl shadow-2xl border border-neutral-700 flex items-center justify-between gap-3 animate-in slide-in-from-bottom duration-300"
        >
          <div className="flex items-center gap-3 min-w-0">
            {toast.image ? (
              <div className="w-10 h-10 bg-white rounded-md p-1 flex items-center justify-center flex-shrink-0">
                <img src={toast.image} alt="toast thumb" className="max-h-full max-w-full object-contain" />
              </div>
            ) : (
              <div className="w-8 h-8 rounded-full bg-[#E53935]/20 text-[#E53935] flex items-center justify-center flex-shrink-0">
                {toast.type === 'cart' && <ShoppingBag className="w-4 h-4" />}
                {toast.type === 'wishlist' && <Heart className="w-4 h-4 fill-[#E53935]" />}
                {toast.type === 'info' && <CheckCircle2 className="w-4 h-4" />}
              </div>
            )}

            <div className="min-w-0 text-left">
              <h5 className="text-xs font-bold text-white truncate">{toast.title}</h5>
              {toast.subtitle && (
                <p className="text-[11px] text-gray-400 truncate">{toast.subtitle}</p>
              )}
            </div>
          </div>

          <button
            onClick={() => onDismiss(toast.id)}
            aria-label="Dismiss toast"
            className="text-gray-400 hover:text-white p-1 rounded-md transition-colors cursor-pointer flex-shrink-0"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};
