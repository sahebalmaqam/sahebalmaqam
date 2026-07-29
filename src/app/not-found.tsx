'use client';

import { Home, Search } from 'lucide-react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div
      dir="rtl"
      role="alert"
      aria-live="polite"
      aria-label="صفحة غير موجودة"
      style={{
        minHeight: '100vh',
        background: '#0a0a0f',
        color: '#fff',
        fontFamily: 'var(--font-cairo), sans-serif',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '2rem',
      }}
    >
      <div
        style={{
          maxWidth: 500,
          textAlign: 'center',
          background: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: 24,
          padding: '3rem 2.5rem',
          backdropFilter: 'blur(12px)',
          boxShadow: '0 0 40px rgba(139, 92, 246, 0.1)',
        }}
      >
        <div
          style={{
            width: 88,
            height: 88,
            margin: '0 auto 1.5rem',
            borderRadius: 24,
            background: 'linear-gradient(135deg, #f59e0b, #ef4444)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 40px rgba(245, 158, 11, 0.4)',
          }}
        >
          <Search size={40} color="#fff" />
        </div>

        <h1
          style={{
            fontSize: '4rem',
            fontWeight: 900,
            marginBottom: '0.25rem',
            background: 'linear-gradient(135deg, #f59e0b, #ef4444)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            lineHeight: 1,
          }}
        >
          404
        </h1>

        <p
          style={{
            fontSize: '1.15rem',
            color: '#f0c040',
            fontWeight: 600,
            marginBottom: '1rem',
          }}
        >
          الصفحة غير موجودة
        </p>

        <p
          style={{
            fontSize: '0.9rem',
            color: '#a0a0b0',
            lineHeight: 1.7,
            marginBottom: '2rem',
          }}
        >
          عذراً، الصفحة التي تبحث عنها غير موجودة أو تم نقلها.
          <br />
          يمكنك العودة إلى الرئيسية أو استخدام البحث للوصول إلى ما تبحث عنه.
        </p>

        <Link
          href="/"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '0.5rem',
            padding: '0.75rem 1.5rem',
            borderRadius: 12,
            background: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
            color: '#fff',
            fontSize: '0.95rem',
            fontWeight: 600,
            textDecoration: 'none',
            boxShadow: '0 4px 20px rgba(139, 92, 246, 0.3)',
            transition: 'all 0.3s',
          }}
        >
          <Home size={18} />
          العودة للرئيسية
        </Link>
      </div>
    </div>
  );
}
