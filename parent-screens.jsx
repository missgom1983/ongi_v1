// parent-screens.jsx — Apple-clean redesign · All screens

// ─── H01 HOME — Apple-style hero greeting + clean sections ──────────────
function ParentHome() {
  const { nav, state } = useApp();
  return (
    <Screen id="01 Home" bg={PP.white} padBottom={84}>
      {/* Hero — massive greeting */}
      <div style={{ padding: '60px 22px 0' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ fontSize: 14, color: PP.ink3, fontWeight: 500, letterSpacing: '-0.005em' }}>
              5월 20일 화요일 · ☀ 18°C
            </div>
            <div style={{ fontSize: 40, fontWeight: 700, letterSpacing: '-0.035em', lineHeight: 1.05, marginTop: 8, color: PP.ink }}>
              안녕하세요,<br/>{state.motherName} 어머니
            </div>
          </div>
          <button onClick={() => nav('lockscreen')} style={{ width: 40, height: 40, borderRadius: 20, background: PP.panel, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🔒</button>
        </div>
      </div>

      {/* Featured story card — full bleed image with overlay */}
      <div style={{ padding: '32px 22px 0' }}>
        <SectionLabel>오늘의 이야기</SectionLabel>
        <button onClick={() => nav('s01')} style={{
          width: '100%', borderRadius: 22, overflow: 'hidden', position: 'relative',
          background: PP.ink, textAlign: 'left', color: 'white',
        }}>
          <div style={{ height: 220, position: 'relative', background: 'linear-gradient(135deg, #2E7D68 0%, #1F4A3F 100%)' }}>
            <div style={{ position: 'absolute', right: -40, bottom: -40, width: 200, height: 200, border: '1.5px solid rgba(255,255,255,0.18)', borderRadius: '50%' }}/>
            <div style={{ position: 'absolute', right: -10, bottom: -10, width: 130, height: 130, border: '1.5px solid rgba(255,255,255,0.28)', borderRadius: '50%' }}/>
            <div style={{ position: 'absolute', right: 20, bottom: 20, width: 50, height: 50, background: 'rgba(255,255,255,0.18)', borderRadius: '50%' }}/>
            <div style={{ padding: 24, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <DaughterAvatar size={32}/>
                <span style={{ fontSize: 13, fontWeight: 500, opacity: 0.85 }}>딸 원영가 묻습니다</span>
              </div>
              <div>
                <div style={{ fontSize: 11, opacity: 0.6, fontWeight: 600, letterSpacing: 0.08, textTransform: 'uppercase', marginBottom: 4 }}>사진 동반</div>
                <div style={{ fontSize: 24, fontWeight: 700, letterSpacing: '-0.022em', lineHeight: 1.3 }}>
                  "스무 살에 서울 처음<br/>오셨을 때 어떠셨어요?"
                </div>
              </div>
            </div>
          </div>
        </button>
      </div>

      {/* Big 2-column tile grid */}
      <div style={{ padding: '24px 22px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <FlatTile onClick={() => nav('received')} emoji="📷" title="받은 사진" detail="3장 도착" badge="3"/>
        <FlatTile onClick={() => nav('family')} emoji="📞" title="딸에게 전화" detail="어제 저녁"/>
      </div>
      <div style={{ padding: '12px 22px 0', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
        <FlatTile onClick={() => nav('stories')} emoji="📖" title="내 이야기" detail="24편 모았어요" newBadge/>
        <FlatTile onClick={() => nav('medication')} emoji="💊" title="오늘 약" detail="1/3 · 다음 12시"/>
      </div>

      {/* Small inset row */}
      <div style={{ padding: '24px 22px 0' }}>
        <SectionLabel>오늘 컨디션</SectionLabel>
        <div style={{ background: PP.panel, borderRadius: 18, padding: '18px 20px', display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ fontSize: 44 }}>😊</span>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-0.02em' }}>잠 잘 잤어요</div>
            <div style={{ fontSize: 13, color: PP.ink3, marginTop: 2 }}>7시간 숙면 · 평소보다 깊은 잠</div>
          </div>
        </div>
      </div>

      {/* Help button — Apple-style flat danger */}
      <div style={{ padding: '28px 22px 0' }}>
        <button onClick={() => nav('help')} style={{
          width: '100%', padding: '18px', borderRadius: 16,
          background: 'white', color: PP.red, fontSize: 17, fontWeight: 600, letterSpacing: '-0.01em',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          boxShadow: `inset 0 0 0 1px ${PP.hairline}`,
        }}>
          <span style={{ fontSize: 20 }}>🆘</span> 도움 요청
        </button>
      </div>
    </Screen>
  );
}

function FlatTile({ onClick, emoji, title, detail, badge, newBadge }) {
  return (
    <button onClick={onClick} style={{
      background: PP.panel, borderRadius: 18, padding: 18,
      textAlign: 'left', position: 'relative',
      minHeight: 112, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <span style={{ fontSize: 32 }}>{emoji}</span>
        {badge && <span style={{ background: PP.red, color: 'white', fontSize: 11, padding: '3px 8px', borderRadius: 999, fontWeight: 700, letterSpacing: '-0.005em' }}>{badge}</span>}
        {newBadge && <Tag kind="new">NEW</Tag>}
      </div>
      <div>
        <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.022em', lineHeight: 1.2 }}>{title}</div>
        <div style={{ fontSize: 12, color: PP.ink3, marginTop: 4 }}>{detail}</div>
      </div>
    </button>
  );
}

// ─── S01 TODAY QUESTION ─────────────────────────────────────────────────
function TodayQuestion() {
  const { nav } = useApp();
  const [playing, setPlaying] = React.useState(false);
  React.useEffect(() => { if (playing) { const t = setTimeout(() => setPlaying(false), 4000); return () => clearTimeout(t); } }, [playing]);
  return (
    <Screen id="02 Today Question" bg={PP.white}>
      <Header onBack={() => nav('home')}/>
      <div style={{ padding: '8px 22px 0' }}>
        {/* Eyebrow */}
        <div style={{ fontSize: 13, color: PP.ink3, fontWeight: 500, letterSpacing: '-0.005em' }}>딸 원영가 묻습니다 · 방금 도착</div>
        {/* Massive question */}
        <div style={{ fontSize: 36, fontWeight: 700, letterSpacing: '-0.028em', lineHeight: 1.15, marginTop: 12, color: PP.ink }}>
          "스무 살에 서울 처음 오셨을 때<br/>어떠셨어요?"
        </div>

        {/* Avatar + play */}
        <div style={{ marginTop: 36, display: 'flex', alignItems: 'center', gap: 14 }}>
          <DaughterAvatar size={56} pulse={playing}/>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 16, fontWeight: 600, letterSpacing: '-0.01em' }}>딸 원영</div>
            <div style={{ fontSize: 13, color: PP.ink3, marginTop: 1 }}>5월 20일 화 · 음성 안내 있음</div>
          </div>
          <button onClick={() => setPlaying(p => !p)} style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '10px 16px', borderRadius: 999, background: PP.panel,
            fontSize: 14, fontWeight: 600, color: PP.ink,
          }}>
            {playing ? '⏸' : '🔊'} {playing ? '듣는 중' : '딸 목소리'}
          </button>
        </div>

        {playing && (
          <div style={{ marginTop: 20, display: 'flex', gap: 4, alignItems: 'center', height: 36, justifyContent: 'center' }}>
            {[...Array(28)].map((_, i) => (
              <div key={i} style={{
                width: 3, background: PP.mintDeep, borderRadius: 2,
                height: 6 + Math.abs(Math.sin(i * 0.6 + Date.now()/200)) * 26,
                animation: `waveDance ${0.6 + (i%4)*0.1}s ${i*0.05}s infinite alternate`,
              }}/>
            ))}
          </div>
        )}

        <div style={{ marginTop: 44 }}>
          <BigButton label="답변하기" kind="accent" onClick={() => nav('recording')}/>
          <button onClick={() => nav('home')} style={{ marginTop: 12, width: '100%', padding: '14px', color: PP.mintDeep, fontSize: 15, fontWeight: 500 }}>
            오늘은 건너뛰기
          </button>
        </div>

        <div style={{ marginTop: 24, padding: '14px 18px', background: PP.panel, borderRadius: 14, display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 22 }}>💛</span>
          <span style={{ fontSize: 13, color: PP.ink2, lineHeight: 1.45 }}>답하시면 딸이 가장 좋아해요. 가족 4명이 듣고 있어요.</span>
        </div>
      </div>
    </Screen>
  );
}

// ─── S02 RECORDING ──────────────────────────────────────────────────────
function Recording() {
  const { nav } = useApp();
  const [state, setState] = React.useState('idle');
  const [seconds, setSeconds] = React.useState(0);
  React.useEffect(() => {
    if (state === 'rec') {
      const t = setInterval(() => setSeconds(s => s + 1), 1000);
      return () => clearInterval(t);
    }
  }, [state]);
  const fmt = (s) => `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
  const dark = state === 'rec';
  return (
    <Screen id="03 Recording" bg={dark ? '#000' : PP.white}>
      <Header onBack={() => nav('s01')} theme={dark ? 'dark' : 'light'} transparent={dark}/>
      <div style={{ padding: '8px 22px', color: dark ? 'white' : PP.ink, transition: 'color 0.3s' }}>
        {/* Question card */}
        <div style={{ fontSize: 11, color: dark ? 'rgba(255,255,255,0.5)' : PP.ink3, fontWeight: 600, letterSpacing: 0.06, textTransform: 'uppercase' }}>질문</div>
        <div style={{ fontSize: 22, fontWeight: 600, lineHeight: 1.35, letterSpacing: '-0.022em', marginTop: 6 }}>
          "스무 살에 서울 처음 오셨을 때 어떠셨어요?"
        </div>

        {state === 'idle' ? (
          <div style={{ textAlign: 'center', marginTop: 60 }}>
            <div style={{ fontSize: 17, color: PP.ink2, marginBottom: 44, lineHeight: 1.55, letterSpacing: '-0.01em' }}>
              버튼을 <b>한 번 눌러</b> 시작하고,<br/>끝나면 <b>다시 한 번</b> 누르세요.
            </div>
            <button onClick={() => setState('rec')} style={{
              width: 140, height: 140, borderRadius: '50%',
              background: '#FF3B30', boxShadow: '0 18px 50px rgba(255,59,48,0.35), 0 0 0 8px rgba(255,59,48,0.08)',
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
              transition: 'transform 0.15s',
            }}
            onMouseDown={(e)=>e.currentTarget.style.transform='scale(0.95)'}
            onMouseUp={(e)=>e.currentTarget.style.transform='scale(1)'}
            >
              <div style={{ width: 60, height: 60, background: 'white', borderRadius: '50%' }}/>
            </button>
            <div style={{ marginTop: 32, fontSize: 14, color: PP.ink3, lineHeight: 1.55 }}>
              편하게 말씀하셔도 돼요.<br/>정리는 저희가 도와드립니다.
            </div>
          </div>
        ) : (
          <div style={{ textAlign: 'center', marginTop: 32 }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, padding: '6px 18px', borderRadius: 999, background: 'rgba(255,59,48,0.18)', fontSize: 15, fontWeight: 600, color: '#FF6B5C', marginBottom: 32 }}>
              <span style={{ width: 10, height: 10, background: '#FF3B30', borderRadius: '50%', animation: 'recBlink 1s infinite' }}/>
              REC · {fmt(seconds)}
            </div>

            <div style={{ height: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, marginBottom: 36 }}>
              {[...Array(32)].map((_, i) => (
                <div key={i} style={{
                  width: 4, background: PP.mint, borderRadius: 2,
                  height: 8 + Math.abs(Math.sin(i * 0.7 + seconds*1.5)) * 76,
                  animation: `waveDance ${0.6 + (i%4)*0.1}s infinite alternate`,
                }}/>
              ))}
            </div>

            <div style={{ fontSize: 14, opacity: 0.6, marginBottom: 32 }}>듣고 있어요...</div>

            <button onClick={() => nav('reviewRec')} style={{
              width: 130, height: 130, borderRadius: 28,
              background: 'white', boxShadow: '0 14px 40px rgba(0,0,0,0.4)',
              display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <div style={{ width: 48, height: 48, background: '#FF3B30', borderRadius: 6 }}/>
            </button>
            <div style={{ marginTop: 18, fontSize: 18, fontWeight: 600, letterSpacing: '-0.022em' }}>끝났어요</div>
          </div>
        )}
      </div>
    </Screen>
  );
}

// ─── S03 REVIEW RECORDING ───────────────────────────────────────────────
function ReviewRec() {
  const { nav, setToast } = useApp();
  const [playing, setPlaying] = React.useState(false);
  const [pos, setPos] = React.useState(0);
  React.useEffect(() => {
    if (playing) {
      const t = setInterval(() => setPos(p => p >= 192 ? 0 : p + 1), 50);
      return () => clearInterval(t);
    }
  }, [playing]);
  return (
    <Screen id="04 Review Recording" bg={PP.white}>
      <Header title="녹음 확인" onBack={() => nav('recording')}/>
      <div style={{ padding: '12px 22px' }}>
        <div style={{ fontSize: 11, color: PP.ink3, fontWeight: 600, letterSpacing: 0.06, textTransform: 'uppercase' }}>질문</div>
        <div style={{ fontSize: 17, fontWeight: 500, marginTop: 4, color: PP.ink2 }}>"스무 살에 서울 처음 오셨을 때..."</div>

        <div style={{ marginTop: 36, textAlign: 'center' }}>
          <div style={{ fontSize: 14, color: PP.ink3, fontWeight: 600, letterSpacing: '-0.005em' }}>방금 녹음한 답변</div>
          <div style={{ fontSize: 56, fontWeight: 700, letterSpacing: '-0.035em', marginTop: 4, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>3:12</div>
        </div>

        {/* Player */}
        <div style={{ marginTop: 28, padding: '20px 22px', background: PP.panel, borderRadius: 22 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <button onClick={() => setPlaying(p => !p)} style={{
              width: 60, height: 60, borderRadius: '50%', background: PP.ink, flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {playing
                ? <div style={{ display: 'flex', gap: 4 }}><div style={{ width: 5, height: 20, background: 'white', borderRadius: 2 }}/><div style={{ width: 5, height: 20, background: 'white', borderRadius: 2 }}/></div>
                : <div style={{ width: 0, height: 0, borderLeft: '16px solid white', borderTop: '11px solid transparent', borderBottom: '11px solid transparent', marginLeft: 5 }}/>}
            </button>
            <div style={{ flex: 1 }}>
              <div style={{ height: 6, background: PP.ink5, borderRadius: 3, position: 'relative' }}>
                <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${pos/192*100}%`, background: PP.ink, borderRadius: 3 }}/>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 12, color: PP.ink3, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>
                <span>{Math.floor(pos*0.04)}초</span><span>3:12</span>
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 40 }}>
          <BigButton label="딸에게 보내기" kind="accent" onClick={() => { setToast('💛 딸에게 보냈어요. 자서전에 추가됐어요.'); setTimeout(() => nav('stories'), 1200); }}/>
          <button onClick={() => nav('recording')} style={{ marginTop: 10, width: '100%', padding: 14, fontSize: 16, fontWeight: 500, color: PP.mintDeep }}>다시 녹음</button>
        </div>
      </div>
    </Screen>
  );
}

// ─── S04 PHOTO QUESTION ─────────────────────────────────────────────────
function PhotoQuestion() {
  const { nav } = useApp();
  return (
    <Screen id="05 Photo Question" bg={PP.white}>
      <Header onBack={() => nav('home')}/>
      <div style={{ padding: '8px 22px 0' }}>
        <div style={{ fontSize: 13, color: PP.ink3, fontWeight: 500 }}>이 사진 보니까 생각나세요?</div>
        <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: '-0.028em', lineHeight: 1.15, marginTop: 10 }}>
          "이때 어디로 가셨어요?<br/>어땠어요?"
        </div>

        <div style={{ marginTop: 28 }}>
          <PhotoPlaceholder gradient="wedding" year="1995년" label="신혼여행" h={280}/>
          <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, color: PP.ink3 }}>
            <DaughterAvatar size={22}/>
            <span>딸 원영가 보낸 사진 · 30년 전</span>
          </div>
        </div>

        <div style={{ marginTop: 32, display: 'flex', flexDirection: 'column', gap: 10 }}>
          <BigButton label="🎙  녹음으로 답변" kind="accent" onClick={() => nav('recording')}/>
          <BigButton label="💬  간단히 답변" kind="light" onClick={() => nav('mood')}/>
        </div>
        <div style={{ marginTop: 18, textAlign: 'center' }}>
          <button onClick={() => nav('home')} style={{ color: PP.mintDeep, fontSize: 14, fontWeight: 500 }}>다른 사진 보기 · 나중에</button>
        </div>
      </div>
    </Screen>
  );
}

