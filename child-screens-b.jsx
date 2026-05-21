// child-screens-b.jsx — Apple-clean redesign · Stories, Care, Family, Pro

// ─── L03c AUTOBIOGRAPHY COLLECTION ──────────────────────────────────────
function StoriesCollection() {
  const { nav } = useChildApp();
  const topics = [
    { e: '🌸', n: 5, l: '어린시절' }, { e: '💍', n: 4, l: '결혼' }, { e: '🍚', n: 6, l: '음식' },
    { e: '👨‍👩‍👧', n: 5, l: '가족' }, { e: '✈', n: 4, l: '여행' },
  ];
  const stories = [
    { e: '💍', t: '결혼식 날 풍경', d: '5/15', dur: '5:04', l: 7, photo: true, g: 'wedding', fav: true },
    { e: '🌸', t: '스무 살 첫 상경', d: '5/19', dur: '3:12', l: 4, g: 'spring' },
    { e: '🍚', t: '어머니의 김치', d: '5/12', dur: '4:22', l: 5, g: 'home' },
    { e: '👨‍👩‍👧', t: '딸의 첫 등교', d: '5/8', dur: '2:50', l: 12, photo: true, g: 'school', fav: true },
    { e: '✈', t: '제주도 가족 여행', d: '5/3', dur: '6:18', l: 9, photo: true, g: 'sea' },
  ];
  return (
    <ChildScreen id="07 자서전 모음">
      <ChildHeader onBack={() => nav('home')}
        right={<button onClick={() => nav('proPlan')} style={{ color: CP.blue, fontSize: 17, fontWeight: 500 }}>PDF</button>}/>
      <div style={{ padding: '0 22px' }}>
        <div style={{ fontSize: 13, color: CP.ink3, fontWeight: 500 }}>어머니 자서전 · 김순자</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 6 }}>
          <span style={{ fontSize: 84, fontWeight: 700, letterSpacing: '-0.045em', lineHeight: 1 }}>24</span>
          <span style={{ fontSize: 28, color: CP.ink3, fontWeight: 600 }}>편</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 10 }}>
          <Chip kind="mint">지난주 +3편</Chip>
          <span style={{ fontSize: 12, color: CP.ink3 }}>· 평균 4분</span>
        </div>

        {/* topics */}
        <div style={{ marginTop: 30 }}>
          <SectionLabel>주제별로 보기</SectionLabel>
        </div>
      </div>
      <div style={{ display: 'flex', gap: 10, overflowX: 'auto', padding: '0 22px' }}>
        {topics.map((t, i) => (
          <div key={i} style={{ flexShrink: 0, background: CP.panel, borderRadius: 16, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 8 }}>
            <span style={{ fontSize: 22 }}>{t.e}</span>
            <span style={{ fontSize: 14, fontWeight: 600 }}>{t.l}</span>
            <span style={{ fontSize: 13, color: CP.ink3 }}>{t.n}</span>
          </div>
        ))}
      </div>

      <div style={{ padding: '28px 22px 0' }}>
        <SectionLabel accessory={<button style={{ fontSize: 13, color: CP.blue, fontWeight: 500 }}>좋아요 순</button>}>
          최근 이야기 (24개)
        </SectionLabel>
      </div>
      <div>
        {stories.map((s, i) => (
          <React.Fragment key={i}>
            <button onClick={() => nav('storyPlay')} style={{
              width: '100%', padding: '14px 22px',
              display: 'flex', gap: 14, alignItems: 'center', textAlign: 'left', background: 'white',
            }}>
              <div style={{ width: 64, height: 64, borderRadius: 14, overflow: 'hidden', flexShrink: 0 }}>
                {s.photo
                  ? <ChildPhoto gradient={s.g} h={64} r={14}/>
                  : <div style={{ width: '100%', height: '100%', background: CP.mint100, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32 }}>{s.e}</div>}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ fontSize: 16, fontWeight: 600, letterSpacing: '-0.018em' }}>{s.t}</span>
                  {s.fav && <span style={{ color: CP.sand }}>⭐</span>}
                </div>
                <div style={{ fontSize: 12, color: CP.ink3, marginTop: 2 }}>{s.d} · {s.dur}</div>
                <div style={{ display: 'flex', gap: 4, marginTop: 6 }}>
                  {s.photo && <Chip sm>📷 사진</Chip>}
                  <Chip kind="mint" sm>💚 {s.l}</Chip>
                </div>
              </div>
              <span style={{ color: CP.ink4, fontSize: 18 }}>›</span>
            </button>
            {i < stories.length - 1 && <Divider inset={22}/>}
          </React.Fragment>
        ))}
      </div>

      {/* Pro CTA */}
      <div style={{ padding: '28px 22px 0' }}>
        <button onClick={() => nav('proPlan')} style={{
          width: '100%', padding: 18, borderRadius: 18,
          background: 'linear-gradient(135deg, #FFF7E6, #FCEBC4)',
          display: 'flex', gap: 12, alignItems: 'center', textAlign: 'left',
        }}>
          <div style={{ width: 48, height: 48, borderRadius: 12, background: 'linear-gradient(135deg,#F0B86F,#D9B88C)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <SvgIcon n="pdf" size={24} color="#5A3D1B"/>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#5A3D1B', letterSpacing: '-0.018em' }}>자서전을 가족 보물로</div>
            <div style={{ fontSize: 12, color: '#8B6F3D', marginTop: 2 }}>24편 PDF 다운로드 · Pro 전용</div>
          </div>
          <Chip kind="pro" sm>PRO</Chip>
        </button>
      </div>
    </ChildScreen>
  );
}

