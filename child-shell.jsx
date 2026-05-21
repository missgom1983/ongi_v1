// child-shell.jsx — Apple-clean design system for Child App

// ─── PALETTE ────────────────────────────────────────────────────────────
const CP = {
  bg: '#FBFBFD',
  white: '#FFFFFF',
  panel: '#F5F5F7',
  panel2: '#FAFAFC',
  ink: '#1D1D1F',
  ink2: '#424245',
  ink3: '#6E6E73',
  ink4: '#86868B',
  ink5: '#D2D2D7',
  hairline: '#E5E5EA',
  divider: '#D2D2D7',
  mint: '#4FB89E',
  mintDeep: '#2E7D68',
  mint50: '#EDF7F4',
  mint100: '#D9EFE7',
  sand: '#D9B88C',
  sand50: '#FBF5EC',
  sand100: '#F2E4CB',
  blue: '#0071E3',
  red: '#FF3B30',
  amber: '#FF9F0A',
};

const ChildContext = React.createContext(null);
const useChildApp = () => React.useContext(ChildContext);

// ─── SCREEN ─────────────────────────────────────────────────────────────
function ChildScreen({ children, id, bg = CP.white, padTop = 0, padBottom = 100 }) {
  return (
    <div data-screen-label={id} style={{
      position: 'absolute', inset: 0, background: bg, overflowY: 'auto', overflowX: 'hidden',
      paddingTop: padTop, paddingBottom: padBottom,
      WebkitOverflowScrolling: 'touch',
    }}>{children}</div>
  );
}