// ─── S05 MOOD ───────────────────────────────────────────────────────────
function MoodCheck() {
  const { nav, setToast } = useApp();
  const [picked, setPicked] = React.useState(null);
  const moods = [
    { e: '😊', l: '좋아요' },
    { e: '😐', l: '보통이에요' },
    { e: '😴', l: '피곤해요' },
    { e: '😢', l: '안 좋아요' },
  ];
  return (
    <Screen id="06 Mood Check" bg={PP.white}>
      <Header onBack={() => nav('home')}/>
      <div style={{ padding: '8px 22px 0' }}>
        <div style={{ fontSize: 13, color: PP.ink3, fontWeight: 500 }}>딸 원영가 묻습니다</div>
        <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: '-0.028em', lineHeight: 1.1, marginTop: 10 }}>
          오늘 기분<br/>어떠세요?
        </div>

        <div style={{ marginTop: 36, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {moods.map(m => (
            <button key={m.l} onClick={() => { setPicked(m.l); setTimeout(() => { setToast(`💛 "${m.l}" 답변을 보냈어요`); setTimeout(() => nav('home'), 800); }, 300); }} style={{
              background: picked === m.l ? PP.ink : PP.panel, color: picked === m.l ? 'white' : PP.ink,
              padding: '18px 22px', borderRadius: 18,
              display: 'flex', alignItems: 'center', gap: 18,
              transition: 'transform 0.15s, background 0.15s, color 0.15s',
              transform: picked === m.l ? 'scale(0.98)' : 'scale(1)',
            }}>
              <span style={{ fontSize: 40 }}>{m.e}</span>
              <span style={{ fontSize: 22, fontWeight: 600, letterSpacing: '-0.022em' }}>{m.l}</span>
              {picked === m.l && <span style={{ marginLeft: 'auto', fontSize: 22 }}>✓</span>}
            </button>
          ))}
        </div>

        <div style={{ marginTop: 24, textAlign: 'center', fontSize: 13, color: PP.ink3 }}>1탭으로 답할 수 있어요</div>
      </div>
    </Screen>
  );
}

