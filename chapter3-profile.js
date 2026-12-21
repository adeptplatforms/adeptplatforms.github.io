// Compiled from chapter3-profile.jsx by scripts/site/site_compile_videos.js - edit the .jsx, not this.
// Adept walkthrough — Chapter 3: "The trainee profile" (74s)
// Scene code for the animations.jsx engine. Exposes window.AdeptProfileVideo.
// Redrawn 21 Dec 2026 to match the app: the header, the placement timeline
// (trust-coloured placements on the Feb/Aug cycle, stage starts, Today and
// CCT lines), then Trainee details, Training status and Working pattern (LTFT)
// and CCT on the left, Rotations and Exams on the right. Both forms open
// inside their own card. The dates are the app's own engine's for this
// invented trainee. Uses the shared kit, loaded before this file.
/* global React */
(() => {
  const {
    Stage,
    useTime,
    Easing,
    clamp
  } = window;
  const {
    C,
    WIN,
    SB_W,
    TB_H,
    PAD,
    kf,
    Flip,
    Icon,
    Sidebar,
    TopBar,
    FilmRoot,
    Camera,
    AppWindow,
    Cursor,
    Captions,
    TitleCard,
    EndCard,
    Pill,
    Swatch,
    Avatar,
    Tick,
    card,
    btnPrimary,
    btnOutline,
    trustColour
  } = window.AdeptKit;

  // ── Layout (window coordinates on the page, before scrolling) ───────────────
  const CX = SB_W + PAD; // 272
  const CW = WIN.w - SB_W - 2 * PAD; // 1404
  const RW = Math.round((CW - 24) * 0.4); // left column (552): details, status, working pattern
  const RX = CX;
  const LW = CW - RW - 24; // right column (828): rotations, exams
  const LX = CX + RW + 24;
  const TL_Y = 196,
    TL_H = 176;
  const COL_Y = TL_Y + TL_H + 24; // 396
  const ROT_H = 356,
    EX_Y = COL_Y + ROT_H + 24,
    EX_H = 470;
  const DET_H = 436,
    ST_Y = COL_Y + DET_H + 24;
  const ST_SHUT = 136,
    ST_OPEN = 366,
    ST_DONE = 196;
  const DOWN = ST_Y - 92; // scroll that puts Training status at the top
  const LT_H = 326;

  // Film coordinates the cursor aims at (arrow tip ~6,4 into the icon).
  const tip = (x, y) => ({
    x: WIN.x + x - 6,
    y: WIN.y + y - 4
  });
  const LT_SHUT = ST_Y + ST_SHUT + 24;
  const EDIT_LTFT = tip(RX + 24 + 82, LT_SHUT + 70 - DOWN);
  const SAVE = tip(RX + 24 + 136 + 8 + 90, LT_SHUT + 222 - DOWN);
  const ADD_PAUSE = tip(RX + RW / 2, ST_Y + 98 - DOWN);
  const CONFIRM = tip(RX + RW - 24 - 110, ST_Y + ST_OPEN - 46 - DOWN);

  // ── Timeline maths: an 80% spell from Aug 2026, then 9 months' parental leave
  // from Nov 2026. Grade starts and the CCT move; placements stay on the cycle.
  const LTFT_AT = 2026.6,
    PAUSE_AT = 2026.85,
    PAUSE_LEN = 0.75,
    CCT0 = 2028.6,
    TODAY = 2026.55;
  const SAVE_AT = 20.2,
    PAUSE_SAVED = 36.8; // when the cards change
  const TL1 = 23.6,
    TL2 = 39.4; // when the timeline redraws (on screen)
  function transforms(t) {
    const p1 = Easing.easeInOutCubic(clamp((t - TL1) / 1.2, 0, 1));
    const p2 = Easing.easeInOutCubic(clamp((t - TL2) / 1.5, 0, 1));
    const k1 = 1 + 0.25 * p1;
    const T = yr => {
      const a = yr <= LTFT_AT ? yr : LTFT_AT + (yr - LTFT_AT) * k1;
      return a <= PAUSE_AT ? a : a + PAUSE_LEN * p2;
    };
    return {
      T,
      p1,
      p2
    };
  }
  const GRADES = [[2021.6, 'CT1'], [2022.6, 'CT2'], [2023.6, 'CT3'], [2024.6, 'ST4'], [2025.6, 'ST5'], [2026.6, 'ST6'], [2027.6, 'ST7']];
  // Placements from Aug 2021 as [from, to, trust]; after the last one, Unallocated.
  const PLACED = [[2021.6, 2022.6, 'Skelton Bridge'], [2022.6, 2023.6, 'Harewood Vale'], [2023.6, 2024.6, 'Wharfemoor Park'], [2024.6, 2025.6, 'Ousegate Teaching'], [2025.6, 2026.1, 'Netherfield & District'], [2026.1, 2026.6, 'Ellerbeck Royal Infirmary'], [2026.6, 2027.1, 'Caldermere General']];
  const GX = 24,
    GW = CW - 48,
    Y0 = 2021.4,
    Y1 = 2030.4,
    PX = GW / (Y1 - Y0);
  const X = yr => GX + (yr - Y0) * PX;
  const CCT_DATES = ['1 Aug 2028', '6 Feb 2029', '9 Nov 2029'];
  function cctFlip(t, a, b) {
    const states = [{
      at: -99,
      v: CCT_DATES[0]
    }, {
      at: a,
      v: CCT_DATES[1]
    }, {
      at: b,
      v: CCT_DATES[2]
    }];
    let cur = states[0],
      prev = states[0];
    for (const s of states) if (t >= s.at) {
      prev = cur;
      cur = s;
    }
    return {
      from: prev.v,
      to: cur.v,
      p: Easing.easeOutCubic(clamp((t - cur.at) / 0.6, 0, 1))
    };
  }

  // ── Scripts ──────────────────────────────────────────────────────────────────
  const CAPTIONS = [[6.6, 13.0, 'Each trainee has a timeline of placements, past and planned.'], [14.6, 19.6, 'This trainee goes to 80% from August.'], [21.8, 28.2, 'The CCT date moves from August 2028 to February 2029.'], [30.2, 36.4, 'Then nine months of parental leave, from November.'], [39.6, 47.2, 'The CCT date and the start of ST7 move again.'], [50.2, 55.6, 'The leave shows on the timeline.']];
  const SCROLL = [{
    t: 0,
    s: 0
  }, {
    t: 13.9,
    s: 0
  }, {
    t: 15.1,
    s: DOWN
  }, {
    t: 21.6,
    s: DOWN
  }, {
    t: 22.8,
    s: 0
  }, {
    t: 29.0,
    s: 0
  }, {
    t: 30.2,
    s: DOWN
  }, {
    t: 37.6,
    s: DOWN
  }, {
    t: 38.8,
    s: 0
  }, {
    t: 74,
    s: 0
  }];
  const CAM = [{
    t: 0.0,
    x: 960,
    y: 540,
    z: 1
  }, {
    t: 6.2,
    x: 960,
    y: 540,
    z: 1
  }, {
    t: 13.6,
    x: 960,
    y: 520,
    z: 1.03
  }, {
    t: 15.2,
    x: 840,
    y: 480,
    z: 1.4
  }, {
    t: 21.4,
    x: 840,
    y: 484,
    z: 1.4
  }, {
    t: 23.0,
    x: 1084,
    y: 450,
    z: 1.3
  }, {
    t: 28.8,
    x: 1084,
    y: 454,
    z: 1.3
  }, {
    t: 30.4,
    x: 840,
    y: 470,
    z: 1.4
  }, {
    t: 37.4,
    x: 840,
    y: 474,
    z: 1.4
  }, {
    t: 39.0,
    x: 1084,
    y: 450,
    z: 1.3
  }, {
    t: 48.6,
    x: 1084,
    y: 454,
    z: 1.3
  }, {
    t: 50.0,
    x: 1330,
    y: 390,
    z: 1.8
  }, {
    t: 56.2,
    x: 1334,
    y: 394,
    z: 1.8
  }, {
    t: 58.2,
    x: 960,
    y: 540,
    z: 1.03
  }, {
    t: 66.0,
    x: 960,
    y: 536,
    z: 1.05
  }, {
    t: 74,
    x: 960,
    y: 536,
    z: 1.05
  }];
  const CURSOR = [{
    t: 13.8,
    x: 1000,
    y: 700,
    o: 0
  }, {
    t: 14.4,
    x: 1000,
    y: 700,
    o: 1
  }, {
    t: 16.0,
    x: EDIT_LTFT.x,
    y: EDIT_LTFT.y,
    o: 1
  }, {
    t: 16.9,
    x: EDIT_LTFT.x,
    y: EDIT_LTFT.y,
    o: 1
  }, {
    t: 18.6,
    x: SAVE.x,
    y: SAVE.y,
    o: 1
  }, {
    t: 21.0,
    x: SAVE.x,
    y: SAVE.y,
    o: 1
  }, {
    t: 21.6,
    x: SAVE.x,
    y: SAVE.y,
    o: 0
  }, {
    t: 29.8,
    x: 1000,
    y: 760,
    o: 0
  }, {
    t: 30.4,
    x: 1000,
    y: 760,
    o: 1
  }, {
    t: 32.0,
    x: ADD_PAUSE.x,
    y: ADD_PAUSE.y,
    o: 1
  }, {
    t: 34.2,
    x: ADD_PAUSE.x,
    y: ADD_PAUSE.y,
    o: 1
  }, {
    t: 35.6,
    x: CONFIRM.x,
    y: CONFIRM.y,
    o: 1
  }, {
    t: 36.9,
    x: CONFIRM.x,
    y: CONFIRM.y,
    o: 1
  }, {
    t: 37.4,
    x: CONFIRM.x,
    y: CONFIRM.y,
    o: 0
  }];
  const CLICKS = [16.4, 20.0, 33.2, 36.5];
  const at = (x, y, extra) => ({
    position: 'absolute',
    left: x,
    top: y,
    ...extra
  });
  const short = n => n.split(' ')[0];

  // ── The placement timeline ───────────────────────────────────────────────────
  function Timeline({
    t
  }) {
    const {
      T,
      p2
    } = transforms(t);
    const cct = T(CCT0);
    const flag = cctFlip(t, TL1, TL2);
    const years = [];
    for (let y = 2022; y <= 2030; y++) years.push(y);
    const bars = [];
    const bar = (key, s, e, text, style) => bars.push(/*#__PURE__*/React.createElement("div", {
      key: key,
      style: at(X(s) + 1, 100, {
        width: Math.max(0, X(e) - X(s) - 2),
        height: 44,
        borderRadius: 3,
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        padding: '0 8px',
        display: 'flex',
        alignItems: 'center',
        fontSize: 13,
        fontWeight: 500,
        ...style
      })
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      }
    }, text)));
    // A pause cuts the placement it falls in, as the app draws it.
    const p0 = PAUSE_AT,
      p1 = PAUSE_AT + PAUSE_LEN * p2;
    const carve = (s, e) => p2 < 0.02 ? [[s, e]] : [[s, Math.min(e, p0)], [Math.max(s, p1), e]].filter(([a, b]) => b - a > 0.02);
    for (const [s, e, trust] of PLACED) carve(s, e).forEach(([a, b], i) => bar(`${s}-${i}`, a, b, i ? '' : trust, {
      background: trustColour(trust),
      color: '#fff'
    }));
    for (let s = 2027.1; s < cct - 0.02; s += 0.5) {
      const e = Math.min(s + 0.5, cct);
      carve(s, e).forEach(([a, b], i) => bar(`u${s}-${i}`, a, b, b - a > 0.3 ? 'Unallocated' : '', {
        background: '#F3E9E0',
        color: C.warning,
        border: `1px solid ${C.warning}`
      }));
    }
    const pw = PAUSE_LEN * PX * p2;
    return /*#__PURE__*/React.createElement("div", {
      style: at(CX, TL_Y, card({
        width: CW,
        height: TL_H
      }))
    }, /*#__PURE__*/React.createElement("div", {
      style: at(CW - 24 - 330, 12, {
        width: 330,
        display: 'flex',
        justifyContent: 'flex-end',
        gap: 24,
        fontSize: 13.5,
        color: C.inkSoft
      })
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 6
      }
    }, "Colour by ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: C.ink
      }
    }, "Hospital trust"), /*#__PURE__*/React.createElement(Icon, {
      name: "down",
      size: 12,
      color: C.ink
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 6
      }
    }, "Zoom ", /*#__PURE__*/React.createElement("span", {
      style: {
        color: C.ink
      }
    }, "Fit all"), /*#__PURE__*/React.createElement(Icon, {
      name: "down",
      size: 12,
      color: C.ink
    }))), years.map(y => /*#__PURE__*/React.createElement("div", {
      key: y
    }, /*#__PURE__*/React.createElement("div", {
      style: at(X(y), 48, {
        width: 1,
        height: 22,
        background: C.line
      })
    }), /*#__PURE__*/React.createElement("div", {
      style: at(X(y), 46, {
        width: PX,
        textAlign: 'center',
        fontSize: 13.5,
        fontWeight: 500,
        color: C.inkSoft
      })
    }, y < 2030 ? y : ''))), GRADES.map(([s, g]) => {
      const x = X(T(s));
      return /*#__PURE__*/React.createElement("div", {
        key: g
      }, /*#__PURE__*/React.createElement("div", {
        style: at(x, 76, {
          width: 1,
          height: 22,
          background: C.line
        })
      }), /*#__PURE__*/React.createElement("div", {
        style: at(x + 5, 78, {
          fontSize: 13,
          fontWeight: 500,
          color: C.inkSoft
        })
      }, g));
    }), bars, p2 > 0.02 && /*#__PURE__*/React.createElement("div", {
      style: at(X(PAUSE_AT) + 1, 100, {
        width: Math.max(0, pw - 2),
        height: 44,
        borderRadius: 3,
        background: C.line,
        display: 'flex',
        alignItems: 'center',
        padding: '0 8px',
        color: C.inkSoft,
        fontSize: 13,
        fontWeight: 500,
        whiteSpace: 'nowrap',
        overflow: 'hidden'
      })
    }, p2 > 0.8 ? 'Parental leave' : ''), /*#__PURE__*/React.createElement("div", {
      style: at(X(TODAY), 48, {
        width: 2,
        height: 100,
        background: C.error
      })
    }), /*#__PURE__*/React.createElement("div", {
      style: at(X(TODAY), 46, {
        background: C.error,
        color: '#fff',
        fontSize: 12.5,
        fontWeight: 600,
        padding: '1px 6px'
      })
    }, "Today"), /*#__PURE__*/React.createElement("div", {
      style: at(X(cct) - 1, 48, {
        width: 2,
        height: 100,
        background: C.navy
      })
    }), /*#__PURE__*/React.createElement("div", {
      style: at(X(cct) - 200, 46, {
        width: 200,
        display: 'flex',
        justifyContent: 'flex-end'
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 4,
        background: C.navy,
        color: '#fff',
        fontSize: 12.5,
        fontWeight: 600,
        padding: '1px 6px',
        whiteSpace: 'nowrap'
      }
    }, "CCT: ", /*#__PURE__*/React.createElement(Flip, {
      from: flag.from,
      to: flag.to,
      p: flag.p,
      style: {}
    }))));
  }

  // ── The cards ────────────────────────────────────────────────────────────────
  const cardTitle = (text, extra) => /*#__PURE__*/React.createElement("div", {
    style: at(24, 22, {
      fontSize: 17,
      fontWeight: 600,
      color: C.ink,
      ...extra
    })
  }, text);
  const hair = (y, w) => /*#__PURE__*/React.createElement("div", {
    style: at(24, y, {
      width: w - 48,
      borderTop: `1px solid ${C.line}`
    })
  });
  function Rotations() {
    const row = (y, trust, sub, state) => /*#__PURE__*/React.createElement("div", {
      style: at(24, y, {
        width: LW - 48,
        height: 78,
        borderRadius: 4,
        border: state === 'Current' ? `2px solid ${C.navy}` : `1px solid ${C.line}`,
        background: '#fff',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '0 16px'
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        lineHeight: 1.45
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 16,
        fontWeight: 600,
        color: C.ink
      }
    }, trust), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15,
        color: C.inkSoft
      }
    }, sub)), /*#__PURE__*/React.createElement(Pill, {
      text: state
    }), /*#__PURE__*/React.createElement(Icon, {
      name: "next",
      size: 16,
      color: C.inkSoft
    }));
    return /*#__PURE__*/React.createElement("div", {
      style: at(LX, COL_Y, card({
        width: LW,
        height: ROT_H
      }))
    }, cardTitle('Rotations'), /*#__PURE__*/React.createElement("div", {
      style: at(LW - 24 - 184, 14, btnPrimary(false, {
        width: 184,
        height: 36,
        padding: 0,
        gap: 8,
        fontSize: 14.5
      }))
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "calendar",
      size: 15,
      color: "#fff"
    }), "Manage allocations"), hair(62, LW), row(76, 'Caldermere General', 'Aug 2026 – Feb 2027 · ST6', 'Upcoming'), row(164, 'Ellerbeck Royal Infirmary', 'Feb 2026 – Aug 2026 · ST5', 'Current'), row(252, 'Netherfield & District', 'Aug 2025 – Feb 2026 · ST5', 'Past'));
  }
  function Exams() {
    const half = (LW - 48) / 2;
    const item = (col, i, title, sub, done) => /*#__PURE__*/React.createElement("div", {
      key: title,
      style: at(24 + col * half, 142 + i * 62, {
        display: 'flex',
        gap: 14,
        width: half - 10
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 20,
        height: 20,
        borderRadius: 10,
        marginTop: 10,
        background: done ? C.success : 'transparent',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, done ? /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 12,
      color: "#fff",
      sw: 2.2
    }) : /*#__PURE__*/React.createElement("div", {
      style: {
        width: 12,
        height: 2,
        background: C.inkSoft
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        lineHeight: 1.35
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15,
        color: C.ink
      }
    }, title), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        color: C.inkSoft
      }
    }, sub)));
    return /*#__PURE__*/React.createElement("div", {
      style: at(LX, EX_Y, card({
        width: LW,
        height: EX_H
      }))
    }, cardTitle('Exams and milestones'), /*#__PURE__*/React.createElement("div", {
      style: at(24, 48, {
        fontSize: 14.5,
        color: C.inkSoft
      })
    }, "8 of 11 achieved"), /*#__PURE__*/React.createElement("div", {
      style: at(LW - 24 - 84, 22, btnOutline(false, {
        width: 84,
        padding: 0,
        gap: 8
      }))
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "edit",
      size: 14,
      color: C.navy
    }), "Edit"), hair(82, LW), /*#__PURE__*/React.createElement("div", {
      style: at(24, 100, {
        fontSize: 15.5,
        fontWeight: 600,
        color: C.ink
      })
    }, "Exams"), /*#__PURE__*/React.createElement("div", {
      style: at(24 + half, 100, {
        fontSize: 15.5,
        fontWeight: 600,
        color: C.ink
      })
    }, "Milestones"), [['FRCA Primary Written', 'Passed 14 Mar 2023', true], ['FRCA Primary OSCE', 'Passed 9 Oct 2023', true], ['FRCA Primary SOE', 'Passed 9 Oct 2023', true], ['FRCA Final Written', 'Passed 2 Sep 2025', true], ['FRCA Final Viva', 'Not yet achieved', false]].map((r, i) => item(0, i, ...r)), [['Initial Assessment of Competence (IAC)', 'Achieved', true], ['IAC in Obstetric Anaesthesia (IACOA)', 'Achieved', true], ['Stage 1 ICM HALO', 'Achieved', true], ['Stage 1 Certificate', 'Achieved', true], ['Stage 2 Certificate', 'Not yet achieved', false]].map((r, i) => item(1, i, ...r)));
  }
  function Notes() {
    return /*#__PURE__*/React.createElement("div", {
      style: at(LX, EX_Y + EX_H + 24, card({
        width: LW,
        height: 190
      }))
    }, cardTitle('Programme director notes'), /*#__PURE__*/React.createElement("div", {
      style: at(24, 62, btnOutline(false))
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "plus",
      size: 15,
      color: C.navy
    }), "Add note"), /*#__PURE__*/React.createElement("div", {
      style: at(24, 130, {
        fontSize: 15,
        color: C.inkSoft
      })
    }, "No notes yet."));
  }
  function Details() {
    const rows = [['Change history', /*#__PURE__*/React.createElement("div", {
      style: btnOutline(false, {
        height: 34,
        fontSize: 14,
        padding: '0 12px'
      })
    }, "Load history")], ['GMC number', '7612345'], ['Email', /*#__PURE__*/React.createElement("span", {
      style: {
        color: C.navy,
        textDecoration: 'underline'
      }
    }, "j.bekele@nhs.example")], ['Region', 'Northdale Deanery'], ['National post number', 'NDL/ANA/0412'], ['Training programme', 'Anaesthetics'], ['Training start', '4 Aug 2021']];
    return /*#__PURE__*/React.createElement("div", {
      style: at(RX, COL_Y, card({
        width: RW,
        height: DET_H
      }))
    }, cardTitle('Trainee details'), rows.map(([k, v], i) => /*#__PURE__*/React.createElement("div", {
      key: k,
      style: at(24, 62 + i * 52, {
        width: RW - 48,
        height: 52,
        borderTop: `1px solid ${C.line}`,
        display: 'flex',
        alignItems: 'center',
        fontSize: 15
      })
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: C.inkSoft
      }
    }, k), /*#__PURE__*/React.createElement("span", {
      style: {
        marginLeft: 'auto',
        color: C.ink
      }
    }, v))));
  }
  // Training status grows while its form is open and pushes the next card down.
  const ST_HEIGHT = [{
    t: 0,
    h: ST_SHUT
  }, {
    t: 33.3,
    h: ST_SHUT
  }, {
    t: 33.7,
    h: ST_OPEN
  }, {
    t: 36.6,
    h: ST_OPEN
  }, {
    t: 37.0,
    h: ST_DONE
  }, {
    t: 74,
    h: ST_DONE
  }];
  const stHeight = t => kf(ST_HEIGHT, t, 'h');
  function TrainingStatus({
    t
  }) {
    const open = t >= 33.4 && t < PAUSE_SAVED;
    const done = t >= PAUSE_SAVED;
    const e = Easing.easeOutCubic(clamp((t - (done ? PAUSE_SAVED : 33.4)) / 0.4, 0, 1));
    const press = t >= 33.2 && t < 33.45;
    const pressOk = t >= 36.5 && t < 36.75;
    const dateRow = (y, label, value) => /*#__PURE__*/React.createElement("div", {
      style: at(24, y, {
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        fontSize: 15,
        color: C.ink
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: btnOutline(false, {
        width: 136,
        padding: 0
      })
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "calendar",
      size: 16,
      color: C.navy
    }), label), value);
    return /*#__PURE__*/React.createElement("div", {
      style: at(RX, ST_Y, card({
        width: RW,
        height: stHeight(t),
        overflow: 'hidden'
      }))
    }, cardTitle('Training status'), /*#__PURE__*/React.createElement("div", {
      style: at(RW - 24 - 90, 20, {
        width: 90,
        display: 'flex',
        justifyContent: 'flex-end'
      })
    }, /*#__PURE__*/React.createElement(Pill, {
      text: "Active",
      tone: "success"
    })), hair(62, RW), !open && /*#__PURE__*/React.createElement(React.Fragment, null, done && /*#__PURE__*/React.createElement("div", {
      style: at(24, 76, {
        fontSize: 15,
        color: C.ink,
        opacity: e
      })
    }, "Parental leave \xB7 1 Nov 2026 \u2013 3 Aug 2027"), /*#__PURE__*/React.createElement("div", {
      style: at(24, done ? 124 : 76, btnOutline(press, {
        width: RW - 48
      }))
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "plus",
      size: 16,
      color: C.navy
    }), "Add pause")), open && /*#__PURE__*/React.createElement("div", {
      style: {
        opacity: e
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: at(24, 84, {
        width: RW - 48,
        height: 46,
        border: `1px solid ${C.field}`,
        borderRadius: 4,
        display: 'flex',
        alignItems: 'center',
        padding: '0 14px',
        fontSize: 15.5,
        color: C.ink
      })
    }, /*#__PURE__*/React.createElement("span", {
      style: at(10, -10, {
        background: '#fff',
        padding: '0 4px',
        fontSize: 13,
        color: C.inkSoft
      })
    }, "Reason"), "Parental leave", /*#__PURE__*/React.createElement("span", {
      style: {
        marginLeft: 'auto'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "down",
      size: 14,
      color: C.ink
    }))), dateRow(144, 'Start date', '1 Nov 2026'), /*#__PURE__*/React.createElement("div", {
      style: at(24, 203, {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        fontSize: 15,
        color: C.ink
      })
    }, /*#__PURE__*/React.createElement(Tick, null), "Indefinite (no fixed end date)"), dateRow(238, 'End date', '3 Aug 2027'), /*#__PURE__*/React.createElement("div", {
      style: at(24, 298, {
        width: RW - 48,
        display: 'flex',
        gap: 12
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: btnOutline(false, {
        flex: 1
      })
    }, "Cancel"), /*#__PURE__*/React.createElement("div", {
      style: btnPrimary(pressOk, {
        flex: 1
      })
    }, "Confirm pause"))));
  }
  function LtftCard({
    t
  }) {
    const edit = t >= 16.5 && t < SAVE_AT;
    const saved = t >= SAVE_AT;
    const row2 = Easing.easeOutCubic(clamp((t - 17.0) / 0.5, 0, 1));
    const cct = cctFlip(t, SAVE_AT, PAUSE_SAVED);
    const pressEdit = t >= 16.4 && t < 16.65;
    const pressSave = t >= 20.0 && t < 20.25;
    const field = (w, text) => /*#__PURE__*/React.createElement("div", {
      style: {
        width: w,
        height: 40,
        display: 'flex',
        alignItems: 'center',
        padding: '0 12px',
        borderRadius: 4,
        border: `1px solid ${C.field}`,
        background: '#fff',
        fontSize: 15,
        color: C.ink
      }
    }, text);
    const drop = text => /*#__PURE__*/React.createElement(React.Fragment, null, text, /*#__PURE__*/React.createElement("span", {
      style: {
        marginLeft: 'auto'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "down",
      size: 12,
      color: C.ink
    })));
    const view = (i, from, to, wte, now) => /*#__PURE__*/React.createElement("div", {
      key: from,
      style: at(24, 134 + i * 42, {
        width: RW - 48,
        height: 42,
        borderBottom: `1px solid ${C.line}`,
        background: now ? 'rgba(30,58,95,.08)' : 'transparent',
        display: 'flex',
        alignItems: 'center',
        fontSize: 15,
        fontWeight: now ? 600 : 400,
        color: C.ink
      })
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 120,
        paddingLeft: 8
      }
    }, from), /*#__PURE__*/React.createElement("span", {
      style: {
        width: 120
      }
    }, to), /*#__PURE__*/React.createElement("span", null, wte), now && /*#__PURE__*/React.createElement("span", {
      style: {
        marginLeft: 10,
        padding: '1px 7px',
        borderRadius: 3,
        background: C.activeTint,
        fontWeight: 400,
        color: C.inkSoft
      }
    }, "Now"));
    return /*#__PURE__*/React.createElement("div", {
      style: at(RX, ST_Y + stHeight(t) + 24, card({
        width: RW,
        height: LT_H
      }))
    }, cardTitle('Working pattern (LTFT) and CCT'), !edit && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: at(24, 54, btnOutline(pressEdit, {
        height: 32,
        fontSize: 14.5,
        padding: 0,
        width: 164
      }))
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "edit",
      size: 14,
      color: C.navy
    }), "Edit LTFT status"), /*#__PURE__*/React.createElement("div", {
      style: at(196, 54, btnOutline(false, {
        height: 32,
        fontSize: 14.5,
        padding: 0,
        width: 150
      }))
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "calendar",
      size: 14,
      color: C.navy
    }), "Edit end date"), /*#__PURE__*/React.createElement("div", {
      style: at(24, 104, {
        width: RW - 48,
        height: 30,
        borderBottom: `1.5px solid ${C.ink}`,
        display: 'flex',
        fontSize: 15,
        fontWeight: 600,
        color: C.ink
      })
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 120,
        paddingLeft: 8
      }
    }, "From"), /*#__PURE__*/React.createElement("span", {
      style: {
        width: 120
      }
    }, "To"), /*#__PURE__*/React.createElement("span", null, "WTE")), !saved && view(0, 'Aug 2021', '—', 'Full time', true), saved && view(0, 'Aug 2021', 'Aug 2026', 'Full time', true), saved && view(1, 'Aug 2026', '—', '80%', false)), edit && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: at(24, 56, {
        fontSize: 15,
        color: C.inkSoft
      })
    }, "Each row runs until the next one."), /*#__PURE__*/React.createElement("div", {
      style: at(24, 92, {
        display: 'flex',
        gap: 10
      })
    }, field(200, '4 Aug 2021'), field(170, drop('Full time'))), /*#__PURE__*/React.createElement("div", {
      style: at(24, 142, {
        display: 'flex',
        gap: 10,
        opacity: row2,
        transform: `translateY(${(1 - row2) * 8}px)`
      })
    }, field(200, '5 Aug 2026'), field(170, drop('80%'))), /*#__PURE__*/React.createElement("div", {
      style: at(24, 206, {
        display: 'flex',
        gap: 8
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: btnOutline(false, {
        height: 32,
        fontSize: 14.5,
        padding: 0,
        width: 136,
        gap: 6
      })
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "plus",
      size: 14,
      color: C.navy
    }), "Add a change"), /*#__PURE__*/React.createElement("div", {
      style: btnPrimary(pressSave, {
        height: 32,
        fontSize: 14.5,
        padding: 0,
        width: 180
      })
    }, "Save working pattern"), /*#__PURE__*/React.createElement("div", {
      style: {
        height: 32,
        display: 'flex',
        alignItems: 'center',
        padding: '0 14px',
        fontSize: 14.5,
        fontWeight: 500,
        color: C.navy
      }
    }, "Cancel"))), /*#__PURE__*/React.createElement("div", {
      style: at(24, 258, {
        width: RW - 48,
        borderTop: `1px solid ${C.line}`,
        paddingTop: 18,
        display: 'flex',
        alignItems: 'baseline'
      })
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 15,
        color: C.inkSoft
      }
    }, "CCT date"), /*#__PURE__*/React.createElement(Flip, {
      from: cct.from,
      to: cct.to,
      p: cct.p,
      style: {
        marginLeft: 'auto',
        fontSize: 17,
        fontWeight: 600,
        color: C.ink,
        fontVariantNumeric: 'tabular-nums'
      }
    })));
  }
  function ProfileScreen({
    t
  }) {
    const scroll = kf(SCROLL, t, 's');
    const cct = cctFlip(t, TL1, TL2);
    const ltft = Easing.easeOutCubic(clamp((t - SAVE_AT - 0.2) / 0.5, 0, 1));
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        background: C.ground
      }
    }, /*#__PURE__*/React.createElement(Sidebar, {
      active: "Trainees"
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: TB_H,
        right: 0,
        bottom: 0,
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: -TB_H - scroll,
        right: 0,
        height: 1900
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: at(CX, 92)
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: "Jonah Bekele",
      size: 48
    })), /*#__PURE__*/React.createElement("div", {
      style: at(CX + 62, 84, {
        fontSize: 28,
        fontWeight: 600,
        color: C.ink
      })
    }, "Jonah Bekele"), /*#__PURE__*/React.createElement("div", {
      style: at(CX + 62, 126, {
        display: 'flex',
        gap: 8
      })
    }, /*#__PURE__*/React.createElement(Pill, {
      text: "ST5"
    }), /*#__PURE__*/React.createElement(Pill, {
      text: "Active",
      tone: "success"
    }), ltft > 0 && /*#__PURE__*/React.createElement(Pill, {
      text: "LTFT 80%",
      tone: "teal",
      style: {
        opacity: ltft
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: at(CX + 62, 158, {
        display: 'flex',
        gap: 5,
        fontSize: 15,
        color: C.inkSoft
      })
    }, "CCT date ", /*#__PURE__*/React.createElement(Flip, {
      from: cct.from,
      to: cct.to,
      p: cct.p,
      style: {}
    })), /*#__PURE__*/React.createElement("div", {
      style: at(CX + CW - 100 - 8 - 140, 97, {
        display: 'flex',
        gap: 8
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: btnOutline(false, {
        width: 140,
        padding: 0
      })
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "edit",
      size: 16,
      color: C.navy
    }), "Edit details"), /*#__PURE__*/React.createElement("div", {
      style: btnOutline(false, {
        width: 100,
        padding: 0
      })
    }, "More", /*#__PURE__*/React.createElement(Icon, {
      name: "down",
      size: 14,
      color: C.navy
    }))), /*#__PURE__*/React.createElement(Timeline, {
      t: t
    }), /*#__PURE__*/React.createElement(Rotations, null), /*#__PURE__*/React.createElement(Exams, null), /*#__PURE__*/React.createElement(Notes, null), /*#__PURE__*/React.createElement(Details, null), /*#__PURE__*/React.createElement(TrainingStatus, {
      t: t
    }), /*#__PURE__*/React.createElement(LtftCard, {
      t: t
    }))), /*#__PURE__*/React.createElement(TopBar, {
      title: "Trainee",
      back: true
    }));
  }

  // ── Film ─────────────────────────────────────────────────────────────────────
  function Film({
    showCaptions
  }) {
    const t = useTime();
    return /*#__PURE__*/React.createElement(FilmRoot, {
      t: t
    }, /*#__PURE__*/React.createElement(Camera, {
      t: t,
      cam: CAM
    }, /*#__PURE__*/React.createElement(AppWindow, null, /*#__PURE__*/React.createElement(ProfileScreen, {
      t: t
    })), /*#__PURE__*/React.createElement(Cursor, {
      t: t,
      path: CURSOR,
      clicks: CLICKS
    })), /*#__PURE__*/React.createElement(Captions, {
      t: t,
      list: CAPTIONS,
      show: showCaptions
    }), /*#__PURE__*/React.createElement(TitleCard, {
      t: t,
      heading: "The trainee profile",
      kicker: "Product tour \xB7 3 of 11"
    }), /*#__PURE__*/React.createElement(EndCard, {
      t: t,
      inAt: 65
    }));
  }
  function AdeptProfileVideo(props) {
    const showCaptions = !(props.showCaptions === false || props.showCaptions === 'false');
    return /*#__PURE__*/React.createElement(Stage, {
      width: 1920,
      height: 1080,
      duration: 74,
      background: C.backdrop,
      persistKey: "adeptch3"
    }, /*#__PURE__*/React.createElement(Film, {
      showCaptions: showCaptions
    }));
  }
  window.AdeptProfileVideo = AdeptProfileVideo;
})();
