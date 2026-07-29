'use client';

import * as React from 'react';

export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="text-xs text-gray-400 block">{label}</label>
      {children}
    </div>
  );
}
