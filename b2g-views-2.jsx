// b2g-views-2.jsx — S01 Schedule, F02 Kanban, R01 Record, T01 Report, I01 SSO, U01 List

// ─── U01 USER LIST ──────────────────────────────────────────────────────
function U01List() {
  const { nav } = useB2G();
  const [filter, setFilter] = React.useState('all');
  const users = [
    { id: '#34', n: '김순자', age: 82, addr: '역삼1동', device: '🟢', activity: '2시간 전', score: 87, p: 'P1' },
    { id: '#12', n: '이숙자', age: 78, addr: '역삼1동', device: '🟢', activity: '5시간 전', score: 82, p: 'P1' },
    { id: '#41', n: '박영자', age: 75, addr: '역삼2동', device: '🟢', activity: '어제', score: 78, p: 'P1' },
    { id: '#8', n: '송미자', age: 80, addr: '역삼2동', device: '🟡', activity: '어제', score: 68, p: 'P2' },
    { id: '#22', n: '이금자', age: 76, addr: '역삼1동', device: '🟢', activity: '오늘', score: 65, p: 'P2' },
    { id: '#15', n: '박순희', age: 79, addr: '역삼1동', device: '🟢', activity: '오늘', score: 62, p: 'P2' },
    { id: '#9', n: '윤정자', age: 81, addr: '역삼2동', device: '🟢', activity: '어제', score: 60, p: 'P2' },
    { id: '#27', n: '장복자', age: 73, addr: '역삼1동', device: '🟢', activity: '3일 전', score: 55, p: 'P3' },
    { id: '#38', n: '최정자', age: 72, addr: '역삼2동', device: '🟢', activity: '오늘', score: 48, p: 'P3' },
    { id: '#19', n: '김영순', age: 77, addr: '역삼1동', device: '🟢', activity: '오늘', score: 32, p: 'P4' },
    { id: '#5', n: '서명자', age: 74, addr: '역삼2동', device: '🟢', activity: '오늘', score: 28, p: 'P4' },
    { id: '#11', n: '백순영', age: 78, addr: '역삼1동', device: '🟢', activity: '오늘', score: 22, p: 'P4' },
  ];
  const filtered = filter === 'all' ? users : users.filter(u => u.p === filter);
  return (
    <div style={{ padding: 24, background: B2.bg, height: '100%', overflow: 'auto' }}>
      {/* Search + filters */}
      <div style={{ display: 'flex', gap: 12, marginBottom: 14 }}>
        <div style={{ flex: 1, background: 'white', borderRadius: 10, padding: '10px 14px', display: 'flex', alignItems: 'center', gap: 10, border: `1px solid ${B2.border}` }}>
          <B2Icon n="search" size={16} color={B2.ink3}/>
          <input placeholder="이름 · ID · 주소 검색" style={{ flex: 1, border: 0, outline: 'none', fontSize: 13, background: 'transparent' }}/>
        </div>
        <button style={{ padding: '10px 16px', background: B2.mintDeep, color: 'white', borderRadius: 10, fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
          <B2Icon n="plus" size={14} color="white"/> 대상자 추가
        </button>
      </div>
      <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
        {[{ id: 'all', l: '전체 12' }, { id: 'P1', l: 'P1 3' }, { id: 'P2', l: 'P2 4' }, { id: 'P3', l: 'P3 2' }, { id: 'P4', l: 'P4 3' }].map(f => (
          <button key={f.id} onClick={() => setFilter(f.id)} style={{
            padding: '6px 12px', borderRadius: 999, fontSize: 12, fontWeight: 700,
            background: filter === f.id ? B2.ink : 'white', color: filter === f.id ? 'white' : B2.ink2,
            boxShadow: filter === f.id ? 'none' : `inset 0 0 0 1px ${B2.border}`,
          }}>{f.l}</button>
        ))}
        <div style={{ flex: 1 }}/>
        <button style={{ padding: '6px 12px', borderRadius: 999, fontSize: 12, fontWeight: 700, color: B2.ink2, background: 'white', boxShadow: `inset 0 0 0 1px ${B2.border}` }}>
          정렬: 위험도 점수 ↓
        </button>
      </div>

      <div style={{ background: 'white', borderRadius: 14, border: `1px solid ${B2.border}`, overflow: 'hidden' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '60px 60px 1fr 100px 100px 100px 70px 60px', padding: '12px 18px', fontSize: 10, fontWeight: 700, color: B2.ink3, letterSpacing: 0.06, textTransform: 'uppercase', borderBottom: `1px solid ${B2.border}` }}>
          <span>ID</span><span>등급</span><span>이름 · 나이</span><span>주소</span><span>디바이스</span><span>최근 활동</span><span style={{ textAlign: 'right' }}>점수</span><span></span>
        </div>
        {filtered.map((u, i) => (
          <button key={u.id} onClick={() => nav('u02')} style={{
            width: '100%', textAlign: 'left',
            display: 'grid', gridTemplateColumns: '60px 60px 1fr 100px 100px 100px 70px 60px',
            padding: '12px 18px', alignItems: 'center', gap: 6,
            borderBottom: i < filtered.length - 1 ? `1px solid ${B2.border2}` : 'none',
            background: 'white',
          }}
          onMouseEnter={(e) => e.currentTarget.style.background = B2.panelHover}
          onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
          >
            <span style={{ fontSize: 12, fontFamily: 'ui-monospace, monospace', color: B2.ink3, fontWeight: 600 }}>{u.id}</span>
            <Pri level={u.p}/>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <div style={{ width: 30, height: 30, borderRadius: '50%', background: 'linear-gradient(135deg,#F5E0D0,#E5B79A)', flexShrink: 0 }}/>
              <span style={{ fontSize: 13, fontWeight: 700 }}>{u.n} <span style={{ fontWeight: 500, color: B2.ink3 }}>· {u.age}세</span></span>
            </div>
            <span style={{ fontSize: 12, color: B2.ink2 }}>{u.addr}</span>
            <span style={{ fontSize: 12 }}>{u.device} <span style={{ color: B2.ink3 }}>{u.device === '🟢' ? '정상' : '미수신'}</span></span>
            <span style={{ fontSize: 12, color: B2.ink3 }}>{u.activity}</span>
            <span style={{ fontSize: 16, fontWeight: 700, textAlign: 'right', color: u.p === 'P1' ? B2.p1 : u.p === 'P2' ? B2.p2 : B2.ink2 }}>{u.score}</span>
            <span style={{ textAlign: 'right' }}><B2Icon n="chevR" size={14} color={B2.ink4}/></span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── S01 SCHEDULE ───────────────────────────────────────────────────────
function S01Schedule() {
  const items = [
    { t: '09:00', l: '관제 홈 검토', s: 'done', desc: 'D01 확인 완료', dur: '5분' },
    { t: '10:30', l: '방문 상담', s: 'live', desc: '#34 김순자 · 역삼1동', p: 'P1', dur: '32분' },
    { t: '13:00', l: '전화 안내', s: 'next', desc: '#12 이숙자 · 약 점검', p: 'P2' },
    { t: '14:30', l: '방문 상담', s: 'next', desc: '#27 장복자 · 정기', p: 'P3' },
    { t: '16:00', l: '기록 초안 검토', s: 'next', desc: 'R01 3건 일괄' },
    { t: '17:30', l: '주간 보고', s: 'next', desc: '구청 T01 PDF 발송' },
  ];
  return (
    <div style={{ padding: 24, background: B2.bg, height: '100%', overflow: 'auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
        <Panel title="오늘 일정 · 5/20 화요일" count="6건 (완료 1 · 진행 1 · 예정 4)" accent={B2.mintDeep}
          right={<button style={{ padding: '6px 12px', background: B2.mintDeep, color: 'white', borderRadius: 8, fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}><B2Icon n="plus" size={12} color="white"/> 추가</button>}>
          <div style={{ padding: '14px 18px', borderBottom: `1px solid ${B2.border2}`, background: B2.mint50, display: 'flex', alignItems: 'center', gap: 14 }}>
            <div>
              <div style={{ fontSize: 11, color: B2.mintDeep, fontWeight: 700, letterSpacing: 0.06, textTransform: 'uppercase' }}>오늘 진행률</div>
              <div style={{ fontSize: 18, fontWeight: 700, marginTop: 2 }}>1/6 완료 · 17%</div>
            </div>
            <div style={{ flex: 1, height: 8, background: 'rgba(46,125,104,0.15)', borderRadius: 4, overflow: 'hidden' }}>
              <div style={{ width: '17%', height: '100%', background: B2.mintDeep }}/>
            </div>
            <span style={{ fontSize: 12, color: B2.ink3, fontWeight: 600 }}>평균 32분/건</span>
          </div>
          {items.map((s, i, arr) => (
            <div key={i} style={{
              display: 'grid', gridTemplateColumns: '80px 1fr 100px',
              padding: '16px 18px', borderBottom: i < arr.length - 1 ? `1px solid ${B2.border2}` : 'none',
              background: s.s === 'live' ? B2.p2Bg : 'white', position: 'relative',
              alignItems: 'center', gap: 12,
            }}>
              {s.s === 'live' && <span style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: 3, background: B2.p2 }}/>}
              <div>
                <div style={{ fontSize: 16, fontWeight: 700, color: s.s === 'done' ? B2.ink4 : B2.ink, textDecoration: s.s === 'done' ? 'line-through' : 'none', letterSpacing: '-0.01em' }}>{s.t}</div>
                {s.s === 'live' && <div style={{ marginTop: 3, display: 'inline-flex', alignItems: 'center', gap: 4, padding: '2px 7px', borderRadius: 999, background: B2.p2, color: 'white', fontSize: 9, fontWeight: 700 }}><span style={{ width: 5, height: 5, background: 'white', borderRadius: '50%' }}/> LIVE</div>}
                {s.s === 'done' && <div style={{ marginTop: 3, fontSize: 10, color: B2.mintDeep, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 3 }}><B2Icon n="check" size={12} color={B2.mintDeep}/> 완료</div>}
                {s.dur && s.s !== 'next' && <div style={{ fontSize: 10, color: B2.ink3, marginTop: 2 }}>{s.dur}</div>}
              </div>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: 14, fontWeight: 700, color: s.s === 'done' ? B2.ink4 : B2.ink }}>{s.l}</span>
                  {s.p && <Pri level={s.p}/>}
                </div>
                <div style={{ fontSize: 12, color: B2.ink3, marginTop: 2 }}>{s.desc}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                {s.s === 'live' && (
                  <button style={{ padding: '6px 14px', background: B2.mintDeep, color: 'white', borderRadius: 8, fontSize: 12, fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                    완료 <B2Icon n="check" size={12} color="white"/>
                  </button>
                )}
                {s.s === 'next' && (
                  <button style={{ padding: '6px 14px', background: 'white', color: B2.ink2, borderRadius: 8, fontSize: 12, fontWeight: 700, boxShadow: `inset 0 0 0 1px ${B2.border}` }}>
                    시작
                  </button>
                )}
              </div>
            </div>
          ))}
        </Panel>

        {/* Side panel: Workflow info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ background: 'white', borderRadius: 14, border: `1px solid ${B2.border}`, padding: 18 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 14 }}>
              <B2Icon n="sparkle" size={18} color={B2.mintDeep}/>
              <span style={{ fontSize: 13, fontWeight: 700 }}>1탭 시작-완료-기록 자동화</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { i: 1, l: '일정 카드 "시작" 클릭', d: 'LIVE 상태 + 타이머' },
                { i: 2, l: '"완료" → AI 기록 초안', d: 'R01 자동 생성' },
                { i: 3, l: '검토 30초 → 행복e음', d: '이중 입력 0회' },
              ].map(st => (
                <div key={st.i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                  <div style={{ width: 22, height: 22, borderRadius: '50%', background: B2.mint100, color: B2.mintDeep, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 700, flexShrink: 0 }}>{st.i}</div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700 }}>{st.l}</div>
                    <div style={{ fontSize: 11, color: B2.ink3, marginTop: 1 }}>{st.d}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <Panel title="LIVE 진행 중" accent={B2.p2}>
            <div style={{ padding: 18 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <div style={{ width: 12, height: 12, background: B2.p2, borderRadius: '50%', animation: 'pulse 1.5s infinite' }}/>
                <span style={{ fontSize: 11, color: B2.p2, fontWeight: 700, letterSpacing: 0.06, textTransform: 'uppercase' }}>방문 상담 진행 중</span>
              </div>
              <div style={{ fontSize: 17, fontWeight: 700, marginTop: 8 }}>#34 김순자</div>
              <div style={{ fontSize: 12, color: B2.ink3, marginTop: 2 }}>역삼1동 · 시작 10:30</div>
              <div style={{ marginTop: 14, padding: 12, background: B2.bg, borderRadius: 10 }}>
                <div style={{ fontSize: 11, color: B2.ink3, fontWeight: 700, letterSpacing: 0.06, textTransform: 'uppercase' }}>경과 시간</div>
                <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.02em', marginTop: 2, fontVariantNumeric: 'tabular-nums' }}>32:14</div>
              </div>
              <div style={{ marginTop: 14, padding: 12, background: B2.mint50, borderRadius: 10, fontSize: 12, color: B2.mintDeep, fontWeight: 600, display: 'flex', gap: 8 }}>
                <B2Icon n="sparkle" size={14} color={B2.mintDeep}/>
                완료 시 R01 기록 초안 자동 생성
              </div>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
}

// ─── F02 KANBAN ─────────────────────────────────────────────────────────
function F02Kanban() {
  const cols = [
    { id: 'queue', t: '미배정', count: 3, color: B2.ink3,
      cards: [
        { id: '#34', n: '김순자', p: 'P1', kind: '방문', time: '오늘 10:30', score: 87 },
        { id: '#12', n: '이숙자', p: 'P1', kind: '전화', time: '오늘 13:00', score: 82 },
        { id: '#41', n: '박영자', p: 'P2', kind: '방문', time: '오늘 14:30', score: 78 },
      ]},
    { id: 'progress', t: '진행 중', count: 4, color: B2.p2,
      cards: [
        { id: '#8', n: '송미자', p: 'P2', kind: '방문', assignee: '박영희', score: 68, eta: '진행 12분' },
        { id: '#27', n: '장복자', p: 'P3', kind: '전화', assignee: '김민지', score: 55, eta: '진행 8분' },
        { id: '#15', n: '박순희', p: 'P2', kind: '방문', assignee: '정수진', score: 62, eta: '진행 24분' },
        { id: '#22', n: '이금자', p: 'P2', kind: '전화', assignee: '박영희', score: 65, eta: '진행 4분' },
      ]},
    { id: 'done', t: '완료', count: 2, color: B2.mintDeep,
      cards: [
        { id: '#5', n: '서명자', p: 'P4', kind: '전화', assignee: '박영희', dur: '12분' },
        { id: '#22', n: '이금자', p: 'P3', kind: '방문', assignee: '정수진', dur: '32분' },
      ]},
  ];
  return (
    <div style={{ padding: 24, background: B2.bg, height: '100%', overflow: 'auto' }}>
      {/* AI tip banner */}
      <div style={{ background: 'linear-gradient(135deg, #EDF7F4, #FFFFFF)', borderRadius: 12, padding: 14, marginBottom: 16, display: 'flex', gap: 12, alignItems: 'center', border: `1px solid ${B2.mint200}` }}>
        <div style={{ width: 32, height: 32, borderRadius: '50%', background: B2.mintDeep, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <B2Icon n="sparkle" size={16} color="white"/>
        </div>
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 12, color: B2.mintDeep, fontWeight: 700, letterSpacing: 0.04, textTransform: 'uppercase' }}>AI 자동 배정 추천</div>
          <div style={{ fontSize: 13, marginTop: 2 }}><b>#34</b> → <b>박영희</b> (담당 5건 적음 · 위치 1km) · <b>#12</b> → <b>정수진</b> · <b>#41</b> → <b>김민지</b></div>
        </div>
        <button style={{ padding: '8px 14px', background: B2.mintDeep, color: 'white', borderRadius: 8, fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}>
          <B2Icon n="refresh" size={12} color="white"/> 한 번에 배정
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14 }}>
        {cols.map(col => (
          <div key={col.id} style={{ background: B2.bg2, borderRadius: 14, border: `1px solid ${B2.border}`, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '12px 16px', borderBottom: `1px solid ${B2.border2}`, display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ width: 8, height: 8, background: col.color, borderRadius: 2 }}/>
              <span style={{ fontSize: 13, fontWeight: 700 }}>{col.t}</span>
              <span style={{ fontSize: 11, color: B2.ink3, fontWeight: 600 }}>{col.count}</span>
              <div style={{ flex: 1 }}/>
              <button style={{ color: B2.ink4, padding: 4 }}><B2Icon n="plus" size={14} color={B2.ink4}/></button>
            </div>
            <div style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 8, flex: 1, minHeight: 400 }}>
              {col.cards.map((c, i) => (
                <div key={i} style={{
                  background: 'white', borderRadius: 10, padding: 12,
                  border: `1px solid ${B2.border}`, cursor: 'grab',
                  boxShadow: '0 1px 2px rgba(31,42,58,0.04)',
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                    <Pri level={c.p}/>
                    <span style={{ fontSize: 10, padding: '2px 7px', borderRadius: 999, background: B2.slate50, color: B2.slate, fontWeight: 600 }}>{c.kind}</span>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: B2.ink, display: 'flex', alignItems: 'baseline', gap: 6 }}>
                    <span style={{ fontFamily: 'ui-monospace, monospace', fontSize: 11, color: B2.ink3, fontWeight: 600 }}>{c.id}</span>
                    {c.n}
                  </div>
                  {c.score && (
                    <div style={{ marginTop: 8, height: 4, background: B2.bg, borderRadius: 2 }}>
                      <div style={{ width: `${c.score}%`, height: '100%', background: c.p === 'P1' ? B2.p1 : c.p === 'P2' ? B2.p2 : B2.p3, borderRadius: 2 }}/>
                    </div>
                  )}
                  <div style={{ marginTop: 8, fontSize: 11, color: B2.ink3, display: 'flex', alignItems: 'center', gap: 6 }}>
                    {c.assignee && <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <span style={{ width: 16, height: 16, borderRadius: '50%', background: 'linear-gradient(135deg,#F4C7B0,#D9B88C)', display: 'inline-block' }}/>
                      <b style={{ color: B2.ink2 }}>{c.assignee}</b>
                    </span>}
                    {c.time && <>📅 {c.time}</>}
                    {c.eta && <span style={{ color: B2.p2 }}>● {c.eta}</span>}
                    {c.dur && <span style={{ color: B2.mintDeep }}>✓ {c.dur}</span>}
                  </div>
                </div>
              ))}
              {col.cards.length === 0 && (
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', color: B2.ink4, fontSize: 12, padding: 24 }}>비어있음</div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── R01 RECORD DRAFT ───────────────────────────────────────────────────
function R01Record() {
  const { setToast } = useB2G();
  return (
    <div style={{ padding: 24, background: B2.bg, height: '100%', overflow: 'auto' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 16 }}>
        {/* Draft */}
        <div style={{ background: 'white', borderRadius: 14, border: `1px solid ${B2.border}`, overflow: 'hidden' }}>
          <div style={{ padding: '16px 22px', borderBottom: `1px solid ${B2.border2}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ fontSize: 11, color: B2.mintDeep, fontWeight: 700, letterSpacing: 0.06, textTransform: 'uppercase', display: 'flex', alignItems: 'center', gap: 6 }}>
                <B2Icon n="sparkle" size={14} color={B2.mintDeep}/> AI 자동 생성 · 32분 통화 기반
              </div>
              <div style={{ fontSize: 18, fontWeight: 700, marginTop: 4, letterSpacing: '-0.01em' }}>안부확인 기록 초안</div>
              <div style={{ fontSize: 12, color: B2.ink3, marginTop: 2 }}><span style={{ fontFamily: 'ui-monospace, monospace' }}>#34</span> 김순자 · 5/20 10:30~11:02 · 32분</div>
            </div>
            <span style={{ padding: '4px 10px', borderRadius: 999, background: B2.mint50, color: B2.mintDeep, fontSize: 11, fontWeight: 700 }}>검토 대기</span>
          </div>

          <div style={{ padding: 22 }}>
            {/* basic info */}
            <div style={{ fontSize: 11, color: B2.ink3, fontWeight: 700, letterSpacing: 0.06, textTransform: 'uppercase', marginBottom: 8 }}>기본 정보</div>
            <div style={{ background: B2.bg, borderRadius: 10, padding: '12px 14px', marginBottom: 16, fontSize: 13, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div><span style={{ color: B2.ink3 }}>대상자</span><br/><b>#34 김순자 (82세)</b></div>
              <div><span style={{ color: B2.ink3 }}>방문 시간</span><br/><b>5/20 10:30 (32분)</b></div>
            </div>

            {/* signal summary */}
            <div style={{ fontSize: 11, color: B2.ink3, fontWeight: 700, letterSpacing: 0.06, textTransform: 'uppercase', marginBottom: 8 }}>신호 요약 · AI 분석</div>
            <div style={{ background: B2.mint50, borderRadius: 10, padding: 14, marginBottom: 16, fontSize: 13, lineHeight: 1.55, color: B2.ink2, border: `1px solid ${B2.mint200}` }}>
              수면 미답 3일 누적 + 활동량 80% 감소 + 정서 "외로움" 답변 3회. 보호자 마지막 통화 5일 전. 식사 응답률 1/3.
            </div>

            {/* notes */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <span style={{ fontSize: 11, color: B2.ink3, fontWeight: 700, letterSpacing: 0.06, textTransform: 'uppercase' }}>관제자 메모</span>
              <button style={{ fontSize: 11, color: B2.mintDeep, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}><B2Icon n="edit" size={12} color={B2.mintDeep}/> 편집</button>
            </div>
            <div style={{ background: 'white', borderRadius: 10, padding: 14, marginBottom: 16, fontSize: 13, lineHeight: 1.55, color: B2.ink2, border: `1px solid ${B2.border}` }}>
              본인 "외로워서 그런다"고만 말씀. 가족 방문 필요. 손녀 사진 보여드리니 표정 좋아지심.
            </div>

            {/* next actions */}
            <div style={{ fontSize: 11, color: B2.ink3, fontWeight: 700, letterSpacing: 0.06, textTransform: 'uppercase', marginBottom: 8 }}>후속 조치 · 자동 추천</div>
            {[
              { c: true, l: '보호자 (큰딸 장원영) 직접 연락 권장' },
              { c: true, l: '주 2회 정서 케어 일정 추가' },
              { c: false, l: '복지로 정서지원 서비스 신청' },
            ].map((a, i) => (
              <div key={i} style={{ padding: '10px 12px', background: a.c ? B2.mint50 : B2.bg, borderRadius: 8, marginBottom: 6, display: 'flex', gap: 10, alignItems: 'center' }}>
                <div style={{ width: 18, height: 18, borderRadius: 4, background: a.c ? B2.mintDeep : 'transparent', border: a.c ? 'none' : `1.5px solid ${B2.ink5}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {a.c && <B2Icon n="check" size={12} color="white"/>}
                </div>
                <span style={{ fontSize: 12, color: a.c ? B2.mintDeep : B2.ink2, fontWeight: a.c ? 600 : 500 }}>{a.l}</span>
              </div>
            ))}
          </div>

          {/* action bar */}
          <div style={{ padding: '14px 22px', borderTop: `1px solid ${B2.border2}`, background: B2.bg, display: 'flex', gap: 10, alignItems: 'center' }}>
            <button style={{ padding: '10px 16px', background: 'white', color: B2.ink2, borderRadius: 8, fontSize: 13, fontWeight: 700, boxShadow: `inset 0 0 0 1px ${B2.border}` }}>
              ✎ 수정
            </button>
            <div style={{ flex: 1 }}/>
            <button onClick={() => setToast('💛 검토 완료 · 행복e음 등록됨')} style={{ padding: '10px 18px', background: B2.mintDeep, color: 'white', borderRadius: 8, fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
              <B2Icon n="check" size={14} color="white"/> 검토·서명
            </button>
            <button onClick={() => setToast('행복e음 등록 완료')} style={{ padding: '10px 16px', background: B2.slate, color: 'white', borderRadius: 8, fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
              <B2Icon n="link" size={14} color="white"/> 행복e음
            </button>
          </div>
        </div>

        {/* Side: queue + tips */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Panel title="대기 중 초안" count="3건 · 자동 생성">
            {[
              { id: '#12', n: '이숙자', t: '상담일지', wait: '1시간 전' },
              { id: '#8', n: '송미자', t: '안부확인', wait: '2시간 전' },
            ].map((r, i, arr) => (
              <div key={i} style={{ padding: '12px 16px', borderBottom: i < arr.length - 1 ? `1px solid ${B2.border2}` : 'none', display: 'flex', gap: 10, alignItems: 'center' }}>
                <div style={{ width: 32, height: 32, borderRadius: 8, background: B2.mint50, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <B2Icon n="sparkle" size={14} color={B2.mintDeep}/>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 700 }}>{r.t}</div>
                  <div style={{ fontSize: 11, color: B2.ink3 }}><span style={{ fontFamily: 'ui-monospace, monospace' }}>{r.id}</span> {r.n} · {r.wait}</div>
                </div>
                <B2Icon n="chevR" size={14} color={B2.ink4}/>
              </div>
            ))}
          </Panel>

          <div style={{ background: 'linear-gradient(135deg, #1F3551, #2C4A6B)', color: 'white', borderRadius: 14, padding: 20 }}>
            <div style={{ fontSize: 11, opacity: 0.7, fontWeight: 700, letterSpacing: 0.06, textTransform: 'uppercase', marginBottom: 8 }}>핵심 차별점</div>
            <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.2 }}>30초 검토 · <span style={{ color: '#86CFB4' }}>60배 단축</span></div>
            <div style={{ fontSize: 12, opacity: 0.85, marginTop: 8, lineHeight: 1.5 }}>
              기존 30분 수기 작성 → AI 자동 초안 + 행복e음 양식 변환. <b>이중 입력 0회.</b>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── I01 INTEGRATION SSO ★★ ─────────────────────────────────────────────
function I01Integration() {
  const systems = [
    { id: 'noinmotum', n: '노인맞춤돌봄시스템', sub: '보건복지부 공식 · PRIMARY', color: B2.mintDeep, status: 'green', last: '5분 전' },
    { id: 'happy', n: '행복e음', sub: '사회보장정보시스템', color: B2.slate, status: 'green', last: '12분 전' },
    { id: 'bokjiro', n: '복지로', sub: '복지서비스 신청·조회', color: B2.indigo, status: 'green', last: '40분 전' },
    { id: 'safety', n: '응급안전안심서비스', sub: '응급 상황 24h 대응', color: B2.p1, status: 'green', last: '1시간 전' },
  ];
  return (
    <div style={{ padding: 24, background: B2.bg, height: '100%', overflow: 'auto' }}>
      {/* hero */}
      <div style={{
        background: 'linear-gradient(135deg, #1F3551 0%, #2C4A6B 50%, #2E7D68 100%)',
        color: 'white', borderRadius: 14, padding: '24px 28px', marginBottom: 18,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      }}>
        <div>
          <div style={{ fontSize: 11, opacity: 0.7, fontWeight: 700, letterSpacing: 0.08, textTransform: 'uppercase' }}>★ 보조 OS 포지셔닝</div>
          <div style={{ fontSize: 22, fontWeight: 700, marginTop: 6, letterSpacing: '-0.02em' }}>
            노인맞춤돌봄 SSO · <span style={{ color: '#86CFB4' }}>한 번 로그인으로 4개 시스템</span>
          </div>
          <div style={{ fontSize: 13, opacity: 0.85, marginTop: 8, lineHeight: 1.5 }}>
            온기는 공식 시스템을 <b>대체하지 않습니다.</b> R01·R02 기록을 자동 등록하여 이중 입력 0회를 만듭니다.
          </div>
        </div>
        <div style={{ display: 'flex', gap: 28 }}>
          {[
            { l: '오늘 기록 자동 등록', v: '12', u: '건' },
            { l: '대상자 정보 갱신', v: '3', u: '건' },
            { l: '오류·확인', v: '0', u: '건' },
          ].map(m => (
            <div key={m.l} style={{ textAlign: 'right' }}>
              <div style={{ fontSize: 10, opacity: 0.65, fontWeight: 700, letterSpacing: 0.06, textTransform: 'uppercase' }}>{m.l}</div>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 4, justifyContent: 'flex-end', marginTop: 4 }}>
                <span style={{ fontSize: 30, fontWeight: 700, letterSpacing: '-0.02em' }}>{m.v}</span>
                <span style={{ fontSize: 13, opacity: 0.7, fontWeight: 600 }}>{m.u}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Systems list */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 16 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          {systems.map((s, i) => (
            <div key={s.id} style={{
              background: 'white', borderRadius: 14, border: `1px solid ${B2.border}`,
              padding: 20, display: 'flex', flexDirection: 'column', gap: 12,
              borderLeft: `3px solid ${s.color}`,
              gridColumn: i === 0 ? '1 / -1' : 'auto',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 44, height: 44, borderRadius: 11, background: s.color, color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <B2Icon n="link" size={22} color="white"/>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontSize: 15, fontWeight: 700, letterSpacing: '-0.01em' }}>{s.n}</span>
                    {i === 0 && <span style={{ fontSize: 9, padding: '2px 6px', borderRadius: 4, background: s.color, color: 'white', fontWeight: 700 }}>PRIMARY</span>}
                  </div>
                  <div style={{ fontSize: 12, color: B2.ink3, marginTop: 2 }}>{s.sub}</div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '4px 10px', borderRadius: 999, background: B2.mint50, color: B2.mintDeep, fontSize: 11, fontWeight: 700 }}>
                  <span style={{ width: 6, height: 6, background: B2.mint, borderRadius: '50%' }}/>
                  연동 정상
                </div>
              </div>

              {i === 0 && (
                <>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginTop: 6 }}>
                    {[
                      { ico: 'file', l: '기록 자동 등록', v: '12건' },
                      { ico: 'users', l: '대상자 정보 갱신', v: '3건' },
                      { ico: 'warn', l: '오류·확인 필요', v: '0건' },
                    ].map(m => (
                      <div key={m.l} style={{ padding: 12, background: B2.bg, borderRadius: 10 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <B2Icon n={m.ico} size={14} color={B2.ink3}/>
                          <span style={{ fontSize: 11, color: B2.ink3, fontWeight: 600 }}>{m.l}</span>
                        </div>
                        <div style={{ fontSize: 18, fontWeight: 700, marginTop: 4, letterSpacing: '-0.01em' }}>{m.v}</div>
                      </div>
                    ))}
                  </div>
                </>
              )}

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: i === 0 ? 6 : 0 }}>
                <span style={{ fontSize: 11, color: B2.ink3 }}>마지막 동기화 {s.last}</span>
                <button style={{ padding: '6px 12px', background: s.color, color: 'white', borderRadius: 8, fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}>
                  <B2Icon n="link" size={12} color="white"/> SSO 이동
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* sync timeline */}
        <Panel title="오늘 동기화 로그" count="실시간">
          {[
            { t: '08:50', sys: '노인맞춤돌봄', act: '대상자 12명 동기화', ok: true },
            { t: '09:12', sys: '행복e음', act: 'R01 #34 기록 등록', ok: true },
            { t: '10:25', sys: '복지로', act: '서비스 매칭 3건', ok: true },
            { t: '11:00', sys: '응급안전안심', act: 'P1 #34 알림 발송', ok: true, hl: true },
            { t: '11:14', sys: '노인맞춤돌봄', act: 'R01 #12 기록 등록', ok: true },
            { t: '11:32', sys: '행복e음', act: 'R02 상담일지 #41', ok: true },
          ].map((e, i, arr) => (
            <div key={i} style={{
              padding: '10px 16px', display: 'flex', gap: 12, alignItems: 'center',
              borderBottom: i < arr.length - 1 ? `1px solid ${B2.border2}` : 'none',
              background: e.hl ? B2.p1Bg : 'white',
            }}>
              <span style={{ fontSize: 11, color: B2.ink3, fontFamily: 'ui-monospace, monospace', fontWeight: 600, width: 40 }}>{e.t}</span>
              <span style={{ width: 6, height: 6, background: e.ok ? B2.mint : B2.p1, borderRadius: '50%', flexShrink: 0 }}/>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 12, fontWeight: 700, color: e.hl ? B2.p1 : B2.ink2 }}>{e.sys}</div>
                <div style={{ fontSize: 11, color: B2.ink3, marginTop: 1 }}>{e.act}</div>
              </div>
            </div>
          ))}
        </Panel>
      </div>

      {/* Compliance footer */}
      <div style={{ marginTop: 16, padding: '14px 18px', background: B2.bg2, border: `1px solid ${B2.border}`, borderRadius: 12, display: 'flex', gap: 14, alignItems: 'center' }}>
        <div style={{ width: 36, height: 36, borderRadius: 10, background: B2.slate50, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>🛡</div>
        <div style={{ flex: 1, fontSize: 12, color: B2.ink2 }}>
          <b>정부 API 표준 준수</b> · OAuth 2.0 + 정부 공인인증 · 보건복지부 보안 표준 (CC 인증 Phase 1.5) · PIPA 행위 로그 6개월 보관
        </div>
        <span style={{ fontSize: 11, padding: '4px 10px', borderRadius: 999, background: B2.mint50, color: B2.mintDeep, fontWeight: 700 }}>법무 검토 ✓</span>
      </div>
    </div>
  );
}

// ─── T01 WEEKLY REPORT ──────────────────────────────────────────────────
function T01Report() {
  return (
    <div style={{ padding: 24, background: B2.bg, height: '100%', overflow: 'auto' }}>
      <div style={{ background: 'white', borderRadius: 14, border: `1px solid ${B2.border}`, padding: 24, marginBottom: 16 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: 11, color: B2.ink3, fontWeight: 700, letterSpacing: 0.06, textTransform: 'uppercase' }}>주간 운영 리포트 · 5/14 ~ 5/20</div>
            <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: '-0.02em', marginTop: 4 }}>강남구 역삼동 · 12명</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
              <span style={{ padding: '4px 10px', borderRadius: 999, background: B2.mint50, color: B2.mintDeep, fontSize: 12, fontWeight: 700 }}>정상 · 안정</span>
              <span style={{ fontSize: 12, color: B2.mintDeep, fontWeight: 700 }}>▲ 지난주 +12%</span>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button style={{ padding: '10px 16px', background: 'white', color: B2.ink, borderRadius: 8, fontSize: 13, fontWeight: 700, boxShadow: `inset 0 0 0 1px ${B2.border}`, display: 'flex', alignItems: 'center', gap: 6 }}>
              <B2Icon n="cal" size={14} color={B2.ink2}/> 5/14 ~ 5/20 ▾
            </button>
            <button style={{ padding: '10px 16px', background: B2.slate, color: 'white', borderRadius: 8, fontSize: 13, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
              <B2Icon n="download" size={14} color="white"/> 구청 보고용 PDF
            </button>
          </div>
        </div>
      </div>

      {/* KPI grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 14, marginBottom: 16 }}>
        {[
          { l: '위험 감지 시간', v: '2.3', u: 'h', sub: '목표 < 24h · 시장 평균 24h+', good: true },
          { l: '어머니 응답률', v: '82', u: '%', sub: '주간 (목표 80+)', good: true },
          { l: '방문 / 전화', v: '47', u: '회', sub: '어머니 평균 3.9회', good: true },
          { l: '민원 건수', v: '▼40', u: '%', sub: '지난 분기 대비', good: true },
        ].map(k => (
          <div key={k.l} style={{ background: 'white', borderRadius: 14, padding: 18, border: `1px solid ${B2.border}` }}>
            <div style={{ fontSize: 11, color: B2.ink3, fontWeight: 700, letterSpacing: 0.06, textTransform: 'uppercase' }}>{k.l}</div>
            <div style={{ marginTop: 6, display: 'flex', alignItems: 'baseline', gap: 4 }}>
              <span style={{ fontSize: 36, fontWeight: 700, letterSpacing: '-0.025em', color: B2.mintDeep, lineHeight: 1 }}>{k.v}</span>
              <span style={{ fontSize: 14, color: B2.ink3, fontWeight: 600 }}>{k.u}</span>
            </div>
            <div style={{ fontSize: 11, color: B2.ink3, marginTop: 6 }}>{k.sub}</div>
          </div>
        ))}
      </div>

      {/* P1-P4 weekly distribution chart */}
      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
        <Panel title="주간 P1-P4 분포 추세" accent={B2.slate}>
          <div style={{ padding: 22 }}>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 12, height: 200 }}>
              {[
                { d: '월', p1: 2, p2: 3, p3: 4, p4: 3 },
                { d: '화', p1: 3, p2: 4, p3: 3, p4: 2 },
                { d: '수', p1: 5, p2: 2, p3: 2, p4: 3 },
                { d: '목', p1: 4, p2: 3, p3: 3, p4: 2 },
                { d: '금', p1: 2, p2: 4, p3: 4, p4: 2 },
                { d: '토', p1: 1, p2: 3, p3: 5, p4: 3 },
                { d: '일', p1: 1, p2: 2, p3: 5, p4: 4 },
              ].map(day => {
                const total = day.p1 + day.p2 + day.p3 + day.p4;
                return (
                  <div key={day.d} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                    <div style={{ width: 36, height: 160, display: 'flex', flexDirection: 'column-reverse', borderRadius: 6, overflow: 'hidden', background: B2.bg }}>
                      <div style={{ height: `${day.p1/total*100}%`, background: B2.p1 }}/>
                      <div style={{ height: `${day.p2/total*100}%`, background: B2.p2 }}/>
                      <div style={{ height: `${day.p3/total*100}%`, background: B2.p3 }}/>
                      <div style={{ height: `${day.p4/total*100}%`, background: B2.p4 }}/>
                    </div>
                    <span style={{ fontSize: 11, color: B2.ink3, fontWeight: 600 }}>{day.d}</span>
                  </div>
                );
              })}
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginTop: 14 }}>
              {[{ c: B2.p1, l: 'P1' }, { c: B2.p2, l: 'P2' }, { c: B2.p3, l: 'P3' }, { c: B2.p4, l: 'P4' }].map(le => (
                <div key={le.l} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, color: B2.ink3, fontWeight: 600 }}>
                  <span style={{ width: 10, height: 10, background: le.c, borderRadius: 2 }}/> {le.l}
                </div>
              ))}
            </div>
          </div>
        </Panel>

        <div style={{ background: 'linear-gradient(135deg, #EDF7F4 0%, #FFFFFF 100%)', borderRadius: 14, border: `1px solid ${B2.mint200}`, padding: 22 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
            <B2Icon n="sparkle" size={18} color={B2.mintDeep}/>
            <span style={{ fontSize: 11, color: B2.mintDeep, fontWeight: 700, letterSpacing: 0.06, textTransform: 'uppercase' }}>이번 주 인사이트</span>
          </div>
          <div style={{ fontSize: 15, fontWeight: 700, lineHeight: 1.5, color: B2.ink, letterSpacing: '-0.005em' }}>
            수요일·목요일 <span style={{ color: B2.p1 }}>P1 알림 증가</span>. 다음 주 모니터링 강화 권장.
          </div>
          <div style={{ marginTop: 16, padding: 14, background: 'white', borderRadius: 10, boxShadow: '0 1px 2px rgba(31,42,58,0.04)' }}>
            <div style={{ fontSize: 11, color: B2.ink3, fontWeight: 700, letterSpacing: 0.06, textTransform: 'uppercase' }}>핵심 임팩트 카피</div>
            <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-0.02em', color: B2.mintDeep, marginTop: 6, lineHeight: 1.15 }}>민원 ▼40%</div>
            <div style={{ fontSize: 12, color: B2.ink3, marginTop: 4 }}>지난 분기 대비 · 보건복지부 마케팅 카피</div>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { U01List, S01Schedule, F02Kanban, R01Record, I01Integration, T01Report });
