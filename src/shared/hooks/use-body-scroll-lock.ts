'use client';

import { useEffect, useRef } from 'react';

let lockCount = 0;
let previousOverflow = '';

/**
 * Counter-based body scroll lock that correctly handles overlapping modals.
 * When the first lock is acquired, the previous overflow value is saved.
 * When the last lock is released, the original overflow is restored.
 */
export function useBodyScrollLock(open: boolean) {
  const lockedRef = useRef(false);

  useEffect(() => {
    if (!open) return;

    if (!lockedRef.current) {
      lockedRef.current = true;
      if (lockCount === 0) {
        previousOverflow = document.body.style.overflow;
      }
      lockCount++;
      document.body.style.overflow = 'hidden';
    }

    return () => {
      if (lockedRef.current) {
        lockedRef.current = false;
        lockCount = Math.max(0, lockCount - 1);
        if (lockCount === 0) {
          document.body.style.overflow = previousOverflow;
        }
      }
    };
  }, [open]);
}
