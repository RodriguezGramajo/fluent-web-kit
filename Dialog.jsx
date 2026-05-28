// Dialog.jsx — Fluent UI Modal Dialog

function Dialog({ open, title, children, footer, onDismiss, width = 480 }) {
  if (!open) return null;

  return (
    <div style={{
      position: 'fixed', inset: 0, zIndex: 1000,
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      background: 'rgba(0,0,0,0.4)',
      fontFamily: '"Segoe UI", system-ui, sans-serif',
    }} onClick={e => { if (e.target === e.currentTarget) onDismiss && onDismiss(); }}>
      <div style={{
        background: '#fff',
        borderRadius: 8,
        boxShadow: '0px 32px 64px rgba(0,0,0,0.24), 0px 0px 8px rgba(0,0,0,0.2)',
        width, maxWidth: 'calc(100vw - 32px)',
        overflow: 'hidden',
        animation: 'dialogIn 200ms cubic-bezier(0.1,0.9,0.2,1)',
      }}>
        {/* Header */}
        <div style={{ padding: '20px 24px 0', display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 12 }}>
          <div style={{ fontSize: 18, fontWeight: 600, color: '#242424', lineHeight: '24px' }}>{title}</div>
          <button onClick={onDismiss} style={{
            border: 'none', background: 'transparent', cursor: 'pointer',
            width: 32, height: 32, borderRadius: 4, display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#424242', flexShrink: 0, marginTop: -4,
          }}
            onMouseEnter={e => e.currentTarget.style.background = '#f5f5f5'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <line x1="2" y1="2" x2="14" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="14" y1="2" x2="2" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>
        {/* Body */}
        <div style={{ padding: '12px 24px 0', fontSize: 14, color: '#424242', lineHeight: '20px' }}>
          {children}
        </div>
        {/* Footer */}
        {footer && (
          <div style={{ padding: '20px 24px', display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
            {footer}
          </div>
        )}
      </div>
      <style>{`@keyframes dialogIn { from { opacity:0; transform:scale(0.96) translateY(8px); } to { opacity:1; transform:scale(1) translateY(0); } }`}</style>
    </div>
  );
}

Object.assign(window, { Dialog });