// ─── HEADER (Apple navigation) ──────────────────────────────────────────
function ChildHeader({ title, sub, onBack, right, transparent, theme = 'light' }) {
  const fg = theme === 'dark' ? '#fff' : CP.ink;
  const fg2 = theme === 'dark' ? 'rgba(255,255,255,0.65)' : CP.ink3;
  return (
    <div style={{
      position: 'sticky', top: 0, zIndex: 5,
      paddingTop: 54, paddingBottom: 8, padding: '54px 16px 8px',
      background: transparent ? 'transparent' : (theme === 'dark' ? 'rgba(29,29,31,0.72)' : 'rgba(251,251,253,0.72)'),
      backdropFilter: transparent ? 'none' : 'saturate(180%) blur(20px)',
      WebkitBackdropFilter: transparent ? 'none' : 'saturate(180%) blur(20px)',
      display: 'flex', alignItems: 'center', gap: 8, justifyContent: 'space-between',
      borderBottom: transparent ? 'none' : `0.5px solid ${theme === 'dark' ? 'rgba(255,255,255,0.1)' : CP.hairline}`,
    }}>
      {onBack ? (
        <button onClick={onBack} style={{
          display: 'flex', alignItems: 'center', gap: 4, padding: '4px 6px 4px 0',
          color: CP.blue, fontSize: 17, fontWeight: 400, letterSpacing: '-0.018em',
        }}>
          <svg width="12" height="20" viewBox="0 0 12 20"><path d="M10 2L2 10l8 8" stroke={CP.blue} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
          뒤로
        </button>
      ) : <div style={{ width: 60 }} />}
      <div style={{ flex: 1, textAlign: 'center', minWidth: 0 }}>
        {title && <div style={{ fontSize: 17, fontWeight: 600, color: fg, letterSpacing: '-0.022em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{title}</div>}
        {sub && <div style={{ fontSize: 11, color: fg2, marginTop: 1, fontWeight: 500 }}>{sub}</div>}
      </div>
      <div style={{ width: 60, display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 8 }}>{right}</div>
    </div>
  );
}

// ─── ICON SET ───────────────────────────────────────────────────────────
function SvgIcon({ n, size = 22, color = 'currentColor' }) {
  const paths = {
    home: <path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1v-9z" stroke={color} strokeWidth="1.6" fill="none" strokeLinejoin="round"/>,
    send: <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>,
    book: <path d="M4 4h7v18H4a1 1 0 01-1-1V5a1 1 0 011-1zm9 0h7a1 1 0 011 1v16a1 1 0 01-1 1h-7V4z" stroke={color} strokeWidth="1.6" fill="none" strokeLinejoin="round"/>,
    heart: <path d="M12 21s-8-4.5-8-11a5 5 0 019-3 5 5 0 019 3c0 6.5-8 11-8 11h-2z" stroke={color} strokeWidth="1.6" fill="none" strokeLinejoin="round"/>,
    user: <><circle cx="12" cy="8" r="4" stroke={color} strokeWidth="1.6" fill="none"/><path d="M4 21c0-4 4-7 8-7s8 3 8 7" stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round"/></>,
    phone: <path d="M3 5a2 2 0 012-2h2.5l2 5-2.5 1.5a11 11 0 005 5L11.5 12l5 2V16.5a2 2 0 01-2 2A14 14 0 013 5z" stroke={color} strokeWidth="1.6" fill="none" strokeLinejoin="round"/>,
    play: <path d="M6 4l14 8-14 8V4z" fill={color}/>,
    bell: <path d="M6 8a6 6 0 0112 0v5l2 3H4l2-3V8zM9 19a3 3 0 006 0" stroke={color} strokeWidth="1.6" fill="none" strokeLinejoin="round" strokeLinecap="round"/>,
    pill: <path d="M10 4a6 6 0 016 6v8a4 4 0 11-8 0V8a4 4 0 014-4z M4 14h16" stroke={color} strokeWidth="1.6" fill="none"/>,
    chev: <path d="M9 6l6 6-6 6" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>,
    camera: <><rect x="3" y="6" width="18" height="14" rx="2" stroke={color} strokeWidth="1.6" fill="none"/><circle cx="12" cy="13" r="4" stroke={color} strokeWidth="1.6" fill="none"/><path d="M8 6l2-3h4l2 3" stroke={color} strokeWidth="1.6" fill="none"/></>,
    mic: <><rect x="9" y="3" width="6" height="12" rx="3" stroke={color} strokeWidth="1.6" fill="none"/><path d="M5 11a7 7 0 0014 0M12 18v3" stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round"/></>,
    sparkle: <path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6z" stroke={color} strokeWidth="1.6" fill="none" strokeLinejoin="round"/>,
    check: <path d="M5 12l5 5L20 7" stroke={color} strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round"/>,
    warn: <path d="M12 3l10 18H2L12 3zM12 10v5M12 18v0.5" stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>,
    share: <><circle cx="6" cy="12" r="3" stroke={color} strokeWidth="1.6" fill="none"/><circle cx="18" cy="6" r="3" stroke={color} strokeWidth="1.6" fill="none"/><circle cx="18" cy="18" r="3" stroke={color} strokeWidth="1.6" fill="none"/><path d="M9 11l6-3M9 13l6 3" stroke={color} strokeWidth="1.6" fill="none"/></>,
    pdf: <><path d="M6 3h8l5 5v13a1 1 0 01-1 1H6a1 1 0 01-1-1V4a1 1 0 011-1z" stroke={color} strokeWidth="1.6" fill="none"/><path d="M14 3v5h5" stroke={color} strokeWidth="1.6" fill="none"/></>,
    plus: <path d="M12 5v14M5 12h14" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round"/>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: 'block' }}>{paths[n] || paths.home}</svg>;
}

// ─── TAB BAR (Apple Tab Bar) ────────────────────────────────────────────
function ChildTabBar({ current, onNav }) {
  const tabs = [
    { id: 'home', l: '홈', i: 'home' },
    { id: 'send', l: '보내기', i: 'send' },
    { id: 'stories', l: '이야기', i: 'book' },
    { id: 'care', l: '케어', i: 'heart' },
    { id: 'me', l: '내 정보', i: 'user' },
  ];
  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 40,
      paddingBottom: 28, paddingTop: 8, paddingLeft: 4, paddingRight: 4,
      background: 'rgba(251,251,253,0.84)',
      backdropFilter: 'saturate(180%) blur(20px)',
      WebkitBackdropFilter: 'saturate(180%) blur(20px)',
      borderTop: `0.5px solid ${CP.hairline}`,
      display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 0,
    }}>
      {tabs.map(t => {
        const active = current === t.id;
        const c = active ? CP.mintDeep : CP.ink4;
        return (
          <button key={t.id} onClick={() => onNav(t.id)} style={{
            padding: '6px 4px 4px', display: 'flex',
            flexDirection: 'column', alignItems: 'center', gap: 2,
            color: c,
          }}>
            <SvgIcon n={t.i} size={24} color={c}/>
            <span style={{ fontSize: 10, fontWeight: active ? 600 : 500, letterSpacing: '-0.005em' }}>{t.l}</span>
          </button>
        );
      })}
    </div>
  );
}

// ─── AVATARS ────────────────────────────────────────────────────────────
function SelfAvatar({ size = 40 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%', flexShrink: 0,
      background: 'linear-gradient(135deg,#F4C7B0 0%,#D9B88C 60%, #B58A56 100%)',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ position: 'absolute', top: '22%', left: '50%', transform: 'translateX(-50%)', width: '38%', height: '38%', borderRadius: '50%', background: 'rgba(255,255,255,0.45)' }}/>
      <div style={{ position: 'absolute', bottom: 0, left: '15%', right: '15%', height: '45%', borderRadius: '50% 50% 0 0', background: 'rgba(31,42,58,0.18)' }}/>
    </div>
  );
}

