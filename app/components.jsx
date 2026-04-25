/* Shared UI primitives — ported/inspired by bunq-ui component set */
const { useState, useEffect, useRef, useMemo } = React;

// ── Icon system (stroke-based, minimal) ─────────────────────────
const Ic = ({ d, size = 20, sw = 1.8, fill }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill || 'none'} stroke="currentColor" strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
    {typeof d === 'string' ? <path d={d} /> : d}
  </svg>
);

const Icons = {
  home: <Ic d="M3 11l9-8 9 8v9a2 2 0 0 1-2 2h-4v-7h-6v7H5a2 2 0 0 1-2-2v-9z" />,
  card: <Ic d={<><rect x="2.5" y="5.5" width="19" height="13" rx="2.5"/><path d="M2.5 10h19"/></>} />,
  plus: <Ic d="M12 5v14M5 12h14" sw={2.2} />,
  activity: <Ic d="M3 12h4l3-8 4 16 3-8h4" />,
  user: <Ic d={<><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/></>} />,
  arrowUp: <Ic d="M7 17L17 7M17 7H8M17 7v9" sw={2} />,
  arrowDown: <Ic d="M17 7L7 17M7 17h9M7 17V8" sw={2} />,
  arrowRight: <Ic d="M5 12h14M13 6l6 6-6 6" />,
  arrowLeft: <Ic d="M19 12H5M11 18l-6-6 6-6" />,
  exchange: <Ic d="M7 7h13l-3-3M17 17H4l3 3" />,
  search: <Ic d={<><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></>} />,
  bell: <Ic d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 21a2 2 0 0 0 4 0" />,
  qr: <Ic d={<><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v3M14 20h3M17 17h4v4"/></>} sw={1.6} />,
  lock: <Ic d={<><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></>} />,
  snowflake: <Ic d="M12 2v20M4 6l16 12M4 18L20 6M2 12h20M8 5l4-3 4 3M8 19l4 3 4-3M5 8l-3 4 3 4M19 8l3 4-3 4" sw={1.4} />,
  eye: <Ic d={<><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z"/><circle cx="12" cy="12" r="3"/></>} />,
  eyeOff: <Ic d="M1 1l22 22M6.7 6.7C3.4 8.8 1 12 1 12s4 7 11 7c2.1 0 4-.6 5.6-1.5M10 5.1c.7-.1 1.3-.1 2-.1 7 0 11 7 11 7a18 18 0 0 1-3.1 4M14.1 14.1a3 3 0 0 1-4.2-4.2" sw={1.6} />,
  more: <Ic d={<><circle cx="5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="19" cy="12" r="1.3" fill="currentColor"/></>} sw={0} />,
  filter: <Ic d="M3 5h18M6 12h12M10 19h4" sw={2} />,
  check: <Ic d="M5 12l5 5L20 6" sw={2.2} />,
  chevR: <Ic d="M9 6l6 6-6 6" />,
  settings: <Ic d={<><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.6 1.7 1.7 0 0 0-1.8.4l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.6-1.1 1.7 1.7 0 0 0-.4-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h0a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v0a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/></>} sw={1.4} />,
  send: <Ic d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />,
  wallet: <Ic d={<><path d="M3 6a2 2 0 0 1 2-2h12v4H5a2 2 0 0 1-2-2z"/><path d="M3 6v12a2 2 0 0 0 2 2h16V8H5a2 2 0 0 1-2-2z"/><circle cx="16.5" cy="14" r="1" fill="currentColor"/></>} sw={1.6} />,
  trend: <Ic d="M3 17l6-6 4 4 8-9M14 6h7v7" sw={2} />,
  globe: <Ic d={<><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/></>} />,
  shield: <Ic d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z" />,
  x: <Ic d="M6 6l12 12M18 6L6 18" sw={2.2} />,
  coffee: <Ic d={<><path d="M3 8h14v7a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8z"/><path d="M17 11h2a3 3 0 0 1 0 6h-2"/></>} sw={1.6} />,
  bag: <Ic d={<><path d="M4 8h16l-1 13a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2L4 8z"/><path d="M8 8V5a4 4 0 0 1 8 0v3"/></>} sw={1.6} />,
  bolt: <Ic d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />,
  music: <Ic d={<><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></>} sw={1.6} />,
  film: <Ic d={<><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h4M18 9h4M2 15h4M18 15h4M8 4v16M16 4v16"/></>} sw={1.4} />,
  car: <Ic d={<><path d="M3 13l2-5a3 3 0 0 1 3-2h8a3 3 0 0 1 3 2l2 5v5a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1v-1H7v1a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-5z"/><circle cx="7" cy="15" r="1" fill="currentColor"/><circle cx="17" cy="15" r="1" fill="currentColor"/></>} sw={1.5} />,
  gift: <Ic d={<><rect x="3" y="8" width="18" height="4" rx="1"/><path d="M4 12v9a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-9M12 8v14M12 8c-2-3-6-4-6-1 0 2 3 2 6 1zM12 8c2-3 6-4 6-1 0 2-3 2-6 1z"/></>} sw={1.4} />,
  home2: <Ic d="M4 10l8-6 8 6v10H4z" />,
};

// ── Screen container ───────────────────────────────────────────
const Screen = ({ children, noPad, bgHero, label }) => (
  <div className="screen noscroll" data-screen-label={label} style={{
    height: '100%', minHeight: '100%',
    overflowY: 'auto', overflowX: 'hidden',
    background: bgHero ? 'transparent' : '#000',
    padding: noPad ? 0 : '0 20px 120px',
    paddingTop: 58,
  }}>
    {children}
  </div>
);

// ── Top app bar ────────────────────────────────────────────────
const TopBar = ({ title, right, left }) => (
  <div style={{
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    padding: '8px 0 18px',
  }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      {left || null}
      {typeof title === 'string'
        ? <h1 style={{ margin: 0, fontSize: 26, fontWeight: 800, letterSpacing: '-0.035em' }}>{title}</h1>
        : title}
    </div>
    <div style={{ display: 'flex', gap: 8 }}>{right}</div>
  </div>
);

// ── Icon button ────────────────────────────────────────────────
const IconBtn = ({ icon, onClick, active, size = 40, badge }) => (
  <button className="tap" onClick={onClick} style={{
    width: size, height: size, borderRadius: 12,
    border: '1px solid var(--border-soft)',
    background: active ? 'var(--surface-hover)' : 'var(--surface)',
    color: active ? 'var(--text-primary)' : 'var(--text-soft)',
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    cursor: 'pointer', position: 'relative',
  }}>
    {icon}
    {badge ? <span style={{
      position: 'absolute', top: 6, right: 6,
      width: 8, height: 8, borderRadius: 999,
      background: 'var(--orange)',
      boxShadow: '0 0 0 2px var(--surface)',
    }} /> : null}
  </button>
);

// ── Primary button (bunq-style) ────────────────────────────────
const Btn = ({ children, onClick, variant = 'primary', size = 'md', fullWidth, icon, disabled, style }) => {
  const variants = {
    primary: { background: 'var(--blue)', color: '#fff', border: '1px solid transparent', boxShadow: '0 10px 24px rgba(0,128,255,0.22)' },
    secondary: { background: 'var(--surface-raised)', color: 'var(--text-primary)', border: '1px solid var(--border)' },
    ghost: { background: 'transparent', color: 'var(--text-secondary)', border: '1px solid transparent' },
    accent: { background: 'var(--orange)', color: '#fff', border: '1px solid transparent', boxShadow: '0 10px 24px rgba(255,120,25,0.22)' },
    light: { background: '#fff', color: '#000', border: '1px solid transparent' },
  };
  const sizes = {
    sm: { height: 36, padding: '0 14px', fontSize: 13, borderRadius: 10 },
    md: { height: 46, padding: '0 18px', fontSize: 14, borderRadius: 14 },
    lg: { height: 54, padding: '0 22px', fontSize: 15, borderRadius: 16 },
  };
  return (
    <button className="tap" onClick={onClick} disabled={disabled} style={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.4 : 1,
      fontFamily: 'var(--font)', fontWeight: 700, letterSpacing: '-0.015em',
      whiteSpace: 'nowrap', outline: 'none',
      width: fullWidth ? '100%' : undefined,
      ...sizes[size], ...variants[variant], ...style,
    }}>
      {icon}{children}
    </button>
  );
};

// ── Quick-action pill (Pay / Request / Top up / Exchange) ─────
const ActionPill = ({ type, label, onClick }) => {
  const cfg = {
    send: { icon: Icons.arrowUp, color: 'var(--orange)' },
    request: { icon: Icons.arrowDown, color: 'var(--blue)' },
    topup: { icon: Icons.plus, color: 'var(--purple)' },
    exchange: { icon: Icons.exchange, color: 'var(--green)' },
  }[type];
  return (
    <button className="tap" onClick={onClick} style={{
      display: 'inline-flex', alignItems: 'center', gap: 8,
      padding: '10px 14px 10px 10px',
      borderRadius: 999,
      background: 'var(--surface)',
      border: '1px solid var(--border-soft)',
      color: 'var(--text-primary)',
      fontWeight: 700, fontSize: 13, cursor: 'pointer',
      fontFamily: 'var(--font)',
      letterSpacing: '-0.01em',
    }}>
      <span style={{
        width: 24, height: 24, borderRadius: 999,
        background: cfg.color, color: '#fff',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      }}>
        {React.cloneElement(cfg.icon, { size: 13 })}
      </span>
      {label}
    </button>
  );
};

// ── Chip ────────────────────────────────────────────────────────
const Chip = ({ children, selected, onClick }) => (
  <button className="tap" onClick={onClick} style={{
    padding: '8px 14px',
    borderRadius: 999,
    border: selected ? '1px solid var(--border-strong)' : '1px solid var(--border-soft)',
    background: selected ? 'var(--surface-raised)' : 'transparent',
    color: selected ? 'var(--text-primary)' : 'var(--text-secondary)',
    fontSize: 13, fontWeight: 700, cursor: 'pointer',
    fontFamily: 'var(--font)', letterSpacing: '-0.01em',
  }}>{children}</button>
);

// ── Section header ──────────────────────────────────────────────
const SectionHeader = ({ title, action }) => (
  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', margin: '24px 0 12px' }}>
    <h3 style={{ margin: 0, fontSize: 16, fontWeight: 800, letterSpacing: '-0.02em' }}>{title}</h3>
    {action ? <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--blue)', cursor: 'pointer' }}>{action}</span> : null}
  </div>
);

// ── Avatar ──────────────────────────────────────────────────────
const Avatar = ({ name, color, size = 40, online }) => {
  const initials = name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();
  return (
    <div style={{ position: 'relative', flexShrink: 0 }}>
      <div style={{
        width: size, height: size, borderRadius: 999,
        background: color || 'var(--surface-raised)',
        color: '#fff', fontWeight: 700,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: size * 0.38, letterSpacing: '-0.02em',
      }}>{initials}</div>
      {online ? <span style={{
        position: 'absolute', right: -1, bottom: -1,
        width: size * 0.28, height: size * 0.28, borderRadius: 999,
        background: 'var(--green)', border: '2px solid #000',
      }} /> : null}
    </div>
  );
};

// ── Transaction row ─────────────────────────────────────────────
const TxRow = ({ tx, onClick, hideAmount }) => {
  const amt = tx.amount;
  const isPos = amt > 0;
  return (
    <div className="tap" onClick={onClick} style={{
      display: 'flex', alignItems: 'center', gap: 14,
      padding: '14px 4px', cursor: 'pointer',
    }}>
      <div style={{
        width: 42, height: 42, borderRadius: 12,
        background: tx.iconBg || 'var(--surface-raised)',
        color: tx.iconColor || 'var(--text-soft)',
        display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
      }}>{tx.icon || <span style={{ fontWeight: 700, fontSize: 15 }}>{tx.merchant[0]}</span>}</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 15, fontWeight: 700, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{tx.merchant}</div>
        <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 2, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          {tx.category}{tx.time ? ` · ${tx.time}` : ''}
        </div>
      </div>
      <div style={{ textAlign: 'right', flexShrink: 0 }}>
        <div style={{ fontSize: 15, fontWeight: 700, color: isPos ? 'var(--green)' : 'var(--text-primary)', fontVariantNumeric: 'tabular-nums' }}>
          {hideAmount ? '••••' : `${isPos ? '+' : '−'}€${Math.abs(amt).toFixed(2)}`}
        </div>
        {tx.pending ? <div style={{ fontSize: 11, color: 'var(--yellow)', marginTop: 2, fontWeight: 700 }}>Pending</div> : null}
      </div>
    </div>
  );
};

// ── Bottom nav ──────────────────────────────────────────────────
const BottomNav = ({ active, onChange }) => {
  const items = [
    { key: 'home', label: 'Home', icon: Icons.home },
    { key: 'cards', label: 'Cards', icon: Icons.card },
    { key: 'pay', label: 'Pay', icon: Icons.plus, primary: true },
    { key: 'activity', label: 'Activity', icon: Icons.activity },
    { key: 'profile', label: 'You', icon: Icons.user },
  ];
  return (
    <nav style={{
      position: 'absolute', bottom: 0, left: 0, right: 0,
      display: 'flex', alignItems: 'center',
      background: 'rgba(0,0,0,0.78)',
      backdropFilter: 'blur(20px)', WebkitBackdropFilter: 'blur(20px)',
      borderTop: '1px solid var(--border-soft)',
      paddingBottom: 24, paddingTop: 8, zIndex: 30,
    }}>
      {items.map(item => {
        const isActive = active === item.key;
        if (item.primary) {
          return (
            <button key={item.key} className="tap" onClick={() => onChange(item.key)} style={{
              flex: 1, display: 'flex', justifyContent: 'center',
              background: 'none', border: 'none', cursor: 'pointer',
              padding: '2px 0',
            }}>
              <span style={{
                width: 44, height: 44, borderRadius: 16,
                background: 'var(--blue)',
                boxShadow: '0 8px 20px rgba(0,128,255,0.35)',
                color: '#fff',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              }}>{React.cloneElement(item.icon, { size: 22, sw: 2.4 })}</span>
            </button>
          );
        }
        return (
          <button key={item.key} className="tap" onClick={() => onChange(item.key)} style={{
            flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            padding: '6px 0', background: 'none', border: 'none', cursor: 'pointer',
            color: isActive ? 'var(--text-primary)' : 'var(--text-muted)',
            position: 'relative',
          }}>
            {React.cloneElement(item.icon, { size: 21, sw: isActive ? 2.1 : 1.8 })}
            <span style={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.01em' }}>{item.label}</span>
            {isActive ? <span style={{
              position: 'absolute', bottom: -4, left: '50%', transform: 'translateX(-50%)',
              width: 5, height: 5, borderRadius: 999, background: 'var(--blue)',
            }} /> : null}
          </button>
        );
      })}
    </nav>
  );
};

// ── Modal sheet ─────────────────────────────────────────────────
const Sheet = ({ open, onClose, children, title }) => {
  useEffect(() => {
    const h = (e) => { if (e.key === 'Escape') onClose(); };
    if (open) window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [open, onClose]);
  if (!open) return null;
  return (
    <div style={{
      position: 'absolute', inset: 0, zIndex: 50,
      display: 'flex', alignItems: 'flex-end',
      animation: 'fadeBg 0.2s',
    }} onClick={onClose}>
      <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }} />
      <div onClick={e => e.stopPropagation()} style={{
        position: 'relative',
        width: '100%',
        background: '#101311',
        borderTopLeftRadius: 28, borderTopRightRadius: 28,
        border: '1px solid var(--border-soft)', borderBottom: 'none',
        padding: '12px 20px 32px',
        animation: 'sheetUp 0.32s cubic-bezier(0.2, 0.9, 0.3, 1.05)',
        maxHeight: '85%', overflowY: 'auto',
      }}>
        <div style={{ width: 40, height: 4, borderRadius: 999, background: 'var(--border)', margin: '0 auto 14px' }} />
        {title ? <h2 style={{ margin: '0 0 16px', fontSize: 20, fontWeight: 800, letterSpacing: '-0.03em' }}>{title}</h2> : null}
        {children}
      </div>
      <style>{`
        @keyframes sheetUp { from { transform: translateY(100%); } to { transform: translateY(0); } }
        @keyframes fadeBg { from { opacity: 0; } to { opacity: 1; } }
      `}</style>
    </div>
  );
};

// ── Data ────────────────────────────────────────────────────────
const CONTACTS = [
  { id: 1, name: 'Maya Lindqvist', handle: '@maya', color: 'linear-gradient(135deg,#ff7819,#d156dd)', online: true },
  { id: 2, name: 'Jonas Weber', handle: '@jonasw', color: 'linear-gradient(135deg,#0080ff,#47befe)', online: true },
  { id: 3, name: 'Priya Raman', handle: '@priya', color: 'linear-gradient(135deg,#34d399,#3db8ad)' },
  { id: 4, name: 'Emil Torvik', handle: '@etorvik', color: 'linear-gradient(135deg,#8b5cf6,#d156dd)' },
  { id: 5, name: 'Sofia Greco', handle: '@sofiag', color: 'linear-gradient(135deg,#f59e0b,#ff7819)', online: true },
  { id: 6, name: 'Noah Lind', handle: '@noahl', color: 'linear-gradient(135deg,#3db8ad,#0080ff)' },
];

const TRANSACTIONS = [
  { id: 1, merchant: 'Blue Bottle Coffee', category: 'Food & Drink', amount: -6.40, time: 'Today, 09:12', icon: Icons.coffee, iconBg: 'rgba(255,120,25,0.14)', iconColor: 'var(--orange)' },
  { id: 2, merchant: 'Maya Lindqvist', category: 'Split dinner', amount: 28.50, time: 'Today, 08:01', icon: null, iconBg: 'linear-gradient(135deg,#ff7819,#d156dd)', iconColor: '#fff' },
  { id: 3, merchant: 'Spotify', category: 'Subscription', amount: -9.99, time: 'Yesterday', icon: Icons.music, iconBg: 'rgba(52,211,153,0.14)', iconColor: 'var(--green)' },
  { id: 4, merchant: 'IKEA Berlin', category: 'Shopping', amount: -142.70, time: 'Yesterday', icon: Icons.bag, iconBg: 'rgba(245,158,11,0.14)', iconColor: 'var(--yellow)' },
  { id: 5, merchant: 'Salary · Vega Studios', category: 'Income', amount: 3420.00, time: 'Apr 23', icon: Icons.trend, iconBg: 'rgba(52,211,153,0.14)', iconColor: 'var(--green)' },
  { id: 6, merchant: 'Uber', category: 'Transport', amount: -12.30, time: 'Apr 22', icon: Icons.car, iconBg: 'rgba(0,128,255,0.14)', iconColor: 'var(--blue)' },
  { id: 7, merchant: 'Netflix', category: 'Subscription', amount: -13.99, time: 'Apr 21', pending: true, icon: Icons.film, iconBg: 'rgba(240,68,56,0.14)', iconColor: 'var(--red)' },
  { id: 8, merchant: 'Jonas Weber', category: 'Rent · April', amount: -680.00, time: 'Apr 20', icon: null, iconBg: 'linear-gradient(135deg,#0080ff,#47befe)', iconColor: '#fff' },
  { id: 9, merchant: 'Rewe', category: 'Groceries', amount: -54.22, time: 'Apr 19', icon: Icons.bag, iconBg: 'rgba(139,92,246,0.14)', iconColor: 'var(--purple)' },
  { id: 10, merchant: 'Birthday gift · Sofia', category: 'Gifts', amount: -45.00, time: 'Apr 18', icon: Icons.gift, iconBg: 'rgba(209,86,221,0.14)', iconColor: 'var(--pink)' },
];

const CARDS_DATA = [
  { id: 'metal', name: 'Arc Metal', last4: '4218', type: 'Physical · Mastercard', balance: 4823.17, gradient: 'linear-gradient(135deg,#1a1a1a 0%,#2a2a2a 45%,#0e0e0e 100%)', accentColor: '#d9d9d9', frozen: false, tier: 'METAL' },
  { id: 'virt', name: 'Virtual · Shopping', last4: '7741', type: 'Virtual · Visa', balance: 620.00, gradient: 'linear-gradient(135deg,#0080ff 0%,#47befe 100%)', accentColor: '#fff', frozen: false, tier: 'VIRTUAL' },
  { id: 'travel', name: 'Travel', last4: '9902', type: 'Virtual · Visa', balance: 312.50, gradient: 'linear-gradient(135deg,#8b5cf6 0%,#d156dd 100%)', accentColor: '#fff', frozen: true, tier: 'VIRTUAL' },
];

const GOALS = [
  { id: 1, name: 'Japan 2026', current: 2150, target: 4500, color: 'var(--pink)', emoji: '🗾' },
  { id: 2, name: 'New lens', current: 720, target: 1200, color: 'var(--orange)', emoji: '📷' },
  { id: 3, name: 'Emergency fund', current: 6400, target: 10000, color: 'var(--green)', emoji: '🛟' },
];

Object.assign(window, {
  Icons, Ic, Screen, TopBar, IconBtn, Btn, ActionPill, Chip, SectionHeader,
  Avatar, TxRow, BottomNav, Sheet, CONTACTS, TRANSACTIONS, CARDS_DATA, GOALS,
});
