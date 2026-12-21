// Compiled from chapter4-arcps.jsx by scripts/site/site_compile_videos.js - edit the .jsx, not this.
// Adept walkthrough — Chapter 4: "ARCPs" (70s)
// Redrawn 21 Dec 2026 to match the app. The ARCPs page (dates by season, then
// the trainees still without one), then one date's page: assign a panel
// member, record the outcome and the next date, press Complete to send it to
// the trainee, then make the panel's summary.
// Uses the shared kit (adept-video-kit.jsx), loaded before this file.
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
    FilterChip,
    SectionTitle,
    Avatar,
    TrustName,
    card,
    btnPrimary,
    btnOutline
  } = window.AdeptKit;

  // ── Layout (window coordinates; film = window + WIN.x / WIN.y) ──────────────
  const CX = SB_W + PAD; // content left (272)
  const CW = WIN.w - SB_W - 2 * PAD; // content width (1404)
  const film = (x, y) => ({
    x: WIN.x + x,
    y: WIN.y + y
  });
  const at = (x, y, extra) => ({
    position: 'absolute',
    left: x,
    top: y,
    ...extra
  });

  // ARCPs page
  const DATES_TITLE = 88,
    FILT_Y = 130,
    FILT_H = 152;
  const AW_TITLE = 988,
    AW_Y = 1046;
  const LIST_SCROLL = 560;
  // One date's page
  const HEAD_Y = 88,
    HEAD_H = 146;
  const TR_CARD = 250,
    ROW = 112,
    GRP = 38;
  const ROW0 = TR_CARD + 88; // first group heading
  const HERO = 2; // the trainee we follow is the last row
  const SEND_H = 60; // the "not sent yet" line, once there is one
  const DATE_SCROLL = 420;
  const heroY = ROW0 + GRP + HERO * ROW; // the hero row before anything is recorded
  const BTN = {
    review: [40, 140],
    accept: [188, 140]
  };
  const MORE_X = (hero, done) => hero || done ? 188 : 336,
    MORE_W = 110;
  const MENU_W = 230,
    MENU_ROW = 46; // the More menu, under its button
  const menuY = heroY + 62 + 32 + 4;
  const moreTip = () => film(CX + MORE_X(true) + MORE_W / 2, heroY + 78);
  const menuTip = i => film(CX + MORE_X(true) + 100, menuY + 6 + i * MENU_ROW + MENU_ROW / 2);
  // Dialogs (centred in the window)
  const DLG_W = 560,
    DLG_X = (WIN.w - DLG_W) / 2;
  // Assign panel member and Record outcome open as a card under the list, and
  // the page scrolls to it. PNL_Y / OUT_Y are where it stands once scrolled.
  const REVEAL = 450,
    PNL_Y = 310,
    PNL_H = 276;
  const OUT_Y = 310,
    OUT_H = 400;
  const OPT_Y = 122,
    OPT_H = 36;
  const SND_Y = 300,
    SND_H = 216;

  // ── Data ─────────────────────────────────────────────────────────────────────
  const DATES = [{
    y: 306,
    h: 214,
    season: 'Off-cycle',
    d: '14 Oct 2026 · higher anaesthetics panel',
    panel: 'Dr A. Whitby, Dr S. Rahman',
    who: ['Harleen Kaur · ST4 · Anaesthetics', 'Tom Whitfield · ST7 · Anaesthetics', 'Jonah Bekele · ST5 · Anaesthetics']
  }, {
    y: 532,
    h: 236,
    season: 'Winter',
    d: '9 Dec 2026 · core anaesthetics panel',
    panel: 'Dr K. Osei, Dr L. Moreau',
    who: ['Ada Okafor · CT2 · Anaesthetics', 'Sanjay Patel · CT3 · Anaesthetics', 'Ben Oduya · CT1 · Anaesthetics', 'Holly Shaw · CT1 · Anaesthetics']
  }, {
    y: 780,
    h: 172,
    season: 'Summer',
    d: '9 Jun 2027 · higher anaesthetics panel',
    panel: 'None yet',
    who: ['No trainees yet']
  }];
  const AWAITING = [['Summer', [['Lena Novak', 'ST6 · Anaesthetics'], ['Ravi Singh', 'ST4 · Anaesthetics'], ['Mei Zhang', 'ST5 · Anaesthetics'], ['Nadia Carter', 'ST4 · Anaesthetics']]], ['Winter', [['Amara Adeyemi', 'CT2 · Anaesthetics'], ['Eilis Brennan', 'CT1 · Anaesthetics'], ['Farah Fenwick', 'CT1 · Anaesthetics'], ['Isaac Lowe', 'CT2 · Anaesthetics'], ['Ruth Quinn', 'CT2 · Anaesthetics']]]];
  const ALLOCATED = [{
    n: 'Harleen Kaur',
    g: 'ST4',
    tr: 'Ousegate Teaching'
  }, {
    n: 'Tom Whitfield',
    g: 'ST7',
    tr: 'Netherfield & District'
  }, {
    n: 'Jonah Bekele',
    g: 'ST5',
    tr: 'Caldermere General'
  }];
  const PANEL = [['Dr A. Whitby', 'Works at Skelton Bridge'], ['Dr S. Rahman', 'Works at Harewood Vale']];
  const OUTCOMES = ['1 - Progress at the expected rate', '2 - Development required, no additional training time', '3 - Development required, additional training time', '4 - Released from the training programme', '5 - Incomplete evidence', '6 - All capabilities achieved, programme complete', '7.1 - Fixed-term post: progress at the expected rate', '7.2 - Fixed-term post: development required, no additional time'];
  const NEXT_DATES = ['9 Dec 2026', '9 Jun 2027', '13 Oct 2027'];

  // ── Timeline scripts ─────────────────────────────────────────────────────────
  const T = {
    openDate: 19.4,
    more1: 21.6,
    pressPanel: 22.8,
    assign: 24.8,
    more2: 27.2,
    record: 28.4,
    field: 30.0,
    pick: 31.8,
    next: 36.4,
    save: 39.4,
    complete: 46.0,
    send: 49.0,
    summary: 55.4
  };
  const CLICKS = Object.values(T);

  // Film coordinates the cursor aims at (the pointer's tip sits a few px in).
  const tip = p => ({
    x: p.x - 4,
    y: p.y - 3
  });
  const T_DATE_ROW = tip(film(CX + 240, DATES[0].y + 40));
  const T_MORE = tip(moreTip());
  const T_PANEL = tip(menuTip(0));
  const T_ASSIGN = tip(film(CX + CW - 24 - 48, PNL_Y + 58 + 34));
  const T_RECORD = tip(menuTip(1));
  const T_FIELD = tip(film(CX + 460, OUT_Y + 66 + 25));
  const T_OPT1 = tip(film(CX + 260, OUT_Y + OPT_Y + OPT_H / 2));
  const T_NEXT = tip(film(CX + 24 + 160, OUT_Y + 178));
  const T_SAVE = tip(film(CX + CW - 24 - 330, OUT_Y + OUT_H - 46));
  const T_COMPLETE = tip(film(CX + 24 + 300, TR_CARD + 76 + 22));
  const T_SEND = tip(film(DLG_X + DLG_W - 24 - 50, SND_Y + SND_H - 46));
  const T_SUMMARY = tip(film(CX + CW - 24 - 120, TR_CARD + 88 + 2 * GRP + 3 * ROW + 24 + 24 + 40 - DATE_SCROLL));
  const CAPTIONS = [[6.6, 12.6, 'ARCP dates are listed by season.'], [13.6, 18.6, 'Below them are the trainees who still need a date.'], [20.8, 26.4, 'Open a date and assign a panel member to each trainee.'], [28.6, 34.2, 'Record each outcome as the panel decides it.'], [35.2, 41.0, 'You can choose the next ARCP date at the same time.'], [42.0, 48.8, 'Trainees see nothing until you press Complete.'], [53.4, 58.8, 'Adept writes the summary for the panel as a Word file.']];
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
    t: 12.8,
    x: 960,
    y: 520,
    z: 1.05
  }, {
    t: 14.4,
    x: 1084,
    y: 600,
    z: 1.25
  }, {
    t: 18.2,
    x: 1084,
    y: 600,
    z: 1.25
  }, {
    t: 19.4,
    x: 1084,
    y: 500,
    z: 1.2
  }, {
    t: 20.8,
    x: 1040,
    y: 560,
    z: 1.22
  }, {
    t: 27.4,
    x: 1040,
    y: 560,
    z: 1.22
  }, {
    t: 28.9,
    x: 1064,
    y: 560,
    z: 1.26
  }, {
    t: 39.8,
    x: 1064,
    y: 564,
    z: 1.26
  }, {
    t: 41.4,
    x: 1040,
    y: 520,
    z: 1.22
  }, {
    t: 52.0,
    x: 1040,
    y: 524,
    z: 1.22
  }, {
    t: 53.6,
    x: 1040,
    y: 560,
    z: 1.16
  }, {
    t: 59.0,
    x: 1040,
    y: 560,
    z: 1.16
  }, {
    t: 70,
    x: 960,
    y: 540,
    z: 1.02
  }];
  const LIST_SCROLL_K = [{
    t: 0,
    s: 0
  }, {
    t: 13.2,
    s: 0
  }, {
    t: 14.4,
    s: LIST_SCROLL
  }, {
    t: 17.8,
    s: LIST_SCROLL
  }, {
    t: 18.8,
    s: 0
  }, {
    t: 70,
    s: 0
  }];
  const DATE_SCROLL_K = [{
    t: 0,
    s: 0
  }, {
    t: 52.2,
    s: 0
  }, {
    t: 53.6,
    s: DATE_SCROLL
  }, {
    t: 70,
    s: DATE_SCROLL
  }];
  const CURSOR = [{
    t: 17.6,
    x: 1000,
    y: 700,
    o: 0
  }, {
    t: 18.0,
    x: 1000,
    y: 700,
    o: 1
  }, {
    t: 19.2,
    ...T_DATE_ROW,
    o: 1
  }, {
    t: 20.2,
    ...T_DATE_ROW,
    o: 1
  }, {
    t: 21.2,
    ...T_MORE,
    o: 1
  }, {
    t: 21.9,
    ...T_MORE,
    o: 1
  }, {
    t: 22.5,
    ...T_PANEL,
    o: 1
  }, {
    t: 23.1,
    ...T_PANEL,
    o: 1
  }, {
    t: 24.3,
    ...T_ASSIGN,
    o: 1
  }, {
    t: 25.3,
    ...T_ASSIGN,
    o: 1
  }, {
    t: 26.8,
    ...T_MORE,
    o: 1
  }, {
    t: 27.5,
    ...T_MORE,
    o: 1
  }, {
    t: 28.0,
    ...T_RECORD,
    o: 1
  }, {
    t: 28.6,
    ...T_RECORD,
    o: 1
  }, {
    t: 29.6,
    ...T_FIELD,
    o: 1
  }, {
    t: 30.2,
    ...T_FIELD,
    o: 1
  }, {
    t: 31.4,
    ...T_OPT1,
    o: 1
  }, {
    t: 32.2,
    ...T_OPT1,
    o: 1
  }, {
    t: 35.8,
    ...T_NEXT,
    o: 1
  }, {
    t: 36.8,
    ...T_NEXT,
    o: 1
  }, {
    t: 38.8,
    ...T_SAVE,
    o: 1
  }, {
    t: 39.8,
    ...T_SAVE,
    o: 1
  }, {
    t: 45.2,
    ...T_COMPLETE,
    o: 1
  }, {
    t: 46.6,
    ...T_COMPLETE,
    o: 1
  }, {
    t: 48.4,
    ...T_SEND,
    o: 1
  }, {
    t: 49.6,
    ...T_SEND,
    o: 1
  }, {
    t: 52.0,
    x: 1300,
    y: 700,
    o: 1
  }, {
    t: 54.6,
    ...T_SUMMARY,
    o: 1
  }, {
    t: 56.8,
    ...T_SUMMARY,
    o: 1
  }, {
    t: 57.4,
    x: T_SUMMARY.x + 40,
    y: T_SUMMARY.y + 60,
    o: 0
  }];
  const ease = (t, a, d = 0.4) => Easing.easeOutCubic(clamp((t - a) / d, 0, 1));
  const pressed = (t, c) => t >= c - 0.12 && t < c + 0.2;
  const between = (t, a, b) => t >= a && t < b;

  // ── Small local atoms ────────────────────────────────────────────────────────
  function Scrim({
    o
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        background: `rgba(19,39,63,${0.32 * o})`,
        zIndex: 20
      }
    });
  }
  function Dialog({
    y,
    h,
    o,
    children
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: at(DLG_X, y, {
        width: DLG_W,
        height: h,
        zIndex: 21,
        opacity: o,
        transform: `translateY(${(1 - o) * 14}px) scale(${0.98 + 0.02 * o})`,
        background: '#fff',
        borderRadius: 4,
        border: `1px solid ${C.line}`,
        padding: 24
      })
    }, children);
  }
  function Snack({
    text,
    o
  }) {
    if (o <= 0.01) return null;
    return /*#__PURE__*/React.createElement("div", {
      style: at((WIN.w + SB_W) / 2 - 320, 744, {
        width: 640,
        height: 48,
        zIndex: 30,
        opacity: o,
        transform: `translateY(${(1 - o) * 12}px)`,
        background: C.ink,
        color: '#fff',
        borderRadius: 4,
        display: 'flex',
        alignItems: 'center',
        padding: '0 20px',
        fontSize: 15
      })
    }, text);
  }
  const snackO = (t, a, b) => Math.min(ease(t, a, 0.3), 1 - Easing.easeInCubic(clamp((t - b) / 0.3, 0, 1)));

  // ── The ARCPs page ───────────────────────────────────────────────────────────
  function FilterRow({
    y,
    label,
    chips
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: at(16, y, {
        display: 'flex',
        alignItems: 'center',
        gap: 8
      })
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 66,
        fontSize: 15,
        color: C.inkSoft
      }
    }, label), chips.map((c, i) => /*#__PURE__*/React.createElement(FilterChip, {
      key: c,
      text: c,
      on: i === 0
    })));
  }
  function ArcpListScreen({
    t
  }) {
    const s = kf(LIST_SCROLL_K, t, 's');
    const hoverDate = between(t, 19.0, 20.4);
    const colW = (CW - 24) / 2;
    const small = {
      fontSize: 14.5,
      color: C.inkSoft,
      lineHeight: '22px'
    };
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        background: C.ground
      }
    }, /*#__PURE__*/React.createElement(Sidebar, {
      active: "ARCPs"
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
        top: -TB_H - s,
        right: 0,
        height: 1600
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: at(CX, DATES_TITLE, {
        width: CW,
        display: 'flex',
        alignItems: 'center'
      })
    }, /*#__PURE__*/React.createElement(SectionTitle, {
      text: "ARCP dates"
    }), /*#__PURE__*/React.createElement("span", {
      style: btnOutline(false, {
        marginLeft: 'auto',
        height: 32,
        fontSize: 14.5,
        padding: '0 14px'
      })
    }, "Show past dates")), /*#__PURE__*/React.createElement("div", {
      style: at(CX, FILT_Y, card({
        width: CW,
        height: FILT_H
      }))
    }, /*#__PURE__*/React.createElement(FilterRow, {
      y: 16,
      label: "Season",
      chips: ['All', 'Summer', 'Winter', 'Off-cycle']
    }), /*#__PURE__*/React.createElement(FilterRow, {
      y: 58,
      label: "Year",
      chips: ['All', '2026', '2027']
    }), /*#__PURE__*/React.createElement(FilterRow, {
      y: 100,
      label: "Band",
      chips: ['All', 'Core CT1', 'ACCS CT1', 'ACCS CT2', 'ACCS CT3 and 4, core CT2 and CT3', 'Higher (ST4 and above)']
    })), DATES.map((d, i) => /*#__PURE__*/React.createElement("div", {
      key: d.d,
      style: at(CX, d.y, card({
        width: CW,
        height: d.h,
        padding: '14px 16px',
        background: i === 0 && hoverDate ? '#EEF0F2' : '#fff',
        transform: i === 0 && pressed(t, T.openDate) ? 'scale(0.997)' : 'none'
      }))
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 16,
        fontWeight: 600,
        color: C.ink,
        lineHeight: '22px'
      }
    }, d.season), /*#__PURE__*/React.createElement("div", {
      style: small
    }, d.d), /*#__PURE__*/React.createElement("div", {
      style: at(CW - 34, 28)
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "next",
      size: 16,
      color: C.ink
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        borderTop: `1px solid ${C.line}`,
        margin: '8px 0 6px'
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: small
    }, "Panel members"), /*#__PURE__*/React.createElement("div", {
      style: {
        ...small,
        color: C.ink
      }
    }, d.panel), /*#__PURE__*/React.createElement("div", {
      style: {
        ...small,
        marginTop: 4
      }
    }, "Trainees"), d.who.map(w => /*#__PURE__*/React.createElement("div", {
      key: w,
      style: {
        ...small,
        color: C.ink,
        lineHeight: '21px'
      }
    }, w)))), /*#__PURE__*/React.createElement("div", {
      style: at(CX, AW_TITLE, {
        width: CW
      })
    }, /*#__PURE__*/React.createElement(SectionTitle, {
      text: "Awaiting ARCP allocation"
    })), /*#__PURE__*/React.createElement("div", {
      style: at(CX, AW_TITLE + 26, {
        fontSize: 15,
        color: C.inkSoft
      })
    }, "9 need an ARCP date."), AWAITING.map(([season, rows], c) => /*#__PURE__*/React.createElement("div", {
      key: season,
      style: at(CX + c * (colW + 24), AW_Y, card({
        width: colW,
        height: 62 + rows.length * 68,
        padding: '0 16px'
      }))
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: 52,
        display: 'flex',
        alignItems: 'center',
        fontSize: 16,
        fontWeight: 600,
        color: C.ink
      }
    }, season, /*#__PURE__*/React.createElement("span", {
      style: {
        marginLeft: 'auto',
        padding: '2px 8px',
        borderRadius: 3,
        background: C.line,
        fontSize: 14,
        fontWeight: 400
      }
    }, rows.length, " awaiting")), rows.map(([n, sub]) => /*#__PURE__*/React.createElement("div", {
      key: n,
      style: {
        height: 60,
        marginBottom: 8,
        border: `1px solid ${C.line}`,
        borderRadius: 4,
        display: 'flex',
        alignItems: 'center',
        padding: '0 14px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        lineHeight: 1.4
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15.5,
        color: C.ink
      }
    }, n), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14.5,
        color: C.inkSoft
      }
    }, sub)), /*#__PURE__*/React.createElement(Icon, {
      name: "next",
      size: 15,
      color: C.ink
    }))))))), /*#__PURE__*/React.createElement(TopBar, {
      title: "ARCPs",
      right: /*#__PURE__*/React.createElement("span", {
        style: btnPrimary(false, {
          height: 40
        })
      }, "New ARCP date")
    }));
  }

  // ── One ARCP date ────────────────────────────────────────────────────────────
  function AllocatedRow({
    r,
    i,
    t,
    y
  }) {
    const hero = i === HERO;
    const panelOn = !hero || t >= T.assign + 0.3;
    const done = hero && t >= T.save + 0.3;
    const who = i === 1 ? 'Dr S. Rahman' : 'Dr A. Whitby';
    const btn = (k, press, extra) => btnOutline(press, {
      position: 'absolute',
      left: BTN[k][0],
      top: 62,
      width: BTN[k][1],
      height: 32,
      padding: 0,
      gap: 8,
      fontSize: 14.5,
      ...extra
    });
    return /*#__PURE__*/React.createElement("div", {
      style: at(0, y, {
        width: CW,
        height: ROW
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: at(24, 0, {
        width: CW - 48,
        height: ROW,
        borderBottom: `1px solid ${C.line}`
      })
    }), panelOn && /*#__PURE__*/React.createElement("div", {
      style: at(40, 12, {
        width: 3,
        height: 38,
        background: C.success
      })
    }), /*#__PURE__*/React.createElement("div", {
      style: at(52, 13)
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: r.n,
      size: 36
    })), /*#__PURE__*/React.createElement("div", {
      style: at(100, 10, {
        lineHeight: 1.4
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15.5,
        fontWeight: 600,
        color: C.ink
      }
    }, r.n), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14.5,
        color: C.inkSoft
      }
    }, "At ", r.tr, panelOn && ` · Reviewer: ${who}`, done && ' · 1 - Progress at the expected rate')), /*#__PURE__*/React.createElement("div", {
      style: at(1080, 20, {
        fontSize: 15,
        color: C.ink
      })
    }, r.g), /*#__PURE__*/React.createElement("div", {
      style: at(CW - 24 - 160, 20, {
        width: 150,
        textAlign: 'right',
        fontSize: 15,
        fontWeight: 600,
        color: done ? C.success : C.inkSoft
      })
    }, done ? 'Panel done' : 'Reviewed'), /*#__PURE__*/React.createElement("span", {
      style: btn('review', false)
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "down",
      size: 13,
      color: C.navy
    }), "Review"), !hero && /*#__PURE__*/React.createElement("span", {
      style: btn('accept', false)
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 14,
      color: C.navy,
      sw: 2.2
    }), "Accept"), /*#__PURE__*/React.createElement("span", {
      style: btnOutline(hero && (pressed(t, T.more1) || pressed(t, T.more2)), {
        position: 'absolute',
        left: MORE_X(hero),
        top: 62,
        width: MORE_W,
        height: 32,
        padding: 0,
        gap: 6,
        fontSize: 14.5
      })
    }, "More", /*#__PURE__*/React.createElement(Icon, {
      name: "down",
      size: 13,
      color: C.navy
    })), hero && (between(t, T.more1 + 0.1, T.pressPanel + 0.15) || between(t, T.more2 + 0.1, T.record + 0.15)) && /*#__PURE__*/React.createElement("div", {
      style: at(MORE_X(true), 98, {
        width: MENU_W,
        zIndex: 15,
        background: '#fff',
        border: `1px solid ${C.line}`,
        borderRadius: 4,
        padding: '6px 0'
      })
    }, [['people', t < T.more2 ? 'Assign panel member' : 'Change panel member'], ['arcp', 'Record outcome'], ['x', 'Remove from this ARCP']].map(([ic, l], k) => /*#__PURE__*/React.createElement("div", {
      key: l,
      style: {
        height: MENU_ROW,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '0 16px',
        fontSize: 15,
        color: C.ink,
        whiteSpace: 'nowrap',
        background: k === 0 && between(t, T.pressPanel - 0.3, 26) || k === 1 && t > T.record - 0.3 ? C.soft : '#fff'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: ic,
      size: 16,
      color: C.navy
    }), l))));
  }
  function ArcpDateScreen({
    t
  }) {
    const s = kf(DATE_SCROLL_K, t, 's');
    const fade = (a, b) => Math.min(ease(t, a + 0.05, 0.3), 1 - Easing.easeInCubic(clamp((t - b - 0.05) / 0.3, 0, 1)));
    const pnlO = fade(T.pressPanel, T.assign + 0.3),
      outO = fade(T.record, T.save),
      sndO = fade(T.complete, T.send);
    const menuO = between(t, T.field, T.pick + 0.25) ? Math.min(ease(t, T.field, 0.2), 1 - clamp((t - T.pick) / 0.25, 0, 1)) : 0;
    const chosen = t >= T.pick;
    const nextOn = t >= T.next;
    const saved = t >= T.save + 0.3;
    // The "not sent yet" line opens above the list, then closes once it is sent.
    const sendO = ease(t, T.save + 0.3) - ease(t, T.send + 0.4);
    const top = 88 + SEND_H * Math.max(0, sendO);
    const grp = (y, text) => /*#__PURE__*/React.createElement("div", {
      style: at(24, y, {
        fontSize: 15.5,
        fontWeight: 500,
        color: C.inkSoft
      })
    }, text);
    const rowY = i => top + GRP + i * ROW + (i === HERO && saved ? GRP : 0);
    const cardH = top + GRP * (saved ? 2 : 1) + 3 * ROW + 24;
    const PM = TR_CARD + cardH + 24;
    const openH = pnlO * (PNL_H + 24) + outO * (OUT_H + 24);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        background: C.ground
      }
    }, /*#__PURE__*/React.createElement(Sidebar, {
      active: "ARCPs"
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
        top: -TB_H - s - REVEAL * Math.max(pnlO, outO),
        right: 0,
        height: 1700
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: at(CX, HEAD_Y, card({
        width: CW,
        height: HEAD_H,
        padding: '16px 24px'
      }))
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 26,
        fontWeight: 500,
        color: C.ink,
        lineHeight: 1.3
      }
    }, "14 Oct 2026"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15,
        color: C.inkSoft
      }
    }, "Off-cycle"), /*#__PURE__*/React.createElement("div", {
      style: at(24, 84, {
        display: 'flex',
        gap: 8
      })
    }, /*#__PURE__*/React.createElement("span", {
      style: btnPrimary(false, {
        padding: '0 18px'
      })
    }, "Add trainees to ARCP"), /*#__PURE__*/React.createElement("span", {
      style: btnOutline(false)
    }, "Send checklist reminders"), /*#__PURE__*/React.createElement("span", {
      style: btnOutline(false)
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "mail",
      size: 16,
      color: C.navy
    }), "Message trainees"), /*#__PURE__*/React.createElement("span", {
      style: btnOutline(false)
    }, "Remove ARCP date"))), /*#__PURE__*/React.createElement("div", {
      style: at(CX, TR_CARD, card({
        width: CW,
        height: cardH
      }))
    }, /*#__PURE__*/React.createElement("div", {
      style: at(24, 18)
    }, /*#__PURE__*/React.createElement(SectionTitle, {
      text: "Trainees"
    })), /*#__PURE__*/React.createElement("div", {
      style: at(24, 46, {
        fontSize: 15,
        color: C.inkSoft
      })
    }, saved ? 1 : 0, " of 3 panel reviews complete"), /*#__PURE__*/React.createElement("span", {
      style: at(CW - 24 - 214, 18, btnOutline(false, {
        width: 214,
        padding: 0
      }))
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "download",
      size: 16,
      color: C.navy
    }), "Download review sheet"), sendO > 0.01 && /*#__PURE__*/React.createElement("div", {
      style: at(24, 76, {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        opacity: sendO,
        fontSize: 15,
        color: C.ink
      })
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 160
      }
    }, "1 outcome not sent yet"), /*#__PURE__*/React.createElement("span", {
      style: btnPrimary(pressed(t, T.complete), {
        width: 256,
        padding: 0
      })
    }, "Complete and send outcomes")), grp(top + 6, `Awaiting panel review (${saved ? 2 : 3})`), saved && grp(top + GRP + 2 * ROW + 8, 'Panel review complete (1)'), ALLOCATED.map((r, i) => /*#__PURE__*/React.createElement(AllocatedRow, {
      key: r.n,
      r: r,
      i: i,
      t: t,
      y: rowY(i)
    }))), pnlO > 0.01 && /*#__PURE__*/React.createElement("div", {
      style: at(CX, PM, card({
        width: CW,
        height: PNL_H,
        padding: 24,
        borderColor: C.navy,
        opacity: pnlO
      }))
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 20,
        fontWeight: 600,
        color: C.ink
      }
    }, "Jonah Bekele"), PANEL.map(([n, sub], i) => /*#__PURE__*/React.createElement("div", {
      key: n,
      style: at(24, 58 + i * 68, {
        width: CW - 48,
        height: 68,
        borderBottom: `1px solid ${C.line}`
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: at(0, 12, {
        lineHeight: 1.35
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15.5,
        fontWeight: 600,
        color: C.ink
      }
    }, n), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14.5,
        color: C.inkSoft
      }
    }, sub)), i === 0 && t >= T.assign ? /*#__PURE__*/React.createElement("span", {
      style: at(CW - 48 - 96, 24, {
        width: 96,
        textAlign: 'center',
        fontSize: 15,
        fontWeight: 600,
        color: C.success
      })
    }, "Assigned") : /*#__PURE__*/React.createElement("span", {
      style: at(CW - 48 - 96, 12, btnOutline(i === 0 && pressed(t, T.assign), {
        width: 96,
        padding: 0
      }))
    }, "Assign"))), /*#__PURE__*/React.createElement("span", {
      style: at(CW - 24 - 96, PNL_H - 66, btnOutline(false, {
        width: 96,
        padding: 0
      }))
    }, "Close")), outO > 0.01 && /*#__PURE__*/React.createElement("div", {
      style: at(CX, PM, card({
        width: CW,
        height: OUT_H,
        padding: 24,
        borderColor: C.navy,
        opacity: outO
      }))
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 20,
        fontWeight: 600,
        color: C.ink
      }
    }, "Jonah Bekele"), /*#__PURE__*/React.createElement("div", {
      style: at(24, 66, {
        width: CW - 48,
        height: 50,
        border: `1px solid ${C.field}`,
        borderRadius: 4,
        display: 'flex',
        alignItems: 'center',
        padding: '0 14px',
        fontSize: 16,
        color: chosen ? C.ink : C.inkSoft
      })
    }, /*#__PURE__*/React.createElement("span", {
      style: at(10, -10, {
        background: '#fff',
        padding: '0 4px',
        fontSize: 13,
        color: C.inkSoft
      })
    }, "ARCP outcome"), chosen ? OUTCOMES[0] : 'Select outcome', /*#__PURE__*/React.createElement("span", {
      style: {
        marginLeft: 'auto'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "down",
      size: 16,
      color: C.inkSoft
    }))), /*#__PURE__*/React.createElement("div", {
      style: at(24, 132, {
        fontSize: 14.5,
        color: C.inkSoft
      })
    }, "Next ARCP (optional)"), /*#__PURE__*/React.createElement("div", {
      style: at(24, 160, {
        display: 'flex',
        gap: 8
      })
    }, NEXT_DATES.map((d, i) => /*#__PURE__*/React.createElement(FilterChip, {
      key: d,
      text: d,
      on: i === 1 && nextOn
    }))), /*#__PURE__*/React.createElement("span", {
      style: at(24, 212, btnOutline(false, {
        height: 40,
        fontSize: 14.5
      }))
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "calendar",
      size: 15,
      color: C.navy
    }), "Create new ARCP date"), /*#__PURE__*/React.createElement("div", {
      style: at(24, 272, {
        fontSize: 15,
        color: C.ink
      })
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        color: C.inkSoft
      }
    }, "Selected: "), nextOn ? '9 Jun 2027' : 'Not set'), /*#__PURE__*/React.createElement("div", {
      style: at(24, 298, {
        fontSize: 14.5,
        color: C.inkSoft,
        opacity: nextOn ? 1 : 0
      })
    }, "Booked when the outcome is sent."), /*#__PURE__*/React.createElement("div", {
      style: at(24, OUT_H - 68, {
        width: CW - 48,
        display: 'flex',
        gap: 12
      })
    }, /*#__PURE__*/React.createElement("span", {
      style: btnOutline(false, {
        flex: 1,
        padding: 0
      })
    }, "Cancel"), /*#__PURE__*/React.createElement("span", {
      style: btnPrimary(pressed(t, T.save), {
        flex: 1,
        padding: 0
      })
    }, "Save outcome")), menuO > 0.01 && /*#__PURE__*/React.createElement("div", {
      style: at(24, OPT_Y, {
        width: CW - 48,
        opacity: menuO,
        background: '#fff',
        borderRadius: 4,
        border: `1px solid ${C.field}`,
        overflow: 'hidden',
        zIndex: 5
      })
    }, OUTCOMES.map((o, i) => /*#__PURE__*/React.createElement("div", {
      key: o,
      style: {
        height: OPT_H,
        display: 'flex',
        alignItems: 'center',
        padding: '0 14px',
        fontSize: 15,
        color: C.ink,
        whiteSpace: 'nowrap',
        background: i === 0 && t > 31 ? '#EEF0F2' : '#fff'
      }
    }, o)))), /*#__PURE__*/React.createElement("div", {
      style: at(CX, PM + openH, card({
        width: CW,
        height: 268
      }))
    }, /*#__PURE__*/React.createElement("div", {
      style: at(24, 22)
    }, /*#__PURE__*/React.createElement(SectionTitle, {
      text: "Panel members"
    })), /*#__PURE__*/React.createElement("div", {
      style: at(24, 48, {
        fontSize: 14.5,
        color: C.inkSoft
      })
    }, "Panel members can fill in their review until a week after the ARCP."), /*#__PURE__*/React.createElement("div", {
      style: at(CW - 24 - 240 - 12 - 140, 22, {
        display: 'flex',
        gap: 12
      })
    }, /*#__PURE__*/React.createElement("span", {
      style: btnOutline(false, {
        width: 140,
        padding: 0
      })
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "mail",
      size: 16,
      color: C.navy
    }), "Email panel"), /*#__PURE__*/React.createElement("span", {
      style: btnOutline(pressed(t, T.summary), {
        width: 240,
        padding: 0
      })
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "doc",
      size: 16,
      color: C.navy
    }), "Create summary and email")), PANEL.map(([n], i) => /*#__PURE__*/React.createElement("div", {
      key: n,
      style: at(24, 92 + i * 80, {
        width: CW - 48,
        height: 68,
        border: `1px solid ${C.line}`,
        borderRadius: 4,
        background: C.ground
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: at(16, 16)
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: n,
      size: 36
    })), /*#__PURE__*/React.createElement("div", {
      style: at(66, 12, {
        lineHeight: 1.4
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15.5,
        fontWeight: 600,
        color: C.ink
      }
    }, n), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14.5,
        color: C.inkSoft
      }
    }, ['a.whitby', 's.rahman'][i], "@nhs.example")), /*#__PURE__*/React.createElement("div", {
      style: at(360, 12, {
        lineHeight: 1.4,
        fontSize: 14.5
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.inkSoft
      }
    }, "Reviewing"), /*#__PURE__*/React.createElement("div", {
      style: {
        color: C.ink
      }
    }, i ? 'Tom Whitfield' : t < T.assign + 0.3 ? 'Harleen Kaur' : 'Harleen Kaur, Jonah Bekele')), /*#__PURE__*/React.createElement("div", {
      style: at(CW - 48 - 16 - 268, 16, {
        display: 'flex',
        gap: 8
      })
    }, [['Email them', 110], ['Edit', 66], ['Remove', 84]].map(([l, w]) => /*#__PURE__*/React.createElement("span", {
      key: l,
      style: btnOutline(false, {
        width: w,
        height: 36,
        padding: 0,
        fontSize: 14.5
      })
    }, l)))))))), /*#__PURE__*/React.createElement(TopBar, {
      title: "ARCP",
      back: true
    }), sndO > 0.01 && /*#__PURE__*/React.createElement(Scrim, {
      o: sndO
    }), sndO > 0.01 && /*#__PURE__*/React.createElement(Dialog, {
      y: SND_Y,
      h: SND_H,
      o: sndO
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 20,
        fontWeight: 600,
        color: C.ink
      }
    }, "Send 1 outcome to the trainee now?"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15.5,
        color: C.ink,
        marginTop: 14,
        lineHeight: 1.45
      }
    }, "They see it straight away. 2 trainees with no outcome yet are not sent."), /*#__PURE__*/React.createElement("div", {
      style: at(DLG_W - 24 - 222, SND_H - 68, {
        display: 'flex',
        gap: 12
      })
    }, /*#__PURE__*/React.createElement("span", {
      style: btnOutline(false, {
        width: 110,
        padding: 0
      })
    }, "Not yet"), /*#__PURE__*/React.createElement("span", {
      style: btnPrimary(pressed(t, T.send), {
        width: 100,
        padding: 0
      })
    }, "Send"))), /*#__PURE__*/React.createElement(Snack, {
      text: "Panel member assigned",
      o: snackO(t, T.assign + 0.5, T.assign + 2.6)
    }), /*#__PURE__*/React.createElement(Snack, {
      text: "Outcome saved. It goes to the trainee when you press Complete on the review sheet.",
      o: snackO(t, T.save + 0.3, T.save + 3.4)
    }), /*#__PURE__*/React.createElement(Snack, {
      text: "Outcome sent",
      o: snackO(t, T.send + 0.4, T.send + 2.6)
    }), /*#__PURE__*/React.createElement(Snack, {
      text: "Summary and calendar invite downloaded: attach both to the draft email",
      o: snackO(t, T.summary + 0.4, T.summary + 3.4)
    }));
  }

  // ── Film ─────────────────────────────────────────────────────────────────────
  function Film({
    showCaptions
  }) {
    const t = useTime();
    const listO = t < T.openDate + 0.3 ? 1 : 1 - Easing.easeInCubic(clamp((t - T.openDate - 0.3) / 0.45, 0, 1));
    const dateO = ease(t, T.openDate + 0.45, 0.45);
    return /*#__PURE__*/React.createElement(FilmRoot, {
      t: t
    }, /*#__PURE__*/React.createElement(Camera, {
      t: t,
      cam: CAM
    }, /*#__PURE__*/React.createElement(AppWindow, null, listO > 0.01 && /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        opacity: listO
      }
    }, /*#__PURE__*/React.createElement(ArcpListScreen, {
      t: t
    })), dateO > 0.01 && /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        opacity: dateO
      }
    }, /*#__PURE__*/React.createElement(ArcpDateScreen, {
      t: t
    }))), /*#__PURE__*/React.createElement(Cursor, {
      t: t,
      path: CURSOR,
      clicks: CLICKS
    })), /*#__PURE__*/React.createElement(Captions, {
      t: t,
      list: CAPTIONS,
      show: showCaptions
    }), /*#__PURE__*/React.createElement(TitleCard, {
      t: t,
      heading: "ARCPs",
      kicker: "Product tour \xB7 4 of 11"
    }), /*#__PURE__*/React.createElement(EndCard, {
      t: t,
      inAt: 60
    }));
  }
  function AdeptArcpVideo(props) {
    const showCaptions = !(props.showCaptions === false || props.showCaptions === 'false');
    return /*#__PURE__*/React.createElement(Stage, {
      width: 1920,
      height: 1080,
      duration: 70,
      background: C.backdrop,
      persistKey: "adeptch4"
    }, /*#__PURE__*/React.createElement(Film, {
      showCaptions: showCaptions
    }));
  }
  window.AdeptArcpVideo = AdeptArcpVideo;
})();