function MotherAvatar({ size = 48 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%', flexShrink: 0,
      background: 'linear-gradient(135deg,#F5E0D0 0%,#E5B79A 50%, #B07658 100%)',
      position: 'relative', overflow: 'hidden',
    }}>
      <div style={{ position: 'absolute', top: '6%', left: '20%', right: '20%', height: '38%', borderRadius: '50% 50% 30% 30%', background: 'rgba(200,200,210,0.7)' }}/>
      <div style={{ position: 'absolute', top: '32%', left: '50%', transform: 'translateX(-50%)', width: '34%', height: '30%', borderRadius: '50%', background: 'rgba(255,255,255,0.5)' }}/>
      <div style={{ position: 'absolute', bottom: 0, left: '12%', right: '12%', height: '40%', borderRadius: '50% 50% 0 0', background: 'rgba(80,90,110,0.25)' }}/>
    </div>
  );
}

// ─── PHOTO ──────────────────────────────────────────────────────────────
function ChildPhoto({ year, label, h = 180, gradient = 'wedding', r = 14 }) {
  const grads = {
    wedding: 'linear-gradient(135deg, #E8D4B0 0%, #C9A876 50%, #8A6A3D 100%)',
    family: 'linear-gradient(135deg, #B8C4D6 0%, #7A8FAB 60%, #4F6F94 100%)',
    home: 'linear-gradient(135deg, #C4B49A 0%, #8B7A5C 100%)',
    spring: 'linear-gradient(135deg, #F4D5C7 0%, #E8A89A 50%, #B86F5F 100%)',
    park: 'linear-gradient(135deg, #C8E5DB 0%, #7AB59E 60%, #2E7D68 100%)',
    ocean: 'linear-gradient(180deg, #BDD8E5 0%, #6BA0B8 100%)',
    cake: 'linear-gradient(135deg, #F5E6D0 0%, #E8C49E 60%, #A88563 100%)',
    sand: 'linear-gradient(135deg, #F0E1C7 0%, #D9B88C 100%)',
    school: 'linear-gradient(135deg, #D4DEC4 0%, #8FA37B 100%)',
    sea: 'linear-gradient(180deg, #A2C8D8 0%, #4A7B95 100%)',
    field: 'linear-gradient(135deg, #DDD9A0 0%, #95A05D 100%)',
  };
  return (
    <div style={{
      width: '100%', height: h, borderRadius: r, overflow: 'hidden',
      background: grads[gradient] || grads.sand, position: 'relative',
      display: 'flex', alignItems: 'flex-end', padding: 14, color: 'white',
      fontFamily: 'Georgia, serif',
    }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 70% 20%, rgba(255,255,255,0.22), transparent 50%)' }}/>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 20% 80%, rgba(0,0,0,0.18), transparent 50%)' }}/>
      <div style={{ position: 'relative', zIndex: 1 }}>
        {year && <div style={{ fontSize: 11, opacity: 0.85, marginBottom: 2 }}>{year}</div>}
        {label && <div style={{ fontSize: 13, fontWeight: 600 }}>{label}</div>}
      </div>
    </div>
  );
}