// ─── K01 CONDITION (7-day trend) ────────────────────────────────────────
function Condition() {
  const { nav, tweaks } = useChildApp();
  const days = [
    { d: '월', mood: 6, e: '😐' },
    { d: '화', mood: 7, e: '🙂' },
    { d: '수', mood: 6, e: '😐' },
    { d: '목', mood: 7, e: '🙂' },
    { d: '금', mood: 8, e: '😊' },
    { d: '토', mood: 9, e: '😊' },
    { d: '일', mood: 9, e: '😊' },
  ];
  const badData = tweaks.urgentMode ? [{ d: '금', mood: 3, e: '😢' }, { d: '토', mood: 3, e: '😢' }, { d: '일', mood: 2, e: '😢' }] : null;
  const display = badData ? [...days.slice(0,4), ...badData] : days;
  const urgent = tweaks.urgentMode;
  return (
    <ChildScreen id="08 오늘 컨디션">
      <ChildHeader title="컨디션" onBack={() => nav('home')}/>
      <div style={{ padding: '0 22px' }}>
        <div style={{ fontSize: 13, color: CP.ink3, fontWeight: 500 }}>어머니 김순자 · 07:15 업데이트</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 16, marginTop: 12 }}>
          <span style={{ fontSize: 68 }}>{urgent ? '😢' : '😊'}</span>
          <div>
            <div style={{ fontSize: 38, fontWeight: 700, letterSpacing: '-0.035em', lineHeight: 1, color: urgent ? CP.red : CP.ink }}>{urgent ? '걱정돼요' : '좋아요'}</div>
            <div style={{ fontSize: 13, color: CP.ink3, marginTop: 6 }}>{urgent ? '3일 연속 안 좋음' : '잠 잘 자셨대요 (7시간)'}</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 6, marginTop: 14 }}>
          <Chip kind={urgent ? 'red' : 'mint'} sm>💊 약 1/3</Chip>
          <Chip sm>🚶 산책 예정</Chip>
        </div>

        {/* 7-day chart */}
        <div style={{ marginTop: 32 }}>
          <SectionLabel accessory={<Chip kind={urgent ? 'red' : 'mint'} sm>{urgent ? '▼ 주의' : '▲ 좋아져요'}</Chip>}>
            지난 7일 추세
          </SectionLabel>
          <div style={{ display: 'flex', gap: 6, alignItems: 'flex-end', height: 130, padding: '14px 0' }}>
            {display.map((dy, i) => (
              <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: 18 }}>{dy.e}</span>
                <div style={{
                  width: '100%', height: dy.mood * 10, background: dy.mood >= 7 ? CP.mint : dy.mood >= 5 ? CP.sand : CP.red,
                  borderRadius: 6, transition: 'all 0.4s',
                }}/>
                <span style={{ fontSize: 11, color: CP.ink3, fontWeight: 500 }}>{dy.d}</span>
              </div>
            ))}
          </div>
        </div>

        {/* today photo */}
        <div style={{ marginTop: 24 }}>
          <SectionLabel>오늘 어머니 사진</SectionLabel>
          <ChildPhoto gradient="park" label="공원에서 꽃 보세요" h={200} r={18}/>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 24 }}>
          <ChildBtn full label="전화하기" kind="accent" icon={<SvgIcon n="phone" size={18} color="white"/>}/>
          <ChildBtn full label="사진 보내기" kind="light" icon={<SvgIcon n="camera" size={18} color={CP.ink}/>}/>
        </div>
      </div>
    </ChildScreen>
  );
}

