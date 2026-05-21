// b2g-shell.jsx — On-Gi B2G Care Dashboard · shell, palette, shared widgets

// ─── PALETTE (Care Center — Slate + Mint) ───────────────────────────────
const B2 = {
  // dark theme primary
  bg: '#F4F6F9',
  bg2: '#FFFFFF',
  panel: '#FFFFFF',
  panelHover: '#F8FAFC',
  border: '#E5E9EF',
  border2: '#EEF1F5',
  ink: '#0F1A2B',
  ink2: '#2C3A50',
  ink3: '#5E6B80',
  ink4: '#94A0B0',
  ink5: '#C2CAD5',

  mint: '#4FB89E',
  mintDeep: '#2E7D68',
  mint50: '#EDF7F4',
  mint100: '#D9EFE7',
  mint200: '#C8E5DB',

  slate: '#2C4A6B',
  slateDeep: '#1F3551',
  slate50: '#EEF2F6',
  slate100: '#DAE3EC',

  sand: '#D9B88C',
  sand50: '#FBF5EC',

  indigo: '#4A4565',

  // Priority colors
  p1: '#C0392B',
  p1Bg: '#FBE8E5',
  p2: '#D88A2C',
  p2Bg: '#FBF1E0',
  p3: '#4F6F94',
  p3Bg: '#E8EEF5',
  p4: '#3F9A86',
  p4Bg: '#E2F1ED',
};

const B2GContext = React.createContext(null);
const useB2G = () => React.useContext(B2GContext);

// ─── BRAND MARK ─────────────────────────────────────────────────────────
function BrandMark({ size = 28 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: size * 0.31, background: 'white',
      position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center',
      boxShadow: 'inset 0 0 0 1px rgba(31,42,58,0.08)',
    }}>
      <div style={{ position: 'absolute', width: size * 0.7, height: size * 0.7, border: '1.5px solid ' + B2.mint, opacity: 0.4, borderRadius: '50%' }}/>
      <div style={{ position: 'absolute', width: size * 0.42, height: size * 0.42, border: '1.5px solid ' + B2.mint, opacity: 0.8, borderRadius: '50%' }}/>
      <div style={{ width: size * 0.18, height: size * 0.18, background: B2.mint, borderRadius: '50%' }}/>
    </div>
  );
}

