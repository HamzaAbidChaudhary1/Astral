import React from 'react';
import StatGrid from './StatGrid';

export default function MissionControl({ stats, charts, timeline }) {
  return (
    <main style={{ padding: 'var(--space-2xl)', backgroundColor: 'var(--color-paper)', minHeight: '100vh' }}>
      <header style={{ marginBottom: 'var(--space-2xl)' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'var(--text-2xl)', margin: 0 }}>Mission Control</h2>
        <p style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-muted)', fontSize: 'var(--text-sm)' }}>SYSTEM STATUS: NOMINAL</p>
      </header>
      
      <div style={{ marginBottom: 'var(--space-2xl)' }}>
        <StatGrid stats={stats} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 'var(--space-xl)' }}>
        <div style={{ backgroundColor: 'var(--color-paper-2)', borderRadius: 'var(--radius-md)', padding: 'var(--space-lg)', minHeight: '400px' }}>
          {/* Chart component goes here */}
          <h3 style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-muted)', fontSize: 'var(--text-sm)' }}>TELEMETRY</h3>
        </div>
        <div>
          <h3 style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-muted)', fontSize: 'var(--text-sm)' }}>TIMELINE</h3>
          {/* Timeline component goes here */}
        </div>
      </div>
    </main>
  );
}