// ─── K04 RISK ALERT ─────────────────────────────────────────────────────
function RiskAlert() {
  const { nav } = useChildApp();
  return (
    <ChildScreen id="09 위험 알림" bg="rgba(255,59,48,0.04)">
      <ChildHeader title="위험 신호 감지" onBack={() => nav('home')}/>
      <div style={{ padding: '0 22px' }}>
        <div style={{ fontSize: 13, color: CP.red, fontWeight: 600, letterSpacing: 0.06, textTransform: 'uppercase' }}>방금 전 · 자동 분석</div>
        <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.028em', lineHeight: 1.15, marginTop: 10, color: CP.ink }}>
          어머니 컨디션<br/><span style={{ color: CP.red }}>3일 연속 "안 좋음"</span>
        </div>

        <div style={{ marginTop: 28 }}>
          <SectionLabel>감지된 신호</SectionLabel>
          <div style={{ background: 'white', borderRadius: 16 }}>
            {[
              { e: '📉', t: '기분 "안 좋음"', d: '5/18 · 19 · 20' },
              { e: '💊', t: '약 복용 누락', d: '2회 (수 · 토)' },
              { e: '📵', t: '마지막 가족 통화', d: '5일 전' },
              { e: '🚶', t: '외출 빈도 감소', d: '주 1 → 0' },
            ].map((s, i, arr) => (
              <React.Fragment key={i}>
                <div style={{ padding: '14px 16px', display: 'flex', gap: 12, alignItems: 'center' }}>
                  <span style={{ fontSize: 22 }}>{s.e}</span>
                  <span style={{ flex: 1, fontSize: 15, fontWeight: 500, letterSpacing: '-0.018em' }}>{s.t}</span>
                  <span style={{ fontSize: 13, color: CP.red, fontWeight: 600 }}>{s.d}</span>
                </div>
                {i < arr.length - 1 && <Divider inset={16}/>}
              </React.Fragment>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 24 }}>
          <BigBtnFor onClick={() => nav('home')} label="지금 어머니에게 전화" sub="강력 권장" icon={<SvgIcon n="phone" size={20} color="white"/>}/>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 12 }}>
          <ChildBtn full label="메시지" kind="light"/>
          <ChildBtn full label="매니저 알림" kind="light"/>
        </div>

        {/* manager card */}
        <div style={{ marginTop: 20, background: 'white', borderRadius: 18, padding: 16, display: 'flex', gap: 12, alignItems: 'center', boxShadow: `inset 0 0 0 1px ${CP.hairline}` }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: CP.mint100, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22 }}>👩‍⚕</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 600 }}>전담사회복지사도 알고 있어요</div>
            <div style={{ fontSize: 12, color: CP.ink3, marginTop: 2 }}>박영희 전담 · 오늘 10:30 방문 예정</div>
          </div>
          <Chip kind="mint" sm>예정</Chip>
        </div>

        <button style={{ width: '100%', marginTop: 12, padding: 14, fontSize: 14, color: CP.red, fontWeight: 500 }}>
          🆘 응급 시 119 전화
        </button>
      </div>
    </ChildScreen>
  );
}

// Helper button (big red)
function BigBtnFor({ onClick, label, sub, icon }) {
  return (
    <button onClick={onClick} style={{
      width: '100%', padding: '20px', borderRadius: 999, background: CP.red, color: 'white',
      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
      fontSize: 17, fontWeight: 600, letterSpacing: '-0.018em',
      boxShadow: '0 10px 26px rgba(255,59,48,0.30)',
    }}>{icon} {label}{sub && <span style={{ fontSize: 12, fontWeight: 400, opacity: 0.85 }}>· {sub}</span>}</button>
  );
}

