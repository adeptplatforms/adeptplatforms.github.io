// Adept walkthrough — Chapter 5: "Adding your trainees" (66s)
// Redrawn 21 Dec 2026 to match the app. Import the rotation grid (.xlsx) from
// the foot of the Invitations page, check the preview, then invite the new
// trainees from the Trainees page and see them under Pending. Last, the
// Summaries page exports the cohort back to Excel, grouped by trust.
// Uses the shared kit (adept-video-kit.jsx), loaded before this file.
/* global React */
(() => {
const { Stage, useTime, Easing, clamp } = window;
const {
  C, WIN, SB_W, TB_H, PAD, kf, Icon, Sidebar, TopBar, FilmRoot, Camera, AppWindow, Cursor, Captions,
  TitleCard, EndCard, Pill, FilterChip, Avatar, Swatch, PeriodSwitcher, ViewToggle, SearchField, Tick, card, btnPrimary, btnOutline, trustColour,
} = window.AdeptKit;

// ── Layout (window coordinates; film = window + WIN.x / WIN.y) ──────────────
const CX = SB_W + PAD;                    // content left (272)
const CW = WIN.w - SB_W - 2 * PAD;        // content width (1404)
const COL = (CW - 24) / 2;                // 690
const RX = CX + COL + 24;                 // right card left (986)
const film = (x, y) => ({ x: WIN.x + x, y: WIN.y + y });
const tip = (p) => ({ x: p.x - 4, y: p.y - 3 });
const at = (x, y, extra) => ({ position: 'absolute', left: x, top: y, ...extra });

const CARD_Y = 88, ISSUE_H = 738;
const IMP_Y = CARD_Y + ISSUE_H + 24, IMP_H = 156;
const INV_SCROLL = 104;                   // scroll that shows the import card
const PEND_ROW = 66;
// Import preview dialog
const PV = { x: 85, y: 70, w: 1530, h: 780 };
const PV_IMPORT = { x: PV.x + PV.w - 24 - 160, y: PV.y + PV.h - 68, w: 160 };
// Trainees page: the invite button in the filters panel, then its dialog
const BULK = { x: CX + CW - 16 - 92 - 14 - 158 - 8 - 190, y: 160, w: 190 };
const ASK = { x: (WIN.w - 560) / 2, y: 190, w: 560, h: 480 };
// Summaries page
const EXPORT = { x: CX + CW - 96 - 16 - 160, y: 88, w: 160 };

const T_IMPORT = tip(film(CX + 24 + 118, IMP_Y + 114 - INV_SCROLL));
const T_PV_IMPORT = tip(film(PV_IMPORT.x + PV_IMPORT.w / 2, PV_IMPORT.y + 22));
const T_BULK = tip(film(BULK.x + BULK.w / 2, BULK.y + 16));
const T_SEND = tip(film(ASK.x + ASK.w - 24 - 100, ASK.y + ASK.h - 46));
const T_EXPORT = tip(film(EXPORT.x + EXPORT.w / 2, EXPORT.y + 22));

// ── Data ─────────────────────────────────────────────────────────────────────
const N = 24;                             // new trainees in the sheet
const NEW = [
  ['Eilis Brennan', 'CT1', 'Harewood Vale'], ['Michael Doyle', 'CT1', 'Skelton Bridge'], ['Farah Fenwick', 'CT1', 'Caldermere General'],
  ['Harleen Kaur', 'ST4', 'Ousegate Teaching'], ['Ben Oduya', 'CT1', 'Caldermere General'], ['Amir Rahman', 'ST4', 'Caldermere General'],
  ['Holly Shaw', 'CT1', 'Caldermere General'], ['Ravi Singh', 'ST4', 'Ellerbeck Royal Infirmary'], ['Nia Williams', 'ST4', 'Wharfemoor Park'],
  ['Leo Young', 'CT1', 'Netherfield & District'], ['Beth Zane', 'ST4', 'Ousegate Teaching'], ['Kai Zeller', 'CT1', 'Skelton Bridge'],
];
const email = (n) => `${n.toLowerCase().replace(' ', '.')}@nhs.example`;
const WOULD = [
  ['24', 'new trainees'], ['166', 'trainees updated'], ['190', 'placements'], ['2', 'slot shares'],
  ['0', 'notes'], ['4', 'unfilled posts', true], ['24', 'new starters', true],
];
const COLUMNS = [
  ['Trust', 'Trust'], ['Site', 'Site'], ['National Post Number', 'Post number'], ['Trainee name', 'Name'],
  ['Email', 'Email'], ['Grade', 'Grade'], ['GMC', 'GMC number'], ['Placement start', 'Start'],
  ['Placement end', 'End'], ['WTE', 'Whole-time equivalent'], ['CCT', 'CCT date'],
];
const SHEET = [
  ['Caldermere General', [['Adeyemi, Amara', 'CT2', '1.0'], ['Bekele, Jonah', 'ST5', '0.8'], ['Okafor, Ada', 'CT2', '1.0']]],
  ['Ellerbeck Royal Infirmary', [['Singh, Ravi', 'ST4', '1.0'], ['Novak, Lena', 'ST6', '0.6']]],
  ['Skelton Bridge', [['Doyle, Michael', 'CT1', '1.0'], ['Iqbal, Pervez', 'ST5', '1.0']]],
  ['Harewood Vale', [['Brennan, Eilis', 'CT1', '1.0']]],
];
const GANTT = [
  ['Amara Adeyemi', 'CT2', ['Caldermere General', 'Harewood Vale']],
  ['Jonah Bekele', 'ST5', ['Caldermere General', 'Ousegate Teaching']],
  ['Eilis Brennan', 'CT1', ['Harewood Vale', 'Skelton Bridge']],
  ['Michael Doyle', 'CT1', ['Skelton Bridge', 'Wharfemoor Park']],
  ['Pervez Iqbal', 'ST5', ['Skelton Bridge', 'Netherfield & District']],
  ['Harleen Kaur', 'ST4', ['Ousegate Teaching', 'Ellerbeck Royal Infirmary']],
  ['Lena Novak', 'ST6', ['Ellerbeck Royal Infirmary', 'Caldermere General']],
  ['Ada Okafor', 'CT2', ['Caldermere General', 'Wharfemoor Park']],
  ['Sanjay Patel', 'CT3', ['Netherfield & District', 'Harewood Vale']],
];

// ── Timeline scripts ─────────────────────────────────────────────────────────
const T = { import: 15.2, preview: 17.0, confirm: 20.8, toTrainees: 24.6, bulk: 30.4, send: 33.6, toPending: 37.4, toSummaries: 45.0, export: 47.6 };
const CLICKS = [T.import, T.confirm, T.bulk, T.send, T.export];
const CAPTIONS = [
  [6.6, 12.4, 'You start with the rotation spreadsheet you already have.'],
  [13.4, 20.4, 'Adept shows what the import would do before it saves anything.'],
  [22.2, 28.4, 'The new trainees are added. Nobody has been emailed yet.'],
  [29.4, 35.8, 'You invite them when you are ready.'],
  [38.2, 44.2, 'Only people who are invited can join.'],
  [46.2, 52.6, 'You can export the rotation back to Excel at any time.'],
];
const CAM = [
  { t: 0.0, x: 960, y: 540, z: 1 },
  { t: 6.2, x: 960, y: 540, z: 1 },
  { t: 12.4, x: 960, y: 520, z: 1.05 },
  { t: 13.8, x: 860, y: 650, z: 1.35 },
  { t: 16.6, x: 860, y: 654, z: 1.35 },
  { t: 17.4, x: 960, y: 500, z: 1.08 },
  { t: 21.0, x: 960, y: 500, z: 1.08 },
  { t: 24.4, x: 960, y: 540, z: 1.0 },
  { t: 26.0, x: 1084, y: 450, z: 1.3 },
  { t: 36.8, x: 1084, y: 454, z: 1.3 },
  { t: 38.4, x: 1084, y: 470, z: 1.28 },
  { t: 44.4, x: 1084, y: 474, z: 1.28 },
  { t: 45.6, x: 1084, y: 470, z: 1.28 },
  { t: 53.4, x: 1084, y: 474, z: 1.28 },
  { t: 54.8, x: 960, y: 540, z: 1.02 },
  { t: 66, x: 960, y: 540, z: 1.02 },
];
const INV_SCROLL_K = [{ t: 0, s: 0 }, { t: 12.6, s: 0 }, { t: 13.8, s: INV_SCROLL }, { t: 36, s: INV_SCROLL }, { t: 36.1, s: 0 }, { t: 66, s: 0 }];
const CURSOR = [
  { t: 13.4, x: 900, y: 700, o: 0 },
  { t: 13.9, x: 900, y: 700, o: 1 },
  { t: 14.8, ...T_IMPORT, o: 1 },
  { t: 15.4, ...T_IMPORT, o: 1 },
  { t: 17.4, x: 1300, y: 640, o: 1 },
  { t: 20.0, ...T_PV_IMPORT, o: 1 },
  { t: 21.0, ...T_PV_IMPORT, o: 1 },
  { t: 21.6, x: T_PV_IMPORT.x + 40, y: T_PV_IMPORT.y + 40, o: 0 },
  { t: 28.2, x: 1200, y: 600, o: 0 },
  { t: 28.7, x: 1200, y: 600, o: 1 },
  { t: 30.0, ...T_BULK, o: 1 },
  { t: 30.8, ...T_BULK, o: 1 },
  { t: 33.0, ...T_SEND, o: 1 },
  { t: 33.9, ...T_SEND, o: 1 },
  { t: 34.6, x: T_SEND.x + 60, y: T_SEND.y + 60, o: 0 },
  { t: 45.8, x: 1200, y: 520, o: 0 },
  { t: 46.3, x: 1200, y: 520, o: 1 },
  { t: 47.2, ...T_EXPORT, o: 1 },
  { t: 48.4, ...T_EXPORT, o: 1 },
  { t: 49.0, x: T_EXPORT.x + 30, y: T_EXPORT.y + 60, o: 0 },
];

const ease = (t, a, d = 0.4) => Easing.easeOutCubic(clamp((t - a) / d, 0, 1));
const pressed = (t, c) => t >= c - 0.12 && t < c + 0.2;
const fadeWindow = (t, a, b, d = 0.3) => Math.min(ease(t, a, d), 1 - Easing.easeInCubic(clamp((t - b) / d, 0, 1)));

// ── Small local atoms ────────────────────────────────────────────────────────
function Field({ x = 0, y, w = COL - 48, label, text, dropdown, icon }) {
  return (
    <div style={at(24 + x, y, { width: w })}>
      <div style={{ fontSize: 14.5, color: C.inkSoft, height: 24 }}>{label}</div>
      <div style={{ height: 44, border: `1px solid ${C.field}`, borderRadius: 4, display: 'flex', alignItems: 'center', padding: '0 14px', fontSize: 15.5, color: C.ink }}>
        {text}{(dropdown || icon) && <span style={{ marginLeft: 'auto' }}><Icon name={icon || 'down'} size={16} color={C.ink} /></span>}
      </div>
    </div>
  );
}
function Scrim({ o }) {
  return <div style={{ position: 'absolute', inset: 0, background: `rgba(19,39,63,${0.32 * o})`, zIndex: 20 }} />;
}
function Snack({ text, o }) {
  if (o <= 0.01) return null;
  return <div style={at((WIN.w + SB_W) / 2 - 190, 744, { width: 380, height: 48, zIndex: 30, opacity: o, background: C.ink, color: '#fff', borderRadius: 4, display: 'flex', alignItems: 'center', padding: '0 20px', fontSize: 15 })}>{text}</div>;
}

// ── Invitations ──────────────────────────────────────────────────────────────
function PendingRow({ n, y }) {
  return (
    <div style={at(24, y, { width: COL - 48, height: PEND_ROW - 8, border: `1px solid ${C.line}`, borderRadius: 4, display: 'flex', alignItems: 'center', padding: '0 14px', gap: 10 })}>
      <div style={{ flex: 1, lineHeight: 1.35 }}>
        <div style={{ fontSize: 15.5, color: C.ink }}>{n}</div>
        <div style={{ fontSize: 14, color: C.inkSoft }}>{email(n)}</div>
      </div>
      <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14.5, color: C.inkSoft, marginRight: 8 }}><Icon name="check" size={14} color={C.success} sw={2.2} />Delivered</span>
      <span style={btnOutline(false, { height: 32, fontSize: 14.5, padding: '0 12px' })}>Resend</span>
      <span style={btnOutline(false, { height: 32, fontSize: 14.5, padding: '0 12px' })}>Delete</span>
    </div>
  );
}
function InvitationsScreen({ t }) {
  const sent = t >= 36;
  const s = kf(INV_SCROLL_K, t, 's');
  const loadO = fadeWindow(t, T.import + 0.15, T.preview - 0.2, 0.2);
  const pvO = fadeWindow(t, T.preview, T.confirm + 0.05, 0.35);
  const spin = (t * 360) % 360;
  const half = (COL - 48 - 16) / 2;
  const title = (text) => <div style={at(24, 20, { fontSize: 17, fontWeight: 600, color: C.ink })}>{text}</div>;
  return (
    <div style={{ position: 'absolute', inset: 0, background: C.ground }}>
      <Sidebar active="Invitations" />
      <div style={{ position: 'absolute', left: 0, top: TB_H, right: 0, bottom: 0, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: -TB_H - s, right: 0, height: 1200 }}>
        <div style={at(CX, CARD_Y, card({ width: COL, height: ISSUE_H }))}>
          {title('Issue invitation')}
          <div style={at(24, 54, { fontSize: 14.5, color: C.inkSoft })}>Invite type</div>
          <div style={at(24, 78, { display: 'flex', gap: 8 })}>
            {['Trainee', 'College Tutor', 'TPD', 'Programme coordinator'].map((c, i) => <FilterChip key={c} text={c} on={i === 0} />)}
          </div>
          <Field y={128} w={half} label="Name" /><Field x={half + 16} y={128} w={half} label="Email address" />
          <Field y={206} label="Trainee type" text="New starter" dropdown />
          <Field y={284} label="Specialty" text="Anaesthetics" dropdown />
          <Field y={362} label="Additional specialty" text="Not applicable" dropdown />
          <Field y={440} label="Grade" text="ST4" dropdown />
          <Field y={518} label="Start date" text="5 Aug 2026" icon="calendar" />
          <div style={at(24, 614, btnPrimary(false, { width: COL - 48 }))}>Issue invitation</div>
          <div style={at(24, 670, btnOutline(false, { width: COL - 48 }))}>Add without inviting</div>
        </div>
        <div style={at(CX, IMP_Y, card({ width: COL, height: IMP_H }))}>
          {title('Import trainees')}
          <div style={at(24, 52, { fontSize: 15, color: C.inkSoft })}>Import the NHS England rotation grid as it is. You see a preview first.</div>
          <div style={at(24, 92, btnOutline(pressed(t, T.import), { width: 236, padding: 0 }))}><Icon name="upload" size={17} color={C.navy} />Import trainees (.xlsx)</div>
        </div>
        <div style={at(RX, CARD_Y, card({ width: COL, height: sent ? 62 + 10 * PEND_ROW + 40 : 300 }))}>
          {title('Pending')}
          {!sent && (
            <>
              <div style={at(24, 54, { fontSize: 15, color: C.inkSoft })}>No pending invitations.</div>
              <div style={at(24, 90, { width: COL - 48, borderTop: `1px solid ${C.line}` })} />
              <div style={at(24, 108, { fontSize: 16, fontWeight: 600, color: C.ink })}>Accepted</div>
              {['Dr R. Lowe', 'Dr A. Whitby'].map((n, i) => (
                <div key={n} style={at(24, 142 + i * PEND_ROW, { width: COL - 48, height: PEND_ROW - 8, border: `1px solid ${C.line}`, borderRadius: 4, display: 'flex', alignItems: 'center', padding: '0 14px' })}>
                  <div style={{ flex: 1, lineHeight: 1.35 }}><div style={{ fontSize: 15.5, color: C.ink }}>{n}</div><div style={{ fontSize: 14, color: C.inkSoft }}>{n.slice(3).replace('. ', '.').toLowerCase()}@nhs.example</div></div>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 14.5, color: C.inkSoft }}><Icon name="check" size={14} color={C.success} sw={2.2} />Accepted</span>
                </div>
              ))}
            </>
          )}
          {sent && NEW.slice(0, 10).map(([n], i) => <PendingRow key={n} n={n} y={60 + i * PEND_ROW} />)}
          {sent && <div style={at(24, 64 + 10 * PEND_ROW, { fontSize: 15, color: C.inkSoft })}>and {N - 10} more</div>}
        </div>
      </div>
      </div>
      <TopBar title="Invitations" />

      {/* Reading imported file… */}
      {loadO > 0.01 && <Scrim o={loadO} />}
      {loadO > 0.01 && (
        <div style={at((WIN.w - 360) / 2, 400, { width: 360, height: 96, zIndex: 21, opacity: loadO, background: '#fff', borderRadius: 4, display: 'flex', alignItems: 'center', gap: 16, padding: '0 28px' })}>
          <div style={{ width: 26, height: 26, borderRadius: 13, border: `3px solid ${C.line}`, borderTopColor: C.navy, transform: `rotate(${spin}deg)` }} />
          <span style={{ fontSize: 16, color: C.ink }}>Reading imported file…</span>
        </div>
      )}

      {/* Import preview */}
      {pvO > 0.01 && <Scrim o={pvO} />}
      {pvO > 0.01 && (
        <div style={at(PV.x, PV.y, { width: PV.w, height: PV.h, zIndex: 22, opacity: pvO, transform: `translateY(${(1 - pvO) * 14}px)`, background: '#fff', borderRadius: 4, padding: '20px 24px' })}>
          <div style={{ fontSize: 22, fontWeight: 600, color: C.ink }}>Import preview</div>
          <div style={{ fontSize: 15, color: C.inkSoft, marginTop: 6 }}>cohort-aug-2026.xlsx · Nothing has been changed. This is what importing the file would do.</div>
          <div style={{ fontSize: 16, fontWeight: 600, color: C.ink, marginTop: 22 }}>Would write</div>
          <div style={{ display: 'flex', gap: 10, marginTop: 10 }}>
            {WOULD.map(([v, cap, soft], i) => {
              const e = ease(t, T.preview + 0.3 + i * 0.07, 0.35);
              return (
                <div key={cap} style={card({ width: 168, padding: '12px 16px', opacity: e, transform: `translateY(${(1 - e) * 8}px)` })}>
                  <div style={{ fontSize: 24, fontWeight: 500, color: soft ? C.inkSoft : C.ink, fontVariantNumeric: 'tabular-nums' }}>{v}</div>
                  <div style={{ fontSize: 14.5, color: C.inkSoft }}>{cap}</div>
                </div>
              );
            })}
          </div>
          <div style={{ display: 'flex', gap: 28, marginTop: 24 }}>
            <div style={{ flex: 5 }}>
              <div style={{ fontSize: 16, fontWeight: 600, color: C.ink, marginBottom: 8 }}>Columns</div>
              <div style={{ display: 'flex', fontSize: 14, color: C.inkSoft, height: 30, alignItems: 'center', borderBottom: `1px solid ${C.line}` }}>
                <span style={{ width: 230 }}>Heading in the sheet</span><span>Read as</span>
              </div>
              {COLUMNS.map(([h, f]) => (
                <div key={h} style={{ display: 'flex', alignItems: 'center', height: 33, borderBottom: `1px solid ${C.line}`, fontSize: 15, color: C.ink }}>
                  <span style={{ width: 230 }}>{h}</span><span style={{ color: C.inkSoft }}>{f}</span>
                  <span style={{ marginLeft: 'auto' }}><Icon name="check" size={15} color={C.success} sw={2.2} /></span>
                </div>
              ))}
            </div>
            <div style={{ flex: 6 }}>
              <div style={{ fontSize: 16, fontWeight: 600, color: C.ink, marginBottom: 8 }}>Needs attention</div>
              <div style={{ borderTop: `1px solid ${C.line}`, padding: '12px 0', borderBottom: `1px solid ${C.line}` }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: C.ink }}>4 unfilled posts</div>
                <div style={{ fontSize: 15, color: C.inkSoft, marginTop: 2 }}>Skipped: no placement is created for them.</div>
              </div>
              <div style={{ padding: '12px 0', fontSize: 15, color: C.inkSoft }}>Every other row has a trust, a rotation and a person.</div>
            </div>
          </div>
          <div style={at(PV_IMPORT.x - PV.x - 12 - 96, PV_IMPORT.y - PV.y, { display: 'flex', gap: 12 })}>
            <span style={btnOutline(false, { width: 96, padding: 0 })}>Cancel</span>
            <span style={btnPrimary(pressed(t, T.confirm), { width: PV_IMPORT.w, padding: 0 })}>Import this file</span>
          </div>
        </div>
      )}
    </div>
  );
}

