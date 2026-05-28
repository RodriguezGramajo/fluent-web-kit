// Card.jsx — Fluent UI Card component

function Card({ title, subtitle, footer, children, horizontal = false, onClick, style }) {
  const [hovered, setHovered] = React.useState(false);

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: '#fff',
        borderRadius: 4,
        border: '1px solid #e0e0e0',
        boxShadow: hovered
          ? '0px 4px 8px rgba(0,0,0,0.14), 0px 0px 2px rgba(0,0,0,0.12)'
          : '0px 2px 4px rgba(0,0,0,0.14), 0px 0px 2px rgba(0,0,0,0.12)',
        overflow: 'hidden',
        display: 'flex',
        flexDirection: horizontal ? 'row' : 'column',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'box-shadow 150ms',
        fontFamily: '"Segoe UI", system-ui, sans-serif',
        ...style,
      }}
    >
      {children}
      {(title || subtitle) && !children && (
        <>
          <div style={{ padding: '12px 16px', flex: 1 }}>
            {title && <div style={{ fontSize: 14, fontWeight: 600, color: '#242424', marginBottom: 4 }}>{title}</div>}
            {subtitle && <div style={{ fontSize: 12, color: '#616161' }}>{subtitle}</div>}
          </div>
          {footer && (
            <div style={{ padding: '8px 16px', borderTop: '1px solid #f0f0f0', display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
              {footer}
            </div>
          )}
        </>
      )}
    </div>
  );
}

function CardPreview({ children, style }) {
  return (
    <div style={{ borderBottom: '1px solid #f0f0f0', ...style }}>
      {children}
    </div>
  );
}

function CardHeader({ image, header, description, action }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', padding: '12px 16px', gap: 12 }}>
      {image && <div style={{ flexShrink: 0 }}>{image}</div>}
      <div style={{ flex: 1, minWidth: 0 }}>
        {header && <div style={{ fontSize: 14, fontWeight: 600, color: '#242424' }}>{header}</div>}
        {description && <div style={{ fontSize: 12, color: '#616161', marginTop: 2 }}>{description}</div>}
      </div>
      {action && <div>{action}</div>}
    </div>
  );
}

function CardBody({ children, style }) {
  return <div style={{ padding: '0 16px 12px', fontSize: 13, color: '#424242', lineHeight: '20px', ...style }}>{children}</div>;
}

function CardFooter({ children }) {
  return (
    <div style={{ padding: '8px 16px', borderTop: '1px solid #f0f0f0', display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
      {children}
    </div>
  );
}

Object.assign(window, { Card, CardPreview, CardHeader, CardBody, CardFooter });
