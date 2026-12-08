import { useEffect } from 'react';

export function useDismissOnOutsidePointer(containerRef, isActive, onDismiss) {
  useEffect(() => {
    if (!isActive) return undefined;
    function dismissIfOutside(event) {
      if (!containerRef.current?.contains(event.target)) onDismiss();
    }
    document.addEventListener('pointerdown', dismissIfOutside);
    return () => document.removeEventListener('pointerdown', dismissIfOutside);
  }, [containerRef, isActive, onDismiss]);
}