// ─── M01 MY STORIES ─────────────────────────────────────────────────────
function MyStories() {
  const { nav } = useApp();
  const topics = [
    { e: '🌸', n: 5, l: '어린시절' },
    { e: '💍', n: 4, l: '결혼' },
    { e: '🍚', n: 6, l: '음식' },
    { e: '👨‍👩‍👧', n: 5, l: '가족' },
    { e: '✈', n: 4, l: '여행' },
  ];
  const stories = [
    { e: '🌸', t: '스무 살 첫 상경', d: '5월 19일', dur: '3:12', likes: 4, gradient: 'spring' },
    { e: '💍', t: '결혼식 날 풍경', d: '5월 15일', dur: '5:04', likes: 7, photo: true, fav: true, gradient: 'wedding' },
    { e: '👨‍👩‍👧', t: '딸의 첫 등교', d: '5월 8일', dur: '2:50', likes: 12, photo: true, fav: true, gradient: 'family' },
    { e: '🍚', t: '어머니의 김치', d: '5월 12일', dur: '4:22', likes: 5, gradient: 'home' },
  ];
  return (
    <Screen id="07 My Stories" bg={PP.white} padBottom={84}>
      {/* Hero number */}
      <div style={{ padding: '60px 22px 0' }}>
        <div style={{ fontSize: 14, color: PP.ink3, fontWeight: 500 }}>지금까지 모은 이야기</div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 4 }}>
          <span style={{ fontSize: 80, fontWeight: 700, letterSpacing: '-0.045em', lineHeight: 1, color: PP.ink }}>24</span>
          <span style={{ fontSize: 28, color: PP.ink3, fontWeight: 600, letterSpacing: '-0.025em' }}>편</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
          <Tag kind="mint">최근 1주 +3편</Tag>
          <span style={{ fontSize: 12, color: PP.ink3 }}>· 평균 3분 30초</span>
        </div>
      </div>

      {/* Topics */}
      <div style={{ padding: '32px 0 0' }}>
        <div style={{ padding: '0 22px' }}>
          <SectionLabel>주제별로 보기</SectionLabel>
        </div>
        <div style={{ display: 'flex', gap: 10, overflowX: 'auto', padding: '0 22px' }}>
          {topics.map(t => (
            <div key={t.l} style={{
              flexShrink: 0, padding: '14px 18px', borderRadius: 18, background: PP.panel,
              display: 'flex', alignItems: 'center', gap: 10, fontSize: 14,
            }}>
              <span style={{ fontSize: 22 }}>{t.e}</span>
              <span style={{ fontWeight: 600, color: PP.ink }}>{t.l}</span>
              <span style={{ color: PP.ink3 }}>{t.n}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Recent stories */}
      <div style={{ padding: '32px 22px 0' }}>
        <SectionLabel>최근 이야기</SectionLabel>
      </div>
      <div>
        {stories.map((s, i) => (
          <React.Fragment key={i}>
            <button onClick={() => nav('storyDetail', s)} style={{
              width: '100%', padding: '14px 22px',
              display: 'flex', gap: 14, alignItems: 'center', textAlign: 'left',
              background: 'white',
            }}>
              <div style={{ width: 64, height: 64, borderRadius: 14, overflow: 'hidden', flexShrink: 0 }}>
                {s.photo
                  ? <PhotoPlaceholder gradient={s.gradient} h={64} r={14}/>
                  : <div style={{ width: '100%', height: '100%', background: PP.mint100, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 32 }}>{s.e}</div>}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                  <span style={{ fontSize: 17, fontWeight: 600, letterSpacing: '-0.018em' }}>{s.t}</span>
                  {s.fav && <span style={{ color: PP.sand }}>⭐</span>}
                </div>
                <div style={{ fontSize: 13, color: PP.ink3, marginTop: 2 }}>{s.d} · {s.dur}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6 }}>
                  {s.photo && <Tag>📷 사진</Tag>}
                  <Tag kind="mint">💚 {s.likes}</Tag>
                </div>
              </div>
              <span style={{ color: PP.ink4, fontSize: 18 }}>›</span>
            </button>
            {i < stories.length - 1 && <Divider inset={22}/>}
          </React.Fragment>
        ))}
      </div>
    </Screen>
  );
}