// ─── ICON SET ───────────────────────────────────────────────────────────
function B2Icon({ n, size = 18, color = 'currentColor' }) {
  const paths = {
    home: <path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1v-9z" stroke={color} strokeWidth="1.6" fill="none" strokeLinejoin="round"/>,
    warn: <path d="M12 3l10 18H2L12 3zM12 10v5M12 18v0.5" stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>,
    users: <><circle cx="9" cy="8" r="3.5" stroke={color} strokeWidth="1.6" fill="none"/><circle cx="17" cy="9" r="2.5" stroke={color} strokeWidth="1.6" fill="none"/><path d="M3 19c0-3 3-5 6-5s6 2 6 5M15 19c0-2 2-3.5 4-3.5s2 0.5 2 0.5" stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round"/></>,
    cal: <><rect x="3" y="5" width="18" height="16" rx="2" stroke={color} strokeWidth="1.6" fill="none"/><path d="M3 9h18M8 3v4M16 3v4" stroke={color} strokeWidth="1.6" fill="none"/></>,
    staff: <><circle cx="12" cy="7" r="3.5" stroke={color} strokeWidth="1.6" fill="none"/><path d="M5 21c0-4 3-7 7-7s7 3 7 7" stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round"/><circle cx="18" cy="6" r="2" fill={B2.mint}/></>,
    file: <><path d="M6 3h8l5 5v13a1 1 0 01-1 1H6a1 1 0 01-1-1V4a1 1 0 011-1z" stroke={color} strokeWidth="1.6" fill="none"/><path d="M14 3v5h5M9 14h6M9 17h4" stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round"/></>,
    chart: <><path d="M3 21h18M6 17v-6M10 17v-9M14 17v-4M18 17v-11" stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round"/></>,
    link: <path d="M14 7h4a4 4 0 010 8h-3M10 17H6a4 4 0 010-8h3M8 12h8" stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round"/>,
    settings: <><circle cx="12" cy="12" r="3" stroke={color} strokeWidth="1.6" fill="none"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 01-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 010-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 014 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 010 4h-.1a1.7 1.7 0 00-1.5 1z" stroke={color} strokeWidth="1.4" fill="none" strokeLinejoin="round"/></>,
    bell: <path d="M6 8a6 6 0 0112 0v5l2 3H4l2-3V8zM9 19a3 3 0 006 0" stroke={color} strokeWidth="1.6" fill="none" strokeLinejoin="round" strokeLinecap="round"/>,
    search: <><circle cx="11" cy="11" r="7" stroke={color} strokeWidth="1.6" fill="none"/><path d="M16 16l5 5" stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round"/></>,
    phone: <path d="M3 5a2 2 0 012-2h2.5l2 5-2.5 1.5a11 11 0 005 5L11.5 12l5 2V16.5a2 2 0 01-2 2A14 14 0 013 5z" stroke={color} strokeWidth="1.6" fill="none" strokeLinejoin="round"/>,
    chevR: <path d="M9 6l6 6-6 6" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>,
    chevD: <path d="M6 9l6 6 6-6" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>,
    check: <path d="M5 12l5 5L20 7" stroke={color} strokeWidth="2.4" fill="none" strokeLinecap="round" strokeLinejoin="round"/>,
    moon: <path d="M21 12.8A9 9 0 1111.2 3a7 7 0 009.8 9.8z" stroke={color} strokeWidth="1.6" fill="none" strokeLinejoin="round"/>,
    sleep: <path d="M3 12s2-7 9-7 9 7 9 7-2 7-9 7-9-7-9-7z" stroke={color} strokeWidth="1.6" fill="none"/>,
    walk: <><circle cx="13" cy="4" r="2" stroke={color} strokeWidth="1.6" fill="none"/><path d="M9 22l3-7-2-4 4-1 2 5 2 1M9 11l3-3 3 1" stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/></>,
    food: <path d="M3 4h18M5 4v3a4 4 0 008 0V4M19 4v17M16 4l3 3" stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>,
    mute: <path d="M11 4l-5 4H3v8h3l5 4V4zM16 9l5 6M21 9l-5 6" stroke={color} strokeWidth="1.6" fill="none" strokeLinejoin="round"/>,
    chat: <path d="M3 5a2 2 0 012-2h14a2 2 0 012 2v10a2 2 0 01-2 2h-8l-5 4v-4H5a2 2 0 01-2-2V5z" stroke={color} strokeWidth="1.6" fill="none" strokeLinejoin="round"/>,
    sad: <><circle cx="12" cy="12" r="9" stroke={color} strokeWidth="1.6" fill="none"/><circle cx="9" cy="10" r="1" fill={color}/><circle cx="15" cy="10" r="1" fill={color}/><path d="M8 17c1-1.5 2.5-2 4-2s3 0.5 4 2" stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round"/></>,
    device: <><rect x="6" y="3" width="12" height="18" rx="2" stroke={color} strokeWidth="1.6" fill="none"/><path d="M10 17h4" stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round"/></>,
    sparkle: <path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2 2-6z" stroke={color} strokeWidth="1.4" fill="none" strokeLinejoin="round"/>,
    download: <path d="M12 3v13M7 11l5 5 5-5M3 21h18" stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>,
    refresh: <path d="M3 4v6h6M21 20v-6h-6M3 10a9 9 0 0115-4M21 14a9 9 0 01-15 4" stroke={color} strokeWidth="1.6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>,
    plus: <path d="M12 5v14M5 12h14" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round"/>,
    edit: <path d="M11 4H4v16h16v-7M18.4 2.6a2.4 2.4 0 113.4 3.4L12 16l-4 1 1-4 9.4-10.4z" stroke={color} strokeWidth="1.6" fill="none" strokeLinejoin="round"/>,
    x: <path d="M6 6l12 12M18 6L6 18" stroke={color} strokeWidth="2" fill="none" strokeLinecap="round"/>,
  };
  return <svg width={size} height={size} viewBox="0 0 24 24" style={{ display: 'block' }}>{paths[n] || paths.home}</svg>;
}

