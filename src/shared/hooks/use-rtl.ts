'use client';

import { useSyncExternalStore } from 'react';

function subscribe(callback: () => void): () => void {
  if (typeof document === 'undefined') return () => {};
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['dir'] });
  return () => observer.disconnect();
}

export function useIsRtl(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => document.documentElement.dir === 'rtl',
    () => true,
  );
}
