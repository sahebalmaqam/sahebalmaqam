import { Eye } from 'lucide-react';

export function BasirAvatar({ size = 40 }: { size?: number }) {
  return (
    <div
      className="relative shrink-0 rounded-full icon-grad-basir flex items-center justify-center shadow-lg"
      style={{
        width: size,
        height: size,
        boxShadow: '0 0 22px rgba(245, 158, 11, 0.45)',
      }}
      aria-hidden="true"
    >
      <div className="absolute inset-0 rounded-full bg-white/10" />
      <Eye
        className="relative text-white"
        style={{ width: size * 0.5, height: size * 0.5 }}
      />
    </div>
  );
}
