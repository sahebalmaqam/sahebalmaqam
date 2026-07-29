'use client';

import { useEffect, useState } from 'react';
import { RefreshCw, Home, AlertTriangle } from 'lucide-react';
import { logger } from '@/shared/lib/logger';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      logger.error('[error-boundary]', error);
    }
  }, [error]);

  return (
    <div
      dir="rtl"
      role="alert"
      aria-live="assertive"
      aria-label="خطأ"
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
        className="glow-border"
        style={{
          maxWidth: 500,
          textAlign: 'center',
          background: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid rgba(255, 255, 255, 0.08)',
          borderRadius: 24,
          padding: '2.5rem',
          backdropFilter: 'blur(12px)',
          boxShadow: '0 0 40px rgba(139, 92, 246, 0.1)',
        }}
      >
        <div
          style={{
            width: 72,
            height: 72,
            margin: '0 auto 1.5rem',
            borderRadius: 20,
            background: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 30px rgba(139, 92, 246, 0.4)',
          }}
        >
          <AlertTriangle size={32} color="#fff" />
        </div>

        <h1
          style={{
            fontSize: '1.5rem',
            fontWeight: 700,
            marginBottom: '0.5rem',
            color: '#f0c040',
          }}
        >
          عذرا حدث خطأ ما
        </h1>

        <p
          style={{
            fontSize: '0.9rem',
            color: '#a0a0b0',
            lineHeight: 1.7,
            marginBottom: '1.5rem',
          }}
        >
          يرجى تحديث الصفحة أو المحاولة مرة أخرى لاحقا
        </p>

        <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            type="button"
            onClick={reset}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.7rem 1.4rem',
              borderRadius: 12,
              background: 'linear-gradient(135deg, #8b5cf6, #6366f1)',
              color: '#fff',
              fontSize: '0.9rem',
              fontWeight: 600,
              border: 'none',
              cursor: 'pointer',
              boxShadow: '0 4px 20px rgba(139, 92, 246, 0.3)',
            }}
          >
            <RefreshCw size={16} />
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
              padding: '0.7rem 1.4rem',
              borderRadius: 12,
              background: 'rgba(255, 255, 255, 0.05)',
              color: '#fff',
              fontSize: '0.9rem',
              fontWeight: 600,
              border: '1px solid rgba(255, 255, 255, 0.1)',
              cursor: 'pointer',
            }}
          >
            <Home size={16} />
            الرئيسية
          </button>
        </div>

        {process.env.NODE_ENV !== 'production' && (
        <button
          type="button"
          onClick={() => setShowDetails(!showDetails)}
          style={{
            marginTop: '1.5rem',
            background: 'none',
            border: 'none',
            color: '#6b6b7b',
            fontSize: '0.8rem',
            cursor: 'pointer',
            textDecoration: 'underline',
          }}
        >
          {showDetails ? 'إخفاء التفاصيل' : 'عرض تفاصيل الخطأ'}
        </button>
        )}

        {showDetails && process.env.NODE_ENV !== 'production' && (
          <div
            style={{
              marginTop: '1rem',
              padding: '1rem',
              background: 'rgba(0, 0, 0, 0.3)',
              borderRadius: 12,
              textAlign: 'left',
              direction: 'ltr',
            }}
          >
            <pre
              style={{
                fontSize: '0.75rem',
                color: '#a0a0b0',
                fontFamily: 'monospace',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-all',
                margin: 0,
              }}
            >
              {error.message}
              {error.digest && `\n\nDigest: ${error.digest}`}
            </pre>
          </div>
        )}
      </div>
    </div>
  );
}
