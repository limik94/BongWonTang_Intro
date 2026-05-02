const { useState, useEffect, useRef, useCallback } = React;

const POSTERS = [
  {
    num: "01",
    titleKo: "메타진주",
    titleEn: "Meta Jinju",
    artist: "이동재",
    artistEn: "Lee Dong-jae",
    venue: "봉원탕 B1 탈의실",
    venueEn: "BongWonTang B1, Dressing Room",
    medium: "Digital · Virtual Landscape",
    desc: "진주의 역사적 장소를 디지털 신호로 재구성한 가상 풍경. 과거의 문화향유 방식을 메타버스의 문법으로 풀어내어 도시를 즐기는 새로운 감각을 제안합니다.",
    img: "assets/poster-02-meta-jinju.png",
    sideL: "META JINJU / DIGITAL LANDSCAPE",
    sideR: "001 / 004 — LEE DONG·JAE",
  },
  {
    num: "02",
    titleKo: "숨결의 입자",
    titleEn: "Particles of Breath",
    artist: "유해린",
    artistEn: "Yoo Hae-rin",
    venue: "토브아카이브 1F",
    venueEn: "TOV Archive 1F",
    medium: "Drawing · Graphite & Water",
    desc: "흑연과 물의 우연한 번짐 속에 아이의 슬픔을 어루만지는 손길을 담습니다. 작가의 온몸으로 퍼뜨린 입자들은 경계를 허물고, 우리 각자의 내면과 포개집니다.",
    img: "assets/poster-03-particles.png",
    sideL: "PARTICLES OF BREATH / DRAWING",
    sideR: "002 / 004 — YOO HAE·RIN",
  },
  {
    num: "03",
    titleKo: "기억의 지층",
    titleEn: "Sounds of Memory",
    artist: "김문정",
    artistEn: "Kim Mun-jeong",
    venue: "토브아카이브 3F",
    venueEn: "TOV Archive 3F",
    medium: "Sound Installation",
    desc: "형태를 잃어가는 일상의 소리들을 공간 안에 층위별로 배치합니다. 관객의 접촉에 의해 되살아나는 소리들은 이해보다 먼저 몸에 도달하는 기억의 열쇠가 됩니다.",
    img: "assets/poster-04-memory.png",
    sideL: "SOUNDS OF MEMORY / SOUND",
    sideR: "003 / 004 — KIM MUN·JEONG",
  },
  {
    num: "04",
    titleKo: "시간의 겹",
    titleEn: "Layer of Time",
    artist: "박성진, 강아란",
    artistEn: "Park Seong-jin, Kang A-ran",
    venue: "봉원탕 B1 남탕",
    venueEn: "BongWonTang B1, Men's Bath",
    medium: "Photography · Light · Time",
    desc: "이 작업은 이미지와 빛, 그리고 시간의 층위를 다룬다. 물과 소리, 그리고 사람의 움직임이 반복되던 이 공간에는 사라진 시간이 아닌, 겹쳐진 시간의 층이 남아 있다.",
    img: "assets/poster-01-layer-of-time.png",
    sideL: "LAYER OF TIME / PHOTOGRAPHY",
    sideR: "004 / 004 — PARK & KANG",
  },
];

const AUTOPLAY_MS = 6500;

function Topbar() {
  return (
    <div className="topbar">
      <div className="left">
        <span className="live-dot"></span>
        <span>NOW ON · 2026.05.05 — 06.04</span>
      </div>
      <div className="brand">
        <div className="ko">봉원탕</div>
        <div className="en">BONGWONTANG · ARCHIVING EXHIBITION</div>
      </div>
      <div className="right">
        <a href="#about">ABOUT</a>
        <a href="#program">PROGRAM</a>
        <a href="#visit">VISIT</a>
        <a href="#book">RESERVE</a>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <div className="hero">
      <div className="eyebrow">2026 · SPRING · BONGWONTANG ARCHIVING</div>
      <h1>Bath of <em>Memory</em>, Bath of <em>Light</em></h1>
      <div className="ko-sub">목 욕 탕 의 시 간 을 다 시 잠 그 다</div>
    </div>
  );
}

function Marquee() {
  const items = [
    "BONGWONTANG ARCHIVING EXHIBITION",
    "메타진주",
    "숨결의 입자",
    "기억의 지층",
    "시간의 겹",
    "2026.05.05 — 06.04",
    "JINJU · UIBYEONG-RO 134",
    "TUE — FRI · 11:00 / 18:00",
  ];
  const loop = [...items, ...items];
  return (
    <div className="marquee" aria-hidden>
      <div className="marquee-track">
        {loop.map((t, i) => (
          <React.Fragment key={i}>
            <span>{t}</span>
            <span className="star">✦</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

function getSlot(idx, active, n) {
  // returns css class for relative position
  let d = idx - active;
  // wrap to shortest path
  if (d > n / 2) d -= n;
  if (d < -n / 2) d += n;
  if (d === 0) return "slot-center";
  if (d === -1) return "slot-prev";
  if (d === 1) return "slot-next";
  if (d === -2 || d === n - 2) return "slot-left";
  if (d === 2 || d === -(n - 2)) return "slot-right";
  return "slot-far";
}

function Roller({ active, setActive, paused, setPaused }) {
  const n = POSTERS.length;

  const go = useCallback((dir) => {
    setActive((a) => (a + dir + n) % n);
  }, [n, setActive]);

  // keyboard
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === " ") { e.preventDefault(); setPaused((p) => !p); }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [go, setPaused]);

  // autoplay
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => go(1), AUTOPLAY_MS);
    return () => clearTimeout(t);
  }, [active, paused, go]);

  return (
    <div className="stage">
      <div
        className="roller"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        <div className="track">
          {POSTERS.map((p, i) => {
            const slot = getSlot(i, active, n);
            const isCenter = slot === "slot-center";
            return (
              <div
                key={i}
                className={`slide ${slot}`}
                onClick={() => {
                  if (isCenter) return;
                  setActive(i);
                }}
                style={{ cursor: isCenter ? "default" : "pointer" }}
              >
                <div className={`poster-card ${isCenter ? "is-center" : ""}`}>
                  <span className="frame-num">{p.num} / 04</span>
                  <img src={p.img} alt={p.titleKo} draggable="false" />
                </div>
              </div>
            );
          })}
        </div>

        {/* vertical labels around center poster */}
        <div className="stage-frame" aria-hidden>
          <div className="vlabel-l">{POSTERS[active].sideL}</div>
          <div className="vlabel-r">{POSTERS[active].sideR}</div>
        </div>
      </div>
    </div>
  );
}

