// Adept walkthrough — Chapter 7: "Tutors and trainees" (62s)
// Redrawn 21 Dec 2026 to match the app on a phone: a college tutor's Home and
// Trainees pages, and a trainee's Home (Coming up, ARCP checklist, Meetings).
// Uses the shared kit.
/* global React */
(() => {
const { Stage, useTime, Easing, clamp } = window;
const {
  C, FONT, Icon, kf, FilmRoot, Camera, Cursor, Captions, TitleCard, EndCard,
  Pill, FilterChip, Avatar, Figure, card, btnOutline,
} = window.AdeptKit;

// Two phones side by side; the camera moves between them.
const P1X = 430, P2X = 1090, PY = 120, PW = 400, PH = 840, BEZ = 12;
const SW = PW - 2 * BEZ;          // screen width (376)
const SP = 20;                    // screen side padding
const IW = SW - 2 * SP;           // inner width (336)
const at = (x, y, extra) => ({ position: 'absolute', left: x, top: y, ...extra });

const CAPTIONS = [
  [6.6, 12.6, 'Tutors and trainees can use Adept on a phone.'],
  [14.0, 20.4, 'A college tutor sees what their trust needs to do.'],
  [22.4, 28.6, 'They see the trainees at their own trust and no others.'],
  [30.6, 37.0, 'A trainee sees their next ARCP, placement and end date.'],
  [39.0, 45.2, 'They can book a drop-in with their programme director.'],
  [47.0, 52.6, 'The same account works on a computer.'],
];
const LIST_T = 21.4;                      // the tutor opens Trainees
// Trainee phone: where the drop-in's "Book" button sits (screen coordinates).
const MEET_Y = 492, BOOK_Y = MEET_Y + 126;
const BOOK = { x: P2X + BEZ + SW - SP - 16 - 40, y: PY + BEZ + BOOK_Y + 22 };
const BOOK_T = 41.4;
const CAM = [
  { t: 0.0, x: 960, y: 540, z: 1 },
  { t: 6.2, x: 960, y: 540, z: 1 },
  { t: 13.2, x: 630, y: 440, z: 1.6 },
  { t: 20.8, x: 630, y: 446, z: 1.6 },
  { t: 22.6, x: 630, y: 450, z: 1.6 },
  { t: 29.0, x: 630, y: 456, z: 1.6 },
  { t: 30.8, x: 1290, y: 430, z: 1.6 },
  { t: 37.4, x: 1290, y: 436, z: 1.6 },
  { t: 39.2, x: 1290, y: 660, z: 1.6 },
  { t: 45.6, x: 1290, y: 664, z: 1.6 },
  { t: 47.2, x: 960, y: 540, z: 1 },
  { t: 62, x: 960, y: 540, z: 1 },
];
const TAP = [
  { t: 39.6, x: BOOK.x + 230, y: BOOK.y - 40, o: 0 },
  { t: 40.2, x: BOOK.x + 230, y: BOOK.y - 40, o: 1 },
  { t: 41.0, x: BOOK.x - 6, y: BOOK.y - 6, o: 1 },
  { t: 42.4, x: BOOK.x - 6, y: BOOK.y - 6, o: 1 },
  { t: 43.2, x: BOOK.x + 20, y: BOOK.y + 40, o: 0 },
];
const CLICKS = [BOOK_T];

// ── Pieces ───────────────────────────────────────────────────────────────────
function Phone({ x, label, title, children }) {
  return (
    <div style={{ position: 'absolute', left: x, top: PY }}>
      <div style={{ width: PW, height: PH, background: '#1B2534', borderRadius: 48, padding: BEZ, }}>
        <div style={{ width: '100%', height: '100%', background: C.ground, borderRadius: 38, overflow: 'hidden', position: 'relative', fontFamily: FONT }}>
          <div style={{ height: 32, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 26px', fontSize: 12.5, fontWeight: 600, color: C.ink }}>
            <span>9:41</span>
            <div style={{ width: 90, height: 20, background: '#1B2534', borderRadius: 999, position: 'absolute', left: '50%', top: 6, transform: 'translateX(-50%)' }} />
            <span style={{ display: 'flex', gap: 3 }}>{[0, 1, 2].map((i) => <span key={i} style={{ width: 4, height: 4, borderRadius: 2, background: C.ink }} />)}</span>
          </div>
          <div style={{ height: 56, display: 'flex', alignItems: 'center', gap: 18, padding: `0 ${SP}px`, borderBottom: `1px solid ${C.line}` }}>
            <Icon name="menu" size={22} color={C.ink} />
            <span style={{ fontSize: 20, fontWeight: 600, color: C.ink }}>{title}</span>
          </div>
          {children}
        </div>
      </div>
      <div style={{ position: 'absolute', left: 0, right: 0, top: -44, textAlign: 'center', fontWeight: 600, fontSize: 19, color: C.ink }}>{label}</div>
    </div>
  );
}
const pulseAt = (t, s, e) => (t < s || t > e ? 0 : Math.sin(clamp((t - s) / (e - s), 0, 1) * Math.PI));

// ── The college tutor's phone: Home, then Trainees ───────────────────────────
const TODOS = [
  ['12 trainees arriving and 9 leaving in Feb 2027'],
  ['Induction handbook has changes to publish'],
  ['4 trainees have no modules chosen for this placement'],
  ['Work schedules for Feb 2027 due by 9 Dec 2026', 'Record date'],
  ['Rotas for Feb 2027 due by 23 Dec 2026', 'Record date'],
];
const TUTOR_TRAINEES = [
  ['Amara Adeyemi', 'CT2', 'Leaving 3 Feb 2027 for Harewood Vale'],
  ['Farah Fenwick', 'CT1', ''],
  ['Ben Oduya', 'CT1', 'Leaving 3 Feb 2027 for Skelton Bridge'],
  ['Sanjay Patel', 'CT3', ''],
  ['Amir Rahman', 'ST4', 'LTFT 80%'],
  ['Holly Shaw', 'CT1', ''],
];
const mailOf = (n) => `${n[0].toLowerCase()}.${n.split(' ')[1].toLowerCase()}@nhs.example`;
function TutorHome({ t }) {
  return (
    <React.Fragment>
      <div style={at(SP, 106, { width: IW, display: 'flex', gap: 22 })}>
        <Figure value="30" caption={<>trainees here<br />this rotation</>} />
        <Figure value="12" caption={<>arriving in<br />Feb 2027</>} />
        <Figure value="9" caption="leaving" />
      </div>
      <div style={at(SP, 214, { fontSize: 18, fontWeight: 600, color: C.ink })}>To do</div>
      <div style={at(SP, 246, { width: IW, borderTop: `1px solid ${C.line}` })}>
        {TODOS.map(([text, btn], i) => (
          <div key={text} style={{ minHeight: btn ? 100 : 64, display: 'flex', alignItems: 'center', gap: 12, borderBottom: `1px solid ${C.line}`, padding: '0 4px', background: `rgba(30,58,95,${0.06 * pulseAt(t, 14.8 + i * 0.9, 16.4 + i * 0.9)})` }}>
            <Icon name="alert" size={20} color={C.warning} />
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: C.ink, lineHeight: 1.35 }}>{text}</div>
              {btn && <span style={btnOutline(false, { height: 36, fontSize: 14.5, padding: '0 12px', marginTop: 6 })}>{btn}</span>}
            </div>
            {!btn && <Icon name="next" size={15} color={C.inkSoft} />}
          </div>
        ))}
      </div>
    </React.Fragment>
  );
}
function TutorTrainees() {
  const row = (label, chips) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 10 }}>
      <span style={{ width: 58, fontSize: 14.5, color: C.inkSoft }}>{label}</span>
      {chips.map((c) => <FilterChip key={c} text={c} style={{ fontSize: 14.5 }} />)}
    </div>
  );
  return (
    <React.Fragment>
      <div style={at(SP, 104, { width: IW })}>
        <div style={{ fontSize: 17, fontWeight: 600, color: C.ink }}>30 trainees at Caldermere General</div>
        {row('Level', ['Core', 'Higher'])}
        {row('Pattern', ['Full time', 'LTFT'])}
      </div>
      <div style={at(SP, 238, { width: IW, borderTop: `1px solid ${C.line}` })}>
        {TUTOR_TRAINEES.map(([n, g, tag]) => (
          <div key={n} style={{ height: tag ? 90 : 64, display: 'flex', alignItems: 'center', gap: 12, borderBottom: `1px solid ${C.line}`, padding: '0 4px' }}>
            <Avatar name={n} size={34} />
            <div style={{ flex: 1, minWidth: 0, lineHeight: 1.35 }}>
              <div style={{ fontSize: 15, fontWeight: 600, color: C.ink }}>{n}</div>
              <div style={{ fontSize: 14, color: C.inkSoft }}>{g} · {mailOf(n)}</div>
              {tag && <Pill text={tag} tone={tag.startsWith('LTFT') ? 'teal' : 'neutral'} size={13} style={{ marginTop: 3 }} />}
            </div>
            <Icon name="next" size={15} color={C.inkSoft} />
          </div>
        ))}
      </div>
    </React.Fragment>
  );
}
function TutorPhone({ t }) {
  const p = Easing.easeOutCubic(clamp((t - LIST_T) / 0.4, 0, 1));
  return (
    <Phone x={P1X} label="College tutor" title={p < 0.5 ? 'Caldermere General' : 'Trainees'}>
      {p < 1 && <div style={{ position: 'absolute', inset: 0, opacity: 1 - p }}><TutorHome t={t} /></div>}
      {p > 0 && <div style={{ position: 'absolute', inset: 0, opacity: p }}><TutorTrainees /></div>}
    </Phone>
  );
}