// ─── K02 MEDICATION RECORD ──────────────────────────────────────────────
function MedicationRecord() {
  const { nav } = useChildApp();
  return (
    <ChildScreen id="10 약 기록">
      <ChildHeader title="약 복용" onBack={() => nav('home')}
        right={<button style={{ color: CP.blue, fontSize: 17, fontWeight: 500 }}>추가</button>}/>
      <div style={{ padding: '0 22px' }}>
        <div style={{ fontSize: 13, color: CP.ink3, fontWeight: 500 }}>이번 주 복용률</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 6 }}>
          <span style={{ fontSize: 80, fontWeight: 700, letterSpacing: '-0.045em', lineHeight: 1, color: CP.mintDeep }}>94</span>
          <span style={{ fontSize: 28, color: CP.ink3, fontWeight: 600 }}>%</span>
        </div>
        <div style={{ fontSize: 13, color: CP.ink3, marginTop: 6 }}>16/17 완료 · 1회 누락 (수요일 저녁)</div>

        <div style={{ marginTop: 32 }}>
          <SectionLabel>복용 중인 약 · 3종</SectionLabel>
          <div style={{ background: 'white', borderRadius: 16, boxShadow: `inset 0 0 0 1px ${CP.hairline}` }}>
            {[
              { e: '💊', t: '혈압약', d: '아침 8시', s: '✓ 복용' },
              { e: '💊', t: '당뇨약', d: '점심 12시 · 저녁 6시', s: '✓ 복용' },
              { e: '🌿', t: '비타민', d: '저녁 8시', s: '대기' },
            ].map((m, i, arr) => (
              <React.Fragment key={i}>
                <div style={{ padding: '14px 16px', display: 'flex', gap: 12, alignItems: 'center' }}>
                  <span style={{ fontSize: 28 }}>{m.e}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.018em' }}>{m.t}</div>
                    <div style={{ fontSize: 12, color: CP.ink3 }}>{m.d}</div>
                  </div>
                  <span style={{ fontSize: 13, fontWeight: 600, color: m.s.includes('✓') ? CP.mintDeep : CP.ink3 }}>{m.s}</span>
                </div>
                {i < arr.length - 1 && <Divider inset={16}/>}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* week */}
        <div style={{ marginTop: 24 }}>
          <SectionLabel>이번 주 · 5/14 ~ 5/20</SectionLabel>
          <div style={{ display: 'flex', gap: 6 }}>
            {['월','화','수','목','금','토','일'].map((d, i) => {
              const miss = i === 2;
              return (
                <div key={d} style={{ flex: 1, padding: '14px 0', borderRadius: 12, background: miss ? 'rgba(255,59,48,0.10)' : CP.mint100, color: miss ? CP.red : CP.mintDeep, textAlign: 'center', fontWeight: 700 }}>
                  <div style={{ fontSize: 14 }}>{miss ? '!' : '✓'}</div>
                  <div style={{ fontSize: 11, marginTop: 2, fontWeight: 600 }}>{d}</div>
                </div>
              );
            })}
          </div>
        </div>

        <ChildBtn full label="의료진 공유 PDF" kind="light" icon={<SvgIcon n="pdf" size={18} color={CP.ink}/>} style={{ marginTop: 24 }}/>
      </div>
    </ChildScreen>
  );
}