// ─── M02 STORY DETAIL ───────────────────────────────────────────────────
function StoryDetail({ story }) {
  const { nav } = useApp();
  const [playing, setPlaying] = React.useState(true);
  const [pos, setPos] = React.useState(102);
  React.useEffect(() => {
    if (playing) {
      const t = setInterval(() => setPos(p => p >= 304 ? 304 : p + 1), 100);
      return () => clearInterval(t);
    }
  }, [playing]);
  const s = story || { t: '결혼식 날 풍경', d: '2026년 5월 15일 · 5분 04초', topic: '💍 결혼', gradient: 'wedding', year: '1995년 신혼여행' };
  const fmt = (s) => `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
  return (
    <Screen id="08 Story Detail" bg={PP.white}>
      <Header onBack={() => nav('stories')} right={<button style={{ color: PP.mintDeep, fontSize: 17, fontWeight: 400 }}>↗</button>}/>
      <div style={{ padding: '0 22px' }}>
        <div style={{ fontSize: 12, color: PP.ink3, fontWeight: 600, letterSpacing: '-0.005em' }}>{s.topic || '💍 결혼'}</div>
        <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: '-0.028em', marginTop: 6, lineHeight: 1.15 }}>{s.t}</div>
        <div style={{ fontSize: 13, color: PP.ink3, marginTop: 6 }}>{s.d}</div>

        <div style={{ marginTop: 24 }}>
          <PhotoPlaceholder gradient={s.gradient || 'wedding'} year={s.year || '1995년'} label={s.year || '1995년 신혼여행'} h={260}/>
        </div>

        {/* Player */}
        <div style={{ marginTop: 24, padding: '18px 0', borderTop: `0.5px solid ${PP.hairline}`, borderBottom: `0.5px solid ${PP.hairline}` }}>
          <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <button onClick={() => setPlaying(p => !p)} style={{
              width: 56, height: 56, borderRadius: '50%', background: PP.ink, flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {playing
                ? <div style={{ display: 'flex', gap: 3 }}><div style={{ width: 5, height: 18, background: 'white', borderRadius: 2 }}/><div style={{ width: 5, height: 18, background: 'white', borderRadius: 2 }}/></div>
                : <div style={{ width: 0, height: 0, borderLeft: '14px solid white', borderTop: '9px solid transparent', borderBottom: '9px solid transparent', marginLeft: 4 }}/>}
            </button>
            <div style={{ flex: 1 }}>
              <div style={{ height: 4, background: PP.ink5, borderRadius: 2, position: 'relative' }}>
                <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${pos/304*100}%`, background: PP.ink, borderRadius: 2 }}/>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8, fontSize: 12, color: PP.ink3, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>
                <span>{fmt(pos)}</span><span>5:04</span>
              </div>
            </div>
          </div>
          <div style={{ marginTop: 16, fontSize: 15, color: PP.ink2, fontStyle: 'italic', lineHeight: 1.55 }}>
            "그 날 아침에 비가 와서 걱정했는데..."
          </div>
        </div>

        {/* Family reactions */}
        <div style={{ marginTop: 24 }}>
          <SectionLabel>가족의 한마디</SectionLabel>
          {[
            { who: '딸 원영', msg: '엄마, 듣고 울 뻔했어요 💛', ico: '👩' },
            { who: '손주 지우', msg: '할머니 멋있어요!', ico: '👦' },
            { who: '동생', msg: '그 날 기억나네 ㅎㅎ', ico: '🧓' },
          ].map((r, i, arr) => (
            <React.Fragment key={i}>
              <div style={{ padding: '14px 0', display: 'flex', gap: 12, alignItems: 'flex-start' }}>
                <span style={{ fontSize: 28, lineHeight: 1 }}>{r.ico}</span>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{r.who}</div>
                  <div style={{ fontSize: 14, color: PP.ink2, marginTop: 2, lineHeight: 1.45 }}>{r.msg}</div>
                </div>
              </div>
              {i < arr.length - 1 && <Divider/>}
            </React.Fragment>
          ))}
        </div>
        <div style={{ marginTop: 20, fontSize: 13, color: PP.ink3, paddingBottom: 18 }}>💚 7개의 좋아요 · 💬 3개의 댓글</div>
      </div>
    </Screen>
  );
}

