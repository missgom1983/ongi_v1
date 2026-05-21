// b2g-views.jsx — D01 Hero + D02 Priority + U02 Detail + others

// ─── D01 MAIN HUB DASHBOARD ★★ HERO ─────────────────────────────────────
function D01Dashboard() {
  const { nav, tweaks } = useB2G();
  return (
    <div style={{ padding: 24, background: B2.bg, height: '100%', overflow: 'auto' }}>
      {/* Hero strip */}
      <div style={{
        background: 'linear-gradient(135deg, #1F3551 0%, #2C4A6B 100%)',
        color: 'white', borderRadius: 16, padding: '22px 28px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        boxShadow: '0 10px 30px rgba(31,53,81,0.18)', marginBottom: 18,
      }}>
        <div>
          <div style={{ fontSize: 11, opacity: 0.7, fontWeight: 700, letterSpacing: 0.08, textTransform: 'uppercase' }}>오늘의 인사이트 · 5분 룰</div>
          <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em', marginTop: 6 }}>
            <span style={{ color: '#FF8B7C' }}>P1 긴급 3명</span> · <span style={{ color: '#F1B26E' }}>P2 당일 4명</span>
          </div>
          <div style={{ fontSize: 13, opacity: 0.85, marginTop: 6 }}>오전 중 P1 확인 완료 권장 · 평균 응답 2.3h (목표 &lt;24h)</div>
        </div>
        <div style={{ display: 'flex', gap: 28 }}>
          {[
            { l: '권역 대상자', v: '12', u: '명' },
            { l: '오늘 일정', v: '6', u: '건' },
            { l: '활동 지원사', v: '4', u: '/5' },
            { l: '기록 대기', v: '3', u: '건' },
          ].map(m => (
            <div key={m.l} style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 11, opacity: 0.7, fontWeight: 600, letterSpacing: 0.04, textTransform: 'uppercase' }}>{m.l}</div>
              <div style={{ marginTop: 4, display: 'flex', alignItems: 'baseline', justifyContent: 'flex-end', gap: 3 }}>
                <span style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.02em' }}>{m.v}</span>
                <span style={{ fontSize: 13, opacity: 0.7, fontWeight: 600 }}>{m.u}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main grid */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16, marginBottom: 16 }}>
        {/* Priority targets — large */}
        <Panel title="우선 확인 대상" count="8건 · 평균 응답 2.3h" accent={B2.p1}
          right={<button onClick={() => nav('d02')} style={{ fontSize: 12, color: B2.mintDeep, fontWeight: 700 }}>전체 보기 →</button>}>
          {[
            { id: '#34', n: '김순자', age: 82, p: 'P1', s: 87, signals: ['수면', '미음답'], desc: '기상 미답 · 미통화 5일', time: '2시간 전' },
            { id: '#12', n: '이숙자', age: 78, p: 'P1', s: 82, signals: ['활동', '식사'], desc: '약 누락 3일 + 활동량 ↓', time: '5시간 전' },
            { id: '#41', n: '박영자', age: 75, p: 'P1', s: 78, signals: ['정서'], desc: '정서 "외로움" 3회 답변', time: '어제' },
            { id: '#8', n: '송미자', age: 80, p: 'P2', s: 68, signals: ['디바이스'], desc: '디바이스 미수신 6시간', time: '6시간 전' },
            { id: '#27', n: '장복자', age: 73, p: 'P3', s: 55, signals: ['수면'], desc: '수면 패턴 변동', time: '어제' },
          ].map((r, i) => (
            <button key={r.id} onClick={() => nav('u02')} style={{
              width: '100%', display: 'grid', gridTemplateColumns: '50px 50px 1fr auto auto', gap: 12,
              padding: '14px 18px', alignItems: 'center', textAlign: 'left',
              borderBottom: i < 4 ? `1px solid ${B2.border2}` : 'none',
              background: 'white', transition: 'background 0.1s',
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = B2.panelHover}
            onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
            >
              <Pri level={r.p}/>
              <div style={{ width: 36, height: 36, borderRadius: '50%', background: 'linear-gradient(135deg,#F5E0D0,#E5B79A)', flexShrink: 0 }}/>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: B2.ink, display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontFamily: 'ui-monospace, monospace', color: B2.ink3, fontWeight: 600 }}>{r.id}</span>
                  {r.n} <span style={{ fontWeight: 500, color: B2.ink3 }}>· {r.age}세</span>
                </div>
                <div style={{ display: 'flex', gap: 5, alignItems: 'center', marginTop: 4 }}>
                  <span style={{ fontSize: 12, color: B2.ink2 }}>{r.desc}</span>
                  <span style={{ color: B2.ink5 }}>·</span>
                  <span style={{ fontSize: 11, color: B2.ink3 }}>{r.time}</span>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 3 }}>
                {r.signals.map(s => (
                  <span key={s} style={{ fontSize: 10, padding: '2px 7px', borderRadius: 999, background: B2.slate50, color: B2.slate, fontWeight: 600 }}>{s}</span>
                ))}
              </div>
              <div style={{ textAlign: 'right', minWidth: 50 }}>
                <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em', color: r.p === 'P1' ? B2.p1 : r.p === 'P2' ? B2.p2 : B2.ink2 }}>{r.s}</div>
                <div style={{ fontSize: 10, color: B2.ink4, marginTop: -2, fontWeight: 600 }}>점수</div>
              </div>
            </button>
          ))}
        </Panel>

        {/* Today's schedule */}
        <Panel title="오늘 일정" count="6건 · 1 완료" accent={B2.mint}>
          {[
            { t: '09:00', l: '관제 홈 검토', s: 'done', desc: 'D01 확인' },
            { t: '10:30', l: '방문 상담', s: 'live', desc: '#34 김순자', p: 'P1' },
            { t: '13:00', l: '전화 안내', s: 'next', desc: '#12 이숙자 · 약 점검', p: 'P2' },
            { t: '14:30', l: '방문 상담', s: 'next', desc: '#27 장복자', p: 'P3' },
            { t: '16:00', l: '기록 초안', s: 'next', desc: 'R01 3건 일괄' },
          ].map((s, i, arr) => (
            <div key={i} style={{
              display: 'flex', gap: 12, padding: '12px 16px',
              borderBottom: i < arr.length - 1 ? `1px solid ${B2.border2}` : 'none',
              background: s.s === 'live' ? B2.p2Bg : 'white',
              position: 'relative',
            }}>
              {s.s === 'live' && <span style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 3, background: B2.p2 }}/>}
              <div style={{ width: 50, textAlign: 'center', flexShrink: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: s.s === 'done' ? B2.ink4 : B2.ink, textDecoration: s.s === 'done' ? 'line-through' : 'none' }}>{s.t}</div>
                {s.s === 'live' && <div style={{ marginTop: 4, fontSize: 9, color: B2.p2, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 3, justifyContent: 'center' }}>● LIVE</div>}
                {s.s === 'done' && <div style={{ marginTop: 4, color: B2.mintDeep }}><B2Icon n="check" size={14} color={B2.mintDeep}/></div>}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ fontSize: 13, fontWeight: 700, color: s.s === 'done' ? B2.ink4 : B2.ink }}>{s.l}</span>
                  {s.p && <Pri level={s.p}/>}
                </div>
                <div style={{ fontSize: 11, color: B2.ink3, marginTop: 1 }}>{s.desc}</div>
              </div>
            </div>
          ))}
        </Panel>
      </div>

      {/* Bottom row */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
        {/* Staff status */}
        <Panel title="생활지원사" count="5명 · 4 활동" accent={B2.slate}>
          {[
            { n: '박영희', d: '담당 12', p: 67, c: 8, w: 12, risk: 1 },
            { n: '김민지', d: '담당 10', p: 40, c: 4, w: 10, risk: 2 },
            { n: '이수정', d: '담당 11', p: 0, c: 0, w: 0, off: true },
            { n: '정수진', d: '담당 9', p: 67, c: 6, w: 9, risk: 0 },
          ].map((s, i, arr) => (
            <div key={s.n} style={{
              padding: '12px 16px', borderBottom: i < arr.length - 1 ? `1px solid ${B2.border2}` : 'none',
              display: 'flex', gap: 10, alignItems: 'center',
            }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', background: s.off ? B2.ink5 : 'linear-gradient(135deg,#F4C7B0,#D9B88C)', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: 11, fontWeight: 700 }}>
                {s.off ? '🏖' : s.n[0]}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ fontSize: 13, fontWeight: 700 }}>{s.n}</span>
                  {s.risk > 0 && <span style={{ fontSize: 10, padding: '1px 6px', borderRadius: 999, background: B2.sand50, color: '#8B6F3D', fontWeight: 700 }}>★ {s.risk}</span>}
                  {s.off && <span style={{ fontSize: 10, padding: '1px 6px', borderRadius: 999, background: B2.bg, color: B2.ink3, fontWeight: 700 }}>휴무</span>}
                </div>
                <div style={{ fontSize: 11, color: B2.ink3, marginTop: 1 }}>{s.d} · {s.c}/{s.w} {s.off ? '' : `· ${s.p}%`}</div>
                {!s.off && (
                  <div style={{ height: 4, background: B2.bg, borderRadius: 2, marginTop: 4, overflow: 'hidden' }}>
                    <div style={{ width: `${s.p}%`, height: '100%', background: s.p > 60 ? B2.mint : s.p > 30 ? B2.p2 : B2.p1 }}/>
                  </div>
                )}
              </div>
            </div>
          ))}
        </Panel>

        {/* Drafts */}
        <Panel title="기록 초안 대기" count="3건 · AI 자동 생성" accent={B2.indigo}
          right={<button onClick={() => nav('r01')} style={{ fontSize: 12, color: B2.mintDeep, fontWeight: 700 }}>모두 보기 →</button>}>
          {[
            { id: '#34', n: '김순자', t: '안부확인 기록', dur: '32분 통화', wait: '5분 전' },
            { id: '#12', n: '이숙자', t: '상담일지 초안', dur: '20분 방문', wait: '1시간 전' },
            { id: '#8', n: '송미자', t: '안부확인 기록', dur: '15분 통화', wait: '2시간 전' },
          ].map((r, i, arr) => (
            <button key={r.id} onClick={() => nav('r01')} style={{
              width: '100%', textAlign: 'left', padding: '12px 16px',
              borderBottom: i < arr.length - 1 ? `1px solid ${B2.border2}` : 'none',
              background: 'white', display: 'flex', gap: 10, alignItems: 'center',
            }}
            onMouseEnter={(e) => e.currentTarget.style.background = B2.panelHover}
            onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
            >
              <div style={{ width: 34, height: 34, borderRadius: 8, background: B2.mint50, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <B2Icon n="sparkle" size={16} color={B2.mintDeep}/>
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 700 }}>{r.t}</div>
                <div style={{ fontSize: 11, color: B2.ink3, marginTop: 1 }}>
                  <span style={{ fontFamily: 'ui-monospace, monospace' }}>{r.id}</span> {r.n} · {r.dur}
                </div>
              </div>
              <span style={{ fontSize: 10, color: B2.ink4, fontWeight: 600 }}>{r.wait}</span>
            </button>
          ))}
          <div style={{ padding: '10px 16px', background: B2.mint50, fontSize: 11, color: B2.mintDeep, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
            <B2Icon n="sparkle" size={12} color={B2.mintDeep}/>
            검토 30초 · 행복e음 양식 자동 변환
          </div>
        </Panel>

        {/* System shortcuts */}
        <Panel title="시스템 바로가기" count="4 SSO 정상" accent={B2.mint}
          right={<button onClick={() => nav('i01')} style={{ fontSize: 12, color: B2.mintDeep, fontWeight: 700 }}>상세 →</button>}>
          {[
            { n: '노인맞춤돌봄', sub: '보건복지부 공식', status: '동기화 5분 전', primary: true },
            { n: '행복e음', sub: '사회보장정보', status: '정상' },
            { n: '복지로', sub: '복지서비스 신청', status: '정상' },
            { n: '응급안전안심', sub: '24h 응급 대응', status: '정상' },
          ].map((s, i, arr) => (
            <div key={s.n} style={{
              padding: '12px 16px', borderBottom: i < arr.length - 1 ? `1px solid ${B2.border2}` : 'none',
              display: 'flex', gap: 10, alignItems: 'center',
            }}>
              <span style={{ width: 8, height: 8, background: B2.mint, borderRadius: '50%', flexShrink: 0 }}/>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ fontSize: 13, fontWeight: 700 }}>{s.n}</span>
                  {s.primary && <span style={{ fontSize: 9, padding: '1px 5px', borderRadius: 4, background: B2.mintDeep, color: 'white', fontWeight: 700 }}>PRIMARY</span>}
                </div>
                <div style={{ fontSize: 11, color: B2.ink3, marginTop: 1 }}>{s.sub}</div>
              </div>
              <button style={{ width: 28, height: 28, borderRadius: 8, background: B2.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <B2Icon n="link" size={14} color={B2.ink2}/>
              </button>
            </div>
          ))}
        </Panel>
      </div>

      {/* Footer KPI strip */}
      <div style={{ marginTop: 16, background: 'white', borderRadius: 14, border: `1px solid ${B2.border}`, display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)' }}>
        {[
          { l: '위험 감지', v: '2.3', u: 'h', t: '▲ 시장 평균 24h+', k: 'good' },
          { l: '응답률', v: '82', u: '%', t: '주간 (목표 80+)', k: 'good' },
          { l: '민원 감소', v: '▼40', u: '%', t: '지난 분기 대비', k: 'good' },
          { l: '기록 작성', v: '30', u: '초', t: '기존 30분 (60배 단축)', k: 'good' },
          { l: '이중 입력', v: '0', u: '회', t: 'SSO 자동 연계', k: 'good' },
        ].map((k, i, arr) => (
          <div key={k.l} style={{ padding: '14px 18px', borderRight: i < arr.length - 1 ? `1px solid ${B2.border2}` : 'none' }}>
            <div style={{ fontSize: 10, color: B2.ink3, fontWeight: 700, letterSpacing: 0.06, textTransform: 'uppercase' }}>{k.l}</div>
            <div style={{ marginTop: 4, display: 'flex', alignItems: 'baseline', gap: 3 }}>
              <span style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em', color: B2.mintDeep }}>{k.v}</span>
              <span style={{ fontSize: 12, color: B2.ink3, fontWeight: 600 }}>{k.u}</span>
            </div>
            <div style={{ fontSize: 10, color: B2.ink4, marginTop: 2 }}>{k.t}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── D02 PRIORITY (P1-P4 자동 분류) ───────────────────────────────────────
function D02Priority() {
  const { nav } = useB2G();
  const [filter, setFilter] = React.useState('all');
  const rows = [
    { id: '#34', n: '김순자', age: 82, p: 'P1', s: 87, signals: ['수면', '미음답'], desc: '기상 미답 · 미통화 5일', time: '2시간 전' },
    { id: '#12', n: '이숙자', age: 78, p: 'P1', s: 82, signals: ['활동', '식사'], desc: '약 누락 3일 + 활동량 ↓', time: '5시간 전' },
    { id: '#41', n: '박영자', age: 75, p: 'P1', s: 78, signals: ['정서'], desc: '정서 "외로움" 3회 답변', time: '어제' },
    { id: '#8', n: '송미자', age: 80, p: 'P2', s: 68, signals: ['디바이스'], desc: '디바이스 미수신 6시간', time: '6시간 전' },
    { id: '#22', n: '이금자', age: 76, p: 'P2', s: 65, signals: ['대화량'], desc: '가족 통화 0회/주', time: '오늘' },
    { id: '#15', n: '박순희', age: 79, p: 'P2', s: 62, signals: ['활동'], desc: '걸음 수 평균 70%', time: '오늘' },
    { id: '#9', n: '윤정자', age: 81, p: 'P2', s: 60, signals: ['수면'], desc: '야간 깊은 잠 감소', time: '어제' },
    { id: '#27', n: '장복자', age: 73, p: 'P3', s: 55, signals: ['수면'], desc: '수면 패턴 변동', time: '어제' },
    { id: '#38', n: '최정자', age: 72, p: 'P3', s: 48, signals: ['정서'], desc: '루틴 응답 1회 미답', time: '3일 전' },
    { id: '#19', n: '김영순', age: 77, p: 'P4', s: 32, signals: [], desc: '정상 추세', time: '오늘' },
  ];
  const filtered = filter === 'all' ? rows : rows.filter(r => r.p === filter);
  const counts = { P1: rows.filter(r => r.p === 'P1').length, P2: rows.filter(r => r.p === 'P2').length, P3: rows.filter(r => r.p === 'P3').length, P4: rows.filter(r => r.p === 'P4').length };
  return (
    <div style={{ padding: 24, background: B2.bg, height: '100%', overflow: 'auto' }}>
      {/* formula */}
      <div style={{
        background: 'linear-gradient(135deg, #2C4A6B 0%, #1F3551 100%)', color: 'white',
        borderRadius: 14, padding: 18, marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div>
          <div style={{ fontSize: 11, opacity: 0.7, fontWeight: 700, letterSpacing: 0.06, textTransform: 'uppercase' }}>우선순위 산정 공식 · 코파운더 v2 채택</div>
          <div style={{ fontSize: 15, fontWeight: 700, marginTop: 6, fontFamily: 'ui-monospace, "SF Mono", monospace' }}>
            위험도 = 신호강도 × 누적시간 × 미확인시간 × 대상자위험도 × 가중치
          </div>
          <div style={{ fontSize: 12, opacity: 0.85, marginTop: 6 }}>
            80+ <b style={{ color: '#FF8B7C' }}>긴급확인</b> · 60-79 <b style={{ color: '#F1B26E' }}>당일확인</b> · 40-59 <b style={{ color: '#9DB5D2' }}>상담권장</b> · &lt;40 <b style={{ color: '#86CFB4' }}>모니터링</b>
          </div>
        </div>
        <button style={{ padding: '8px 14px', background: 'rgba(255,255,255,0.12)', borderRadius: 999, color: 'white', fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
          <B2Icon n="refresh" size={14} color="white"/> 신호 재계산
        </button>
      </div>

      {/* filter chips */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
        {[
          { id: 'all', l: '전체', c: rows.length, k: null },
          { id: 'P1', l: '긴급', c: counts.P1, k: 'p1' },
          { id: 'P2', l: '당일', c: counts.P2, k: 'p2' },
          { id: 'P3', l: '예정', c: counts.P3, k: 'p3' },
          { id: 'P4', l: '일반', c: counts.P4, k: 'p4' },
        ].map(f => {
          const active = filter === f.id;
          const colors = { p1: B2.p1, p2: B2.p2, p3: B2.p3, p4: B2.p4 };
          return (
            <button key={f.id} onClick={() => setFilter(f.id)} style={{
              padding: '8px 14px', borderRadius: 999, fontSize: 12, fontWeight: 700,
              background: active ? (f.k ? colors[f.k] : B2.ink) : 'white',
              color: active ? 'white' : B2.ink2,
              boxShadow: active ? 'none' : `inset 0 0 0 1px ${B2.border}`,
              display: 'flex', alignItems: 'center', gap: 8,
            }}>
              {f.id !== 'all' && <span style={{ width: 8, height: 8, borderRadius: 2, background: f.k ? colors[f.k] : 'transparent', opacity: active ? 1 : 0.7 }}/>}
              {f.l} <span style={{ opacity: active ? 0.7 : 0.5 }}>{f.c}</span>
            </button>
          );
        })}
      </div>

      {/* Table */}
      <div style={{ background: 'white', borderRadius: 14, border: `1px solid ${B2.border}`, overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '60px 60px 1fr 1.4fr 120px 70px 200px', padding: '12px 18px', fontSize: 10, fontWeight: 700, color: B2.ink3, letterSpacing: 0.06, textTransform: 'uppercase', borderBottom: `1px solid ${B2.border}` }}>
          <span>등급</span><span>ID</span><span>대상자</span><span>신호 · 사유</span><span>발생 시점</span><span style={{ textAlign: 'right' }}>점수</span><span style={{ textAlign: 'right' }}>조치</span>
        </div>
        {filtered.map((r, i) => (
          <div key={r.id} style={{
            display: 'grid', gridTemplateColumns: '60px 60px 1fr 1.4fr 120px 70px 200px',
            padding: '14px 18px', alignItems: 'center', gap: 6,
            borderBottom: i < filtered.length - 1 ? `1px solid ${B2.border2}` : 'none',
            background: r.p === 'P1' ? 'rgba(192,57,43,0.04)' : 'white',
            position: 'relative',
          }}>
            {r.p === 'P1' && <span style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 3, background: B2.p1 }}/>}
            <Pri level={r.p}/>
            <span style={{ fontSize: 12, fontFamily: 'ui-monospace, monospace', color: B2.ink3, fontWeight: 600 }}>{r.id}</span>
            <button onClick={() => nav('u02')} style={{ textAlign: 'left' }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: B2.ink }}>{r.n} <span style={{ fontWeight: 500, color: B2.ink3 }}>· {r.age}세</span></div>
            </button>
            <div>
              <div style={{ display: 'flex', gap: 4, marginBottom: 3 }}>
                {r.signals.map(s => <span key={s} style={{ fontSize: 10, padding: '2px 7px', borderRadius: 999, background: B2.slate50, color: B2.slate, fontWeight: 600 }}>{s}</span>)}
                {r.signals.length === 0 && <span style={{ fontSize: 10, color: B2.ink4 }}>—</span>}
              </div>
              <div style={{ fontSize: 12, color: B2.ink2 }}>{r.desc}</div>
            </div>
            <span style={{ fontSize: 12, color: B2.ink3 }}>{r.time}</span>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 20, fontWeight: 700, letterSpacing: '-0.02em', color: r.p === 'P1' ? B2.p1 : r.p === 'P2' ? B2.p2 : B2.ink2 }}>{r.s}</div>
            </div>
            <div style={{ display: 'flex', gap: 6, justifyContent: 'flex-end' }}>
              <button title="즉시 전화" style={{ width: 32, height: 32, borderRadius: 8, background: r.p === 'P1' ? B2.p1 : B2.bg, color: r.p === 'P1' ? 'white' : B2.ink2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <B2Icon n="phone" size={14} color={r.p === 'P1' ? 'white' : B2.ink2}/>
              </button>
              <button title="방문 일정" style={{ width: 32, height: 32, borderRadius: 8, background: B2.bg, color: B2.ink2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <B2Icon n="cal" size={14} color={B2.ink2}/>
              </button>
              <button title="외부 연계" style={{ width: 32, height: 32, borderRadius: 8, background: B2.bg, color: B2.ink2, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <B2Icon n="link" size={14} color={B2.ink2}/>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── U02 USER DETAIL (7 signals + 30-day trend) ─────────────────────────
function U02Detail() {
  const { nav } = useB2G();
  const signals = [
    { i: 'sleep', l: '수면', val: '미답', kind: 'p1', detail: '5일 누적' },
    { i: 'walk', l: '활동', val: '↓ 80%', kind: 'p2', detail: '걸음 평균 1.5k' },
    { i: 'food', l: '식사응답', val: '1/3', kind: 'p2', detail: '응답률 33%' },
    { i: 'mute', l: '미음답', val: '5일', kind: 'p1', detail: '연속 미답' },
    { i: 'chat', l: '대화량', val: '0회/주', kind: 'p2', detail: '가족 통화 없음' },
    { i: 'sad', l: '정서', val: '외로움 ×3', kind: 'p1', detail: '자기 보고' },
    { i: 'device', l: '디바이스', val: '정상', kind: 'good', detail: '연결 ✓' },
  ];
  // Generate 30-day trend
  const trend = Array.from({ length: 30 }, (_, i) => {
    let v;
    if (i < 18) v = 30 + Math.sin(i * 0.5) * 10;
    else if (i < 24) v = 45 + (i - 18) * 5;
    else v = 75 + (i - 24) * 2;
    return Math.max(20, Math.min(95, v));
  });

  return (
    <div style={{ padding: 24, background: B2.bg, height: '100%', overflow: 'auto' }}>
      {/* hero */}
      <div style={{ background: 'white', borderRadius: 14, border: `1px solid ${B2.border}`, padding: '20px 24px', marginBottom: 16, display: 'flex', alignItems: 'center', gap: 20 }}>
        <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'linear-gradient(135deg,#F5E0D0,#E5B79A,#B07658)', flexShrink: 0 }}/>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Pri level="P1"/>
            <span style={{ fontSize: 11, color: B2.p1, fontWeight: 700, letterSpacing: 0.06, textTransform: 'uppercase' }}>긴급확인 · 즉시 전화 권장</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginTop: 4 }}>
            <span style={{ fontSize: 13, color: B2.ink3, fontWeight: 600, fontFamily: 'ui-monospace, monospace' }}>#34</span>
            <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em' }}>김순자</span>
            <span style={{ fontSize: 15, color: B2.ink3 }}>· 82세</span>
          </div>
          <div style={{ fontSize: 13, color: B2.ink3, marginTop: 4 }}>역삼1동 · 독거 · 보호자 3명 · 3일 연속 미답</div>
        </div>
        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: 11, color: B2.ink3, fontWeight: 700, letterSpacing: 0.06, textTransform: 'uppercase' }}>위험도</div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, marginTop: 2, justifyContent: 'flex-end' }}>
            <span style={{ fontSize: 48, fontWeight: 700, letterSpacing: '-0.03em', color: B2.p1, lineHeight: 1 }}>87</span>
            <span style={{ fontSize: 14, color: B2.ink3, fontWeight: 600 }}>/100</span>
          </div>
          <div style={{ fontSize: 11, color: B2.p1, fontWeight: 700, marginTop: 4 }}>▲ +12 (3일)</div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 1fr', gap: 16 }}>
        {/* Signals */}
        <Panel title="입력 신호 · 7종 · 30일" accent={B2.slate}>
          <div style={{ padding: 16, display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
            {signals.map(s => {
              const colors = {
                p1: { bg: B2.p1Bg, fg: B2.p1, border: B2.p1 },
                p2: { bg: B2.p2Bg, fg: B2.p2, border: B2.p2 },
                good: { bg: B2.mint50, fg: B2.mintDeep, border: B2.mint },
              };
              const c = colors[s.kind] || colors.good;
              return (
                <div key={s.l} style={{
                  padding: 12, borderRadius: 10, background: c.bg,
                  borderLeft: `3px solid ${c.border}`,
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <B2Icon n={s.i} size={14} color={c.fg}/>
                    <span style={{ fontSize: 11, fontWeight: 700, color: c.fg, letterSpacing: 0.04 }}>{s.l}</span>
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 700, marginTop: 5, color: c.fg }}>{s.val}</div>
                  <div style={{ fontSize: 10, color: B2.ink3, marginTop: 2 }}>{s.detail}</div>
                </div>
              );
            })}
            {/* 8th slot — risk trend */}
            <div style={{ padding: 12, borderRadius: 10, background: B2.slate50, borderLeft: `3px solid ${B2.slate}`, gridColumn: 'span 1' }}>
              <div style={{ fontSize: 10, color: B2.slate, fontWeight: 700, letterSpacing: 0.04, textTransform: 'uppercase' }}>최근 미확인</div>
              <div style={{ fontSize: 18, fontWeight: 700, marginTop: 5, color: B2.slate }}>2.3<span style={{ fontSize: 12, fontWeight: 600 }}>h</span></div>
              <div style={{ fontSize: 10, color: B2.ink3, marginTop: 2 }}>응답 대기 중</div>
            </div>
          </div>

          {/* 30-day trend chart */}
          <div style={{ padding: '0 16px 16px' }}>
            <div style={{ fontSize: 11, color: B2.ink3, fontWeight: 700, letterSpacing: 0.06, textTransform: 'uppercase', marginBottom: 8 }}>30일 위험도 추세 · ↑ 상승</div>
            <div style={{ height: 120, position: 'relative', background: B2.bg, borderRadius: 8, padding: '8px 10px' }}>
              {/* threshold lines */}
              {[{ y: 20, v: 80, c: B2.p1, l: 'P1 80' }, { y: 50, v: 60, c: B2.p2, l: 'P2 60' }, { y: 80, v: 40, c: B2.p3, l: 'P3 40' }].map(t => (
                <div key={t.y} style={{ position: 'absolute', left: 10, right: 10, top: t.y, height: 1, background: t.c, opacity: 0.2 }}>
                  <span style={{ position: 'absolute', right: 0, top: -8, fontSize: 9, color: t.c, fontWeight: 700, background: B2.bg, padding: '0 4px' }}>{t.l}</span>
                </div>
              ))}
              {/* line chart */}
              <svg style={{ position: 'absolute', inset: 8 }} viewBox="0 0 300 100" preserveAspectRatio="none">
                <path d={`M${trend.map((v, i) => `${(i / 29) * 300},${100 - v}`).join(' L')}`} stroke={B2.slate} strokeWidth="2" fill="none"/>
                <path d={`M${trend.map((v, i) => `${(i / 29) * 300},${100 - v}`).join(' L')} L 300,100 L 0,100 Z`} fill={B2.slate} opacity="0.08"/>
                {trend.map((v, i) => i >= 24 && <circle key={i} cx={(i / 29) * 300} cy={100 - v} r="3" fill={B2.p1}/>)}
              </svg>
              <div style={{ position: 'absolute', right: 50, top: 6, fontSize: 11, fontWeight: 700, color: B2.p1 }}>↑ 87</div>
            </div>
          </div>
        </Panel>

        {/* Right column: Contacts + Actions */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {/* contacts */}
          <Panel title="보호자 연락망" count="3명 · 마지막 통화 5일 전">
            {[
              { ico: '👩', who: '장원영', rel: '큰딸', phone: '010-XXXX-1234', last: '5일 전' },
              { ico: '🧓', who: '김민호', rel: '아들', phone: '010-XXXX-5678', last: '10일 전' },
              { ico: '👨', who: '이대성', rel: '사위', phone: '010-XXXX-9012', last: '20일 전' },
            ].map((c, i, arr) => (
              <div key={i} style={{ padding: '12px 16px', borderBottom: i < arr.length - 1 ? `1px solid ${B2.border2}` : 'none', display: 'flex', alignItems: 'center', gap: 10 }}>
                <span style={{ fontSize: 24 }}>{c.ico}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>{c.who} <span style={{ fontWeight: 500, color: B2.ink3 }}>({c.rel})</span></div>
                  <div style={{ fontSize: 11, color: B2.ink3, fontFamily: 'ui-monospace, monospace' }}>{c.phone}</div>
                </div>
                <span style={{ fontSize: 11, color: B2.ink4 }}>{c.last}</span>
                <button style={{ width: 32, height: 32, borderRadius: 8, background: B2.mint, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <B2Icon n="phone" size={14} color="white"/>
                </button>
              </div>
            ))}
          </Panel>

          {/* Actions */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <button style={{ background: B2.p1, color: 'white', padding: '14px 16px', borderRadius: 12, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4, boxShadow: '0 6px 14px rgba(192,57,43,0.2)' }}>
              <B2Icon n="phone" size={20} color="white"/>
              <span style={{ fontSize: 13, fontWeight: 700 }}>즉시 안부전화</span>
            </button>
            <button style={{ background: 'white', color: B2.ink, padding: '14px 16px', borderRadius: 12, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4, border: `1px solid ${B2.border}` }}>
              <B2Icon n="cal" size={20} color={B2.ink2}/>
              <span style={{ fontSize: 13, fontWeight: 700 }}>방문 일정</span>
            </button>
            <button onClick={() => nav('r01')} style={{ background: B2.mintDeep, color: 'white', padding: '14px 16px', borderRadius: 12, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4, boxShadow: '0 6px 14px rgba(46,125,104,0.2)' }}>
              <B2Icon n="sparkle" size={20} color="white"/>
              <span style={{ fontSize: 13, fontWeight: 700 }}>기록 초안 생성</span>
            </button>
            <button onClick={() => nav('i01')} style={{ background: 'white', color: B2.ink, padding: '14px 16px', borderRadius: 12, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', gap: 4, border: `1px solid ${B2.border}` }}>
              <B2Icon n="link" size={20} color={B2.ink2}/>
              <span style={{ fontSize: 13, fontWeight: 700 }}>응급안심 연계</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { D01Dashboard, D02Priority, U02Detail });