// ─── K03 WEEKLY REPORT ──────────────────────────────────────────────────
function WeeklyReport() {
  const { nav } = useChildApp();
  return (
    <ChildScreen id="11 주간 리포트">
      <ChildHeader title="주간 리포트" onBack={() => nav('home')}
        right={<button style={{ width: 36, height: 36, borderRadius: 18, background: CP.panel, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><SvgIcon n="share" size={16} color={CP.ink2}/></button>}/>
      <div style={{ padding: '0 22px' }}>
        <div style={{ fontSize: 13, color: CP.ink3, fontWeight: 500 }}>5/14 ~ 5/20 · 24주 째</div>
        <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.028em', lineHeight: 1.15, marginTop: 8 }}>
          이번 주 어머니는<br/>전반적으로 좋았어요 😊
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 10 }}>
          <Chip kind="mint">▲ 지난주 +12%</Chip>
          <span style={{ fontSize: 12, color: CP.ink3 }}>안정 추세</span>
        </div>

        {/* KPI grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 28 }}>
          {[
            { e: '😊', l: '평균 컨디션', v: '8.2', u: '/10' },
            { e: '💊', l: '약 복용률', v: '94', u: '%' },
            { e: '📖', l: '이야기 답변', v: '5', u: '편' },
            { e: '📞', l: '통화 횟수', v: '3', u: '회' },
          ].map(k => (
            <div key={k.l} style={{ background: CP.panel, borderRadius: 18, padding: 16 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: 26 }}>{k.e}</span>
                <span style={{ fontSize: 11, color: CP.ink3, fontWeight: 500 }}>{k.l}</span>
              </div>
              <div style={{ marginTop: 8, display: 'flex', alignItems: 'baseline', gap: 3 }}>
                <span style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.028em', lineHeight: 1 }}>{k.v}</span>
                <span style={{ fontSize: 14, color: CP.ink3, fontWeight: 600 }}>{k.u}</span>
              </div>
            </div>
          ))}
        </div>

        {/* AI insight */}
        <div style={{ marginTop: 16, background: CP.panel, borderRadius: 18, padding: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <SvgIcon n="sparkle" size={16} color={CP.mintDeep}/>
            <span style={{ fontSize: 11, color: CP.mintDeep, fontWeight: 700, letterSpacing: 0.06, textTransform: 'uppercase' }}>AI 인사이트</span>
          </div>
          <div style={{ fontSize: 15, color: CP.ink, lineHeight: 1.55, letterSpacing: '-0.015em' }}>
            수요일 비타민 1회 누락 외 전반적으로 잘 챙기셨어요. <b>토요일 손주 영상통화</b>가 가장 좋아하셨어요!
          </div>
        </div>

        {/* Share */}
        <div style={{ marginTop: 28 }}>
          <SectionLabel>공유하기</SectionLabel>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
            {[{ e: '👨‍⚕', l: '의사' }, { e: '🏥', l: '복지사' }, { e: '👨‍👩‍👧', l: '가족' }].map((c, i) => (
              <button key={i} style={{ background: CP.panel, padding: '14px 8px', borderRadius: 14, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
                <span style={{ fontSize: 24 }}>{c.e}</span>
                <span style={{ fontSize: 12, fontWeight: 500 }}>{c.l}</span>
              </button>
            ))}
          </div>
        </div>

        <button onClick={() => nav('proPlan')} style={{
          width: '100%', marginTop: 16, padding: 14, borderRadius: 999,
          background: 'linear-gradient(135deg, #FFF7E6, #FCEBC4)', color: '#5A3D1B',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          fontSize: 14, fontWeight: 600, letterSpacing: '-0.015em',
        }}>
          📄 PDF 다운로드 · <Chip kind="pro" sm>PRO</Chip>
        </button>
      </div>
    </ChildScreen>
  );
}

// ─── M01c FAMILY GROUP ──────────────────────────────────────────────────
function FamilyGroup() {
  const { nav } = useChildApp();
  return (
    <ChildScreen id="12 가족 그룹">
      <ChildHeader title="가족" onBack={() => nav('home')}
        right={<button style={{ color: CP.blue, fontSize: 17, fontWeight: 500 }}>+ 초대</button>}/>
      <div style={{ padding: '0 22px' }}>
        <div style={{ fontSize: 13, color: CP.ink3, fontWeight: 500 }}>어머니 김순자 · 4명 함께</div>
        <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: '-0.028em', marginTop: 8 }}>가족 그룹</div>

        <div style={{ marginTop: 24 }}>
          <SectionLabel>어머니</SectionLabel>
          <div style={{ background: CP.panel, borderRadius: 18, padding: 18, display: 'flex', gap: 14, alignItems: 'center' }}>
            <MotherAvatar size={56}/>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 17, fontWeight: 600, letterSpacing: '-0.018em' }}>김순자 어머니</div>
              <div style={{ fontSize: 12, color: CP.ink3, marginTop: 2 }}>72세 · 서울 거주</div>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, marginTop: 4, fontSize: 11, color: CP.mintDeep, fontWeight: 600 }}>
                <span style={{ width: 6, height: 6, background: CP.mint, borderRadius: '50%' }}/>
                활성 · 마지막 활동 1시간 전
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 24 }}>
          <SectionLabel>가족 구성원 · 4</SectionLabel>
          <div style={{ background: 'white', borderRadius: 16, boxShadow: `inset 0 0 0 1px ${CP.hairline}` }}>
            {[
              { ico: 'me', n: '장원영 (나)', r: '딸 · 관리자', s: '온라인', tag: 'admin' },
              { ico: '🧓', n: '김민호', r: '동생 · 멤버', s: '1일 전' },
              { ico: '👦', n: '지우 (손주)', r: '손주 · 제한', s: '2일 전', tag: 'restricted' },
              { ico: '👨', n: '이대성', r: '사위 · 멤버', s: '5일 전' },
            ].map((m, i, arr) => (
              <React.Fragment key={i}>
                <div style={{ padding: '14px 16px', display: 'flex', gap: 12, alignItems: 'center' }}>
                  {m.ico === 'me' ? <SelfAvatar size={44}/> : <div style={{ width: 44, height: 44, borderRadius: '50%', background: CP.mint100, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>{m.ico}</div>}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.018em', display: 'flex', alignItems: 'center', gap: 6 }}>
                      {m.n}
                      {m.tag === 'admin' && <Chip kind="mint" sm>관리자</Chip>}
                      {m.tag === 'restricted' && <Chip kind="amber" sm>제한</Chip>}
                    </div>
                    <div style={{ fontSize: 12, color: CP.ink3, marginTop: 1 }}>{m.r}</div>
                  </div>
                  <span style={{ fontSize: 11, color: CP.ink4 }}>{m.s}</span>
                </div>
                {i < arr.length - 1 && <Divider inset={16}/>}
              </React.Fragment>
            ))}
          </div>
        </div>

        <button onClick={() => nav('proPlan')} style={{
          width: '100%', marginTop: 20, padding: 18, borderRadius: 18,
          background: 'linear-gradient(135deg, #FFF7E6, #FCEBC4)',
          display: 'flex', gap: 12, alignItems: 'center', textAlign: 'left',
        }}>
          <span style={{ fontSize: 28 }}>⭐</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: '#5A3D1B', letterSpacing: '-0.018em' }}>Pro로 더 많은 가족 초대</div>
            <div style={{ fontSize: 12, color: '#8B6F3D', marginTop: 1 }}>현재 4명 · Pro 시 10명까지</div>
          </div>
          <SvgIcon n="chev" size={16} color="#8B6F3D"/>
        </button>
      </div>
    </ChildScreen>
  );
}