// ── Trainees, not invited yet ────────────────────────────────────────────────
function TraineesScreen({ t }) {
  const askO = fadeWindow(t, T.bulk + 0.1, T.send + 0.05);
  const n = Math.min(N, Math.floor((t - T.send) * 12));
  const sending = t > T.send + 0.1 && n < N, sent = t > T.send && n >= N;
  const cols = { tick: 12, name: 48, grade: 360, start: 510, trust: 670 };
  return (
    <div style={{ position: 'absolute', inset: 0, background: C.ground }}>
      <Sidebar active="Trainees" />
      <TopBar title="Trainees" right={<SearchField width={320} />} />
      <div style={at(CX, 88, { width: CW, display: 'flex', alignItems: 'center', gap: 8 })}>
        <span style={{ fontSize: 15, color: C.inkSoft }}>Sort by</span>
        <FilterChip text="Surname" on /><FilterChip text="Grade" /><FilterChip text="Start date" /><FilterChip text="Trust" />
        <PeriodSwitcher label="Aug 2026" minW={110} />
        <ViewToggle />
      </div>
      <div style={at(CX, 148, card({ width: CW, height: 98, padding: '12px 16px' }))}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, height: 32, fontSize: 15, color: C.ink }}>
          <Icon name="filter" size={16} color={C.inkSoft} />Filters<Icon name="down" size={14} color={C.inkSoft} />
        </div>
        <span style={at(BULK.x - CX - 1, 12, btnOutline(pressed(t, T.bulk), { width: BULK.w, height: 32, padding: 0, gap: 8, fontSize: 14.5 }))}><Icon name="people" size={15} color={C.navy} />{sending ? `Inviting ${Math.max(1, n)} of ${N}…` : `Invite these ${N}…`}</span>
        <span style={at(CW - 16 - 92 - 14 - 158, 12, btnOutline(false, { width: 158, height: 32, fontSize: 14.5, padding: 0 }))}>Select all shown</span>
        <span style={at(CW - 16 - 92, 18, { width: 90, textAlign: 'right', fontSize: 15, color: C.inkSoft })}>{N} trainees</span>
        <div style={{ marginTop: 12 }}><Pill text={<>Not invited yet<Icon name="x" size={10} color={C.success} /></>} tone="success" /></div>
      </div>
      <div style={at(CX, 262, { width: CW, height: 36, borderBottom: `1px solid ${C.line}`, fontSize: 15, color: C.inkSoft })}>
        {[['Name', cols.name], ['Grade', cols.grade], ['Started', cols.start], ['Trust this rotation', cols.trust]].map(([h, x]) => <span key={h} style={{ position: 'absolute', left: x, top: 7 }}>{h}</span>)}
      </div>
      {NEW.map(([name, grade, tr], i) => (
        <div key={name} style={at(CX, 298 + i * 53, { width: CW, height: 53, borderBottom: `1px solid ${C.line}` })}>
          <div style={at(cols.tick, 17)}><Tick /></div>
          <div style={at(cols.name - 4, 10)}><Avatar name={name} /></div>
          <span style={at(cols.name + 38, 15, { fontSize: 15.5, fontWeight: 600, color: C.ink })}>{name}</span>
          <span style={at(cols.grade, 15, { fontSize: 15.5, color: C.ink })}>{grade}</span>
          <span style={at(cols.start, 15, { fontSize: 15.5, color: C.inkSoft })}>5 Aug 2026</span>
          <span style={at(cols.trust, 15, { display: 'flex', alignItems: 'center', gap: 8, fontSize: 15, color: C.ink })}><Swatch name={tr} size={10} />{tr}</span>
        </div>
      ))}
      {askO > 0.01 && <Scrim o={askO} />}
      {askO > 0.01 && (
        <div style={at(ASK.x, ASK.y, { width: ASK.w, height: ASK.h, zIndex: 21, opacity: askO, background: '#fff', borderRadius: 4, border: `1px solid ${C.line}`, padding: 24 })}>
          <div style={{ fontSize: 20, fontWeight: 600, color: C.ink }}>Invite {N} trainees to Adept?</div>
          <div style={{ fontSize: 15.5, color: C.ink, marginTop: 12, lineHeight: 1.45 }}>Each gets an email now with a link to join. It lasts 14 days.</div>
          <div style={{ marginTop: 14, height: 268, overflow: 'hidden', borderTop: `1px solid ${C.line}`, borderBottom: `1px solid ${C.line}`, paddingTop: 6 }}>
            {NEW.map(([name]) => <div key={name} style={{ height: 30, fontSize: 15, color: C.ink }}>{name} · <span style={{ color: C.inkSoft }}>not invited yet</span></div>)}
          </div>
          <div style={at(ASK.w - 24 - 200 - 12 - 96, ASK.h - 68, { display: 'flex', gap: 12 })}>
            <span style={btnOutline(false, { width: 96, padding: 0 })}>Cancel</span>
            <span style={btnPrimary(pressed(t, T.send), { width: 200, padding: 0 })}>Send {N} invitations</span>
          </div>
        </div>
      )}
      <Snack text="Import finished" o={t < 27 ? fadeWindow(t, 24.8, 26.8) : 0} />
      <Snack text={`Sent ${N} invitations`} o={sent ? fadeWindow(t, T.send + 2.0, 37.2) : 0} />
    </div>
  );
}