// ─── SECTION LABEL ──────────────────────────────────────────────────────
function SectionLabel({ children, style, accessory }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10, ...style }}>
      <div style={{ fontSize: 13, color: CP.ink3, fontWeight: 600, letterSpacing: '-0.005em' }}>{children}</div>
      {accessory}
    </div>
  );
}

// ─── DIVIDER ────────────────────────────────────────────────────────────
function Divider({ inset = 0, style }) {
  return <div style={{ height: 0.5, background: CP.hairline, marginLeft: inset, marginRight: inset, ...style }}/>;
}

// ─── TAG ────────────────────────────────────────────────────────────────
function Chip({ children, kind = 'neutral', sm }) {
  const colors = {
    neutral: { bg: CP.panel, fg: CP.ink2 },
    mint:    { bg: CP.mint100, fg: CP.mintDeep },
    sand:    { bg: CP.sand50, fg: '#8B6F3D' },
    red:     { bg: 'rgba(255,59,48,0.10)', fg: CP.red },
    amber:   { bg: 'rgba(255,159,10,0.12)', fg: '#9A6620' },
    new:     { bg: CP.mintDeep, fg: 'white' },
    pro:     { bg: 'linear-gradient(135deg, #F0B86F, #D9B88C)', fg: '#5A3D1B' },
  };
  const c = colors[kind];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: sm ? '2px 7px' : '3px 9px', borderRadius: 999,
      fontSize: sm ? 10 : 11, fontWeight: 600, letterSpacing: '-0.005em',
      background: c.bg, color: c.fg, whiteSpace: 'nowrap',
    }}>{children}</span>
  );
}

// ─── BUTTON ─────────────────────────────────────────────────────────────
function ChildBtn({ label, kind = 'primary', icon, onClick, sub, full, disabled, style }) {
  const styles = {
    primary: { background: CP.ink, color: 'white' },
    accent:  { background: CP.mintDeep, color: 'white' },
    blue:    { background: CP.blue, color: 'white' },
    danger:  { background: CP.red, color: 'white' },
    light:   { background: CP.panel, color: CP.ink },
    ghost:   { background: 'transparent', color: CP.mintDeep, boxShadow: `inset 0 0 0 1.5px ${CP.mintDeep}` },
    pro:     { background: 'linear-gradient(135deg,#F0B86F,#D9B88C)', color: '#5A3D1B' },
  };
  return (
    <button onClick={onClick} disabled={disabled} style={{
      width: full ? '100%' : 'auto', minHeight: 50, padding: '12px 22px',
      borderRadius: 999, fontSize: 17, fontWeight: 600, letterSpacing: '-0.018em',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 8,
      opacity: disabled ? 0.4 : 1, transition: 'transform 0.15s',
      ...styles[kind], ...style,
    }}
    onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.98)'}
    onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
    >
      {icon}
      <span>{label}</span>
      {sub && <span style={{ fontSize: 12, fontWeight: 400, opacity: 0.75 }}>· {sub}</span>}
    </button>
  );
}

// ─── TOAST ──────────────────────────────────────────────────────────────
function ChildToast({ text }) {
  if (!text) return null;
  return (
    <div style={{
      position: 'absolute', bottom: 110, left: 24, right: 24, zIndex: 50,
      background: 'rgba(29,29,31,0.94)', color: 'white',
      padding: '14px 18px', borderRadius: 14, fontSize: 14, fontWeight: 500,
      textAlign: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
      letterSpacing: '-0.01em',
    }}>{text}</div>
  );
}

Object.assign(window, {
  CP, ChildContext, useChildApp, ChildScreen, ChildHeader, ChildTabBar,
  SvgIcon, SelfAvatar, MotherAvatar, ChildPhoto, SectionLabel, Divider,
  Chip, ChildBtn, ChildToast,
});