// ─── PR01 PRO PLAN ──────────────────────────────────────────────────────
function ProPlan() {
  const { nav, setToast } = useChildApp();
  return (
    <ChildScreen id="13 Pro 플랜">
      <ChildHeader onBack={() => nav('home')}/>
      <div style={{ padding: '0 22px', textAlign: 'center' }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 14px', borderRadius: 999, background: 'linear-gradient(135deg,#F0B86F,#D9B88C)', color: '#5A3D1B', fontSize: 12, fontWeight: 700, letterSpacing: 0.06 }}>⭐ On-Gi Pro</div>
        <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: '-0.035em', marginTop: 16, lineHeight: 1.05 }}>
          어머니 자서전을<br/><span style={{ color: '#8B6F3D' }}>가족 보물로</span>
        </div>
        <div style={{ marginTop: 18, fontSize: 16, color: CP.ink3, lineHeight: 1.5 }}>
          매달 ₩9,900으로<br/>가족 모두가 어머니 자서전을 받습니다.
        </div>
        <div style={{ marginTop: 24, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.028em' }}>월 ₩9,900</span>
          <Chip kind="mint">7일 무료</Chip>
        </div>

        <div style={{ marginTop: 32, background: CP.panel, borderRadius: 22, padding: 4, textAlign: 'left' }}>
          {[
            { e: '📷', t: '사진 무제한 업로드', d: 'Free: 월 10장' },
            { e: '🤖', t: 'AI 질문 무제한', d: 'Free: 월 30개' },
            { e: '📄', t: '자서전 PDF 월 1회', d: 'Pro 전용' },
            { e: '👨‍👩‍👧', t: '가족 5명까지 초대', d: 'Free: 1명' },
            { e: '🚫', t: '광고 제거 + 우선 지원', d: '쾌적한 경험' },
          ].map((f, i, arr) => (
            <React.Fragment key={i}>
              <div style={{ padding: '14px 18px', display: 'flex', gap: 14, alignItems: 'center' }}>
                <span style={{ fontSize: 26 }}>{f.e}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.018em' }}>{f.t}</div>
                  <div style={{ fontSize: 12, color: CP.ink3, marginTop: 1 }}>{f.d}</div>
                </div>
                <div style={{ width: 24, height: 24, borderRadius: '50%', background: CP.mintDeep, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <SvgIcon n="check" size={14} color="white"/>
                </div>
              </div>
              {i < arr.length - 1 && <Divider inset={18}/>}
            </React.Fragment>
          ))}
        </div>

        <ChildBtn full label="7일 무료 체험 시작" kind="pro" style={{ marginTop: 24 }} onClick={() => { setToast('🎉 7일 무료 체험 시작됨'); setTimeout(() => nav('home'), 1500); }}/>
        <div style={{ marginTop: 10, fontSize: 12, color: CP.ink4 }}>체험 후 ₩9,900/월 · 언제든지 취소</div>
      </div>
    </ChildScreen>
  );
}

// ─── Q04 TODAY PHOTO ────────────────────────────────────────────────────
function TodayPhoto() {
  const { nav, setToast } = useChildApp();
  const [msg, setMsg] = React.useState('엄마, 오늘 공원 산책했어요!');
  return (
    <ChildScreen id="14 오늘 사진">
      <ChildHeader title="오늘의 사진" onBack={() => nav('home')}
        right={<button onClick={() => { setToast('📲 사진이 어머니에게 전송됐어요'); setTimeout(() => nav('home'), 1200); }} style={{ color: CP.blue, fontSize: 17, fontWeight: 600 }}>보내기</button>}/>
      <div style={{ padding: '0 22px' }}>
        <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.028em', lineHeight: 1.1 }}>엄마에게<br/>일상 보여주기</div>

        <div style={{ marginTop: 24 }}>
          <ChildPhoto gradient="park" h={280} r={22} label="공원에서"/>
        </div>

        <div style={{ marginTop: 18 }}>
          <SectionLabel>한 줄 메시지</SectionLabel>
          <div style={{ background: CP.panel, borderRadius: 14, padding: 14 }}>
            <input value={msg} onChange={(e) => setMsg(e.target.value)} style={{ width: '100%', padding: 0, fontSize: 16, border: 0, background: 'transparent', outline: 'none', letterSpacing: '-0.015em' }}/>
          </div>
        </div>

        <button style={{ marginTop: 12, width: '100%', padding: '14px', background: CP.panel, color: CP.mintDeep, borderRadius: 14, fontSize: 14, fontWeight: 500, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
          <SvgIcon n="mic" size={16} color={CP.mintDeep}/> 음성 메시지 추가
        </button>

        <div style={{ marginTop: 18, background: CP.mint50, borderRadius: 16, padding: 16, display: 'flex', gap: 10, alignItems: 'flex-start' }}>
          <SvgIcon n="sparkle" size={20} color={CP.mintDeep}/>
          <div style={{ flex: 1, fontSize: 13, color: CP.ink2, lineHeight: 1.5 }}>
            <b style={{ color: CP.mintDeep }}>AI가 질문도 함께 만들어드려요</b><br/>"엄마는 공원 가는 거 좋아하셨어요?"
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginTop: 20 }}>
          <ChildBtn full label="⏰ 내일 아침" kind="light"/>
          <ChildBtn full label="📲 지금 보내기" kind="accent" onClick={() => { setToast('📲 전송 완료'); setTimeout(() => nav('home'), 1200); }}/>
        </div>
      </div>
    </ChildScreen>
  );
}

// ─── Q05 VOICE MESSAGE ──────────────────────────────────────────────────
function VoiceMsg() {
  const { nav, setToast } = useChildApp();
  const [state, setState] = React.useState('idle');
  const [sec, setSec] = React.useState(0);
  React.useEffect(() => {
    if (state === 'recording') {
      const t = setInterval(() => setSec(s => s + 1), 1000);
      return () => clearInterval(t);
    }
  }, [state]);
  const fmt = (s) => `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
  return (
    <ChildScreen id="15 음성 메시지">
      <ChildHeader title="음성 메시지" onBack={() => nav('home')}/>
      <div style={{ padding: '0 22px', textAlign: 'center' }}>
        <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.028em', lineHeight: 1.1, textAlign: 'left' }}>
          엄마에게<br/>한마디 남기기
        </div>
        <div style={{ fontSize: 14, color: CP.ink3, marginTop: 8, textAlign: 'left' }}>30초 이내가 가장 좋아요.</div>

        <div style={{ marginTop: 48, minHeight: 220 }}>
          {state === 'idle' && (
            <>
              <button onClick={() => setState('recording')} style={{
                width: 120, height: 120, borderRadius: '50%', background: CP.red,
                boxShadow: '0 14px 40px rgba(255,59,48,0.30), 0 0 0 8px rgba(255,59,48,0.08)',
                display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <SvgIcon n="mic" size={48} color="white"/>
              </button>
              <div style={{ marginTop: 24, fontSize: 14, color: CP.ink3 }}>녹음 버튼을 누르세요</div>
            </>
          )}
          {state === 'recording' && (
            <>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '6px 16px', borderRadius: 999, background: 'rgba(255,59,48,0.10)', fontSize: 15, fontWeight: 600, color: CP.red, marginBottom: 20 }}>
                <span style={{ width: 10, height: 10, background: CP.red, borderRadius: '50%', animation: 'recBlink 1s infinite' }}/>
                녹음 중 · {fmt(sec)}
              </div>
              <div style={{ height: 80, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, marginBottom: 28 }}>
                {[...Array(32)].map((_, i) => (
                  <div key={i} style={{ width: 4, background: CP.mintDeep, borderRadius: 2,
                    height: 8 + Math.abs(Math.sin(i * 0.5 + sec * 1.5)) * 60 }}/>
                ))}
              </div>
              <button onClick={() => setState('done')} style={{ width: 100, height: 100, borderRadius: 28, background: CP.red, boxShadow: '0 10px 30px rgba(255,59,48,0.40)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                <div style={{ width: 36, height: 36, background: 'white', borderRadius: 4 }}/>
              </button>
            </>
          )}
          {state === 'done' && (
            <>
              <div style={{ fontSize: 13, color: CP.ink3, fontWeight: 600, letterSpacing: 0.04, textTransform: 'uppercase', marginBottom: 16 }}>방금 녹음 · {fmt(sec)}</div>
              <button style={{ width: 88, height: 88, borderRadius: '50%', background: CP.ink, display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                <SvgIcon n="play" size={36} color="white"/>
              </button>
              <div style={{ marginTop: 16, fontSize: 14, color: CP.ink3 }}>들어보세요</div>
            </>
          )}
        </div>

        <div style={{ marginTop: 24, background: CP.mint50, borderRadius: 14, padding: 14, fontSize: 13, color: CP.mintDeep, textAlign: 'left', display: 'flex', gap: 10 }}>
          <span style={{ fontSize: 18 }}>💡</span>
          <span><b>어머니가 좋아하는 음성</b><br/>30초 이내 · 깊은 감정 · 잘 자라는 인사</span>
        </div>

        {state === 'done' && (
          <ChildBtn full label="어머니에게 보내기" kind="accent" icon={<SvgIcon n="send" size={18} color="white"/>} style={{ marginTop: 16 }} onClick={() => { setToast('💌 음성 메시지 전송됨'); setTimeout(() => nav('home'), 1200); }}/>
        )}
      </div>
    </ChildScreen>
  );
}

Object.assign(window, {
  StoriesCollection, Condition, RiskAlert, MedicationRecord, WeeklyReport,
  FamilyGroup, ProPlan, TodayPhoto, VoiceMsg,
});
