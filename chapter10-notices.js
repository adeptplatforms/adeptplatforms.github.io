// Compiled from chapter10-notices.jsx by scripts/site/site_compile_videos.js - edit the .jsx, not this.
// Adept walkthrough — Chapter 10: "Code of Practice notices" (60s)
// Redrawn 21 Dec 2026 from the app's Reports page, Notice periods section
// (reports_notice_sections.dart): the changeover's 12, 8 and 6-week
// deadlines, the "Due now" queue, recording a trust's arrivals pack as sent,
// the trust table with its dated marks, and the Export menu.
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
    PAD,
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
    TrustName,
    PeriodSwitcher,
    Flip,
    Tick,
    FilterChip,
    QuietRow,
    Figure,
    card,
    btnPrimary,
    btnOutline
  } = window.AdeptKit;

  // ── Layout (window coordinates; film = window + WIN.x / WIN.y) ──────────────
  const CX = SB_W + PAD; // content left (272)
  const CW = WIN.w - SB_W - 2 * PAD; // content width (1404)
  const RX = CX + 264,
    RW = CW - 264; // the report, right of the list (536, 1140)
  const TITLE_Y = 158,
    INTRO_Y = 200;
  const DUE = {
    x: RX,
    y: 240,
    w: RW,
    h: 356
  };
  const FIG_Y = 616,
    CHART_Y = 704;
  const TR_TITLE = 990,
    TR_HEAD = 1024,
    TR_Y = 1072,
    TR_ROW = 52;
  const PDF = {
    x: RX + RW - 214,
    y: 148,
    w: 214,
    h: 44
  };
  const EXPORT = {
    x: PDF.x - 8 - 108,
    y: 148,
    w: 108,
    h: 44
  };
  const PACK_Y = DUE.y + 292; // the trust row's buttons
  const RECORD = {
    x: DUE.x + DUE.w - 16 - 176,
    y: PACK_Y,
    w: 176,
    h: 44
  };
  const DOWNLOAD = {
    x: RECORD.x - 8 - 168,
    y: PACK_Y,
    w: 168,
    h: 44
  };
  // The confirm dialog, centred in the window.
  const DLG = {
    w: 560,
    h: 236
  };
  DLG.x = (WIN.w - DLG.w) / 2 + SB_W / 2;
  DLG.y = 330;
  const OK = {
    w: 148,
    h: 44
  };
  OK.x = DLG.x + DLG.w - 24 - OK.w;
  OK.y = DLG.y + DLG.h - 24 - OK.h;
  const film = r => ({
    x: WIN.x + r.x + r.w / 2,
    y: WIN.y + r.y + r.h / 2
  });
  const RECORD_F = film(RECORD),
    OK_F = film(OK),
    EXPORT_F = film(EXPORT);
  const CAPTIONS = [[6.6, 12.4, 'The Code of Practice sets three deadlines before each rotation.'], [13.0, 19.2, 'Trainees and trusts should be told 12 weeks ahead.'], [19.8, 25.4, 'Work schedules are due 8 weeks ahead and rotas 6 weeks ahead.'], [26.4, 32.6, 'The report lists anyone who has not been told yet.'], [33.4, 39.6, 'Send the trust its arrivals pack, then record it here.'], [40.6, 46.4, 'Adept keeps the date each trust was told.'], [47.4, 53.0, 'You can export the record as a spreadsheet or a PDF.']];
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
    t: 25.6,
    x: 960,
    y: 540,
    z: 1
  }, {
    t: 26.8,
    x: 1216,
    y: 456,
    z: 1.4
  }, {
    t: 39.8,
    x: 1216,
    y: 460,
    z: 1.4
  }, {
    t: 41.0,
    x: 1084,
    y: 560,
    z: 1.28
  }, {
    t: 46.2,
    x: 1084,
    y: 560,
    z: 1.28
  }, {
    t: 47.6,
    x: 1180,
    y: 460,
    z: 1.3
  }, {
    t: 53.2,
    x: 1180,
    y: 460,
    z: 1.3
  }, {
    t: 54.2,
    x: 960,
    y: 540,
    z: 1.03
  }, {
    t: 60,
    x: 960,
    y: 540,
    z: 1.03
  }];
  const T_RECORD = 34.8,
    T_OK = 37.8,
    T_EXPORT = 48.6;
  const CLICKS = [T_RECORD, T_OK, T_EXPORT];
  const CURSOR = [{
    t: 33.2,
    x: 980,
    y: 720,
    o: 0
  }, {
    t: 33.6,
    x: 980,
    y: 720,
    o: 1
  }, {
    t: 34.5,
    x: RECORD_F.x - 6,
    y: RECORD_F.y - 6,
    o: 1
  }, {
    t: 35.4,
    x: RECORD_F.x - 6,
    y: RECORD_F.y - 6,
    o: 1
  }, {
    t: 37.4,
    x: OK_F.x - 6,
    y: OK_F.y - 6,
    o: 1
  }, {
    t: 38.4,
    x: OK_F.x - 6,
    y: OK_F.y - 6,
    o: 1
  }, {
    t: 39.0,
    x: OK_F.x + 30,
    y: OK_F.y + 40,
    o: 0
  }, {
    t: 47.2,
    x: 1240,
    y: 300,
    o: 0
  }, {
    t: 47.6,
    x: 1240,
    y: 300,
    o: 1
  }, {
    t: 48.3,
    x: EXPORT_F.x - 6,
    y: EXPORT_F.y - 6,
    o: 1
  }, {
    t: 49.6,
    x: EXPORT_F.x - 6,
    y: EXPORT_F.y - 6,
    o: 1
  }, {
    t: 50.6,
    x: EXPORT_F.x + 60,
    y: EXPORT_F.y + 62,
    o: 1
  }, {
    t: 52.6,
    x: EXPORT_F.x + 60,
    y: EXPORT_F.y + 62,
    o: 1
  }, {
    t: 53.0,
    x: EXPORT_F.x + 60,
    y: EXPORT_F.y + 62,
    o: 0
  }];
  const press = (t, at) => t >= at - 0.12 && t < at + 0.15;
  const ease = (t, a, d = 0.4) => Easing.easeOutCubic(clamp((t - a) / d, 0, 1));
  const at = (x, y, extra) => ({
    position: 'absolute',
    left: x,
    top: y,
    ...extra
  });
  // The report scrolls to the trusts table, then back up for the export.
  const scrollAt = t => 560 * ease(t, 40.2, 0.9) * (1 - ease(t, 46.4, 0.8));
  const RECORDED = 38.4; // the pack is recorded (dialog confirmed)

  // ── Data (fictional) ─────────────────────────────────────────────────────────
  // Today is Wed 11 Nov 2026: exactly 12 weeks before the 3 Feb 2027 changeover.
  const MARKS = [{
    k: '12 weeks',
    d: 'Wed 11 Nov 2026',
    who: 'Trainee told, trust given the details',
    duty: 'Deanery',
    on: [13.0, 19.4]
  }, {
    k: '8 weeks',
    d: 'Wed 9 Dec 2026',
    who: 'Work schedule and pay',
    duty: 'Trust duty',
    on: [19.8, 25.6]
  }, {
    k: '6 weeks',
    d: 'Wed 23 Dec 2026',
    who: 'Rota',
    duty: 'Trust duty',
    on: [19.8, 25.6]
  }, {
    k: 'Changeover',
    d: 'Wed 3 Feb 2027',
    who: 'Doctors start',
    duty: 'Feb 2027 rotation'
  }];
  const UNTOLD = [['Amara Osei', 'Skelton Bridge'], ['Tomasz Nowak', 'Caldermere General'], ['Lena Hart', 'Wharfemoor Park']];
  // [trust, arriving, first arrival, told (date or null), told rag before/after]
  const TRUSTS = [['Caldermere General', 9, '4 Nov 2026'], ['Ellerbeck Royal Infirmary', 8, '21 Oct 2026'], ['Skelton Bridge', 7, '28 Oct 2026'], ['Harewood Vale', 4, null], ['Wharfemoor Park', 6, '6 Nov 2026']];
  const BARS = [['On time', 31], ['Late', 0], ['Very late', 0], ['No record', 0], ['Not yet due', 3]];
  const MENU = ['Notice period summary Feb 2027 (.xlsx)', 'Notice period summary Feb 2027 (.csv)', 'Trust notices Feb 2027 (.xlsx)', 'Trust notices Feb 2027 (.csv)', 'Trainee notices Feb 2027 (.xlsx)', 'Trainee notices Feb 2027 (.csv)', 'Trust scorecard, last 4 changeovers (.xlsx)', 'Trust scorecard, last 4 changeovers (.csv)', 'Trust scorecard trend (.xlsx)', 'Trust scorecard trend (.csv)'];

  // A RAG mark as the app draws it: an icon, a word, never colour alone.
  function Rag({
    kind,
    detail
  }) {
    const [ic, col, word] = {
      green: ['check', C.success, 'On time'],
      pending: ['calendar', C.inkSoft, 'Not yet due'],
      unknown: ['help', C.inkSoft, 'No record']
    }[kind];
    return /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
        fontSize: 14,
        color: col,
        whiteSpace: 'nowrap'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: ic,
      size: 15,
      color: col,
      sw: 2
    }), detail ? `${detail} · ${word}` : word);
  }

  // ── The list of reports, the filter, the title ──────────────────────────────
  const REPORTS = [['Cohort', 'Who is in training: grade, programme, trust, area'], ['Working pattern (LTFT)', 'Less than full time uptake and requests'], ['Time out', 'Leave and out of programme, by rotation'], ['End of training', 'Time added to training; end dates due'], ['ARCP outcomes', 'Outcomes by the grade held at the ARCP; the GMC return'], ['Capacity', 'Slots, people and WTE at each trust'], ['Placement preferences', 'Who got their 1st, 2nd or 3rd choice of trust'], ['TIS', 'Placements in the TIS template; compare a TIS export'], ['Notice periods', 'Code of Practice: who was told, and when; what is due now'], ['Joiners', 'From hearing a doctor is coming to placing and telling them']];
  function ReportList() {
    return REPORTS.map(([l, sub], i) => {
      const on = l === 'Notice periods';
      return /*#__PURE__*/React.createElement("div", {
        key: l,
        style: at(CX, 88 + i * 82, {
          width: 240,
          height: 80,
          padding: '9px 12px',
          borderLeft: `3px solid ${on ? C.navy : 'transparent'}`,
          background: on ? C.activeTint : 'transparent',
          lineHeight: 1.4
        })
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 15,
          fontWeight: 600,
          color: on ? C.navy : C.ink
        }
      }, l), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 14,
          color: C.inkSoft
        }
      }, sub));
    });
  }
  function Header({
    t
  }) {
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: at(RX, 88, {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        height: 36,
        fontSize: 14.5,
        color: C.inkSoft
      })
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 84
      }
    }, "Programme"), /*#__PURE__*/React.createElement(FilterChip, {
      text: "All",
      on: true
    }), /*#__PURE__*/React.createElement(FilterChip, {
      text: "Anaesthetics"
    }), /*#__PURE__*/React.createElement(FilterChip, {
      text: "ICM + Anaesthetics"
    })), /*#__PURE__*/React.createElement("div", {
      style: at(RX, TITLE_Y, {
        width: 500
      })
    }, /*#__PURE__*/React.createElement(SectionTitle, {
      text: "Notice periods"
    })), /*#__PURE__*/React.createElement("div", {
      style: at(EXPORT.x, EXPORT.y, btnOutline(press(t, T_EXPORT), {
        width: EXPORT.w,
        padding: 0
      }))
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "download",
      size: 17,
      color: C.navy
    }), "Export"), /*#__PURE__*/React.createElement("div", {
      style: at(PDF.x, PDF.y, btnOutline(false, {
        width: PDF.w,
        padding: 0
      }))
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "doc",
      size: 17,
      color: C.navy
    }), "Export summary (PDF)"), /*#__PURE__*/React.createElement("div", {
      style: at(RX, INTRO_Y, {
        fontSize: 14.5,
        color: C.inkSoft
      })
    }, "Who was told 12 weeks before the 3 Feb 2027 changeover."));
  }

  // ── The deadlines, as a diagram (not an app screen) ─────────────────────────
  // Shown over the dimmed window while the captions explain the three
  // deadlines; the app itself has no such strip.
  const DG = {
    x: 210,
    y: 270,
    w: 1500,
    h: 400
  };
  function Deadlines({
    t
  }) {
    const o = ease(t, 6.6, 0.6) * (1 - ease(t, 25.6, 0.5));
    if (o <= 0.01) return null;
    const x0 = 190,
      x1 = DG.w - 190,
      lineY = 196;
    const step = (x1 - x0) / (MARKS.length - 1);
    const drawn = ease(t, 7.2, 1.6);
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: at(0, 0, {
        width: 1920,
        height: 1080,
        background: `rgba(15,28,46,${0.45 * o})`,
        zIndex: 50
      })
    }), /*#__PURE__*/React.createElement("div", {
      style: at(DG.x, DG.y, card({
        width: DG.w,
        height: DG.h,
        zIndex: 55,
        opacity: o,
        transform: `translateY(${(1 - o) * 12}px)`
      }))
    }, /*#__PURE__*/React.createElement("div", {
      style: at(40, 34, {
        fontSize: 26,
        fontWeight: 600,
        color: C.ink
      })
    }, "The Code of Practice deadlines"), /*#__PURE__*/React.createElement("div", {
      style: at(40, 74, {
        fontSize: 17,
        color: C.inkSoft
      })
    }, "For the rotation that starts on Wed 3 Feb 2027."), /*#__PURE__*/React.createElement("div", {
      style: at(x0, lineY, {
        width: (x1 - x0) * drawn,
        height: 2,
        background: C.line
      })
    }), MARKS.map((m, i) => {
      const x = x0 + i * step;
      const show = ease(t, 7.4 + i * 0.35, 0.5);
      const hot = m.on && t >= m.on[0] && t < m.on[1] ? ease(t, m.on[0], 0.4) * (1 - ease(t, m.on[1] - 0.3, 0.3)) : 0;
      const end = i === MARKS.length - 1;
      const dot = end ? C.navy : hot > 0.01 ? C.warning : C.navy;
      return /*#__PURE__*/React.createElement("div", {
        key: m.k,
        style: {
          opacity: show
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: at(x - 9 - 3 * hot, lineY - 8 - 3 * hot, {
          width: 18 + 6 * hot,
          height: 18 + 6 * hot,
          borderRadius: 14,
          background: end ? C.navy : '#fff',
          border: `3px solid ${dot}`
        })
      }), /*#__PURE__*/React.createElement("div", {
        style: at(x - 165, lineY + 26, {
          width: 330,
          textAlign: 'center',
          lineHeight: 1.4,
          padding: '8px 10px',
          borderRadius: 4,
          background: hot > 0.01 ? `rgba(154,91,19,${0.1 * hot})` : 'transparent'
        })
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 18,
          fontWeight: 600,
          color: C.ink
        }
      }, m.k, " \xB7 ", m.d), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 17,
          color: C.ink
        }
      }, m.who), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 16,
          color: C.inkSoft
        }
      }, m.duty)));
    })));
  }

  // ── Due now ──────────────────────────────────────────────────────────────────
  function DueNow({
    t
  }) {
    const gone = ease(t, RECORDED, 0.5);
    const hl = t >= 26.6 && t < 32.8 ? ease(t, 26.8) * (1 - ease(t, 32.4, 0.3)) : 0;
    const head = (y, text) => /*#__PURE__*/React.createElement("div", {
      style: at(16, y, {
        fontSize: 15,
        fontWeight: 600,
        color: C.ink
      })
    }, text);
    return /*#__PURE__*/React.createElement("div", {
      style: at(DUE.x, DUE.y, card({
        width: DUE.w,
        height: DUE.h
      }))
    }, head(14, 'Due now'), /*#__PURE__*/React.createElement("div", {
      style: at(16, 38, {
        fontSize: 14,
        color: C.inkSoft
      })
    }, "Next 12 weeks, nothing recorded. Earliest deadline 11 Nov 2026."), head(72, 'Not told yet (3)'), /*#__PURE__*/React.createElement("div", {
      style: at(16, 98, {
        height: 36,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        fontSize: 14.5,
        color: C.ink
      })
    }, /*#__PURE__*/React.createElement(Tick, null), "Select all 3"), /*#__PURE__*/React.createElement("div", {
      style: at(DUE.w - 16 - 156, 92, btnOutline(false, {
        width: 156,
        height: 44,
        padding: 0,
        opacity: 0.45
      }))
    }, "Record as told\u2026"), UNTOLD.map(([n, tr], i) => /*#__PURE__*/React.createElement("div", {
      key: n,
      style: at(8, 138 + i * 36, {
        width: DUE.w - 16,
        height: 36,
        padding: '0 8px',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        fontSize: 14.5,
        color: C.ink,
        background: `rgba(30,58,95,${0.06 * hl})`
      })
    }, /*#__PURE__*/React.createElement(Tick, null), n, " \xB7 ", tr, " \xB7 starts 3 Feb 2027 (84 days)")), head(262, /*#__PURE__*/React.createElement(Flip, {
      from: "No pack recorded (1)",
      to: "No pack recorded (0)",
      p: ease(t, RECORDED + 0.2)
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        opacity: 1 - gone
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: at(16, 304, {
        fontSize: 14.5,
        color: C.ink
      })
    }, "Harewood Vale \xB7 4 arriving 3 Feb 2027 \xB7 due 11 Nov 2026"), /*#__PURE__*/React.createElement("div", {
      style: at(DOWNLOAD.x - DUE.x, PACK_Y - DUE.y, btnOutline(false, {
        width: DOWNLOAD.w,
        padding: 0
      }))
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "download",
      size: 17,
      color: C.navy
    }), "Download pack"), /*#__PURE__*/React.createElement("div", {
      style: at(RECORD.x - DUE.x, PACK_Y - DUE.y, btnOutline(press(t, T_RECORD), {
        width: RECORD.w,
        padding: 0
      }))
    }, "Record pack sent\u2026")), /*#__PURE__*/React.createElement("div", {
      style: at(16, 292, {
        fontSize: 14.5,
        color: C.inkSoft,
        opacity: ease(t, RECORDED + 0.4)
      })
    }, "Every trust has a pack recorded."));
  }

  // ── Figures and the chart ────────────────────────────────────────────────────
  function Figures({
    t
  }) {
    const flip = ease(t, RECORDED + 0.3);
    const bw = (RW - 32) / 2 - 50;
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: at(RX, FIG_Y)
    }, /*#__PURE__*/React.createElement(Figure, {
      value: "31 of 31",
      caption: "trainees told 12+ weeks ahead (date known for 31 of 31 due; 3 not yet due)"
    })), /*#__PURE__*/React.createElement("div", {
      style: at(RX + 580, FIG_Y)
    }, /*#__PURE__*/React.createElement(Figure, {
      value: /*#__PURE__*/React.createElement(Flip, {
        from: "4 of 4",
        to: "5 of 5",
        p: flip
      }),
      caption: /*#__PURE__*/React.createElement(Flip, {
        from: "trusts told 12+ weeks ahead (date known for 4 of 4 due; 1 not yet due)",
        to: "trusts told 12+ weeks ahead (date known for 5 of 5 due)",
        p: flip
      })
    })), /*#__PURE__*/React.createElement("div", {
      style: at(RX, CHART_Y, {
        fontSize: 15,
        fontWeight: 600,
        color: C.ink
      })
    }, "Trainees told, Feb 2027"), BARS.map(([l, n], i) => /*#__PURE__*/React.createElement("div", {
      key: l,
      style: at(RX, CHART_Y + 32 + i * 44, {
        fontSize: 14,
        color: C.ink
      })
    }, /*#__PURE__*/React.createElement("div", null, l), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        height: 18
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: bw * n / 31,
        height: 14,
        borderRadius: '0 3px 3px 0',
        background: C.navy,
        marginRight: n ? 8 : 0
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        color: C.inkSoft
      }
    }, n)))));
  }

  // ── Trusts table ─────────────────────────────────────────────────────────────
  const COLS = [['Trust', 0, 230], ['Arriving', 256, 70], ['First arrival', 340, 100], ['Trust told (12 weeks; deanery)', 452, 160], ['Pack re-sent', 640, 90], ['Work schedule (8 weeks; trust duty)', 744, 170], ['Rota (6 weeks; trust duty)', 950, 150]];
  function TrustTable({
    t
  }) {
    const flip = ease(t, RECORDED + 0.2);
    const hl = t >= 41.4 && t < 46.4 ? ease(t, 41.4) * (1 - ease(t, 46.0, 0.3)) : 0;
    const cell = (i, child) => /*#__PURE__*/React.createElement("span", {
      style: at(COLS[i][1], 16, {
        fontSize: 14.5,
        color: C.ink,
        whiteSpace: 'nowrap'
      })
    }, child);
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: at(RX, TR_TITLE, {
        fontSize: 15,
        fontWeight: 600,
        color: C.ink
      })
    }, "Trusts"), /*#__PURE__*/React.createElement("div", {
      style: at(RX, TR_HEAD, {
        width: RW,
        height: TR_Y - TR_HEAD,
        borderBottom: `1px solid ${C.line}`,
        fontSize: 13.5,
        fontWeight: 600,
        color: C.inkSoft,
        lineHeight: 1.3
      })
    }, COLS.map(([h, x, w]) => /*#__PURE__*/React.createElement("span", {
      key: h,
      style: at(x, 4, {
        width: w
      })
    }, h))), TRUSTS.map(([name, n, told], i) => /*#__PURE__*/React.createElement("div", {
      key: name,
      style: at(RX, TR_Y + i * TR_ROW, {
        width: RW,
        height: TR_ROW,
        borderBottom: `1px solid ${C.line}`,
        background: told ? 'transparent' : `rgba(30,58,95,${0.06 * hl})`
      })
    }, cell(0, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'inline-flex',
        gap: 12,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "more",
      size: 17,
      color: C.navy
    }), /*#__PURE__*/React.createElement(TrustName, {
      name: name,
      size: 14.5
    }))), cell(1, n), cell(2, '3 Feb 2027'), cell(3, told ? /*#__PURE__*/React.createElement(Rag, {
      kind: "green",
      detail: told
    }) : /*#__PURE__*/React.createElement(Flip, {
      from: /*#__PURE__*/React.createElement(Rag, {
        kind: "pending"
      }),
      to: /*#__PURE__*/React.createElement(Rag, {
        kind: "green",
        detail: "11 Nov 2026"
      }),
      p: flip
    })), cell(5, /*#__PURE__*/React.createElement(Rag, {
      kind: "pending"
    })), cell(6, /*#__PURE__*/React.createElement(Rag, {
      kind: "pending"
    })))), /*#__PURE__*/React.createElement("div", {
      style: at(RX, TR_Y + 5 * TR_ROW + 24, {
        fontSize: 15,
        fontWeight: 600,
        color: C.ink
      })
    }, "Trainees"));
  }

  // ── The confirm dialog, the toast and the export menu ────────────────────────
  function Dialog({
    t
  }) {
    const o = ease(t, T_RECORD + 0.1, 0.3) * (1 - ease(t, RECORDED - 0.3, 0.3));
    if (o <= 0.01) return null;
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: at(0, 0, {
        width: WIN.w,
        height: WIN.h,
        background: `rgba(15,28,46,${0.32 * o})`
      })
    }), /*#__PURE__*/React.createElement("div", {
      style: at(DLG.x, DLG.y, card({
        width: DLG.w,
        height: DLG.h,
        padding: '22px 24px',
        opacity: o,
        transform: `scale(${0.97 + 0.03 * o})`
      }))
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 19,
        fontWeight: 600,
        color: C.ink
      }
    }, "Record the pack as sent today?"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15.5,
        color: C.ink,
        lineHeight: 1.5,
        marginTop: 10
      }
    }, "Records that Harewood Vale has the list of doctors arriving for Feb 2027, from today. Send the pack first. If one was already recorded, its date is kept.")), /*#__PURE__*/React.createElement("div", {
      style: at(OK.x - 110, OK.y + 12, {
        fontSize: 15,
        fontWeight: 500,
        color: C.navy,
        opacity: o
      })
    }, "Cancel"), /*#__PURE__*/React.createElement("div", {
      style: at(OK.x, OK.y, btnPrimary(press(t, T_OK), {
        width: OK.w,
        padding: 0,
        opacity: o
      }))
    }, "Record as sent"));
  }
  function Toast({
    t
  }) {
    const o = ease(t, RECORDED + 0.1, 0.3) * (1 - ease(t, 41.6, 0.4));
    if (o <= 0.01) return null;
    return /*#__PURE__*/React.createElement("div", {
      style: at(SB_W + (WIN.w - SB_W) / 2 - 60, 612, {
        width: 120,
        height: 48,
        borderRadius: 4,
        background: C.ink,
        color: '#fff',
        fontSize: 15,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: o
      })
    }, "Saved");
  }
  function Menu({
    t
  }) {
    const o = ease(t, T_EXPORT + 0.15, 0.25) * (1 - ease(t, 53.2, 0.3));
    if (o <= 0.01) return null;
    const hover = t >= 50.4 ? 0 : -1;
    return /*#__PURE__*/React.createElement("div", {
      style: at(EXPORT.x, EXPORT.y + EXPORT.h + 6, card({
        width: 330,
        padding: '6px 0',
        opacity: o
      }))
    }, MENU.map((m, i) => /*#__PURE__*/React.createElement("div", {
      key: m,
      style: {
        height: 40,
        padding: '0 16px',
        display: 'flex',
        alignItems: 'center',
        fontSize: 15,
        color: C.ink,
        background: i === hover ? C.hover : 'transparent',
        whiteSpace: 'nowrap'
      }
    }, m)));
  }
  function NoticesScreen({
    t
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        background: C.ground
      }
    }, /*#__PURE__*/React.createElement(Sidebar, {
      active: "Reports"
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        transform: `translateY(${-scrollAt(t)}px)`
      }
    }, /*#__PURE__*/React.createElement(Header, {
      t: t
    }), /*#__PURE__*/React.createElement(DueNow, {
      t: t
    }), /*#__PURE__*/React.createElement(Figures, {
      t: t
    }), /*#__PURE__*/React.createElement(TrustTable, {
      t: t
    })), /*#__PURE__*/React.createElement(ReportList, null), /*#__PURE__*/React.createElement(TopBar, {
      title: "Reports",
      right: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("span", {
        style: btnOutline(false, {
          height: 44,
          padding: '0 12px'
        })
      }, /*#__PURE__*/React.createElement(Icon, {
        name: "doc",
        size: 17,
        color: C.navy
      }), "Annual report"), /*#__PURE__*/React.createElement("span", {
        style: btnOutline(false, {
          height: 44,
          padding: '0 12px'
        })
      }, /*#__PURE__*/React.createElement(Icon, {
        name: "mail",
        size: 17,
        color: C.navy
      }), "Send to College Tutors"), /*#__PURE__*/React.createElement(PeriodSwitcher, {
        label: "Feb 2027"
      }))
    }), /*#__PURE__*/React.createElement(Toast, {
      t: t
    }), /*#__PURE__*/React.createElement(Dialog, {
      t: t
    }), /*#__PURE__*/React.createElement(Menu, {
      t: t
    }));
  }
  function Film({
    showCaptions
  }) {
    const t = useTime();
    return /*#__PURE__*/React.createElement(FilmRoot, {
      t: t
    }, /*#__PURE__*/React.createElement(Camera, {
      t: t,
      cam: CAM
    }, /*#__PURE__*/React.createElement(AppWindow, null, /*#__PURE__*/React.createElement(NoticesScreen, {
      t: t
    })), /*#__PURE__*/React.createElement(Cursor, {
      t: t,
      path: CURSOR,
      clicks: CLICKS
    })), /*#__PURE__*/React.createElement(Deadlines, {
      t: t
    }), /*#__PURE__*/React.createElement(Captions, {
      t: t,
      list: CAPTIONS,
      show: showCaptions
    }), /*#__PURE__*/React.createElement(TitleCard, {
      t: t,
      heading: "Code of Practice notices",
      kicker: "Product tour \xB7 10 of 11"
    }), /*#__PURE__*/React.createElement(EndCard, {
      t: t,
      inAt: 54
    }));
  }
  function AdeptNoticesVideo(props) {
    const showCaptions = !(props.showCaptions === false || props.showCaptions === 'false');
    return /*#__PURE__*/React.createElement(Stage, {
      width: 1920,
      height: 1080,
      duration: 60,
      background: C.backdrop,
      persistKey: "adeptch10"
    }, /*#__PURE__*/React.createElement(Film, {
      showCaptions: showCaptions
    }));
  }
  window.AdeptNoticesVideo = AdeptNoticesVideo;
})();
