'use client';

import { useEffect } from 'react';
import { RefreshCw, AlertTriangle, Home } from 'lucide-react';
import { logger } from '@/shared/lib/logger';

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      logger.error('[global-error-boundary]', error);
    }
  }, [error]);

  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <style>{`
          @keyframes fadeIn { from { opacity: 0; transform: scale(0.9); } to { opacity: 1; transform: scale(1); } }
          @keyframes spinIn { from { transform: scale(0) rotate(-180deg); } to { transform: scale(1) rotate(0); } }
        `}</style>
      </head>
      <body
        style={{
          margin: 0,
          padding: 0,
          background: '#0a0a0f',
          color: '#fff',
          fontFamily: 'var(--font-cairo), sans-serif',
          minHeight: '100vh',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <div
          style={{
            maxWidth: 480,
            textAlign: 'center',
            padding: '2rem',
            animation: 'fadeIn 0.4s ease-out',
          }}
        >
          <div
            style={{
              width: 80,
              height: 80,
              margin: '0 auto 1.5rem',
              borderRadius: 24,
              background: 'linear-gradient(135deg, #ef4444, #f59e0b)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 40px rgba(239, 68, 68, 0.4)',
              animation: 'spinIn 0.5s ease-out',
            }}
          >
            <AlertTriangle size={40} color="#fff" />
          </div>

          <h1
            style={{
              fontSize: '1.75rem',
              fontWeight: 700,
              marginBottom: '0.75rem',
              background: 'linear-gradient(135deg, #a78bfa, #f0c040)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            حدث خطأ غير متوقع
          </h1>

          <p
            style={{
              fontSize: '0.95rem',
              color: '#a0a0b0',
              lineHeight: 1.7,
              marginBottom: '2rem',
            }}
          >
            نعتذر عن هذا الإزعاج. يرجى تحديث الصفحة أو المحاولة مرة أخرى لاحقا.
            <br />
            فريقنا يعمل على إصلاح المشكلة.
          </p>

          <div
            style={{
              display: 'flex',
              gap: '0.75rem',
              justifyContent: 'center',
              flexWrap: 'wrap',
            }}
          >
            <button
              type="button"
              onClick={reset}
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
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 4px 20px rgba(139, 92, 246, 0.3)',
                transition: 'all 0.3s',
              }}
            >
              <RefreshCw size={18} />
              إعادة المحاولة
            </button>

            <button
              type="button"
              onClick={() => {
                window.location.href = '/';
              }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.75rem 1.5rem',
                borderRadius: 12,
                background: 'rgba(255, 255, 255, 0.05)',
                color: '#fff',
                fontSize: '0.95rem',
                fontWeight: 600,
                border: '1px solid rgba(255, 255, 255, 0.1)',
                cursor: 'pointer',
                transition: 'all 0.3s',
              }}
            >
              <Home size={18} />
              العودة للرئيسية
            </button>
          </div>

          {error.digest && (
            <p
              style={{
                marginTop: '1.5rem',
                fontSize: '0.75rem',
                color: '#6b6b7b',
                fontFamily: 'monospace',
              }}
            >
              رمز الخطأ: {error.digest}
            </p>
          )}
        </div>
      </body>
    </html>
  );
}
