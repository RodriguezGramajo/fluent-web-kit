// Nav.jsx — Left navigation rail (M365-style)

const NAV_ITEMS = [
  { id: 'home', label: 'Home', icon: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M3 10.5L10 3.5l7 7V17a1 1 0 01-1 1h-4v-4H8v4H4a1 1 0 01-1-1v-6.5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  )},
  { id: 'myfiles', label: 'My Files', icon: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M3 5a2 2 0 012-2h3.586a1 1 0 01.707.293L10.707 4.7A1 1 0 0111.414 5H15a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V5z" stroke="currentColor" strokeWidth="1.5"/>
    </svg>
  )},
  { id: 'recent', label: 'Recent', icon: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="10" cy="10" r="7.5" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M10 6v4.5l3 1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )},
  { id: 'shared', label: 'Shared', icon: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <circle cx="7" cy="8" r="2.5" stroke="currentColor" strokeWidth="1.5"/>
      <circle cx="14" cy="6" r="2" stroke="currentColor" strokeWidth="1.5"/>
      <path d="M2 17c0-2.8 2.24-5 5-5s5 2.2 5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M14 10c1.7.2 3 1.6 3 3.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )},
  { id: 'favorites', label: 'Favorites', icon: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M10 2.5l2.16 4.38 4.84.7-3.5 3.41.82 4.81L10 13.47l-4.32 2.27.82-4.81L3 7.58l4.84-.7L10 2.5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>
  )},
  { id: 'recycle', label: 'Recycle Bin', icon: (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M8 2h4M4.5 5h11l-1 12H5.5L4.5 5z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round"/>
      <line x1="8" y1="8" x2="8" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="12" y1="8" x2="12" y2="14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )},
];

function Nav({ activeId = 'myfiles', onSelect, collapsed = false }) {
  return (
    <div style={{
      width: collapsed ? 52 : 220, flexShrink: 0,
      background: '#fafafa', borderRight: '1px solid #e0e0e0',
      display: 'flex', flexDirection: 'column', padding: '8px 0',
      transition: 'width 200ms cubic-bezier(0.33,0,0.67,1)',
      overflowX: 'hidden',
    }}>
      {NAV_ITEMS.map(item => {
        const active = item.id === activeId;
        return (
          <button
            key={item.id}
            onClick={() => onSelect && onSelect(item.id)}
            style={{
              // IMPORTANT: global button resets often set justify-content:center —
              // always override with flex-start so icon+label are left-aligned.
              display: 'flex', alignItems: 'center', justifyContent: 'flex-start',
              // Collapsed: override to center, zero gap, fixed 40x40, auto horizontal margin.
              ...(collapsed ? {
                justifyContent: 'center',
                gap: 0,
                width: 40,
                marginLeft: 'auto',
                marginRight: 'auto',
                padding: 0,
              } : {
                gap: 12,
                padding: '0 12px',
                margin: '1px 6px',
              }),
              height: 40, border: 'none', cursor: 'pointer',
              background: active ? '#cfe4fa' : 'transparent',
              color: active ? '#0c3b5e' : '#424242',
              fontFamily: '"Segoe UI", system-ui, sans-serif',
              fontSize: 14, fontWeight: active ? 600 : 400,
              borderRadius: 4,
              textAlign: 'left', whiteSpace: 'nowrap',
              transition: 'background 100ms',
              position: 'relative',
            }}
            onMouseEnter={e => { if (!active) e.currentTarget.style.background = '#f0f0f0'; }}
            onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}
          >
            {active && (
              <span style={{ position: 'absolute', left: -6, top: 8, bottom: 8, width: 3, background: '#0f6cbd', borderRadius: '0 2px 2px 0' }} />
            )}
            <span style={{ flexShrink: 0, display: 'flex' }}>{item.icon}</span>
            {/* When collapsed, keep label in DOM with width:0 for animated frameworks.
                Do NOT rely on opacity:0 alone — the element's width still offsets the icon
                from true center. width:0 + overflow:hidden removes it from layout. */}
            <span style={{
              overflow: 'hidden',
              ...(collapsed ? { width: 0, opacity: 0, pointerEvents: 'none' } : {}),
            }}>{item.label}</span>
          </button>
        );
      })}
    </div>
  );
}

Object.assign(window, { Nav, NAV_ITEMS });
