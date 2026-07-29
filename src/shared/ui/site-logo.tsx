'use client';

import { cn } from '@/shared/lib/utils';

interface SiteLogoProps {
  variant?: 'navbar' | 'footer' | 'inline';
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

const sizeMap = {
  sm: { icon: 28, text: 'text-base', sub: 'text-[9px]', gap: 1.5 },
  md: { icon: 36, text: 'text-lg', sub: 'text-[10px]', gap: 2 },
  lg: { icon: 48, text: 'text-2xl', sub: 'text-xs', gap: 2.5 },
};

export function SiteLogo({ variant = 'navbar', showText = true, size = 'md', onClick }: SiteLogoProps) {
  const s = sizeMap[size];

  return (
    <button
      onClick={onClick}
      className="flex items-center gap-2 group shrink-0"
      aria-label="صاحب المقام - الرئيسية"
    >
      <div className="relative">
        <img
          src="/logo.png"
          alt="صاحب المقام"
          className={cn(
            "relative z-10 rounded-xl object-cover transition-all duration-500 group-hover:scale-110",
            variant === 'footer' && 'brightness-110'
          )}
          style={{ width: s.icon, height: s.icon }}
          onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
        />
        <div className="absolute inset-0 rounded-xl bg-gradient-to-br rtl:bg-gradient-to-bl from-purple-500 via-violet-500 to-amber-500 blur-xl opacity-40 group-hover:opacity-80 transition-all duration-700 scale-125 group-hover:scale-150" />
        <div className="absolute inset-0 rounded-xl bg-gradient-to-br rtl:bg-gradient-to-bl from-purple-400 via-fuchsia-400 to-amber-400 blur-2xl opacity-0 group-hover:opacity-60 transition-all duration-700 scale-150 group-hover:scale-200" />
      </div>
      {showText && (
        <div className="flex flex-col items-start">
          <span className={cn(s.text, "font-bold text-white leading-tight tracking-tight")}>
            صاحب المقام
          </span>
          <span className={cn(s.sub, "text-purple-300/70 leading-tight tracking-wider")}>
            منصة الفلك والطاقة
          </span>
        </div>
      )}
    </button>
  );
}