// ─── SIDEBAR ────────────────────────────────────────────────────────────
function Sidebar({ current, onNav }) {
  const items = [
    { id: 'd01', l: '관제 대시보드', i: 'home', badge: null, group: 'hub' },
    { id: 'd02', l: '긴급 확인', i: 'warn', badge: '8', badgeKind: 'red' },
    { id: 'u01', l: '대상자', i: 'users', badge: '12' },
    { id: 's01', l: '상담·방문 일정', i: 'cal', badge: '6' },
    { id: 'f02', l: '생활지원사 업무', i: 'staff', badge: null },
    { id: 'r01', l: '기록 초안', i: 'file', badge: '3', badgeKind: 'mint' },
    { id: 't01', l: '통계·리포트', i: 'chart' },
    { id: 'i01', l: '시스템 연계', i: 'link', sub: '4 SSO' },
  ];
  return (
    <div style={{
      width: 244, flexShrink: 0, background: B2.slateDeep, color: 'white',
      display: 'flex', flexDirection: 'column', height: '100%', position: 'relative',
    }}>
      {/* Org header */}
      <div style={{ padding: '16px 18px 14px', borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <BrandMark size={28}/>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: '-0.01em' }}>On-Gi · 온기</div>
            <div style={{ fontSize: 10, opacity: 0.6, fontWeight: 500, letterSpacing: 0.06, textTransform: 'uppercase' }}>B2G Care OS</div>
          </div>
        </div>
        <div style={{ marginTop: 14, padding: '10px 12px', background: 'rgba(255,255,255,0.06)', borderRadius: 10 }}>
          <div style={{ fontSize: 10, opacity: 0.6, fontWeight: 600, letterSpacing: 0.06, textTransform: 'uppercase' }}>강남구 노인복지센터</div>
          <div style={{ fontSize: 12, fontWeight: 700, marginTop: 2 }}>역삼동 권역 · 12명</div>
        </div>
      </div>

      {/* Nav */}
      <div style={{ padding: '14px 10px', flex: 1, overflowY: 'auto' }}>
        {items.map((it, i) => (
          <React.Fragment key={it.id}>
            {i === 1 && <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', padding: '8px 8px 4px', fontWeight: 700, letterSpacing: 0.08, textTransform: 'uppercase' }}>업무 영역</div>}
            <button onClick={() => onNav(it.id)} style={{
              width: '100%', padding: '10px 12px', borderRadius: 10,
              display: 'flex', alignItems: 'center', gap: 10,
              background: current === it.id ? 'rgba(79,184,158,0.16)' : 'transparent',
              color: current === it.id ? B2.mint : 'rgba(255,255,255,0.8)',
              transition: 'background 0.15s',
              marginBottom: 2,
            }}>
              <B2Icon n={it.i} size={18} color={current === it.id ? B2.mint : 'rgba(255,255,255,0.7)'}/>
              <span style={{ flex: 1, textAlign: 'left', fontSize: 13, fontWeight: current === it.id ? 700 : 500 }}>{it.l}</span>
              {it.badge && <span style={{ padding: '2px 7px', borderRadius: 999, background: it.badgeKind === 'red' ? B2.p1 : it.badgeKind === 'mint' ? B2.mint : 'rgba(255,255,255,0.12)', color: 'white', fontSize: 10, fontWeight: 700 }}>{it.badge}</span>}
              {it.sub && <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.5)' }}>{it.sub}</span>}
            </button>
          </React.Fragment>
        ))}
      </div>

      {/* User */}
      <div style={{ padding: '14px 14px', borderTop: '1px solid rgba(255,255,255,0.06)', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 32, height: 32, borderRadius: '50%', background: 'linear-gradient(135deg,#F4C7B0,#D9B88C)', flexShrink: 0 }}/>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ fontSize: 12, fontWeight: 700 }}>박영희 전담</div>
          <div style={{ fontSize: 10, opacity: 0.6 }}>전담사회복지사 · 12명</div>
        </div>
        <button style={{ padding: 6, opacity: 0.6 }}><B2Icon n="settings" size={16} color="white"/></button>
      </div>
    </div>
  );
}

