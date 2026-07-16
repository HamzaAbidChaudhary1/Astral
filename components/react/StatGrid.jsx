import React from 'react';

export default function StatGrid({ stats }) {
  return (
    <section style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--space-lg)' }}>
      {stats.map((stat, i) => (
        <div key={i} style={{ padding: 'var(--space-lg)', backgroundColor: 'var(--color-paper-2)', borderRadius: 'var(--radius-md)' }}>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-2xl)', color: 'var(--color-accent)', fontVariantNumeric: 'tabular-nums' }}>
            {stat.value}
          </div>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: 'var(--text-sm)', color: 'var(--color-muted)', marginTop: 'var(--space-xs)' }}>
            {stat.label}
          </div>
        </div>
      ))}
    </section>
  );
}