// ── Summaries: export to Excel ───────────────────────────────────────────────
function SummariesScreen({ t }) {
  const sheetO = ease(t, T.export + 0.6, 0.5);
  const GX = CX + 200, GW = CW - 200, G_Y = 200, G_ROW = 44;
  const years = ['2025', '2026', '2027', '2028'];
  const seg = (txt, on) => <span style={btnOutline(false, { height: 34, fontSize: 15, padding: '0 16px', color: C.ink, fontWeight: 600, borderColor: C.field, background: on ? '#E1E5EA' : '#fff' })}>{txt}</span>;
  return (
    <div style={{ position: 'absolute', inset: 0, background: C.ground }}>
      <Sidebar active="Summaries" />
      <TopBar title="Summaries" right={<div style={{ display: 'flex', gap: 8 }}>{seg('Placements', true)}{seg('Trainee summary')}{seg('Progress')}</div>} />
      <div style={at(CX, 88, { display: 'flex', alignItems: 'center', gap: 16, height: 44 })}>
        <PeriodSwitcher label="Aug 2026" minW={110} />
      </div>
      <span style={at(EXPORT.x, EXPORT.y, btnOutline(pressed(t, T.export), { width: EXPORT.w, padding: 0 }))}><Icon name="download" size={17} color={C.navy} />Export (.xlsx)</span>
      <span style={at(EXPORT.x + EXPORT.w + 16, 100, { display: 'flex', alignItems: 'center', gap: 8, fontSize: 15, color: C.ink })}><Icon name="filter" size={16} color={C.ink} />Filters<Icon name="down" size={14} color={C.inkSoft} /></span>
      <div style={at(CX, G_Y - 34, { width: 190, fontSize: 14, color: C.inkSoft })}>Trainee</div>
      {years.map((y, i) => <span key={y} style={at(GX + i * (GW / 4) + 8, G_Y - 34, { fontSize: 14, color: C.inkSoft })}>{y}</span>)}
      <div style={at(CX, G_Y, { width: CW, borderTop: `1px solid ${C.line}` })} />
      {years.map((y, i) => <div key={y} style={at(GX + i * (GW / 4), G_Y - 40, { height: 40 + GANTT.length * G_ROW, borderLeft: `1px solid ${C.line}` })} />)}
      {GANTT.map(([n, g, trusts], r) => (
        <div key={n} style={at(CX, G_Y + r * G_ROW, { width: CW, height: G_ROW, borderBottom: `1px solid ${C.line}` })}>
          <div style={at(0, 8)}><Avatar name={n} size={28} /></div>
          <div style={at(36, 5, { lineHeight: 1.2 })}>
            <div style={{ fontSize: 14, fontWeight: 600, color: C.ink }}>{n}</div>
            <div style={{ fontSize: 13, color: C.inkSoft }}>{g}</div>
          </div>
          {trusts.map((tr, k) => {
            const x0 = 200 + (GW / 4) * (1.58 + k * 0.5), w = (GW / 4) * 0.48;
            return <div key={k} style={at(x0, 8, { width: w, height: 28, borderRadius: 4, background: trustColour(tr), color: '#fff', fontSize: 13, fontWeight: 500, padding: '0 8px', display: 'flex', alignItems: 'center', overflow: 'hidden', whiteSpace: 'nowrap' })}>{tr}</div>;
          })}
        </div>
      ))}
      <div style={at(GX + (GW / 4) * 1.56, G_Y - 40, { height: 40 + GANTT.length * G_ROW, borderLeft: `2px solid ${C.error}` })} />
      <span style={at(GX + (GW / 4) * 1.56, G_Y - 40, { fontSize: 12, fontWeight: 600, color: '#fff', background: C.error, padding: '0 5px' })}>Today</span>

      {/* The exported workbook, as it opens */}
      {sheetO > 0.01 && (
        <div style={at(CX + 240, 260, { width: 860, zIndex: 25, opacity: sheetO, transform: `translateY(${(1 - sheetO) * 16}px)`, background: '#fff', borderRadius: 4, border: `1px solid ${C.line}`, overflow: 'hidden' })}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, height: 44, padding: '0 16px', background: C.soft, borderBottom: `1px solid ${C.line}`, fontSize: 15, color: C.ink }}>
            <Icon name="doc" size={17} color={C.success} />Anaesthetics 2026.xlsx
            <span style={{ marginLeft: 'auto', color: C.inkSoft, fontSize: 14 }}>Downloaded</span>
          </div>
          <div style={{ padding: '10px 16px 14px', fontSize: 14 }}>
            <div style={{ display: 'flex', color: C.inkSoft, borderBottom: `1px solid ${C.line}`, height: 28, alignItems: 'center' }}>
              <span style={{ width: 240 }}>Local Education Provider</span><span style={{ width: 170, paddingLeft: 10 }}>Trainee Forename</span><span style={{ width: 170 }}>Trainee Surname</span><span style={{ width: 90 }}>Grade</span><span>WTE</span>
            </div>
            {SHEET.map(([tr, rows], b) => (
              <div key={tr} style={{ display: 'flex', borderBottom: `1px solid ${C.line}`, opacity: ease(t, T.export + 0.9 + b * 0.25, 0.35) }}>
                <div style={{ width: 240, display: 'flex', alignItems: 'center', gap: 8, color: C.ink, borderRight: `1px solid ${C.line}`, paddingRight: 8 }}><Swatch name={tr} size={10} />{tr}</div>
                <div style={{ flex: 1 }}>
                  {rows.map(([n, g, w], k) => (
                    <div key={n} style={{ display: 'flex', alignItems: 'center', height: 28, paddingLeft: 10, color: C.ink, borderTop: k ? `1px solid ${C.line}` : 'none' }}>
                      <span style={{ width: 160 }}>{n.split(', ')[1]}</span><span style={{ width: 170 }}>{n.split(', ')[0]}</span><span style={{ width: 90 }}>{g}</span><span style={{ fontVariantNumeric: 'tabular-nums' }}>{w}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ── Film ─────────────────────────────────────────────────────────────────────
function Film({ showCaptions }) {
  const t = useTime();
  const invO = t < T.toTrainees + 0.2 ? 1 : t < T.toPending - 0.2 ? 0 : t < T.toSummaries + 0.45 ? 1 : 0;
  const trO = t < T.toPending - 0.2 ? ease(t, T.toTrainees - 0.4, 0.45) : 1 - ease(t, T.toPending, 0.45);
  const sumO = ease(t, T.toSummaries, 0.45);
  return (
    <FilmRoot t={t}>
      <Camera t={t} cam={CAM}>
        <AppWindow>
          {invO > 0.01 && <div style={{ position: 'absolute', inset: 0, opacity: invO }}><InvitationsScreen t={t} /></div>}
          {trO > 0.01 && <div style={{ position: 'absolute', inset: 0, opacity: trO }}><TraineesScreen t={t} /></div>}
          {sumO > 0.01 && <div style={{ position: 'absolute', inset: 0, opacity: sumO }}><SummariesScreen t={t} /></div>}
        </AppWindow>
        <Cursor t={t} path={CURSOR} clicks={CLICKS} />
      </Camera>
      <Captions t={t} list={CAPTIONS} show={showCaptions} />
      <TitleCard t={t} heading="Adding your trainees" kicker="Product tour · 5 of 11" />
      <EndCard t={t} inAt={56} />
    </FilmRoot>
  );
}
function AdeptOnboardVideo(props) {
  const showCaptions = !(props.showCaptions === false || props.showCaptions === 'false');
  return (
    <Stage width={1920} height={1080} duration={66} background={C.backdrop} persistKey="adeptch5">
      <Film showCaptions={showCaptions} />
    </Stage>
  );
}
window.AdeptOnboardVideo = AdeptOnboardVideo;
})();
