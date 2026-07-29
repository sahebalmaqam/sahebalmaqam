'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft } from 'lucide-react';
import { CHAKRAS, getChakraById } from '@/shared/lib/data/chakras-data';
import type { Chakra } from '../_types/chakras.types';
import { ChakraBodyDiagram } from './chakra-body-diagram';
import { ChakraDetailDialog } from './chakra-detail-dialog';
import { cn } from '@/shared/lib/utils';

export function ChakrasInteractiveTab() {
  const isRtl = typeof document !== 'undefined' && document.documentElement.dir === 'rtl';
  const [selected, setSelected] = React.useState<Chakra | null>(null);

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gold mb-2">الشاكرات السبع</h2>
        <p className="text-gray-400 text-sm">اضغط علي أي شاكرا في الصورة لعرض تفاصيلها الكاملة</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <div className="glass-card glow-border p-6 flex justify-center">
          <ChakraBodyDiagram
            selectedId={selected?.id ?? null}
            onSelect={(id) => {
              const c = getChakraById(id);
              if (c) setSelected(c);
            }}
          />
        </div>

        <div className="space-y-2">
          {CHAKRAS.map((c, i) => (
            <motion.button
              key={c.id}
              initial={{ opacity: 0, x: isRtl ? -20 : 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.06 }}
              onClick={() => setSelected(c)}
              className={cn(
                'w-full glass-card p-3 flex items-center gap-3 text-start transition-all hover:translate-x-[4px] rtl:hover:-translate-x-[4px]',
                selected?.id === c.id && 'glow-border'
              )}
              style={{
                borderInlineStartWidth: '4px',
                borderInlineStartStyle: 'solid',
                borderInlineStartColor: c.color,
              }}
            >
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-sm shrink-0"
                style={{ background: c.color, boxShadow: `0 0 15px ${c.color}60` }}
              >
                {c.position}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-bold text-white">{c.name}</div>
                <div className="text-[11px] text-gray-400">{c.sanskritName} • {c.element}</div>
              </div>
              <ChevronLeft className="w-4 h-4 text-gray-500 shrink-0 rtl:rotate-180" />
            </motion.button>
          ))}
        </div>
      </div>

      <ChakraDetailDialog
        chakra={selected}
        open={!!selected}
        onOpenChange={(v) => !v && setSelected(null)}
      />
    </div>
  );
}
