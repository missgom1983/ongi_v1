// parent-shell.jsx — On-Gi Parent App · Apple-clean design system

// ─── PALETTE (Apple style — clean + hi-contrast) ────────────────────────
const PP = {
  bg: '#FBFBFD',          // apple near-white
  white: '#FFFFFF',
  panel: '#F5F5F7',       // apple secondary surface
  panel2: '#FAFAFC',
  ink: '#1D1D1F',         // apple ink
  ink2: '#424245',
  ink3: '#6E6E73',        // apple secondary text
  ink4: '#86868B',
  ink5: '#D2D2D7',        // apple divider
  divider: '#D2D2D7',
  hairline: '#E5E5EA',
  mint: '#4FB89E',        // brand accent
  mintDeep: '#2E7D68',
  mint50: '#EDF7F4',
  mint100: '#D9EFE7',
  sand: '#D9B88C',
  sand50: '#FBF5EC',
  red: '#FF3B30',         // apple system red
  redSoft: '#D92E26',
  blue: '#0071E3',        // apple link blue
};

// ─── APP CONTEXT ────────────────────────────────────────────────────────
const AppContext = React.createContext(null);
const useApp = () => React.useContext(AppContext);

// ─── SCREEN ─────────────────────────────────────────────────────────────
function Screen({ children, id, bg = PP.white, padTop = 0, padBottom = 0 }) {
  return (
    <div data-screen-label={id} style={{
      position: 'absolute', inset: 0, background: bg, overflowY: 'auto', overflowX: 'hidden',
      paddingTop: padTop, paddingBottom: 34 + padBottom,
      WebkitOverflowScrolling: 'touch',
    }}>{children}</div>
  );
}

// ─── HEADER (Apple-style large title + transparent on scroll) ───────────
function Header({ title, onBack, right, subtitle, transparent, theme = 'light' }) {
  const fg = theme === 'dark' ? '#fff' : PP.ink;
  const fg2 = theme === 'dark' ? 'rgba(255,255,255,0.65)' : PP.ink3;
  return (
    <div style={{
      position: 'sticky', top: 0, zIndex: 5,
      paddingTop: 54, paddingBottom: 8, paddingLeft: 18, paddingRight: 18,
      background: transparent ? 'transparent' : (theme === 'dark' ? 'rgba(29,29,31,0.72)' : 'rgba(251,251,253,0.72)'),
      backdropFilter: transparent ? 'none' : 'saturate(180%) blur(20px)',
      WebkitBackdropFilter: transparent ? 'none' : 'saturate(180%) blur(20px)',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 12,
      borderBottom: transparent ? 'none' : `0.5px solid ${theme === 'dark' ? 'rgba(255,255,255,0.1)' : PP.hairline}`,
    }}>
      {onBack ? (
        <button onClick={onBack} style={{
          display: 'flex', alignItems: 'center', gap: 4, padding: '4px 6px 4px 0',
          color: PP.mintDeep, fontSize: 17, fontWeight: 400, letterSpacing: '-0.01em',
        }}>
          <svg width="12" height="20" viewBox="0 0 12 20"><path d="M10 2L2 10l8 8" stroke={PP.mintDeep} strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round"/></svg>
          뒤로
        </button>
      ) : <div style={{ width: 60 }} />}
      <div style={{ flex: 1, textAlign: 'center' }}>
        {title && <div style={{ fontSize: 17, fontWeight: 600, color: fg, letterSpacing: '-0.022em' }}>{title}</div>}
        {subtitle && <div style={{ fontSize: 11, color: fg2, marginTop: 1, fontWeight: 500 }}>{subtitle}</div>}
      </div>
      <div style={{ width: 60, display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: 8 }}>{right}</div>
    </div>
  );
}

// ─── BIG ROUNDED BUTTON (Apple pill) ────────────────────────────────────
function BigButton({ label, kind = 'primary', icon, onClick, sub, disabled, style }) {
  const styles = {
    primary: { background: PP.ink, color: 'white' },
    accent:  { background: PP.mintDeep, color: 'white' },
    blue:    { background: PP.blue, color: 'white' },
    danger:  { background: PP.red, color: 'white' },
    ghost:   { background: 'transparent', color: PP.mintDeep, boxShadow: `inset 0 0 0 1.5px ${PP.mintDeep}` },
    light:   { background: PP.panel, color: PP.ink },
    white:   { background: 'white', color: PP.ink, boxShadow: `inset 0 0 0 1px ${PP.ink5}` },
  };
  return (
    <button onClick={onClick} disabled={disabled} style={{
      width: '100%', minHeight: 54, padding: '14px 28px',
      borderRadius: 999,
      fontSize: 18, fontWeight: 600, letterSpacing: '-0.022em',
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
      opacity: disabled ? 0.4 : 1, transition: 'transform 0.15s, opacity 0.2s',
      ...styles[kind], ...style,
    }}
    onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.98)'}
    onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
    onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
    >
      {icon}
      <span>{label}</span>
      {sub && <span style={{ fontSize: 13, fontWeight: 400, opacity: 0.7 }}>· {sub}</span>}
    </button>
  );
}