// ─── R01 RECEIVED PHOTOS ────────────────────────────────────────────────
function Received() {
  const { nav } = useApp();
  const [idx, setIdx] = React.useState(0);
  const photos = [
    { gradient: 'park', caption: '오랜만에 한강 다녀왔어요!', time: '오늘 오후 2시' },
    { gradient: 'cake', caption: '지우 생일이에요 🎂', time: '어제' },
    { gradient: 'ocean', caption: '바다 보고 왔어요', time: '5/15' },
  ];
  const p = photos[idx];
  return (
    <Screen id="09 Received Photos" bg={PP.white}>
      <Header onBack={() => nav('home')}/>
      <div style={{ padding: '0 22px' }}>
        <div style={{ fontSize: 13, color: PP.ink3, fontWeight: 500 }}>딸 원영가 보냈어요 · {idx + 1} / {photos.length}</div>
        <PhotoPlaceholder gradient={p.gradient} h={380} r={22}/>
        <div style={{ marginTop: 20 }}>
          <div style={{ fontSize: 22, fontWeight: 600, lineHeight: 1.3, letterSpacing: '-0.022em' }}>"{p.caption}"</div>
          <div style={{ fontSize: 13, color: PP.ink3, marginTop: 6 }}>{p.time}</div>
        </div>

        <div style={{ display: 'flex', justifyContent: 'center', gap: 6, marginTop: 24 }}>
          {photos.map((_, i) => (
            <div key={i} style={{
              width: i === idx ? 22 : 7, height: 7, borderRadius: 4,
              background: i === idx ? PP.ink : PP.ink5, transition: 'all 0.3s',
            }}/>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12, marginTop: 32 }}>
          <button onClick={() => setIdx(i => Math.max(0, i-1))} disabled={idx===0} style={{
            padding: '18px', borderRadius: 999, background: PP.panel, fontSize: 17, fontWeight: 600,
            color: idx===0 ? PP.ink4 : PP.ink, letterSpacing: '-0.018em',
          }}>← 이전</button>
          <button onClick={() => setIdx(i => Math.min(photos.length-1, i+1))} disabled={idx===photos.length-1} style={{
            padding: '18px', borderRadius: 999, background: PP.ink, fontSize: 17, fontWeight: 600,
            color: idx===photos.length-1 ? 'rgba(255,255,255,0.4)' : 'white', letterSpacing: '-0.018em',
          }}>다음 →</button>
        </div>
      </div>
    </Screen>
  );
}

// ─── C01 FAMILY (call) ──────────────────────────────────────────────────
function Family() {
  const { nav } = useApp();
  return (
    <Screen id="10 Family Call" bg={PP.white}>
      <Header onBack={() => nav('home')}/>
      <div style={{ padding: '20px 22px 0', textAlign: 'center' }}>
        <div style={{ display: 'inline-block', marginTop: 20 }}>
          <DaughterAvatar size={180}/>
        </div>
        <div style={{ marginTop: 28, fontSize: 32, fontWeight: 700, letterSpacing: '-0.028em' }}>딸 원영</div>
        <div style={{ fontSize: 14, color: PP.ink3, marginTop: 4 }}>마지막 통화 어제 저녁 7시</div>
        <div style={{ marginTop: 14, display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 14px', borderRadius: 999, background: PP.mint100, color: PP.mintDeep, fontSize: 13, fontWeight: 600 }}>
          <span style={{ width: 8, height: 8, background: PP.mint, borderRadius: '50%' }}/>
          지금 받을 수 있어요
        </div>

        <div style={{ marginTop: 60 }}>
          <button onClick={() => nav('inCall')} style={{
            width: 92, height: 92, borderRadius: '50%', background: PP.mint,
            boxShadow: '0 18px 50px rgba(79,184,158,0.4), 0 0 0 8px rgba(79,184,158,0.12)',
            display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
            animation: 'callPulse 2s infinite',
          }}>
            <span style={{ fontSize: 36 }}>📞</span>
          </button>
          <div style={{ marginTop: 14, fontSize: 17, fontWeight: 600, letterSpacing: '-0.018em' }}>전화하기</div>
        </div>
      </div>
    </Screen>
  );
}

// ─── C02 IN-CALL ────────────────────────────────────────────────────────
function InCall() {
  const { nav } = useApp();
  const [sec, setSec] = React.useState(0);
  React.useEffect(() => { const t = setInterval(() => setSec(s => s+1), 1000); return () => clearInterval(t); }, []);
  const fmt = (s) => `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
  return (
    <Screen id="11 In Call" bg="#0F0F12">
      <div style={{ paddingTop: 100, color: 'white', textAlign: 'center' }}>
        <div style={{ fontSize: 13, opacity: 0.6, fontWeight: 500 }}>통화 중</div>
        <div style={{ display: 'inline-block', marginTop: 30 }}>
          <DaughterAvatar size={160} pulse/>
        </div>
        <div style={{ marginTop: 24, fontSize: 32, fontWeight: 700, letterSpacing: '-0.028em' }}>딸 원영</div>
        <div style={{ marginTop: 8, fontSize: 17, opacity: 0.65, fontVariantNumeric: 'tabular-nums', letterSpacing: '-0.018em' }}>{fmt(sec)}</div>

        <div style={{ position: 'absolute', bottom: 60, left: 22, right: 22 }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 14, marginBottom: 28 }}>
            {[{ e: '🔇', l: '음소거' }, { e: '🔊', l: '스피커' }, { e: '📷', l: '영상' }].map(c => (
              <button key={c.l} style={{
                background: 'rgba(255,255,255,0.14)', borderRadius: 18, padding: '18px 0',
                color: 'white', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6,
              }}>
                <span style={{ fontSize: 26 }}>{c.e}</span>
                <span style={{ fontSize: 12, fontWeight: 500 }}>{c.l}</span>
              </button>
            ))}
          </div>
          <button onClick={() => nav('callEnd')} style={{
            width: 78, height: 78, borderRadius: '50%', background: PP.red,
            boxShadow: '0 10px 30px rgba(255,59,48,0.4)',
            margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <span style={{ fontSize: 32, transform: 'rotate(135deg)' }}>📞</span>
          </button>
        </div>
      </div>
    </Screen>
  );
}

// ─── C03 CALL END ───────────────────────────────────────────────────────
function CallEnd() {
  const { nav } = useApp();
  return (
    <Screen id="12 Call End" bg={PP.white}>
      <Header onBack={() => nav('home')} transparent/>
      <div style={{ padding: '12px 22px 0', textAlign: 'center' }}>
        <div style={{
          width: 88, height: 88, borderRadius: '50%', background: PP.mint,
          margin: '8px auto 0', display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <span style={{ fontSize: 44, color: 'white' }}>✓</span>
        </div>
        <div style={{ marginTop: 22, fontSize: 28, fontWeight: 700, letterSpacing: '-0.028em' }}>통화 끝났어요</div>
        <div style={{ marginTop: 4, fontSize: 14, color: PP.ink3 }}>2분 34초 통화</div>

        <div style={{ marginTop: 32, background: PP.panel, borderRadius: 18, padding: 20, textAlign: 'left' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, fontWeight: 600, color: PP.mintDeep, marginBottom: 10, letterSpacing: '-0.005em' }}>🤖 자동 메모</div>
          <div style={{ fontSize: 16, color: PP.ink, lineHeight: 1.55, letterSpacing: '-0.015em' }}>
            딸과 손주 학교 이야기 · 다음 주 방문 예정 · 어머니 건강 좋다고 하심
          </div>
          <Divider style={{ margin: '14px 0' }}/>
          <div style={{ fontSize: 13, color: PP.ink3 }}>💬 딸도 메모 받았어요</div>
        </div>

        <div style={{ marginTop: 32 }}>
          <BigButton label="확인" kind="primary" onClick={() => nav('home')}/>
        </div>
      </div>
    </Screen>
  );
}

// ─── D01 MEDICATION ─────────────────────────────────────────────────────
function Medication() {
  const { nav, setToast } = useApp();
  const [state, setState] = React.useState('alert');
  return (
    <Screen id="13 Medication" bg={PP.white}>
      <Header onBack={() => nav('home')}/>
      <div style={{ padding: '0 22px' }}>
        {state === 'alert' ? (
          <>
            <div style={{ fontSize: 13, color: PP.ink3, fontWeight: 500 }}>약 드시는 시간</div>
            <div style={{ fontSize: 56, fontWeight: 700, letterSpacing: '-0.035em', lineHeight: 1, marginTop: 10 }}>혈압약</div>
            <div style={{ fontSize: 17, color: PP.mintDeep, fontWeight: 600, marginTop: 10, letterSpacing: '-0.018em' }}>지금 드세요</div>

            <div style={{ marginTop: 32, padding: 24, background: PP.panel, borderRadius: 22, textAlign: 'center' }}>
              <div style={{ fontSize: 88 }}>💊</div>
              <div style={{ marginTop: 12, fontSize: 14, color: PP.ink3 }}>오전 9시</div>
              <div style={{ fontSize: 17, fontWeight: 600, marginTop: 2, letterSpacing: '-0.018em' }}>흰색 작은 알 1개</div>
            </div>

            <div style={{ marginTop: 36 }}>
              <BigButton label="다 먹었어요" kind="accent" onClick={() => setState('done')}/>
              <button onClick={() => { setToast('30분 후 다시 알려드릴게요'); setTimeout(() => nav('home'), 1200); }} style={{ marginTop: 12, width: '100%', padding: 14, fontSize: 15, fontWeight: 500, color: PP.mintDeep }}>나중에 알림</button>
            </div>
          </>
        ) : (
          <div style={{ textAlign: 'center' }}>
            <div style={{
              width: 110, height: 110, borderRadius: '50%', background: PP.mint,
              margin: '20px auto 0', display: 'flex', alignItems: 'center', justifyContent: 'center',
              animation: 'pop 0.5s cubic-bezier(0.34,1.56,0.64,1)',
            }}>
              <span style={{ fontSize: 60, color: 'white' }}>✓</span>
            </div>
            <div style={{ marginTop: 26, fontSize: 34, fontWeight: 700, letterSpacing: '-0.028em' }}>잘 하셨어요!</div>
            <div style={{ marginTop: 6, fontSize: 17, color: PP.ink3, letterSpacing: '-0.018em' }}>혈압약 복용 완료</div>

            <div style={{ marginTop: 32, padding: 18, background: PP.panel, borderRadius: 18, textAlign: 'left' }}>
              <div style={{ fontSize: 12, color: PP.ink3, fontWeight: 600, letterSpacing: '-0.005em' }}>다음 약</div>
              <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 14 }}>
                <span style={{ fontSize: 36 }}>💊</span>
                <div>
                  <div style={{ fontSize: 20, fontWeight: 600, letterSpacing: '-0.022em' }}>당뇨약</div>
                  <div style={{ fontSize: 13, color: PP.ink3 }}>오후 12시</div>
                </div>
              </div>
            </div>

            <div style={{ marginTop: 16, padding: '14px 18px', background: PP.sand50, borderRadius: 14, fontSize: 14, color: '#8B6F3D', fontWeight: 600 }}>
              🔥 12일 연속 복용
            </div>

            <div style={{ marginTop: 32 }}>
              <BigButton label="홈으로" kind="primary" onClick={() => nav('home')}/>
            </div>
          </div>
        )}
      </div>
    </Screen>
  );
}

// ─── D03 HELP ───────────────────────────────────────────────────────────
function Help() {
  const { nav } = useApp();
  return (
    <Screen id="14 Help" bg={PP.white}>
      <Header onBack={() => nav('home')}/>
      <div style={{ padding: '0 22px' }}>
        <div style={{ fontSize: 13, color: PP.ink3, fontWeight: 500 }}>도움</div>
        <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: '-0.028em', lineHeight: 1.1, marginTop: 10 }}>
          어떤 도움이<br/>필요하세요?
        </div>

        <div style={{ marginTop: 36, display: 'flex', flexDirection: 'column', gap: 12 }}>
          {[
            { e: '📞', t: '딸 원영에게 연결', d: '바로 통화 시작', go: 'family', fg: PP.mintDeep },
            { e: '🚨', t: '119 응급 전화', d: '위급한 상황일 때', go: 'emergency', fg: PP.red },
            { e: '💚', t: '온기 도우미', d: '전담사회복지사 연결', go: 'home', fg: PP.mintDeep },
          ].map((o, i) => (
            <button key={i} onClick={() => nav(o.go)} style={{
              background: PP.panel, padding: '22px 20px', borderRadius: 18,
              display: 'flex', alignItems: 'center', gap: 16,
              textAlign: 'left', transition: 'transform 0.15s',
            }}>
              <span style={{ fontSize: 44 }}>{o.e}</span>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 19, fontWeight: 600, color: o.fg, letterSpacing: '-0.018em' }}>{o.t}</div>
                <div style={{ fontSize: 13, color: PP.ink3, marginTop: 2 }}>{o.d}</div>
              </div>
              <span style={{ color: PP.ink4, fontSize: 22 }}>›</span>
            </button>
          ))}
        </div>

        <div style={{ marginTop: 28, textAlign: 'center', fontSize: 13, color: PP.ink3 }}>🔒 24시간 도와드릴 수 있어요</div>
      </div>
    </Screen>
  );
}

// ─── X01 EMERGENCY ──────────────────────────────────────────────────────
function Emergency() {
  const { nav } = useApp();
  return (
    <Screen id="15 Emergency 119" bg={PP.red}>
      <Header onBack={() => nav('help')} theme="dark" transparent/>
      <div style={{ padding: '0 22px', color: 'white', textAlign: 'center' }}>
        <div style={{ fontSize: 13, opacity: 0.85, fontWeight: 500, marginTop: 16 }}>긴급 상황</div>
        <div style={{ fontSize: 120, fontWeight: 800, letterSpacing: '-0.045em', lineHeight: 1, marginTop: 8 }}>119</div>
        <div style={{ fontSize: 18, opacity: 0.85, marginTop: 6 }}>소방·구급</div>

        <div style={{ marginTop: 36, background: 'rgba(0,0,0,0.18)', borderRadius: 18, padding: 20, textAlign: 'left' }}>
          <div style={{ fontSize: 12, opacity: 0.85, fontWeight: 600, marginBottom: 8 }}>📍 내 위치 자동 전송</div>
          <div style={{ fontSize: 18, fontWeight: 600, letterSpacing: '-0.018em' }}>서울 양천구 목동</div>
          <div style={{ fontSize: 15, opacity: 0.9, marginTop: 2 }}>OO아파트 101동 401호</div>
          <div style={{ marginTop: 8, fontSize: 12, opacity: 0.7 }}>정확도 ±5m</div>
        </div>

        <div style={{ marginTop: 14, background: 'rgba(0,0,0,0.18)', borderRadius: 14, padding: 14, fontSize: 14, fontWeight: 500 }}>
          💌 딸에게도 알림 갑니다
        </div>

        <button onClick={() => { alert('실제 환경에서는 119에 즉시 발신됩니다.'); nav('home'); }} style={{
          marginTop: 32, width: '100%', padding: '22px', borderRadius: 999, background: 'white', color: PP.red,
          fontSize: 22, fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10,
          letterSpacing: '-0.022em',
          boxShadow: '0 14px 40px rgba(0,0,0,0.25)',
        }}>📞 지금 전화</button>
        <button onClick={() => nav('help')} style={{ marginTop: 14, width: '100%', padding: 14, color: 'rgba(255,255,255,0.7)', fontSize: 14, fontWeight: 500 }}>취소</button>
      </div>
    </Screen>
  );
}

// ─── L01 LOCKSCREEN WIDGET ──────────────────────────────────────────────
function Lockscreen() {
  const { nav } = useApp();
  return (
    <Screen id="16 Lockscreen Widget" bg="#0F1A2B">
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg, #6BA0B8 0%, #2C4A6B 70%, #0F1A2B 100%)' }}/>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 20%, rgba(255,220,160,0.20), transparent 60%)' }}/>

      <div style={{ position: 'relative', zIndex: 1, padding: '64px 18px 0', color: 'white', textAlign: 'center' }}>
        <div style={{ fontSize: 14, opacity: 0.9, fontWeight: 500 }}>5월 19일 · 화요일</div>
        <div style={{ fontSize: 88, fontWeight: 300, letterSpacing: '-0.045em', marginTop: -4, fontVariantNumeric: 'tabular-nums' }}>10:23</div>

        {/* Widget — Apple-style large rectangle */}
        <div style={{
          marginTop: 18, background: 'rgba(255,255,255,0.18)', borderRadius: 20, padding: 14, textAlign: 'left',
          backdropFilter: 'saturate(180%) blur(20px)', WebkitBackdropFilter: 'saturate(180%) blur(20px)',
          border: '0.5px solid rgba(255,255,255,0.18)',
        }}>
          <div style={{ fontSize: 11, opacity: 0.9, fontWeight: 600, letterSpacing: 0.06, textTransform: 'uppercase', marginBottom: 10 }}>On-Gi</div>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '6px 0' }}>
            <DaughterAvatar size={36}/>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.018em' }}>딸 원영</div>
              <div style={{ fontSize: 11, opacity: 0.7 }}>마지막 통화 어제</div>
            </div>
            <button style={{ padding: '8px 14px', background: PP.mint, color: 'white', borderRadius: 999, fontSize: 12, fontWeight: 600 }}>📞 전화</button>
          </div>
          <div style={{ height: 0.5, background: 'rgba(255,255,255,0.18)', margin: '6px 0' }}/>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '6px 0' }}>
            <div style={{ width: 36, height: 36, background: 'rgba(255,255,255,0.18)', borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20 }}>💊</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.018em' }}>혈압약 완료</div>
              <div style={{ fontSize: 11, opacity: 0.7 }}>오전 9시 ✓</div>
            </div>
          </div>
          <div style={{ height: 0.5, background: 'rgba(255,255,255,0.18)', margin: '6px 0' }}/>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '6px 0' }}>
            <div style={{ width: 36, height: 36, background: PP.sand, borderRadius: 10, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>📷</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: '-0.018em' }}>새 사진 3장</div>
              <div style={{ fontSize: 11, opacity: 0.7 }}>딸이 보냈어요 · 방금</div>
            </div>
            <Tag kind="new">NEW</Tag>
          </div>
        </div>

        <button onClick={() => nav('s01')} style={{
          marginTop: 12, width: '100%', background: 'rgba(46,125,104,0.55)',
          backdropFilter: 'saturate(180%) blur(20px)', WebkitBackdropFilter: 'saturate(180%) blur(20px)',
          borderRadius: 20, padding: 14, textAlign: 'left',
          border: '0.5px solid rgba(255,255,255,0.18)', color: 'white',
        }}>
          <div style={{ fontSize: 11, opacity: 0.9, fontWeight: 600, letterSpacing: 0.06, textTransform: 'uppercase' }}>💭 오늘의 질문 도착</div>
          <div style={{ fontSize: 16, fontWeight: 600, marginTop: 6, letterSpacing: '-0.018em' }}>"엄마, 서울 처음 오셨을 때..."</div>
          <div style={{ marginTop: 6, fontSize: 12, opacity: 0.85 }}>탭해서 답하기 →</div>
        </button>

        <button onClick={() => nav('home')} style={{ position: 'absolute', bottom: 60, left: '50%', transform: 'translateX(-50%)', padding: '10px 18px', borderRadius: 999, background: 'rgba(255,255,255,0.22)', color: 'white', fontSize: 13, fontWeight: 500, backdropFilter: 'blur(20px)' }}>
          앱으로 돌아가기
        </button>
      </div>
    </Screen>
  );
}

Object.assign(window, {
  ParentHome, TodayQuestion, Recording, ReviewRec, PhotoQuestion, MoodCheck,
  MyStories, StoryDetail, Received, Family, InCall, CallEnd,
  Medication, Help, Emergency, Lockscreen,
});
