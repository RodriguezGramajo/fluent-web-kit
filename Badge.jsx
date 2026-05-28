// Badge.jsx — Fluent UI Badge component

const BADGE_APPEARANCES = {
  'filled-brand':     { background: '#0f6cbd', color: '#fff', border: 'none' },
  'filled-danger':    { background: '#d13438', color: '#fff', border: 'none' },
  'filled-success':   { background: '#107c10', color: '#fff', border: 'none' },
  'filled-warning':   { background: '#f7630c', color: '#fff', border: 'none' },
  'filled-neutral':   { background: '#616161', color: '#fff', border: 'none' },
  'filled-important': { background: '#242424', color: '#fff', border: 'none' },
  'tint-brand':       { background: '#cfe4fa', color: '#0c3b5e', border: '1px solid #b4d6fa' },
  'tint-danger':      { background: '#fde7e9', color: '#750b1c', border: '1px solid #f1b9be' },
  'tint-success':     { background: '#dff6dd', color: '#0b6a0b', border: '1px solid #9fd89f' },
  'tint-warning':     { background: '#fff4ce', color: '#835b00', border: '1px solid #fde300' },
  'ghost-brand':      { background: 'transparent', color: '#0f6cbd', border: '1px solid #0f6cbd' },
};

const BADGE_SIZES = {
  tiny:        { minWidth: 6,  height: 6,  padding: 0, fontSize: 0 },
  'extra-small': { minWidth: 10, height: 10, padding: '0 2px', fontSize: 9 },
  small:       { minWidth: 16, height: 16, padding: '0 4px', fontSize: 10 },
  medium:      { minWidth: 20, height: 20, padding: '0 6px', fontSize: 11 },
  large:       { minWidth: 24, height: 24, padding: '0 8px', fontSize: 12 },
  'extra-large': { minWidth: 32, height: 32, padding: '0 10px', fontSize: 14 },
};

function Badge({ children, appearance = 'filled-brand', size = 'medium', shape = 'circular', style }) {
  const app = BADGE_APPEARANCES[appearance] || BADGE_APPEARANCES['filled-brand'];
  const sz = BADGE_SIZES[size] || BADGE_SIZES.medium;
  const br = shape === 'square' ? 4 : shape === 'rounded' ? 4 : 10000;

  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: '"Segoe UI", system-ui, sans-serif', fontWeight: 600,
      borderRadius: br, boxSizing: 'border-box',
      lineHeight: 1,
      ...app, ...sz, ...style,
    }}>
      {children}
    </span>
  );
}

Object.assign(window, { Badge });