// ─── DAUGHTER AVATAR (warm tone — same as before) ───────────────────────
function DaughterAvatar({ size = 56, pulse }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: '50%', flexShrink: 0,
      background: 'linear-gradient(135deg,#F4C7B0 0%,#D9B88C 60%, #B58A56 100%)',
      position: 'relative', overflow: 'hidden',
      animation: pulse ? 'avPulse 2s infinite' : 'none',
    }}>
      <div style={{ position: 'absolute', top: '22%', left: '50%', transform: 'translateX(-50%)', width: '38%', height: '38%', borderRadius: '50%', background: 'rgba(255,255,255,0.45)' }}/>
      <div style={{ position: 'absolute', bottom: 0, left: '15%', right: '15%', height: '45%', borderRadius: '50% 50% 0 0', background: 'rgba(31,42,58,0.15)' }}/>
    </div>
  );
}

// ─── VINTAGE PHOTO (Apple Photos style: clean corners, rich gradient) ───
function PhotoPlaceholder({ year, label, h = 200, gradient, r = 18 }) {
  const grads = {
    wedding: 'linear-gradient(135deg, #E8D4B0 0%, #C9A876 50%, #8A6A3D 100%)',
    family:  'linear-gradient(135deg, #B8C4D6 0%, #7A8FAB 60%, #4F6F94 100%)',
    home:    'linear-gradient(135deg, #C4B49A 0%, #8B7A5C 100%)',
    spring:  'linear-gradient(135deg, #F4D5C7 0%, #E8A89A 50%, #B86F5F 100%)',
    park:    'linear-gradient(135deg, #C8E5DB 0%, #7AB59E 60%, #2E7D68 100%)',
    ocean:   'linear-gradient(180deg, #BDD8E5 0%, #6BA0B8 100%)',
    cake:    'linear-gradient(135deg, #F5E6D0 0%, #E8C49E 60%, #A88563 100%)',
    sand:    'linear-gradient(135deg, #F0E1C7 0%, #D9B88C 100%)',
  };
  return (
    <div style={{
      width: '100%', height: h, borderRadius: r, overflow: 'hidden',
      background: grads[gradient] || grads.sand, position: 'relative',
      display: 'flex', alignItems: 'flex-end', padding: 18, color: 'white',
      fontFamily: 'Georgia, "Times New Roman", serif',
    }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 70% 20%, rgba(255,255,255,0.25), transparent 50%)' }}/>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at 20% 80%, rgba(0,0,0,0.18), transparent 50%)' }}/>
      <div style={{ position: 'relative', zIndex: 1 }}>
        {year && <div style={{ fontSize: 12, opacity: 0.85, marginBottom: 2 }}>{year}</div>}
        {label && <div style={{ fontSize: 14, fontWeight: 600 }}>{label}</div>}
      </div>
    </div>
  );
}

// ─── SECTION LABEL ──────────────────────────────────────────────────────
function SectionLabel({ children, style }) {
  return (
    <div style={{
      fontSize: 13, color: PP.ink3, fontWeight: 600, letterSpacing: '-0.005em',
      textTransform: 'none', marginBottom: 10, ...style,
    }}>{children}</div>
  );
}

// ─── DIVIDER ────────────────────────────────────────────────────────────
function Divider({ inset = 0, style }) {
  return <div style={{ height: 0.5, background: PP.hairline, marginLeft: inset, marginRight: inset, ...style }}/>;
}

// ─── TAG / CHIP (small, monochrome) ─────────────────────────────────────
function Tag({ children, kind = 'neutral' }) {
  const colors = {
    neutral: { bg: PP.panel, fg: PP.ink2 },
    mint:    { bg: PP.mint100, fg: PP.mintDeep },
    sand:    { bg: PP.sand50, fg: '#8B6F3D' },
    red:     { bg: 'rgba(255,59,48,0.10)', fg: PP.red },
    new:     { bg: PP.mintDeep, fg: 'white' },
  };
  const c = colors[kind];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: '3px 9px', borderRadius: 999, fontSize: 11,
      fontWeight: 600, letterSpacing: '-0.005em',
      background: c.bg, color: c.fg,
      whiteSpace: 'nowrap',
    }}>{children}</span>
  );
}

