'use client';

import { ZODIAC_SIGNS } from '@/shared/lib/data/zodiac-data';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select';

export function ZodiacSignSelect({
  value,
  onChange,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
}) {
  return (
    <Select value={value} onValueChange={onChange}>
      <SelectTrigger className="w-full bg-white/5 border-white/10 text-foreground">
        <SelectValue placeholder={placeholder} />
      </SelectTrigger>
      <SelectContent >
        {ZODIAC_SIGNS.map((s) => (
          <SelectItem key={s.id} value={s.id}>
            <span className="inline-flex items-center gap-2">
              <span className="text-amber-300">{s.symbol}</span>
              <span>{s.name}</span>
            </span>
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