// ── The trainee's phone: Home ────────────────────────────────────────────────
function TraineePhone({ t }) {
  const booked = t >= BOOK_T + 0.25;
  const press = t >= BOOK_T - 0.12 && t < BOOK_T + 0.25;
  const item = (label, value, i) => (
    <div style={{ marginTop: 10, lineHeight: 1.4, background: `rgba(30,58,95,${0.06 * pulseAt(t, 31.4 + i * 1.3, 33.2 + i * 1.3)})` }}>
      <div style={{ fontSize: 14, color: C.inkSoft }}>{label}</div>
      <div style={{ fontSize: 15.5, color: C.ink }}>{value}</div>
    </div>
  );
  return (
    <Phone x={P2X} label="Trainee" title="Home">
      <div style={at(SP, 104, card({ width: IW, height: 304, padding: 16 }))}>
        <div style={{ fontSize: 17, fontWeight: 600, color: C.ink }}>Coming up</div>
        {item('ARCP', '9 Jun 2027', 0)}
        {item('Next placement', 'Wharfemoor Park, from 4 Aug 2027', 1)}
        {item('CCT date', '6 Aug 2030', 2)}
        <span style={btnOutline(false, { marginTop: 16, fontSize: 15, padding: '0 14px' })}><Icon name="mail" size={17} color={C.navy} />Ask my programme director</span>
      </div>
      <div style={at(SP, 424, card({ width: IW, height: 52, padding: '0 16px', display: 'flex', alignItems: 'center' }))}>
        <span style={{ fontSize: 16, fontWeight: 600, color: C.ink }}>ARCP checklist</span>
        <span style={{ marginLeft: 'auto', fontSize: 14, color: C.inkSoft, marginRight: 10 }}>10 of 15 filled in</span><Icon name="down" size={14} color={C.ink} />
      </div>
      <div style={at(SP, MEET_Y, card({ width: IW, height: 260, padding: 16 }))}>
        <div style={{ fontSize: 17, fontWeight: 600, color: C.ink }}>Meetings</div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginTop: 18 }}>
          <Pill text="Drop-in" tone="success" size={13} />
          <div style={{ lineHeight: 1.4 }}>
            <div style={{ fontSize: 15.5, color: C.ink }}>Tue 20 Oct 2026, 13:00</div>
            <div style={{ fontSize: 14, color: C.inkSoft }}>Seminar room 2</div>
          </div>
        </div>
      </div>
      <div style={at(SP + 16, BOOK_Y, { width: IW - 32, display: 'flex', justifyContent: 'flex-end' })}>
        <span style={btnOutline(press, { minWidth: 80, fontSize: 15, padding: '0 16px' })}>{booked ? 'Cancel booking' : 'Book'}</span>
      </div>
      <div style={at(SP + 16, BOOK_Y + 68, { width: IW - 32 })}>
        <span style={btnOutline(false, { width: '100%', fontSize: 15 })}>Request a meeting</span>
      </div>
    </Phone>
  );
}

// ── Film ─────────────────────────────────────────────────────────────────────
function Film({ showCaptions }) {
  const t = useTime();
  return (
    <FilmRoot t={t}>
      <Camera t={t} cam={CAM}>
        <TutorPhone t={t} />
        <TraineePhone t={t} />
        <Cursor t={t} path={TAP} clicks={CLICKS} />
      </Camera>
      <Captions t={t} list={CAPTIONS} show={showCaptions} />
      <TitleCard t={t} heading="Tutors and trainees" kicker="Product tour · 7 of 11" />
      <EndCard t={t} inAt={53} />
    </FilmRoot>
  );
}
function AdeptMobileVideo(props) {
  const showCaptions = !(props.showCaptions === false || props.showCaptions === 'false');
  return (
    <Stage width={1920} height={1080} duration={62} background={C.backdrop} persistKey="adeptch7">
      <Film showCaptions={showCaptions} />
    </Stage>
  );
}
window.AdeptMobileVideo = AdeptMobileVideo;
})();