// ─── BOTTOM TAB (Apple Tab Bar style — minimal SF icons) ────────────────
function BottomTab({ current, onNav }) {
  const tabs = [
    { id: 'home', label: '홈', icon: (c) => <path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1v-9z" stroke={c} strokeWidth="1.6" fill="none" strokeLinejoin="round"/> },
    { id: 'stories', label: '내 이야기', icon: (c) => <path d="M4 4h7v18H4a1 1 0 01-1-1V5a1 1 0 011-1zm9 0h7a1 1 0 011 1v16a1 1 0 01-1 1h-7V4z" stroke={c} strokeWidth="1.6" fill="none" strokeLinejoin="round"/> },
    { id: 'family', label: '가족', icon: (c) => <path d="M3 5a2 2 0 012-2h2.5l2 5-2.5 1.5a11 11 0 005 5L11.5 12l5 2V16.5a2 2 0 01-2 2A14 14 0 013 5z" stroke={c} strokeWidth="1.6" fill="none" strokeLinejoin="round"/> },
    { id: 'help', label: '도움', icon: (c) => <><circle cx="12" cy="12" r="9" stroke={c} strokeWidth="1.6" fill="none"/><path d="M9 9a3 3 0 116 0c0 2-3 2-3 4M12 17v.5" stroke={c} strokeWidth="1.6" fill="none" strokeLinecap="round"/></> },
  ];
  return (
    <div style={{
      position: 'absolute', bottom: 0, left: 0, right: 0, zIndex: 40,
      paddingBottom: 28, paddingTop: 8, paddingLeft: 4, paddingRight: 4,
      background: 'rgba(251,251,253,0.84)',
      backdropFilter: 'saturate(180%) blur(20px)',
      WebkitBackdropFilter: 'saturate(180%) blur(20px)',
      borderTop: `0.5px solid ${PP.hairline}`,
      display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0,
    }}>
      {tabs.map(t => {
        const active = current === t.id;
        const c = active ? PP.mintDeep : PP.ink4;
        return (
          <button key={t.id} onClick={() => onNav(t.id)} style={{
            padding: '6px 4px 4px', display: 'flex',
            flexDirection: 'column', alignItems: 'center', gap: 3,
            color: c,
          }}>
            <svg width="26" height="26" viewBox="0 0 24 24">{t.icon(c)}</svg>
            <span style={{ fontSize: 10, fontWeight: active ? 600 : 500, letterSpacing: '-0.005em' }}>{t.label}</span>
          </button>
        );
      })}
    </div>
  );
}

// ─── NOTIFICATION BANNER ────────────────────────────────────────────────
function NotificationBanner({ visible, title, body, onTap }) {
  if (!visible) return null;
  return (
    <div onClick={onTap} style={{
      position: 'absolute', top: 56, left: 12, right: 12, zIndex: 60,
      background: 'rgba(40,40,42,0.86)', color: 'white',
      backdropFilter: 'saturate(180%) blur(30px)',
      WebkitBackdropFilter: 'saturate(180%) blur(30px)',
      borderRadius: 18, padding: '10px 14px',
      display: 'flex', gap: 10, alignItems: 'center',
      boxShadow: '0 14px 40px rgba(0,0,0,0.3)',
      animation: 'bannerIn 0.45s cubic-bezier(0.2,0.8,0.2,1)',
    }}>
      <div style={{ width: 36, height: 36, borderRadius: 9, background: PP.mintDeep, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>💛</div>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 600, letterSpacing: '-0.01em' }}>{title}</div>
        <div style={{ fontSize: 12, opacity: 0.75, marginTop: 1 }}>{body}</div>
      </div>
      <span style={{ fontSize: 11, opacity: 0.55, fontWeight: 600 }}>지금</span>
    </div>
  );
}

// ─── TOAST ──────────────────────────────────────────────────────────────
function Toast({ text }) {
  if (!text) return null;
  return (
    <div style={{
      position: 'absolute', bottom: 96, left: 24, right: 24, zIndex: 50,
      background: 'rgba(29,29,31,0.94)', color: 'white',
      padding: '14px 18px', borderRadius: 14, fontSize: 14, fontWeight: 500,
      textAlign: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.3)',
      letterSpacing: '-0.01em',
      animation: 'toastIn 0.35s cubic-bezier(0.2,0.8,0.2,1)',
    }}>{text}</div>
  );
}

Object.assign(window, {
  PP, AppContext, useApp, Screen, BigButton, Header, Toast, DaughterAvatar,
  PhotoPlaceholder, SectionLabel, Divider, Tag, BottomTab, NotificationBanner,
});
