// Button.jsx — Fluent UI Button component (v9 spec)

const BUTTON_BASE = {
  display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6,
  boxSizing: 'border-box', fontFamily: '"Segoe UI", system-ui, sans-serif',
  fontWeight: 600, lineHeight: '20px', padding: '5px 12px', minWidth: 96,
  borderRadius: 4, border: '1px solid', cursor: 'pointer', outline: 'none',
  transition: 'background 100ms, border-color 100ms, color 100ms',
  textDecoration: 'none', verticalAlign: 'middle', whiteSpace: 'nowrap',
};

const APPEARANCES = {
  primary:     { background: '#0f6cbd', borderColor: 'transparent', color: '#fff' },
  secondary:   { background: '#fff',    borderColor: '#d1d1d1',     color: '#242424' },
  outline:     { background: 'transparent', borderColor: '#d1d1d1', color: '#242424' },
  subtle:      { background: 'transparent', borderColor: 'transparent', color: '#424242' },
  transparent: { background: 'transparent', borderColor: 'transparent', color: '#424242' },
};

const HOVER = {
  primary:     { background: '#115ea3' },
  secondary:   { background: '#f5f5f5', borderColor: '#c7c7c7' },
  outline:     { background: 'rgba(0,0,0,0.04)' },
  subtle:      { background: '#f5f5f5', color: '#242424' },
  transparent: { color: '#0f6cbd' },
};

const SIZES = {
  small:  { fontSize: 12, padding: '3px 8px', minWidth: 64, fontWeight: 400, borderRadius: 4 },
  medium: {},
  large:  { fontSize: 16, padding: '8px 16px', minWidth: 96 },
};

const SHAPES = {
  rounded: {},
  circular: { borderRadius: 10000 },
  square: { borderRadius: 0 },
};

const DISABLED = { background: '#f0f0f0', borderColor: '#c7c7c7', color: '#bdbdbd', cursor: 'not-allowed' };

function Button({
  children, appearance = 'secondary', size = 'medium', shape = 'rounded',
  disabled = false, iconBefore, iconAfter, onClick, style, iconOnly = false,
}) {
  const [hovered, setHovered] = React.useState(false);
  const [pressed, setPressed] = React.useState(false);

  const base = { ...BUTTON_BASE, ...APPEARANCES[appearance] || APPEARANCES.secondary };
  const sizeOverrides = SIZES[size] || {};
  const shapeOverrides = SHAPES[shape] || {};
  const hoverOverrides = hovered && !disabled ? HOVER[appearance] || {} : {};
  const pressedBg = pressed && !disabled ? { filter: 'brightness(0.92)' } : {};
  const disabledStyle = disabled ? DISABLED : {};
  const iconOnlyStyle = iconOnly ? { minWidth: 32, maxWidth: 32, padding: 5 } : {};

  return (
    <button
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => { setHovered(false); setPressed(false); }}
      onMouseDown={() => setPressed(true)}
      onMouseUp={() => setPressed(false)}
      style={{ ...base, ...sizeOverrides, ...shapeOverrides, ...hoverOverrides, ...pressedBg, ...disabledStyle, ...iconOnlyStyle, ...style }}
    >
      {iconBefore && <span style={{ display: 'flex', fontSize: size === 'large' ? 24 : 20 }}>{iconBefore}</span>}
      {children}
      {iconAfter && <span style={{ display: 'flex', fontSize: size === 'large' ? 24 : 20 }}>{iconAfter}</span>}
    </button>
  );
}

Object.assign(window, { Button });
