import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { removeToast } from '../../features/ui/uiSlice';

export default function Toast() {
  const toasts = useSelector((s) => s.ui.toasts);
  const dispatch = useDispatch();

  return (
    <div className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 left-4 sm:left-auto z-[70] flex flex-col gap-2 sm:gap-3" role="status" aria-live="polite">
      <AnimatePresence>
        {toasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} onDismiss={() => dispatch(removeToast(toast.id))} />
        ))}
      </AnimatePresence>
    </div>
  );
}

function ToastItem({ toast, onDismiss }) {
  useEffect(() => {
    const timer = setTimeout(onDismiss, 4000);
    return () => clearTimeout(timer);
  }, [onDismiss]);

  const colors = {
    success: 'bg-green-600',
    error: 'bg-red-600',
    info: 'bg-accent',
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 100, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 100, scale: 0.9 }}
      className={`${colors[toast.type] || colors.info} text-white px-4 sm:px-6 py-3 rounded-xl shadow-lg flex items-center gap-3 sm:min-w-[280px]`}
    >
      <span className="flex-1 text-xs sm:text-sm font-medium">{toast.message}</span>
      <button onClick={onDismiss} className="text-white/70 hover:text-white flex-shrink-0 w-8 h-8 flex items-center justify-center" aria-label="Dismiss notification">✕</button>
    </motion.div>
  );
}