function InfoBar({ active }) {
  const p = POSTERS[active];
  return (
    <div className="infobar">
      <div className="meta-left">
        <div className="row"><span className="k">DATE</span><span className="v">2026.05.05 — 06.04</span></div>
        <div className="row"><span className="k">HOURS</span><span className="v">11:00 / 18:00</span></div>
        <div className="row"><span className="k">DAYS</span><span className="v">화 · 수 · 목 · 금</span></div>
      </div>

      <div className="info-center">
        <div className="info-num">work <b>{p.num}</b> <span style={{opacity:.4}}>/ 04</span></div>
        <div className="info-title">《 {p.titleKo} 》</div>
        <div className="info-en">{p.titleEn}</div>
        <div className="info-artist">
          {p.artist}<span className="dot"></span>{p.venue}
        </div>
        <p className="info-desc">{p.desc}</p>
      </div>

      <div className="meta-right">
        <div className="row"><span className="v">{p.medium}</span><span className="k">MEDIUM</span></div>
        <div className="row"><span className="v">{p.venueEn}</span><span className="k">VENUE</span></div>
        <div className="row"><span className="v">JINJU, KOREA</span><span className="k">CITY</span></div>
      </div>
    </div>
  );
}

function Controls({ active, setActive, paused, setPaused }) {
  const n = POSTERS.length;
  return (
    <div className="controls">
      <button className="arrow" onClick={() => setActive((a) => (a - 1 + n) % n)} aria-label="Previous">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M15 4l-8 8 8 8" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </button>

      <div className="dots" role="tablist">
        {POSTERS.map((p, i) => {
          const isActive = i === active;
          const isPassed = false; // each cycle resets
          return (
            <button
              key={i}
              className={`dot-btn ${isActive ? "active" : ""} ${paused ? "paused" : ""} ${isPassed ? "passed" : ""}`}
              onClick={() => setActive(i)}
              role="tab"
              aria-selected={isActive}
              style={{ "--dur": `${AUTOPLAY_MS}ms` }}
            >
              <span>{p.num}</span>
              <span className="bar"><span className="fill" key={`${i}-${active}`}></span></span>
            </button>
          );
        })}
      </div>

      <button className="play-toggle" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play" : "Pause"}>
        {paused ? (
          <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><path d="M7 5l12 7-12 7V5z"/></svg>
        ) : (
          <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor"><rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/></svg>
        )}
      </button>

      <button className="arrow" onClick={() => setActive((a) => (a + 1) % n)} aria-label="Next">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 4l8 8-8 8" strokeLinecap="round" strokeLinejoin="round"/></svg>
      </button>
    </div>
  );
}

function Footer() {
  return (
    <>
      <div className="footer" id="visit">
        <div className="col">
          <h4>VISIT · 봉원탕</h4>
          <p>경상남도 진주시 의병로 134</p>
          <p>134 Uibyeong-ro, Jinju-si</p>
          <p style={{marginTop:10, color:"var(--ink-mute)", fontSize:13}}>화 — 금 · 11:00 ~ 18:00</p>
          <p style={{color:"var(--ink-mute)", fontSize:13}}>월 · 토 · 일 휴관</p>
        </div>
        <div className="col">
          <h4>PROGRAM</h4>
          <p>5/10 · 작가와의 대화 — 이동재</p>
          <p>5/17 · 사운드 워크 — 김문정</p>
          <p>5/24 · 드로잉 워크숍 — 유해린</p>
          <p>5/31 · 클로징 토크 — 박성진 × 강아란</p>
        </div>
        <div className="col" id="about">
          <h4>PARTNERS</h4>
          <div className="partners">
            <span>TOV ARCHIVE</span>
            <span>DANJAM</span>
            <span>봉원탕</span>
            <span>the GONG GAM</span>
            <span>MODERNZ PRINTLAB</span>
          </div>
          <p style={{marginTop:18, color:"var(--ink-soft)", fontSize:13, lineHeight:1.7}}>
            진주의 사라져 가는 일상 공간을 예술의 언어로 다시 짓는 아카이빙 프로젝트입니다.
          </p>
        </div>
      </div>
      <div className="copyline">
        © 2026 BONGWONTANG ARCHIVING · DESIGN BY MODERNZ PRINTLAB
      </div>
    </>
  );
}

function App() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  return (
    <>
      <Topbar />
      <Marquee />
      <Hero />
      <Roller active={active} setActive={setActive} paused={paused} setPaused={setPaused} />
      <InfoBar active={active} />
      <Controls active={active} setActive={setActive} paused={paused} setPaused={setPaused} />
      <Footer />
    </>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
