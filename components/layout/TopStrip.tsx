'use client';

import { tickerConfig } from '@/lib/site.config';

// Returns null immediately when client disables the ticker — zero DOM overhead
export function TopStrip() {
  if (!tickerConfig.enabled) return null;

  // Duplicate messages so the CSS loop appears seamless
  const items = [...tickerConfig.messages, ...tickerConfig.messages];

  return (
    <div
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: 'linear-gradient(90deg, #110e00 0%, #0d0d0d 45%, #110e00 100%)',
        borderBottom: '1px solid rgba(212,175,55,0.2)',
        height: '36px',
        display: 'flex',
        alignItems: 'center',
      }}
      className="top-strip-root"
    >
      {/* Left & right gradient fade edges */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          bottom: 0,
          width: 72,
          background: 'linear-gradient(to right, #0d0d0d, transparent)',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          right: 0,
          top: 0,
          bottom: 0,
          width: 72,
          background: 'linear-gradient(to left, #0d0d0d, transparent)',
          zIndex: 2,
          pointerEvents: 'none',
        }}
      />

      {/* Scrolling track */}
      <div className="top-strip-track" style={{ display: 'flex', alignItems: 'center', whiteSpace: 'nowrap' }}>
        {items.map((msg, i) => (
          <span
            key={i}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              padding: '0 28px',
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '0.04em',
              color: '#d4af37',
            }}
          >
            {msg}
            <span
              aria-hidden="true"
              style={{ fontSize: '8px', opacity: 0.4, color: '#d4af37' }}
            >
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
