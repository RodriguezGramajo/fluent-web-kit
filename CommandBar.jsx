// CommandBar.jsx — Fluent top command bar (M365-style)

function CommandBar({ appName = 'Files', onSearch, searchValue = '', onSearchChange, user, onAvatarClick }) {
  const [searchFocused, setSearchFocused] = React.useState(false);

  return (
    <div style={{
      display: 'flex', alignItems: 'center', height: 48,
      background: '#fff', borderBottom: '1px solid #e0e0e0',
      padding: '0 8px 0 0', gap: 0, flexShrink: 0, zIndex: 10,
      boxShadow: '0px 1px 2px rgba(0,0,0,0.07)',
    }}>
      {/* App icon + name */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '0 16px', minWidth: 220 }}>
        <div style={{ width: 28, height: 28, background: '#0f6cbd', borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <rect x="2" y="2" width="5" height="5" rx="1" fill="#fff" opacity="0.9"/>
            <rect x="9" y="2" width="5" height="5" rx="1" fill="#fff" opacity="0.7"/>
            <rect x="2" y="9" width="5" height="5" rx="1" fill="#fff" opacity="0.7"/>
            <rect x="9" y="9" width="5" height="5" rx="1" fill="#fff" opacity="0.5"/>
          </svg>
        </div>
        <span style={{ fontSize: 16, fontWeight: 600, color: '#242424', fontFamily: '"Segoe UI", system-ui, sans-serif' }}>{appName}</span>
      </div>

      {/* Waffle / breadcrumb area */}
      <div style={{ flex: 1 }} />

      {/* Search */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        background: searchFocused ? '#fff' : '#f5f5f5',
        border: `1px solid ${searchFocused ? '#0f6cbd' : '#e0e0e0'}`,
        borderRadius: 4, padding: '0 12px', height: 32, minWidth: 240, maxWidth: 360,
        transition: 'background 150ms, border-color 150ms',
      }}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{ flexShrink: 0 }}>
          <circle cx="6" cy="6" r="4.5" stroke="#616161" strokeWidth="1.4"/>
          <line x1="9.5" y1="9.5" x2="13" y2="13" stroke="#616161" strokeWidth="1.4" strokeLinecap="round"/>
        </svg>
        <input
          value={searchValue}
          onChange={e => onSearchChange && onSearchChange(e.target.value)}
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          placeholder="Search"
          style={{
            border: 'none', outline: 'none', background: 'transparent',
            fontSize: 14, fontFamily: '"Segoe UI", system-ui, sans-serif',
            color: '#242424', flex: 1, minWidth: 0,
          }}
        />
      </div>

      <div style={{ flex: 1 }} />

      {/* Right side actions */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        {/* Settings icon */}
        <button style={{ width: 36, height: 36, border: 'none', background: 'transparent', borderRadius: 4, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#424242' }}
          onMouseEnter={e => e.currentTarget.style.background = '#f5f5f5'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="2.5" stroke="#424242" strokeWidth="1.5"/>
            <path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.22 4.22l1.42 1.42M14.36 14.36l1.42 1.42M4.22 15.78l1.42-1.42M14.36 5.64l1.42-1.42" stroke="#424242" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>
        {/* Notification */}
        <div style={{ position: 'relative' }}>
          <button style={{ width: 36, height: 36, border: 'none', background: 'transparent', borderRadius: 4, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            onMouseEnter={e => e.currentTarget.style.background = '#f5f5f5'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
              <path d="M10 2.5A5.5 5.5 0 004.5 8v4.5L3 14h14l-1.5-1.5V8A5.5 5.5 0 0010 2.5z" stroke="#424242" strokeWidth="1.5" strokeLinejoin="round"/>
              <path d="M8.5 16a1.5 1.5 0 003 0" stroke="#424242" strokeWidth="1.5"/>
            </svg>
          </button>
          <Badge appearance="filled-danger" size="extra-small" style={{ position: 'absolute', top: 4, right: 4 }}>3</Badge>
        </div>
        {/* Avatar */}
        <div style={{ marginLeft: 4, cursor: 'pointer' }} onClick={onAvatarClick}>
          <Avatar name={user?.name || 'Alex Johnson'} size="small" presence="available" />
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { CommandBar });
