'use client';

import * as React from 'react';

export function InfoTile({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="bg-white/[0.03] border border-white/5 rounded-xl p-3">
      <div className="text-[10px] text-gray-500 mb-1 flex items-center gap-1 text-pink-300">
        {icon}
        {label}
      </div>
      <div className="text-sm text-foreground font-medium truncate">{value}</div>
    </div>
  );
}
