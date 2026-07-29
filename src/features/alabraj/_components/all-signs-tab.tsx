'use client';

import * as React from 'react';
import { ZODIAC_SIGNS, type ZodiacSign } from '@/shared/lib/data/zodiac-data';
import { ZodiacCard, SignDetailDialog } from './zodiac-components';

export function AllSignsTab() {
  const [selected, setSelected] = React.useState<ZodiacSign | null>(null);
  const [open, setOpen] = React.useState(false);

  const handleClick = (sign: ZodiacSign) => {
    setSelected(sign);
    setOpen(true);
  };

  return (
    <div className="space-y-4">
      <div className="text-center mb-6">
        <h2 className="text-section-title text-white mb-2">الأبراج الـ 12</h2>
        <p className="text-gray-400 text-sm">انقر على أي برج لاكتشاف صفاته وتوقعاته وتوافقه الكامل</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {ZODIAC_SIGNS.map((sign, idx) => (
          <ZodiacCard key={sign.id} sign={sign} index={idx} onClick={() => handleClick(sign)} />
        ))}
      </div>

      <SignDetailDialog sign={selected} open={open} onOpenChange={setOpen} />
    </div>
  );
}
