// child-screens-a.jsx — Apple-clean redesign · Home + Send + Listen flows

// ─── CH01 DASHBOARD ─────────────────────────────────────────────────────
function ChildHome() {
  const { nav, tweaks } = useChildApp();
  const showRisk = tweaks.urgentMode;
  return (
    <ChildScreen id="01 오늘의 어머니" padBottom={104}>
      {/* Hero greeting */}
      <div style={{ padding: '60px 22px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: 14, color: CP.ink3, fontWeight: 500 }}>안녕하세요, 원영님</div>
            <div style={{ fontSize: 38, fontWeight: 700, letterSpacing: '-0.035em', lineHeight: 1.05, marginTop: 6, color: CP.ink }}>오늘의 어머니</div>
          </div>
          <button style={{ position: 'relative', width: 40, height: 40, borderRadius: 20, background: CP.panel, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <SvgIcon n="bell" size={20} color={CP.ink2}/>
            <span style={{ position: 'absolute', top: 6, right: 6, width: 8, height: 8, background: CP.red, borderRadius: '50%', boxShadow: '0 0 0 2px white' }}/>
          </button>
        </div>
      </div>

      {/* RISK alert if urgent */}
      {showRisk && (
        <div style={{ padding: '24px 22px 0' }}>
          <button onClick={() => nav('riskAlert')} style={{
            width: '100%', padding: '18px 20px', borderRadius: 18, background: 'rgba(255,59,48,0.08)',
            display: 'flex', gap: 14, alignItems: 'center', textAlign: 'left',
            boxShadow: `inset 0 0 0 1px rgba(255,59,48,0.18)`,
          }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: CP.red, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <SvgIcon n="warn" size={22} color="white"/>
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 11, color: CP.red, fontWeight: 700, letterSpacing: 0.06, textTransform: 'uppercase' }}>위험 신호 감지</div>
              <div style={{ fontSize: 15, fontWeight: 600, marginTop: 2, letterSpacing: '-0.018em' }}>3일 연속 "안 좋음" 추세</div>
            </div>
            <SvgIcon n="chev" size={18} color={CP.red}/>
          </button>
        </div>
      )}

      {/* CONDITION HERO — big card */}
      <div style={{ padding: '32px 22px 0' }}>
        <SectionLabel>오늘 컨디션 · 07:15 업데이트</SectionLabel>
        <button onClick={() => nav('condition')} style={{
          width: '100%', padding: '22px 20px', borderRadius: 22, background: CP.panel,
          display: 'flex', gap: 18, alignItems: 'center', textAlign: 'left',
        }}>
          <MotherAvatar size={72}/>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 10 }}>
              <span style={{ fontSize: 44 }}>😊</span>
              <span style={{ fontSize: 28, fontWeight: 700, letterSpacing: '-0.025em' }}>좋아요</span>
            </div>
            <div style={{ fontSize: 13, color: CP.ink3, marginTop: 4 }}>잠 잘 자셨대요 (7시간) · 약 1/3</div>
          </div>
          <SvgIcon n="chev" size={20} color={CP.ink4}/>
        </button>
      </div>

      {/* NEW STORY card — featured */}
      <div style={{ padding: '20px 22px 0' }}>
        <SectionLabel accessory={<Chip kind="new">NEW</Chip>}>어머니의 새 이야기</SectionLabel>
        <button onClick={() => nav('storyPlay')} style={{
          width: '100%', borderRadius: 22, overflow: 'hidden', position: 'relative',
          background: CP.ink, textAlign: 'left', color: 'white',
        }}>
          <ChildPhoto gradient="wedding" h={220} r={0}/>
          <div style={{ padding: 18, position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(to top, rgba(0,0,0,0.75), transparent)' }}>
            <div style={{ fontSize: 12, opacity: 0.85, fontWeight: 500 }}>1995년 신혼여행</div>
            <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: '-0.025em', marginTop: 4 }}>결혼식 날 풍경</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6, fontSize: 12, opacity: 0.85 }}>
              <SvgIcon n="play" size={11} color="white"/> 5분 04초
            </div>
          </div>
        </button>
      </div>

      {/* Mini stats */}
      <div style={{ padding: '20px 22px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <button onClick={() => nav('medication')} style={{ background: CP.panel, borderRadius: 18, padding: 16, textAlign: 'left' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <SvgIcon n="pill" size={22} color={CP.ink2}/>
            <Chip kind="mint" sm>1/3</Chip>
          </div>
          <div style={{ fontSize: 16, fontWeight: 600, marginTop: 12, letterSpacing: '-0.018em' }}>오늘 약</div>
          <div style={{ fontSize: 12, color: CP.ink3, marginTop: 2 }}>다음 12시</div>
        </button>
        <button onClick={() => nav('weeklyReport')} style={{ background: CP.panel, borderRadius: 18, padding: 16, textAlign: 'left' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <SvgIcon n="phone" size={22} color={CP.ink2}/>
            <Chip sm>3일 전</Chip>
          </div>
          <div style={{ fontSize: 16, fontWeight: 600, marginTop: 12, letterSpacing: '-0.018em' }}>지난 통화</div>
          <div style={{ fontSize: 12, color: CP.ink3, marginTop: 2 }}>전화하기</div>
        </button>
      </div>

      {/* Primary action — large pill */}
      <div style={{ padding: '28px 22px 0' }}>
        <button onClick={() => nav('photoUpload')} style={{
          width: '100%', padding: '20px', borderRadius: 22, background: CP.mintDeep, color: 'white',
          display: 'flex', gap: 14, alignItems: 'center', textAlign: 'left',
          boxShadow: '0 10px 26px rgba(46,125,104,0.25)',
        }}>
          <div style={{ width: 44, height: 44, borderRadius: 12, background: 'rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <SvgIcon n="camera" size={22} color="white"/>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 17, fontWeight: 600, letterSpacing: '-0.018em' }}>사진 + 질문 보내기</div>
            <div style={{ fontSize: 12, opacity: 0.8, marginTop: 1 }}>AI가 자동으로 질문 생성</div>
          </div>
          <SvgIcon n="chev" size={18} color="white"/>
        </button>
      </div>

      {/* Quick actions */}
      <div style={{ padding: '12px 22px 0', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
        {[
          { i: 'camera', l: '오늘 사진', go: 'todayPhoto' },
          { i: 'mic', l: '음성', go: 'voiceMsg' },
          { i: 'sparkle', l: '직접 질문', go: 'photoUpload' },
        ].map(a => (
          <button key={a.l} onClick={() => nav(a.go)} style={{
            background: CP.panel, borderRadius: 14, padding: '14px 8px',
            display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
          }}>
            <SvgIcon n={a.i} size={22} color={CP.mintDeep}/>
            <span style={{ fontSize: 12, fontWeight: 500 }}>{a.l}</span>
          </button>
        ))}
      </div>
    </ChildScreen>
  );
}

// ─── Q02 PHOTO UPLOAD ───────────────────────────────────────────────────
function PhotoUpload() {
  const { nav } = useChildApp();
  const [selected, setSelected] = React.useState([0, 1, 3, 4, 7, 8]);
  const photos = [
    { y: '1995', g: 'wedding' }, { y: '1998', g: 'family' }, { y: '2001', g: 'home' },
    { y: '1992', g: 'spring' }, { y: '1997', g: 'cake' }, { y: '2005', g: 'ocean' },
    { y: '2010', g: 'park' }, { y: '1985', g: 'sand' }, { y: '1989', g: 'school' },
  ];
  return (
    <ChildScreen id="02 사진첩 업로드">
      <ChildHeader title="사진첩 업로드" onBack={() => nav('home')}
        right={<button onClick={() => nav('aiPreview')} style={{ color: CP.blue, fontSize: 17, fontWeight: 600 }}>다음</button>}/>
      <div style={{ padding: '0 16px' }}>
        <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.028em', lineHeight: 1.1, marginBottom: 8 }}>
          어머니 옛 사진<br/>{selected.length}장 선택됨
        </div>
        <div style={{ fontSize: 14, color: CP.ink3, marginBottom: 20 }}>한 번에 여러 장 업로드하면 AI가 47개의 회상 질문을 자동으로 만듭니다.</div>

        {/* Source picker */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, marginBottom: 16 }}>
          {[{ e: '🖼', l: '사진첩' }, { e: '📷', l: '스캔' }, { e: '☁', l: '구글 포토' }].map((s, i) => (
            <button key={i} style={{ background: i === 0 ? CP.ink : CP.panel, color: i === 0 ? 'white' : CP.ink, padding: '14px 0', borderRadius: 14, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
              <span style={{ fontSize: 22 }}>{s.e}</span>
              <span style={{ fontSize: 12, fontWeight: 600 }}>{s.l}</span>
            </button>
          ))}
        </div>

        {/* selection bar */}
        <div style={{ padding: '10px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 12 }}>
          <span style={{ fontSize: 13, color: CP.ink3 }}>선택된 사진 <b style={{ color: CP.ink }}>{selected.length}</b></span>
          <div style={{ display: 'flex', gap: 14 }}>
            <button onClick={() => setSelected(photos.map((_, i) => i))} style={{ fontSize: 13, color: CP.blue, fontWeight: 500 }}>전체 선택</button>
            <button onClick={() => setSelected([])} style={{ fontSize: 13, color: CP.blue, fontWeight: 500 }}>해제</button>
          </div>
        </div>

        {/* photo grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 4 }}>
          {photos.map((p, i) => {
            const isSel = selected.includes(i);
            return (
              <button key={i} onClick={() => setSelected(s => isSel ? s.filter(x => x !== i) : [...s, i])} style={{ position: 'relative', borderRadius: 10, overflow: 'hidden', aspectRatio: '1', padding: 0 }}>
                <ChildPhoto gradient={p.g} year={p.y} h={120} r={10}/>
                <div style={{ position: 'absolute', top: 6, right: 6, width: 22, height: 22, borderRadius: '50%', background: isSel ? CP.mintDeep : 'rgba(0,0,0,0.3)', border: '2px solid white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {isSel && <SvgIcon n="check" size={12} color="white"/>}
                </div>
              </button>
            );
          })}
        </div>

        <div style={{ marginTop: 18, padding: 16, background: CP.sand50, borderRadius: 14, fontSize: 13, color: '#8B6F3D', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <span style={{ fontSize: 20 }}>💡</span>
          <div style={{ lineHeight: 1.5 }}><b>옛 사진일수록 회상 효과가 큽니다.</b> 1990년대 이전 사진을 함께 올려보세요.</div>
        </div>

        <ChildBtn full label="AI 질문 만들기" kind="accent" icon={<SvgIcon n="sparkle" size={18} color="white"/>} style={{ marginTop: 20 }} onClick={() => nav('aiPreview')}/>
      </div>
    </ChildScreen>
  );
}

// ─── Q03 AI PREVIEW ─────────────────────────────────────────────────────
function AiPreview() {
  const { nav, setToast } = useChildApp();
  const [selected, setSelected] = React.useState(0);
  const [enabled, setEnabled] = React.useState([true, false, true]);
  const photos = [
    { y: '1995', g: 'wedding', label: '신혼여행', qs: [
      { q: '"엄마, 이때 어디 가셨어요?"', t: 'DEEP', sub: '녹음 · 5분 예상' },
      { q: '"가장 좋았던 순간은요?"', t: 'DEEP', sub: '녹음 · 3분 예상' },
      { q: '"이 사진 보니 행복하세요?"', t: 'QUICK', sub: '😊 😐 😢 · 5초' },
    ]},
    { y: '1998', g: 'family' }, { y: '2001', g: 'home' }, { y: '1992', g: 'spring' }, { y: '1997', g: 'cake' },
  ];
  const sel = photos[selected];
  return (
    <ChildScreen id="03 AI 질문 미리보기">
      <ChildHeader title="AI 질문 미리보기" onBack={() => nav('photoUpload')}/>
      <div style={{ padding: '0 16px' }}>
        <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.028em', lineHeight: 1.1 }}>12장 · 47개 질문</div>
        <div style={{ fontSize: 14, color: CP.ink3, marginTop: 6 }}>AI가 만든 질문을 검토하고 보내세요. 하루 1건씩 47일에 걸쳐 발송됩니다.</div>

        {/* Photo selector */}
        <div style={{ marginTop: 24 }}>
          <SectionLabel>사진</SectionLabel>
          <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingBottom: 4 }}>
            {photos.map((p, i) => (
              <button key={i} onClick={() => setSelected(i)} style={{
                flexShrink: 0, width: 72, height: 72, borderRadius: 12, overflow: 'hidden', padding: 0,
                boxShadow: i === selected ? `0 0 0 3px ${CP.mintDeep}` : 'none',
              }}>
                <ChildPhoto gradient={p.g} h={72} r={12}/>
              </button>
            ))}
          </div>
        </div>

        {/* Selected photo */}
        <div style={{ marginTop: 20 }}>
          <ChildPhoto gradient={sel.g} year={sel.y + ' · ' + (sel.label || '')} h={220} r={18}/>
        </div>

        {/* Questions */}
        <div style={{ marginTop: 24 }}>
          <SectionLabel accessory={<Chip kind="mint">AI 분석 ✓</Chip>}>이 사진으로 만든 질문</SectionLabel>
          {(sel.qs || []).map((q, i, arr) => (
            <React.Fragment key={i}>
              <div style={{ padding: '14px 4px', display: 'flex', gap: 12 }}>
                <button onClick={() => setEnabled(e => e.map((x, idx) => idx === i ? !x : x))} style={{
                  width: 24, height: 24, borderRadius: 6, flexShrink: 0, marginTop: 2,
                  background: enabled[i] ? CP.mintDeep : 'transparent',
                  boxShadow: enabled[i] ? 'none' : `inset 0 0 0 1.5px ${CP.ink5}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {enabled[i] && <SvgIcon n="check" size={14} color="white"/>}
                </button>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 15, fontWeight: 500, lineHeight: 1.45, letterSpacing: '-0.015em' }}>{q.q}</div>
                  <div style={{ display: 'flex', gap: 6, marginTop: 6, alignItems: 'center' }}>
                    <Chip kind={q.t === 'DEEP' ? 'sand' : 'mint'} sm>{q.t}</Chip>
                    <span style={{ fontSize: 11, color: CP.ink3 }}>{q.sub}</span>
                  </div>
                </div>
                <button style={{ fontSize: 14, color: CP.blue, fontWeight: 500 }}>편집</button>
              </div>
              {i < arr.length - 1 && <Divider/>}
            </React.Fragment>
          ))}
        </div>

        <button style={{ width: '100%', marginTop: 16, padding: 14, borderRadius: 14, background: 'transparent', border: `1.5px dashed ${CP.ink5}`, fontSize: 14, fontWeight: 500, color: CP.ink2 }}>
          + 직접 질문 추가
        </button>

        <ChildBtn full label="어머니에게 보내기" kind="accent" icon={<SvgIcon n="send" size={18} color="white"/>} style={{ marginTop: 24 }} onClick={() => { setToast('47개 질문이 47일에 걸쳐 발송됩니다 💌'); setTimeout(() => nav('home'), 1500); }}/>
        <div style={{ marginTop: 10, fontSize: 12, color: CP.ink4, textAlign: 'center' }}>하루 1건씩 · 어머니 컨디션 좋은 시간에 자동 발송</div>
      </div>
    </ChildScreen>
  );
}

// ─── L01c NOTIFICATIONS ─────────────────────────────────────────────────
function Notifications() {
  const { nav } = useChildApp();
  const [filter, setFilter] = React.useState('all');
  const items = [
    { ico: 'mother', t: '어머니가 답하셨어요', d: '결혼식 날 풍경 (5분 04초)', sub: '1995년 신혼여행 사진 포함', time: '방금 도착', new: true, go: 'storyPlay' },
    { ico: '🎂', t: '어머니가 좋아요 누르셨어요', d: '어제 오후 4시 보낸 사진', time: '12시간 전' },
    { ico: '🌸', t: '루틴 "좋아요" 응답', d: '오늘 아침 컨디션 좋음', time: '어제' },
    { ico: 'mother', t: '어머니가 답하셨어요', d: '스무 살 첫 상경 이야기', sub: '3분 12초', time: '5월 15일', go: 'storyPlay' },
  ];
  return (
    <ChildScreen id="04 알림">
      <ChildHeader title="알림" onBack={() => nav('home')}/>
      <div style={{ padding: '0 22px' }}>
        <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: '-0.028em' }}>알림</div>

        {/* Filter chips */}
        <div style={{ display: 'flex', gap: 8, marginTop: 16, marginBottom: 12 }}>
          {[
            { id: 'all', l: '전체' },
            { id: 'answer', l: '답변' },
            { id: 'like', l: '좋아요' },
            { id: 'risk', l: '위험' },
          ].map(f => (
            <button key={f.id} onClick={() => setFilter(f.id)} style={{
              padding: '6px 14px', borderRadius: 999, fontSize: 13, fontWeight: 500,
              background: filter === f.id ? CP.ink : CP.panel,
              color: filter === f.id ? 'white' : CP.ink,
            }}>{f.l}</button>
          ))}
        </div>

        <div>
          {items.map((it, i, arr) => (
            <React.Fragment key={i}>
              <button onClick={() => it.go && nav(it.go)} style={{
                width: '100%', padding: '14px 0',
                display: 'flex', gap: 14, alignItems: 'flex-start', textAlign: 'left', background: 'transparent',
              }}>
                {it.ico === 'mother' ? <MotherAvatar size={46}/> : (
                  <div style={{ width: 46, height: 46, borderRadius: 12, background: CP.mint100, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>{it.ico}</div>
                )}
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.018em' }}>{it.t}</span>
                    {it.new && <Chip kind="new" sm>NEW</Chip>}
                  </div>
                  <div style={{ fontSize: 13, color: CP.ink2, marginTop: 2 }}>{it.d}</div>
                  {it.sub && <div style={{ fontSize: 12, color: CP.ink3, marginTop: 2 }}>{it.sub}</div>}
                  <div style={{ fontSize: 11, color: CP.ink4, marginTop: 4 }}>{it.time}</div>
                </div>
              </button>
              {i < arr.length - 1 && <Divider/>}
            </React.Fragment>
          ))}
        </div>
      </div>
    </ChildScreen>
  );
}

// ─── L02c STORY PLAYBACK ────────────────────────────────────────────────
function StoryPlay() {
  const { nav, setToast } = useChildApp();
  const [playing, setPlaying] = React.useState(true);
  const [pos, setPos] = React.useState(102);
  const [liked, setLiked] = React.useState(false);
  React.useEffect(() => {
    if (playing) {
      const t = setInterval(() => setPos(p => p >= 304 ? 304 : p + 1), 100);
      return () => clearInterval(t);
    }
  }, [playing]);
  const fmt = (s) => `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
  return (
    <ChildScreen id="05 이야기 재생">
      <ChildHeader onBack={() => nav('notifications')}
        right={<button style={{ width: 36, height: 36, borderRadius: 18, background: CP.panel, display: 'flex', alignItems: 'center', justifyContent: 'center' }}><SvgIcon n="share" size={16} color={CP.ink2}/></button>}/>
      <div style={{ padding: '0 22px' }}>
        <div style={{ fontSize: 13, color: CP.ink3, fontWeight: 500, letterSpacing: '-0.005em' }}>💍 결혼</div>
        <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.028em', marginTop: 6, lineHeight: 1.15 }}>결혼식 날 풍경</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 6, fontSize: 13, color: CP.ink3 }}>
          <MotherAvatar size={20}/>
          <span>어머니가 답했어요 · 5/15 · 5분 04초</span>
        </div>

        <div style={{ marginTop: 24 }}>
          <ChildPhoto gradient="wedding" year="1995년 · 신혼여행" h={240} r={18}/>
        </div>

        {/* Player */}
        <div style={{ marginTop: 22, padding: '18px 0', borderTop: `0.5px solid ${CP.hairline}`, borderBottom: `0.5px solid ${CP.hairline}` }}>
          <div style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
            <button onClick={() => setPlaying(p => !p)} style={{
              width: 56, height: 56, borderRadius: '50%', background: CP.ink, flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {playing
                ? <div style={{ display: 'flex', gap: 3 }}><div style={{ width: 5, height: 18, background: 'white', borderRadius: 2 }}/><div style={{ width: 5, height: 18, background: 'white', borderRadius: 2 }}/></div>
                : <div style={{ width: 0, height: 0, borderLeft: '14px solid white', borderTop: '9px solid transparent', borderBottom: '9px solid transparent', marginLeft: 4 }}/>}
            </button>
            <div style={{ flex: 1 }}>
              <div style={{ height: 4, background: CP.ink5, borderRadius: 2, position: 'relative' }}>
                <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${pos/304*100}%`, background: CP.ink, borderRadius: 2 }}/>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 12, color: CP.ink3, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>
                <span>{fmt(pos)}</span><span>5:04</span>
              </div>
            </div>
          </div>

          {/* AI text */}
          <div style={{ marginTop: 16, padding: 14, background: CP.mint50, borderRadius: 12, fontSize: 14, color: CP.ink2, lineHeight: 1.55, fontStyle: 'italic' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontStyle: 'normal', fontSize: 10, color: CP.mintDeep, fontWeight: 700, marginBottom: 4, letterSpacing: 0.06, textTransform: 'uppercase' }}>
              <SvgIcon n="sparkle" size={11} color={CP.mintDeep}/> AI 자동 텍스트
            </div>
            "그 날 아침에 비가 와서 걱정했는데... 우산도 없고. 그래도 식이 시작될 즈음에는 거짓말처럼 해가 났어요. 그게 우리 인생 같아요."
          </div>
        </div>

        {/* Family */}
        <div style={{ marginTop: 24 }}>
          <SectionLabel>가족의 한마디 · 3</SectionLabel>
          {[
            { who: '손주 지우', msg: '할머니 멋있어요!', emoji: '👦', likes: 1 },
            { who: '동생', msg: '그 날 기억나네 ㅎㅎ', emoji: '🧓' },
            { who: '나 (원영)', msg: '💛 좋아요', emoji: 'me', mine: true },
          ].map((r, i, arr) => (
            <React.Fragment key={i}>
              <div style={{ padding: '10px 0', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                {r.emoji === 'me' ? <SelfAvatar size={32}/> : <span style={{ fontSize: 26, lineHeight: 1 }}>{r.emoji}</span>}
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{r.who}{r.mine && <span style={{ marginLeft: 6, padding: '1px 6px', background: CP.mint100, color: CP.mintDeep, fontSize: 9, borderRadius: 6, fontWeight: 700 }}>나</span>}</div>
                  <div style={{ fontSize: 13, color: CP.ink2, marginTop: 2 }}>{r.msg}</div>
                </div>
                {r.likes && <span style={{ fontSize: 11, color: CP.ink3 }}>💚 {r.likes}</span>}
              </div>
              {i < arr.length - 1 && <Divider/>}
            </React.Fragment>
          ))}
        </div>

        {/* Reply bar */}
        <div style={{ marginTop: 20, display: 'flex', gap: 8 }}>
          <button onClick={() => { setLiked(l => !l); setToast(liked ? '' : '💛 어머니에게 좋아요 전달됨'); }} style={{
            flex: 1, padding: 14, borderRadius: 999, background: liked ? CP.mintDeep : CP.panel,
            color: liked ? 'white' : CP.ink, fontSize: 15, fontWeight: 600,
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
            letterSpacing: '-0.018em',
          }}>{liked ? '💚 좋아요 ✓' : '💚 좋아요'}</button>
          <button onClick={() => nav('replyComment')} style={{ flex: 1, padding: 14, borderRadius: 999, background: CP.panel, color: CP.ink, fontSize: 15, fontWeight: 600, letterSpacing: '-0.018em' }}>💬 댓글</button>
        </div>
      </div>
    </ChildScreen>
  );
}

// ─── L04c REPLY COMMENT ─────────────────────────────────────────────────
function ReplyComment() {
  const { nav, setToast } = useChildApp();
  const [text, setText] = React.useState('엄마, 정말 감동이에요 💛');
  return (
    <ChildScreen id="06 댓글">
      <ChildHeader title="엄마에게 한마디" onBack={() => nav('storyPlay')}/>
      <div style={{ padding: '0 22px' }}>
        <div style={{ background: CP.panel, borderRadius: 18, padding: 16, display: 'flex', gap: 12, alignItems: 'flex-start' }}>
          <MotherAvatar size={40}/>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 12, color: CP.ink3 }}>어머니가 답했어요</div>
            <div style={{ fontSize: 14, color: CP.ink2, fontStyle: 'italic', marginTop: 4 }}>"그 날 아침에 비가 와서..."</div>
            <div style={{ marginTop: 6, fontSize: 11, color: CP.ink4 }}>💚 가족 좋아요 3 · 💬 댓글 1</div>
          </div>
        </div>

        <div style={{ marginTop: 24 }}>
          <SectionLabel>빠른 한마디</SectionLabel>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {['💛 감동이에요', '🥹 눈물나요', '❤️ 사랑해요'].map(q => (
              <button key={q} onClick={() => setText(q)} style={{
                padding: '10px 16px', borderRadius: 999,
                background: text === q ? CP.ink : CP.panel,
                color: text === q ? 'white' : CP.ink, fontSize: 13, fontWeight: 500,
              }}>{q}</button>
            ))}
          </div>
        </div>

        <div style={{ marginTop: 20 }}>
          <SectionLabel>직접 쓰기</SectionLabel>
          <div style={{ background: CP.panel, borderRadius: 14, padding: 14 }}>
            <textarea value={text} onChange={(e) => setText(e.target.value)}
              placeholder="짧고 따뜻한 한마디" maxLength={50}
              style={{ width: '100%', border: 0, resize: 'none', fontSize: 16, lineHeight: 1.5, outline: 'none', minHeight: 60, background: 'transparent', letterSpacing: '-0.015em' }}/>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 6 }}>
              <span style={{ fontSize: 11, color: CP.ink4 }}>어머니 화면에 표시돼요</span>
              <span style={{ fontSize: 11, color: CP.ink4 }}>{text.length}/50</span>
            </div>
          </div>
        </div>

        <ChildBtn full label="보내기" kind="accent" icon={<SvgIcon n="send" size={18} color="white"/>} style={{ marginTop: 24 }} onClick={() => { setToast('어머니에게 한마디 전달됨 💛'); setTimeout(() => nav('storyPlay'), 1200); }}/>

        <button style={{ width: '100%', marginTop: 10, padding: 14, fontSize: 14, color: CP.ink3, fontWeight: 500 }}>
          🎙 음성 답장 (곧 출시)
        </button>
      </div>
    </ChildScreen>
  );
}

Object.assign(window, { ChildHome, PhotoUpload, AiPreview, Notifications, StoryPlay, ReplyComment });
