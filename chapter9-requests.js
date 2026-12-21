// Compiled from chapter9-requests.jsx by scripts/site/site_compile_videos.js - edit the .jsx, not this.
// Adept walkthrough — Chapter 9: "Requests" (60s)
// Redrawn 21 Dec 2026 to match the app. A trainee uses "Ask my programme
// director" on their phone's Home for a working pattern change, then asks for
// a stage update and a meeting; the requests show on the director's dashboard;
// approving the LTFT request updates the end of training; the trainee's inbox
// and Home say so. Uses the shared kit, loaded before this file.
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
    FONT,
    WIN,
    SB_W,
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
    SectionTitle,
    QuietRow,
    Count,
    Figure,
    Swatch,
    CapBar,
    trustColour,
    PeriodSwitcher,
    Tick,
    FilterChip,
    card,
    btnPrimary,
    btnOutline
  } = window.AdeptKit;
  const at = (x, y, extra) => ({
    position: 'absolute',
    left: x,
    top: y,
    ...extra
  });
  const ease = (t, a, d = 0.45) => Easing.easeOutCubic(clamp((t - a) / d, 0, 1));
  const pulseAt = (t, s, e) => t < s || t > e ? 0 : Math.sin(clamp((t - s) / (e - s), 0, 1) * Math.PI);
  const pressed = (t, at0) => t >= at0 - 0.12 && t < at0 + 0.2;

  // The dates: full time to Tue 6 Aug 2030; 80% from Wed 3 Feb 2027 ends Fri
  // 20 Jun 2031 by the app's engine (computeGradeDates, the RCoA count).
  const CCT_BEFORE = '6 Aug 2030',
    CCT_AFTER = '20 Jun 2031',
    FROM = '3 Feb 2027',
    TODAY = '6 Oct 2026';
  const TRAINEE = 'Tom Ashworth';
  const CAPTIONS = [[6.6, 12.4, 'Trainees can ask for a change on their phone.'], [13.2, 17.4, 'They see their new end date before they send it.'], [18.6, 25.8, 'They can ask for a stage update or a meeting too.'], [27.8, 33.4, "Requests show on the programme director's dashboard."], [34.2, 41.6, 'Approving one updates the working pattern and the end date.'], [45.4, 51.6, 'The trainee gets a message in Adept and an email.']];

  // ── Scene timing ────────────────────────────────────────────────────────────
  const PHONE_OUT = 26.4,
    DESK_IN = 26.8,
    DESK_OUT = 43.6,
    PHONE_IN = 44.2,
    HOME_AGAIN = 48.0;
  // Phone taps.
  const T_ASK = 8.0,
    T_PICK = 9.2,
    T_80 = 11.0,
    T_FROM = 12.0,
    T_REASON = 13.0,
    T_SEND = 16.2;
  const T_STAGE = 18.8,
    T_STAGE_SEND = 20.4;
  const T_MEET = 22.4,
    T_MEET_SEND = 25.0;
  // Desktop clicks.
  const T_ROW = 31.0,
    T_APPROVE = 35.0,
    T_CONFIRM = 38.0;

  // ── The phone ───────────────────────────────────────────────────────────────
  const PX = 760,
    PY = 120,
    PW = 400,
    PH = 840,
    BEZ = 12;
  const SW = PW - 2 * BEZ,
    SP = 20,
    IW = SW - 2 * SP,
    IN = IW - 32;
  const HEAD = 88; // status bar + title bar
  const SX = PX + BEZ,
    SY = PY + BEZ + HEAD; // where content y = 0 sits on film

  // Content positions (content coordinates; the content scrolls).
  const ASK_Y = 16 + 214; // the Ask button
  const LT = 306,
    LT_OPEN = 712,
    LT_SENT = 196,
    LT_SHUT = 150;
  const EX = LT + LT_SENT + 16,
    EX_H = 224; // once the request is sent
  const MT = EX + EX_H + 16;
  const FORM = {
    chips: 72,
    from: 230,
    reason: 382,
    preview: 540,
    send: 652
  };
  const SCROLL = [{
    t: 0,
    s: 0
  }, {
    t: 9.4,
    s: 0
  }, {
    t: 10.2,
    s: LT - 12
  }, {
    t: 13.4,
    s: LT - 12
  }, {
    t: 14.0,
    s: LT + 236
  }, {
    t: 16.5,
    s: LT + 236
  }, {
    t: 17.0,
    s: LT - 12
  }, {
    t: 17.8,
    s: LT - 12
  }, {
    t: 18.3,
    s: EX - 90
  }, {
    t: 21.2,
    s: EX - 90
  }, {
    t: 21.9,
    s: MT - 90
  }, {
    t: 60,
    s: MT - 90
  }];
  const scrollAt = t => kf(SCROLL, t, 's');
  // A content point on film, at the scroll of time t.
  const onFilm = (t, x, y) => ({
    x: SX + SP + x,
    y: SY + y - scrollAt(t)
  });
  const CHIPS = [['Full time', 0, 0, 90], ['90%', 98, 0, 62], ['80%', 168, 0, 62], ['70%', 238, 0, 62], ['60%', 0, 50, 62], ['50%', 70, 50, 62]];
  const REASONS = [['Caring responsibilities', 0, 0, 186], ['Well-being or personal choice', 0, 52, 236], ['A unique opportunity', 0, 104, 174], ['Other', 182, 104, 68]];
  function Phone({
    title,
    children
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: PX,
        top: PY
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: PW,
        height: PH,
        background: '#1B2534',
        borderRadius: 48,
        padding: BEZ
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: '100%',
        height: '100%',
        background: C.ground,
        borderRadius: 38,
        overflow: 'hidden',
        position: 'relative',
        fontFamily: FONT
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: 32,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 26px',
        fontSize: 12.5,
        fontWeight: 600,
        color: C.ink
      }
    }, /*#__PURE__*/React.createElement("span", null, "9:41"), /*#__PURE__*/React.createElement("div", {
      style: {
        width: 90,
        height: 20,
        background: '#1B2534',
        borderRadius: 999,
        position: 'absolute',
        left: '50%',
        top: 6,
        transform: 'translateX(-50%)'
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'flex',
        gap: 3
      }
    }, [0, 1, 2].map(i => /*#__PURE__*/React.createElement("span", {
      key: i,
      style: {
        width: 4,
        height: 4,
        borderRadius: 2,
        background: C.ink
      }
    })))), /*#__PURE__*/React.createElement("div", {
      style: {
        height: 56,
        display: 'flex',
        alignItems: 'center',
        gap: 18,
        padding: `0 ${SP}px`,
        borderBottom: `1px solid ${C.line}`
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "menu",
      size: 22,
      color: C.ink
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 20,
        fontWeight: 600,
        color: C.ink
      }
    }, title)), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: HEAD,
        width: SW,
        height: PH - 2 * BEZ - HEAD,
        overflow: 'hidden'
      }
    }, children))), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: -44,
        textAlign: 'center',
        fontWeight: 600,
        fontSize: 19,
        color: C.ink
      }
    }, "Trainee"));
  }
  const cardAt = (y, h, extra) => at(SP, y, card({
    width: IW,
    height: h,
    overflow: 'hidden',
    ...extra
  }));
  const h2 = text => /*#__PURE__*/React.createElement("div", {
    style: at(16, 16, {
      fontSize: 17,
      fontWeight: 600,
      color: C.ink
    })
  }, text);
  const small = (y, text, extra) => /*#__PURE__*/React.createElement("div", {
    style: at(16, y, {
      width: IN,
      fontSize: 14,
      lineHeight: 1.35,
      color: C.inkSoft,
      ...extra
    })
  }, text);
  const label = (y, text) => /*#__PURE__*/React.createElement("div", {
    style: at(16, y, {
      fontSize: 14,
      fontWeight: 500,
      color: C.ink
    })
  }, text);
  const textBtn = text => /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14.5,
      fontWeight: 500,
      color: C.navy,
      whiteSpace: 'nowrap'
    }
  }, text);
  function ComingUp({
    t,
    cct
  }) {
    const item = (l, v, hl) => /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 10,
        lineHeight: 1.4,
        background: `rgba(30,58,95,${0.08 * (hl || 0)})`
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        color: C.inkSoft
      }
    }, l), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15.5,
        color: C.ink
      }
    }, v));
    return /*#__PURE__*/React.createElement("div", {
      style: at(SP, 16, card({
        width: IW,
        height: 274,
        padding: 16
      }))
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 17,
        fontWeight: 600,
        color: C.ink
      }
    }, "Coming up"), item('ARCP', '9 Jun 2027'), item('Next placement', 'Skelton Bridge, from 3 Feb 2027'), item('CCT date', cct, cct === CCT_AFTER ? pulseAt(t, HOME_AGAIN + 0.6, HOME_AGAIN + 3) : 0), /*#__PURE__*/React.createElement("span", {
      style: at(16, ASK_Y - 16, btnOutline(pressed(t, T_ASK), {
        fontSize: 15,
        padding: '0 14px'
      }))
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "mail",
      size: 17,
      color: C.navy
    }), "Ask my programme director"));
  }

  // Working pattern (LTFT) requests: the form, then the request.
  function WorkingPattern({
    t
  }) {
    const open = t >= T_PICK + 0.2 && t < T_SEND + 0.2;
    const sent = t >= T_SEND + 0.2;
    const prev = ease(t, T_REASON + 0.3, 0.5);
    const h = sent ? LT_SENT : open ? LT_OPEN : LT_SHUT;
    return /*#__PURE__*/React.createElement("div", {
      style: cardAt(LT, h)
    }, h2('Working pattern (LTFT) requests'), !open && !sent && /*#__PURE__*/React.createElement(React.Fragment, null, small(44, 'Ask to change your working pattern.'), /*#__PURE__*/React.createElement("div", {
      style: at(16, 84, btnOutline(false, {
        fontSize: 15
      }))
    }, "Request a change")), sent && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: at(16, 50, {
        fontSize: 15.5,
        fontWeight: 600,
        color: C.ink
      })
    }, "80% from ", FROM), small(76, 'Waiting for your programme director', {
      color: C.warning,
      fontWeight: 500
    }), small(98, `Asked ${TODAY}`), /*#__PURE__*/React.createElement("div", {
      style: at(16, 134, btnOutline(false, {
        fontSize: 15
      }))
    }, "Withdraw")), open && /*#__PURE__*/React.createElement("div", {
      style: {
        opacity: ease(t, T_PICK + 0.2, 0.4)
      }
    }, label(46, 'Working pattern you are asking for'), CHIPS.map(([l, x, y, w]) => /*#__PURE__*/React.createElement(FilterChip, {
      key: l,
      text: l,
      on: l === '80%' && t >= T_80,
      style: at(16 + x, FORM.chips + y, {
        width: w,
        height: 42,
        padding: 0,
        justifyContent: 'center',
        fontSize: 14.5
      })
    })), small(174, 'You work full time now.'), label(206, 'From'), /*#__PURE__*/React.createElement("div", {
      style: at(16, FORM.from, btnOutline(pressed(t, T_FROM), {
        fontSize: 15,
        padding: '0 14px'
      }))
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "calendar",
      size: 16,
      color: C.navy
    }), t >= T_FROM + 0.2 ? FROM : 'Choose a start date'), small(280, "Give at least 16 weeks' notice: 26 Jan 2027 or later."), /*#__PURE__*/React.createElement("div", {
      style: at(16, 326, {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        fontSize: 15,
        color: C.ink
      })
    }, /*#__PURE__*/React.createElement(Tick, null), "For a fixed time only"), label(358, 'Reason'), REASONS.map(([l, x, y, w], i) => /*#__PURE__*/React.createElement(FilterChip, {
      key: l,
      text: l,
      on: i === 0 && t >= T_REASON,
      style: at(16 + x, FORM.reason + y, {
        width: w,
        height: 44,
        padding: 0,
        justifyContent: 'center',
        fontSize: 14.5
      })
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        opacity: prev
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: at(16, FORM.preview, {
        width: IN,
        fontSize: 15,
        fontWeight: 600,
        color: C.ink,
        lineHeight: 1.4
      })
    }, "If approved, your CCT date would move from ", CCT_BEFORE, " to ", CCT_AFTER, "."), small(FORM.preview + 48, 'Counted the way the Royal College of Anaesthetists counts it. Nothing changes until it is approved.', {
      fontSize: 13
    })), /*#__PURE__*/React.createElement("div", {
      style: at(16, FORM.send, {
        display: 'flex',
        gap: 12
      })
    }, /*#__PURE__*/React.createElement("span", {
      style: btnPrimary(pressed(t, T_SEND), {
        width: 140,
        padding: 0,
        fontSize: 15
      })
    }, "Send request"), /*#__PURE__*/React.createElement("span", {
      style: btnOutline(false, {
        width: 90,
        padding: 0,
        fontSize: 15
      })
    }, "Cancel"))));
  }
  function Exams({
    t
  }) {
    const asked = t >= T_STAGE_SEND + 0.2;
    const row = (y, title, sub, done, trail) => /*#__PURE__*/React.createElement("div", {
      style: at(16, y, {
        width: IN,
        height: 68,
        borderTop: `1px solid ${C.line}`,
        display: 'flex',
        alignItems: 'center',
        gap: 12
      })
    }, done ? /*#__PURE__*/React.createElement("div", {
      style: {
        width: 20,
        height: 20,
        borderRadius: 10,
        background: C.success,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 12,
      color: "#fff",
      sw: 2.2
    })) : /*#__PURE__*/React.createElement("div", {
      style: {
        width: 20,
        display: 'flex',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 12,
        height: 2,
        background: C.inkSoft
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        lineHeight: 1.35
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15,
        color: C.ink
      }
    }, title), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13.5,
        color: C.inkSoft
      }
    }, sub)), trail);
    return /*#__PURE__*/React.createElement("div", {
      style: cardAt(EX, EX_H)
    }, h2('Exams and milestones'), small(42, '8 of 9 achieved'), row(74, 'FRCA Final Viva', 'Passed 14 Mar 2026', true), row(142, 'Stage 2 Certificate', asked ? 'Update requested: certificate dated 2 Oct 2026' : 'Not yet achieved', false, textBtn(asked ? 'Withdraw' : 'Request update')));
  }
  // Meetings: Request a meeting, the form, then the request.
  function Meetings({
    t
  }) {
    const sent = t >= T_MEET_SEND + 0.2;
    const open = t >= T_MEET + 0.2 && !sent;
    const typed = 'Planning my special interest year';
    const n = Math.floor(clamp((t - T_MEET - 0.6) / 1.4, 0, 1) * typed.length);
    const field = (y, lab, text) => /*#__PURE__*/React.createElement("div", {
      style: at(16, y, {
        width: IN,
        height: 50,
        border: `1px solid ${C.field}`,
        borderRadius: 4,
        padding: '14px 12px',
        fontSize: 15,
        color: C.ink
      })
    }, /*#__PURE__*/React.createElement("span", {
      style: at(8, -9, {
        background: '#fff',
        padding: '0 4px',
        fontSize: 12.5,
        color: C.inkSoft
      })
    }, lab), text);
    return /*#__PURE__*/React.createElement("div", {
      style: cardAt(MT, open ? 290 : sent ? 180 : 160)
    }, h2('Meetings'), !open && !sent && /*#__PURE__*/React.createElement(React.Fragment, null, small(46, 'Nothing coming up.'), /*#__PURE__*/React.createElement("div", {
      style: at(16, 90, btnOutline(pressed(t, T_MEET), {
        fontSize: 15
      }))
    }, "Request a meeting")), sent && /*#__PURE__*/React.createElement(React.Fragment, null, small(46, 'You asked to meet your programme director on 6 Oct. They will arrange a time.', {
      color: C.ink,
      fontSize: 15
    }), /*#__PURE__*/React.createElement("div", {
      style: at(16, 112, btnOutline(false, {
        fontSize: 15
      }))
    }, "Withdraw")), open && /*#__PURE__*/React.createElement("div", {
      style: {
        opacity: ease(t, T_MEET + 0.2, 0.4)
      }
    }, label(48, 'Ask your programme director for a meeting'), field(90, 'Topic (optional)', typed.slice(0, n)), field(156, 'When suits you? (optional)', ''), /*#__PURE__*/React.createElement("div", {
      style: at(16, 226, {
        display: 'flex',
        gap: 12
      })
    }, /*#__PURE__*/React.createElement("span", {
      style: btnPrimary(pressed(t, T_MEET_SEND), {
        width: 140,
        padding: 0,
        fontSize: 15
      })
    }, "Send request"), /*#__PURE__*/React.createElement("span", {
      style: btnOutline(false, {
        width: 90,
        padding: 0,
        fontSize: 15
      })
    }, "Cancel"))));
  }
  // The chooser and the confirm, over the phone's page (not scrolled).
  const PAGE_H = PH - 2 * BEZ - HEAD;
  const CHOICES = [['group', 'A meeting', 'Ask for time with your programme director'], ['calendar', 'My working pattern (LTFT)', 'Less than full time, or back to full time'], ['edit', 'My grade or dates', 'Something on your record looks wrong']];
  const CH_H = 262,
    CH_Y = PAGE_H - CH_H - 170;
  function Chooser({
    t
  }) {
    const o = Math.min(ease(t, T_ASK + 0.15, 0.35), 1 - ease(t, T_PICK + 0.15, 0.3));
    if (o <= 0.01) return null;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: SW,
        height: PAGE_H,
        background: `rgba(19,39,63,${0.35 * o})`
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: at(0, CH_Y + (1 - o) * 60, {
        width: SW,
        height: PAGE_H - CH_Y,
        background: '#fff',
        borderTop: `1px solid ${C.line}`,
        borderRadius: '4px 4px 0 0',
        opacity: o
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: at(16, 24, {
        fontSize: 16,
        fontWeight: 600,
        color: C.ink
      })
    }, "What would you like to ask about?"), CHOICES.map(([ic, l, sub], i) => /*#__PURE__*/React.createElement("div", {
      key: l,
      style: at(0, 58 + i * 64, {
        width: SW,
        height: 64,
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: '0 16px',
        background: i === 1 && t > T_PICK - 0.2 ? C.soft : '#fff'
      })
    }, /*#__PURE__*/React.createElement(Icon, {
      name: ic,
      size: 20,
      color: C.navy
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        lineHeight: 1.35
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15,
        color: C.ink
      }
    }, l), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13.5,
        color: C.inkSoft
      }
    }, sub))))));
  }
  function StageDialog({
    t
  }) {
    const o = Math.min(ease(t, T_STAGE + 0.15, 0.35), 1 - ease(t, T_STAGE_SEND + 0.15, 0.3));
    if (o <= 0.01) return null;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: SW,
        height: PAGE_H,
        background: `rgba(19,39,63,${0.35 * o})`
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: at(16, 150, card({
        width: SW - 32,
        height: 216,
        opacity: o
      }))
    }, /*#__PURE__*/React.createElement("div", {
      style: at(20, 20, {
        fontSize: 18,
        fontWeight: 600,
        color: C.ink
      })
    }, "Ask for a stage update?"), /*#__PURE__*/React.createElement("div", {
      style: at(20, 54, {
        width: SW - 72,
        fontSize: 14.5,
        color: C.ink,
        lineHeight: 1.45
      })
    }, "Your programme director will check your Stage 2 Certificate, dated 2 October 2026, and record it. Your training stage moves on when they do."), /*#__PURE__*/React.createElement("div", {
      style: at(SW - 32 - 20 - 236, 152, {
        display: 'flex',
        gap: 12
      })
    }, /*#__PURE__*/React.createElement("span", {
      style: btnOutline(false, {
        width: 90,
        padding: 0,
        fontSize: 15
      })
    }, "Cancel"), /*#__PURE__*/React.createElement("span", {
      style: btnPrimary(pressed(t, T_STAGE_SEND), {
        width: 134,
        padding: 0,
        fontSize: 15
      })
    }, "Send request"))));
  }
  function HomeScreen({
    t,
    cct
  }) {
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: -(cct === CCT_AFTER ? 0 : scrollAt(t)),
        width: SW,
        height: 1500
      }
    }, /*#__PURE__*/React.createElement(ComingUp, {
      t: t,
      cct: cct
    }), cct === CCT_BEFORE && /*#__PURE__*/React.createElement(WorkingPattern, {
      t: t
    }), cct === CCT_BEFORE && t > T_SEND + 0.2 && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Exams, {
      t: t
    }), /*#__PURE__*/React.createElement(Meetings, {
      t: t
    })), cct === CCT_AFTER && /*#__PURE__*/React.createElement("div", {
      style: cardAt(LT, 190)
    }, h2('Working pattern (LTFT) requests'), /*#__PURE__*/React.createElement("div", {
      style: at(16, 50, {
        fontSize: 15.5,
        fontWeight: 600,
        color: C.ink
      })
    }, "80% from ", FROM), small(76, 'Approved', {
      color: C.success,
      fontWeight: 500
    }), small(98, `Asked ${TODAY}`), /*#__PURE__*/React.createElement("div", {
      style: at(16, 130, btnOutline(false, {
        fontSize: 15
      }))
    }, "Request a change"))), /*#__PURE__*/React.createElement(Chooser, {
      t: t
    }), /*#__PURE__*/React.createElement(StageDialog, {
      t: t
    }));
  }
  // The inbox after the decision.
  function InboxScreen({
    t
  }) {
    const n1 = ease(t, PHONE_IN + 0.8, 0.5);
    const row = (y, title, from, when, unread, o) => /*#__PURE__*/React.createElement("div", {
      style: at(SP, y, {
        width: IW,
        height: 92,
        borderBottom: `1px solid ${C.line}`,
        display: 'flex',
        alignItems: 'center',
        gap: 14,
        opacity: o
      })
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "mail",
      size: 19,
      color: C.navy
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        lineHeight: 1.35
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15,
        fontWeight: 600,
        color: C.ink
      }
    }, title), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13.5,
        color: C.inkSoft
      }
    }, from), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13.5,
        color: C.inkSoft
      }
    }, when)), unread && /*#__PURE__*/React.createElement("div", {
      style: {
        width: 8,
        height: 8,
        borderRadius: 4,
        background: C.navy
      }
    }));
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: at(SP, 20, {
        fontSize: 17,
        fontWeight: 600,
        color: C.ink
      })
    }, "Messages (1)"), /*#__PURE__*/React.createElement("div", {
      style: at(SP, 52, {
        width: IW,
        borderTop: `1px solid ${C.line}`
      })
    }), row(53, 'Working pattern request approved', 'Sent by Dr E. Marsh, programme director', '6 Oct 2026, 15:12', true, n1));
  }
  function TraineePhone({
    t
  }) {
    const o = t < PHONE_OUT ? 1 : t < PHONE_IN ? 1 - ease(t, PHONE_OUT, 0.7) : ease(t, PHONE_IN, 0.7);
    if (o <= 0.01) return null;
    const inbox = t >= DESK_OUT && t < HOME_AGAIN;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        opacity: o
      }
    }, /*#__PURE__*/React.createElement(Phone, {
      title: inbox ? 'Inbox' : 'Home'
    }, inbox ? /*#__PURE__*/React.createElement(InboxScreen, {
      t: t
    }) : /*#__PURE__*/React.createElement(HomeScreen, {
      t: t,
      cct: t >= HOME_AGAIN ? CCT_AFTER : CCT_BEFORE
    })));
  }

  // ── The director's desk ─────────────────────────────────────────────────────
  const CX = SB_W + PAD,
    CW = WIN.w - SB_W - 2 * PAD,
    COL = (CW - 40) / 2;
  const W_Y = 146,
    W_ROW = 62;
  const ROWS = [['Meeting requests', 'Trainees waiting for your answer', 1], ['Working pattern (LTFT) requests', 'From your trainees', 1], ['Stage updates', 'Trainees asking you to record a stage certificate', 1], ['Unallocated', 'Feb 2027 rotation', 7]];
  const TRUSTS = [['Caldermere General', 30, 32], ['Ellerbeck Royal Infirmary', 26, 28], ['Skelton Bridge', 22, 24]];
  const ARCPS = [['14 Oct 2026 · Higher', '3 trainees · 2 panel members', 'Off-cycle'], ['9 Dec 2026 · Core', '4 trainees · 2 panel members', 'Winter'], ['9 Jun 2027 · Higher', 'No trainees booked yet', 'Summer']];
  // The requests sheet rises from the foot of the window, 640 wide.
  const SH = {
    w: 640,
    h: 330
  };
  SH.x = (WIN.w - SH.w) / 2;
  SH.y = WIN.h - SH.h - 180;
  const DG = {
    w: 520,
    h: 330
  };
  DG.x = (WIN.w - DG.w) / 2;
  DG.y = 290;
  const ROW_F = {
    x: WIN.x + CX + 300,
    y: WIN.y + W_Y + W_ROW + 31
  };
  const APPROVE_F = {
    x: WIN.x + SH.x + 20 + 16 + 56,
    y: WIN.y + SH.y + 62 + 154 + 22
  };
  const CONFIRM_F = {
    x: WIN.x + DG.x + DG.w - 24 - 56,
    y: WIN.y + DG.y + DG.h - 46
  };
  function Dashboard({
    t
  }) {
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: at(CX, 86, {
        width: CW
      })
    }, /*#__PURE__*/React.createElement(SectionTitle, {
      text: "Needs your attention"
    })), /*#__PURE__*/React.createElement("div", {
      style: at(CX, 116, {
        fontSize: 14.5,
        color: C.inkSoft
      })
    }, "Waiting on you"), /*#__PURE__*/React.createElement("div", {
      style: at(CX, W_Y - 1, {
        width: CW,
        borderTop: `1px solid ${C.line}`
      })
    }, ROWS.map(([title, sub, n], i) => /*#__PURE__*/React.createElement(QuietRow, {
      key: title,
      height: W_ROW,
      hl: i < 3 ? pulseAt(t, 28.2 + i * 0.5, 29.6 + i * 0.5) + (i === 1 ? pulseAt(t, T_ROW - 0.5, T_ROW + 0.7) : 0) : 0,
      lead: /*#__PURE__*/React.createElement(Count, {
        n: n
      }),
      title: title,
      sub: sub,
      chevron: true
    }))), /*#__PURE__*/React.createElement("div", {
      style: at(CX, 430, {
        display: 'flex',
        gap: 56
      })
    }, /*#__PURE__*/React.createElement(Figure, {
      value: "190",
      caption: "trainees in this rotation"
    }), /*#__PURE__*/React.createElement(Figure, {
      value: "14%",
      caption: "train less than full time"
    }), /*#__PURE__*/React.createElement(Figure, {
      value: "184.6",
      caption: "whole-time equivalents"
    })), /*#__PURE__*/React.createElement("div", {
      style: at(CX, 530, {
        width: COL
      })
    }, /*#__PURE__*/React.createElement(SectionTitle, {
      text: "Trusts",
      arrow: true
    })), /*#__PURE__*/React.createElement("div", {
      style: at(CX, 566, {
        width: COL,
        borderTop: `1px solid ${C.line}`
      })
    }, TRUSTS.map(([n, v, c]) => /*#__PURE__*/React.createElement(QuietRow, {
      key: n,
      height: 62,
      lead: /*#__PURE__*/React.createElement(Swatch, {
        name: n,
        size: 12
      }),
      title: n,
      sub: `${c - v} free`,
      trail: /*#__PURE__*/React.createElement("div", {
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: 24,
          fontSize: 15,
          color: C.ink
        }
      }, /*#__PURE__*/React.createElement(CapBar, {
        value: v,
        cap: c,
        color: trustColour(n)
      }), v, " of ", c)
    }))), /*#__PURE__*/React.createElement("div", {
      style: at(CX + COL + 40, 530, {
        width: COL
      })
    }, /*#__PURE__*/React.createElement(SectionTitle, {
      text: "ARCPs",
      arrow: true
    })), /*#__PURE__*/React.createElement("div", {
      style: at(CX + COL + 40, 566, {
        width: COL,
        borderTop: `1px solid ${C.line}`
      })
    }, ARCPS.map(([d, sub, se]) => /*#__PURE__*/React.createElement(QuietRow, {
      key: d,
      height: 62,
      title: d,
      sub: sub,
      trail: /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 14.5,
          color: C.inkSoft
        }
      }, se)
    }))));
  }
  function RequestSheet({
    t
  }) {
    const o = ease(t, T_ROW + 0.3, 0.45);
    if (o <= 0.01) return null;
    const done = t >= T_CONFIRM + 0.3;
    const dg = Math.min(ease(t, T_APPROVE + 0.2, 0.3), 1 - ease(t, T_CONFIRM + 0.15, 0.25));
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        background: `rgba(19,39,63,${0.32 * o})`,
        zIndex: 20
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: at(SH.x, SH.y + (1 - o) * 80, {
        width: SH.w,
        height: WIN.h - SH.y,
        zIndex: 21,
        background: '#fff',
        borderRadius: '4px 4px 0 0',
        opacity: o
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: at(20, 20, {
        fontSize: 18,
        fontWeight: 600,
        color: C.ink
      })
    }, "Working pattern (LTFT) requests"), !done && /*#__PURE__*/React.createElement("div", {
      style: at(20, 62, card({
        width: SH.w - 40,
        height: 216
      }))
    }, /*#__PURE__*/React.createElement("div", {
      style: at(16, 14, {
        fontSize: 15,
        fontWeight: 600,
        color: C.ink
      })
    }, TRAINEE, " \xB7 ST5"), /*#__PURE__*/React.createElement("div", {
      style: at(16, 38, {
        fontSize: 16.5,
        fontWeight: 600,
        color: C.ink
      })
    }, "80% from ", FROM), /*#__PURE__*/React.createElement("div", {
      style: at(16, 64, {
        fontSize: 14.5,
        color: C.inkSoft
      })
    }, "Caring responsibilities \xB7 asked ", TODAY, " \xB7 17 weeks' notice"), /*#__PURE__*/React.createElement("div", {
      style: at(16, 88, {
        fontSize: 14.5,
        color: C.inkSoft
      })
    }, "End of training when asked: ", CCT_BEFORE, " \u2192 ", CCT_AFTER), /*#__PURE__*/React.createElement("div", {
      style: at(16, 114, {
        fontSize: 14.5,
        fontWeight: 500,
        color: C.warning
      })
    }, "Waiting for the programme director"), /*#__PURE__*/React.createElement("div", {
      style: at(16, 154, {
        display: 'flex',
        gap: 28,
        alignItems: 'center'
      })
    }, /*#__PURE__*/React.createElement("span", {
      style: btnPrimary(pressed(t, T_APPROVE), {
        width: 112,
        padding: 0
      })
    }, "Approve"), textBtn('Decline'), textBtn('Discuss'))), done && /*#__PURE__*/React.createElement("div", {
      style: at(20, 60, {
        fontSize: 15.5,
        color: C.ink
      })
    }, "No requests waiting."), done && /*#__PURE__*/React.createElement("div", {
      style: at(20, 96)
    }, textBtn('Show answered requests (1)'))), dg > 0.01 && /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        background: `rgba(19,39,63,${0.32 * dg})`,
        zIndex: 22
      }
    }), dg > 0.01 && /*#__PURE__*/React.createElement("div", {
      style: at(DG.x, DG.y, {
        width: DG.w,
        height: DG.h,
        zIndex: 23,
        background: '#fff',
        borderRadius: 4,
        border: `1px solid ${C.line}`,
        opacity: dg
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: at(24, 22, {
        fontSize: 20,
        fontWeight: 600,
        color: C.ink
      })
    }, "Approve this request"), /*#__PURE__*/React.createElement("div", {
      style: at(24, 64, {
        width: DG.w - 48,
        fontSize: 15.5,
        color: C.ink,
        lineHeight: 1.45
      })
    }, "If approved, the CCT date would move from ", CCT_BEFORE, " to ", CCT_AFTER, "."), /*#__PURE__*/React.createElement("div", {
      style: at(24, 118, {
        width: DG.w - 48,
        fontSize: 15.5,
        color: C.ink,
        lineHeight: 1.45
      })
    }, "The working pattern and end of training change on approval."), /*#__PURE__*/React.createElement("div", {
      style: at(24, 180, {
        width: DG.w - 48,
        height: 64,
        border: `1px solid ${C.field}`,
        borderRadius: 4,
        padding: '12px 14px',
        fontSize: 15,
        color: C.inkSoft
      })
    }, "Note (optional)"), /*#__PURE__*/React.createElement("div", {
      style: at(DG.w - 24 - 112 - 100, DG.h - 68, {
        display: 'flex',
        gap: 28,
        alignItems: 'center'
      })
    }, textBtn('Cancel'), /*#__PURE__*/React.createElement("span", {
      style: btnPrimary(pressed(t, T_CONFIRM), {
        width: 112,
        padding: 0,
        marginLeft: 16
      })
    }, "Approve"))), done && t < 43 && /*#__PURE__*/React.createElement("div", {
      style: at((WIN.w - 500) / 2, 744, {
        width: 500,
        height: 48,
        zIndex: 30,
        background: C.ink,
        color: '#fff',
        borderRadius: 4,
        display: 'flex',
        alignItems: 'center',
        padding: '0 20px',
        fontSize: 15,
        opacity: Math.min(ease(t, T_CONFIRM + 0.4), 1 - ease(t, 42, 0.4))
      })
    }, "Approved: the working pattern and end of training are updated."));
  }
  function Desk({
    t
  }) {
    const o = t < DESK_IN ? 0 : t < DESK_OUT ? ease(t, DESK_IN, 0.7) : 1 - ease(t, DESK_OUT, 0.6);
    if (o <= 0.01) return null;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        opacity: o
      }
    }, /*#__PURE__*/React.createElement(AppWindow, null, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        background: C.ground
      }
    }, /*#__PURE__*/React.createElement(Sidebar, {
      active: "Dashboard"
    }), /*#__PURE__*/React.createElement(TopBar, {
      title: "Dashboard",
      right: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PeriodSwitcher, {
        label: "Aug 2026 rotation",
        minW: 160
      }), /*#__PURE__*/React.createElement("span", null, "Northdale Deanery \xB7 Anaesthetics"))
    }), /*#__PURE__*/React.createElement(Dashboard, {
      t: t
    }), /*#__PURE__*/React.createElement(RequestSheet, {
      t: t
    }))));
  }

  // ── Camera and cursor ───────────────────────────────────────────────────────
  const PC = PX + PW / 2;
  const CAM = [{
    t: 0.0,
    x: 960,
    y: 540,
    z: 1
  }, {
    t: 6.0,
    x: 960,
    y: 540,
    z: 1
  }, {
    t: 7.2,
    x: PC,
    y: 480,
    z: 1.4
  }, {
    t: 25.8,
    x: PC,
    y: 484,
    z: 1.4
  }, {
    t: 27.2,
    x: 960,
    y: 540,
    z: 1
  }, {
    t: 28.0,
    x: 960,
    y: 540,
    z: 1
  }, {
    t: 29.0,
    x: 1084,
    y: 430,
    z: 1.28
  }, {
    t: 31.2,
    x: 1084,
    y: 434,
    z: 1.28
  }, {
    t: 32.4,
    x: 960,
    y: 560,
    z: 1.35
  }, {
    t: 42.0,
    x: 960,
    y: 564,
    z: 1.35
  }, {
    t: 43.4,
    x: 960,
    y: 540,
    z: 1
  }, {
    t: 44.2,
    x: 960,
    y: 540,
    z: 1
  }, {
    t: 45.2,
    x: PC,
    y: 440,
    z: 1.4
  }, {
    t: 51.4,
    x: PC,
    y: 444,
    z: 1.4
  }, {
    t: 52.6,
    x: 960,
    y: 540,
    z: 1
  }, {
    t: 60,
    x: 960,
    y: 540,
    z: 1
  }];
  const P_ASK = onFilm(T_ASK, 120, ASK_Y + 22);
  const P_PICK = {
    x: SX + 150,
    y: SY + CH_Y + 58 + 64 + 32
  };
  const P_80 = onFilm(T_80, 16 + 199, LT + FORM.chips + 21);
  const P_FROM = onFilm(T_FROM, 110, LT + FORM.from + 22);
  const P_REASON = onFilm(T_REASON, 110, LT + FORM.reason + 22);
  const P_SEND = onFilm(T_SEND, 86, LT + FORM.send + 22);
  const P_STAGE = onFilm(T_STAGE, IW - 60, EX + 142 + 34);
  const P_STAGE_SEND = {
    x: SX + SW - 36 - 60,
    y: SY + 150 + 174
  };
  const P_MEET = onFilm(T_MEET, 90, MT + 112);
  const P_MEET_SEND = onFilm(T_MEET_SEND, 86, MT + 248);
  const pt = (t, p, o = 1) => ({
    t,
    x: p.x - 4,
    y: p.y - 3,
    o
  });
  const tap = (t, p) => [pt(t - 0.3, p), pt(t + 0.3, p)];
  const CURSOR = [pt(7.0, {
    x: P_ASK.x + 100,
    y: P_ASK.y + 90
  }, 0), pt(7.3, {
    x: P_ASK.x + 100,
    y: P_ASK.y + 90
  }), ...tap(T_ASK, P_ASK), ...tap(T_PICK, P_PICK), ...tap(T_80, P_80), ...tap(T_FROM, P_FROM), ...tap(T_REASON, P_REASON), pt(T_SEND - 0.5, P_SEND), pt(T_SEND + 0.3, P_SEND), pt(T_SEND + 0.8, P_SEND, 0), pt(T_STAGE - 0.5, P_STAGE, 0), ...tap(T_STAGE, P_STAGE), ...tap(T_STAGE_SEND, P_STAGE_SEND), pt(T_STAGE_SEND + 0.8, P_STAGE_SEND, 0), pt(T_MEET - 0.5, P_MEET, 0), ...tap(T_MEET, P_MEET), ...tap(T_MEET_SEND, P_MEET_SEND), pt(T_MEET_SEND + 0.8, P_MEET_SEND, 0), pt(29.6, {
    x: ROW_F.x + 160,
    y: ROW_F.y + 160
  }, 0), pt(30.0, {
    x: ROW_F.x + 160,
    y: ROW_F.y + 160
  }), pt(T_ROW - 0.2, ROW_F), pt(T_ROW + 0.5, ROW_F), ...tap(T_APPROVE, APPROVE_F), pt(T_CONFIRM - 0.4, CONFIRM_F), pt(T_CONFIRM + 0.4, CONFIRM_F), pt(T_CONFIRM + 1.0, CONFIRM_F, 0)];
  const CLICKS = [T_ASK, T_PICK, T_80, T_FROM, T_REASON, T_SEND, T_STAGE, T_STAGE_SEND, T_MEET, T_MEET_SEND, T_ROW, T_APPROVE, T_CONFIRM];
  function Film({
    showCaptions
  }) {
    const t = useTime();
    return /*#__PURE__*/React.createElement(FilmRoot, {
      t: t
    }, /*#__PURE__*/React.createElement(Camera, {
      t: t,
      cam: CAM
    }, /*#__PURE__*/React.createElement(Desk, {
      t: t
    }), /*#__PURE__*/React.createElement(TraineePhone, {
      t: t
    }), /*#__PURE__*/React.createElement(Cursor, {
      t: t,
      path: CURSOR,
      clicks: CLICKS
    })), /*#__PURE__*/React.createElement(Captions, {
      t: t,
      list: CAPTIONS,
      show: showCaptions
    }), /*#__PURE__*/React.createElement(TitleCard, {
      t: t,
      heading: "Requests",
      kicker: "Product tour \xB7 9 of 11"
    }), /*#__PURE__*/React.createElement(EndCard, {
      t: t,
      inAt: 53
    }));
  }
  function AdeptRequestsVideo(props) {
    const showCaptions = !(props.showCaptions === false || props.showCaptions === 'false');
    return /*#__PURE__*/React.createElement(Stage, {
      width: 1920,
      height: 1080,
      duration: 60,
      background: C.backdrop,
      persistKey: "adeptch9"
    }, /*#__PURE__*/React.createElement(Film, {
      showCaptions: showCaptions
    }));
  }
  window.AdeptRequestsVideo = AdeptRequestsVideo;
})();
