// Avatar.jsx — Fluent UI Avatar component

const AvatarStyles = {
  root: {
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: '50%',
    fontFamily: '"Segoe UI", system-ui, sans-serif',
    fontWeight: 600,
    userSelect: 'none',
    flexShrink: 0,
  },
  presence: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    borderRadius: '50%',
    border: '2px solid #fff',
  }
};

const SIZES = { tiny: 20, 'extra-small': 24, small: 28, medium: 32, large: 40, 'extra-large': 56, huge: 72 };

const COLOR_SETS = [
  { bg: '#cfe4fa', fg: '#0c3b5e' },
  { bg: '#dff6dd', fg: '#0b6a0b' },
  { bg: '#fff4ce', fg: '#835b00' },
  { bg: '#fde7e9', fg: '#750b1c' },
  { bg: '#e8d0f4', fg: '#401b6c' },
  { bg: '#fce9d5', fg: '#8a3a00' },
];

const PRESENCE_COLORS = { available: '#107c10', away: '#d39300', busy: '#d13438', offline: '#9e9e9e', dnd: '#d13438' };

function getInitials(name) {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0][0].toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function getColorIndex(name) {
  if (!name) return 0;
  let hash = 0;
  for (let i = 0; i < name.length; i++) hash = (hash * 31 + name.charCodeAt(i)) & 0xffffffff;
  return Math.abs(hash) % COLOR_SETS.length;
}

function Avatar({ name, src, size = 'medium', presence, style }) {
  const px = (size && SIZES[size]) ? SIZES[size] : SIZES.medium;
  const colorSet = COLOR_SETS[getColorIndex(name)];
  const fontSize = px * 0.38;
  const presencePx = Math.max(8, px * 0.3);

  return (
    <div style={{
      ...AvatarStyles.root,
      width: px, height: px,
      background: src ? 'transparent' : colorSet.bg,
      color: colorSet.fg,
      fontSize,
      overflow: 'visible',
      ...style,
    }}>
      {src
        ? <img src={src} alt={name} style={{ width: px, height: px, borderRadius: '50%', objectFit: 'cover' }} />
        : <span style={{ lineHeight: 1 }}>{getInitials(name)}</span>
      }
      {presence && (
        <span style={{
          ...AvatarStyles.presence,
          width: presencePx, height: presencePx,
          background: PRESENCE_COLORS[presence] || '#9e9e9e',
        }} />
      )}
    </div>
  );
}

Object.assign(window, { Avatar });
