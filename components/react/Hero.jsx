import React from 'react';

export default function Hero({ title, subtitle, ctaText, ctaUrl, mediaSrc, mediaType }) {
  return (
    <section className="hero" style={{
      display: 'flex',
      flexDirection: 'column',
      gap: 'var(--space-lg)',
      padding: 'var(--space-4xl) var(--space-xl)',
      borderBottom: '1px solid var(--color-rule)'
    }}>
      <div style={{ maxWidth: '70ch' }}>
        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontSize: 'var(--text-display)',
          margin: 0,
          lineHeight: 1.02,
          letterSpacing: '-0.03em'
        }}>{title}</h1>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'var(--text-lg)',
          color: 'var(--color-neutral)',
          marginTop: 'var(--space-lg)',
          lineHeight: 1.65
        }}>{subtitle}</p>
        {ctaText && ctaUrl && (
          <a href={ctaUrl} style={{
            display: 'inline-block',
            marginTop: 'var(--space-xl)',
            padding: 'var(--space-sm) var(--space-lg)',
            backgroundColor: 'var(--color-accent)',
            color: 'var(--color-accent-ink)',
            borderRadius: 'var(--radius-md)',
            textDecoration: 'none',
            fontFamily: 'var(--font-body)',
            fontWeight: 500
          }}>{ctaText}</a>
        )}
      </div>
      {mediaSrc && (
        <div className="hero-media" style={{ marginTop: 'var(--space-2xl)' }}>
          {mediaType === 'video' ? (
            <video src={mediaSrc} muted loop autoPlay style={{ width: '100%', borderRadius: 'var(--radius-lg)' }} />
          ) : (
            <img src={mediaSrc} alt="Hero visual" style={{ width: '100%', borderRadius: 'var(--radius-lg)' }} />
          )}
        </div>
      )}
    </section>
  );
}