// ─── TOP BAR ────────────────────────────────────────────────────────────
function TopBar({ title, sub, right }) {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '18px 28px', borderBottom: `1px solid ${B2.border}`, background: 'white',
      flexShrink: 0,
    }}>
      <div style={{ minWidth: 0, flex: 1 }}>
        <div style={{ fontSize: 11, color: B2.ink3, fontWeight: 600, letterSpacing: 0.06, textTransform: 'uppercase', whiteSpace: 'nowrap' }}>{sub}</div>
        <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.015em', color: B2.ink, marginTop: 1, whiteSpace: 'nowrap', wordBreak: 'keep-all' }}>{title}</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {right}
        <button style={{ width: 36, height: 36, borderRadius: 10, background: B2.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative' }}>
          <B2Icon n="bell" size={18} color={B2.ink2}/>
          <span style={{ position: 'absolute', top: 6, right: 6, width: 8, height: 8, background: B2.p1, borderRadius: '50%', boxShadow: '0 0 0 2px white' }}/>
        </button>
        <div style={{ padding: '6px 12px', borderRadius: 999, background: B2.mint50, color: B2.mintDeep, fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
          <span style={{ width: 8, height: 8, background: B2.mint, borderRadius: '50%' }}/>
          5/20 화 · 09:00
        </div>
      </div>
    </div>
  );
}

// ─── PRIORITY BADGE ─────────────────────────────────────────────────────
function Pri({ level }) {
  const c = level === 'P1' ? { bg: B2.p1Bg, fg: B2.p1 }
        : level === 'P2' ? { bg: B2.p2Bg, fg: B2.p2 }
        : level === 'P3' ? { bg: B2.p3Bg, fg: B2.p3 }
        : { bg: B2.p4Bg, fg: B2.p4 };
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center',
      padding: '3px 8px', borderRadius: 6, fontSize: 11, fontWeight: 800,
      letterSpacing: 0.04, background: c.bg, color: c.fg,
    }}>{level}</span>
  );
}

// ─── PANEL (card) ───────────────────────────────────────────────────────
function Panel({ title, count, right, children, accent, dense }) {
  return (
    <div style={{
      background: B2.panel, borderRadius: 14, border: `1px solid ${B2.border}`,
      overflow: 'hidden', display: 'flex', flexDirection: 'column',
    }}>
      <div style={{
        padding: dense ? '12px 16px' : '14px 18px', display: 'flex',
        alignItems: 'center', justifyContent: 'space-between',
        borderBottom: `1px solid ${B2.border2}`, gap: 12,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0, flex: 1 }}>
          {accent && <span style={{ width: 4, height: 14, background: accent, borderRadius: 2, flexShrink: 0 }}/>}
          <span style={{ fontSize: 13, fontWeight: 700, color: B2.ink, letterSpacing: '-0.005em', whiteSpace: 'nowrap', wordBreak: 'keep-all' }}>{title}</span>
          {count != null && <span style={{ fontSize: 11, color: B2.ink3, fontWeight: 600, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', minWidth: 0 }}>{count}</span>}
        </div>
        <div style={{ flexShrink: 0 }}>{right}</div>
      </div>
      <div style={{ flex: 1, overflowY: 'auto' }}>{children}</div>
    </div>
  );
}

// ─── KPI MICRO ──────────────────────────────────────────────────────────
function KPI({ label, value, unit, trend, kind = 'neutral' }) {
  const colors = {
    neutral: { fg: B2.ink },
    good: { fg: B2.mintDeep },
    warn: { fg: B2.p2 },
    bad: { fg: B2.p1 },
  };
  const c = colors[kind];
  return (
    <div style={{ padding: '12px 14px' }}>
      <div style={{ fontSize: 11, color: B2.ink3, fontWeight: 600, letterSpacing: 0.04, textTransform: 'uppercase' }}>{label}</div>
      <div style={{ marginTop: 4, display: 'flex', alignItems: 'baseline', gap: 4 }}>
        <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em', color: c.fg }}>{value}</span>
        {unit && <span style={{ fontSize: 12, color: B2.ink3, fontWeight: 600 }}>{unit}</span>}
        {trend && <span style={{ marginLeft: 'auto', fontSize: 11, fontWeight: 700, color: trend.startsWith('▲') ? B2.mintDeep : B2.p1 }}>{trend}</span>}
      </div>
    </div>
  );
}

Object.assign(window, { B2, B2GContext, useB2G, BrandMark, B2Icon, Sidebar, TopBar, Pri, Panel, KPI });
