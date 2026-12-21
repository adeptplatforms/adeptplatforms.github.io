// Compiled from chapter11-trust.jsx by scripts/site/site_compile_videos.js - edit the .jsx, not this.
// Adept walkthrough — Chapter 11: "The college tutor's view" (60s)
// Redrawn 21 Dec 2026 from the college tutor's own pages: Home with its to-do
// list, Rotation changes, the modules and special interest areas a trust
// offers, a trainee's page, and the induction handbook, published.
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
    SectionTitle,
    QuietRow,
    Figure,
    Avatar,
    Tick,
    FilterChip,
    PeriodSwitcher,
    trustColour,
    card,
    btnPrimary,
    btnOutline
  } = window.AdeptKit;

  // ── Layout (window coordinates; film = window + WIN.x / WIN.y) ──────────────
  const CX = SB_W + PAD; // content left (272)
  const CW = WIN.w - SB_W - 2 * PAD; // content width (1404)
  const TOP = TB_H + 32; // first line of a page (96)
  const EW = 720; // the editors' width
  const TRUST_NAME = 'Ellerbeck Royal Infirmary';
  const NEXT = 'Feb 2027';
  const film = (x, y) => ({
    x: WIN.x + x,
    y: WIN.y + y
  });

  // The tutor's menu (the sidebar is the kit's).
  const NAV = [['home', 'Home'], ['people', 'Trainees'], ['clipboard', 'Progress'], ['swap', 'Rotation changes'], ['book', 'Modules'], ['cap', 'Teaching'], ['book', 'Induction handbook'], ['help', 'Help & support']];
  const USER = {
    initials: 'SL',
    name: 'Dr S. Lindqvist',
    role: 'College Tutor',
    region: TRUST_NAME
  };
  const NAV_Y = i => 24 + 30 + 24 + i * 48 + 21; // the centre of item i
  const navAt = label => film(SB_W / 2, NAV_Y(NAV.findIndex(([, l]) => l === label)));

  // Which page is showing, and when (cross-faded over 0.4 s).
  const SECTIONS = [['Home', 0], ['Rotation changes', 15.0], ['Modules', 24.4], ['Trainees', 36.2], ['Trainee', 38.2], ['Induction handbook', 44.6]];
  const sectionAt = t => SECTIONS.reduce((s, [n, a]) => t >= a ? n : s, 'Home');
  const sectionO = (t, name) => {
    const i = SECTIONS.findIndex(([n]) => n === name);
    const a = SECTIONS[i][1],
      b = i + 1 < SECTIONS.length ? SECTIONS[i + 1][1] : 999;
    const inn = i === 0 ? 1 : Easing.easeOutCubic(clamp((t - a) / 0.4, 0, 1));
    const out = 1 - Easing.easeInCubic(clamp((t - b + 0.2) / 0.2, 0, 1));
    return Math.min(inn, out);
  };

  // Click targets.
  const TODO_Y = TOP + 116; // first to-do row
  const TODO1 = film(CX + 360, TODO_Y + 28);
  const PUBLISH = {
    x: CX + EW - 116,
    y: TOP + 92,
    w: 116,
    h: 44
  };
  const PUBLISH_F = film(PUBLISH.x + PUBLISH.w / 2, PUBLISH.y + PUBLISH.h / 2);
  const T_EDIT_MOD = 26.0,
    T_DONE = 30.0,
    T_EDIT_SIA = 31.2,
    SIA_TICK_AT = 33.2,
    T_OPEN = 37.8;
  const CAPTIONS = [[6.6, 13.2, "A tutor sees their trust's trainees and what needs doing."], [15.6, 22.8, 'Arrivals and leavers show once the director finalises the rotation.'], [24.9, 30.4, 'You choose which modules your trust offers at each stage.'], [31.0, 35.8, 'You do the same for special interest areas.'], [38.6, 43.6, "Each trainee's page shows their placement, modules and exams."], [45.2, 52.0, 'Trainees can read the induction handbook once you publish it.']];

  // ── Data (fictional) ─────────────────────────────────────────────────────────
  const TODOS = [['5 trainees arriving and 4 leaving in Feb 2027'], ['Induction handbook not published yet'], ['2 trainees have no modules chosen for this placement'], ['Work schedules for Feb 2027 due by 9 Dec 2026', true], ['Rotas for Feb 2027 due by 23 Dec 2026', true]];
  // Rows as the app's _personList draws them: grade · email.
  const ARRIVING = [['Jonah Bekele', 'ST5 · j.bekele@nhs.example'], ['Priya Raman', 'CT2 · p.raman@nhs.example'], ['Tomasz Nowicki', 'ST4 · t.nowicki@nhs.example'], ['Grace Adeyemi', 'ST6 · g.adeyemi@nhs.example'], ['Leo Hartmann', 'CT1 · l.hartmann@nhs.example']];
  const LEAVING = [['Amara Okafor', 'ST7 · a.okafor@nhs.example'], ['Felix Ward', 'CT3 · f.ward@nhs.example'], ['Maya Choudhury', 'ST5 · m.choudhury@nhs.example'], ['Ruth Ellison', 'ST4 · r.ellison@nhs.example']];
  const MODULES = ['General anaesthesia', 'Obstetrics CCC', 'Paediatrics CCC', 'Pain', 'Perioperative medicine', 'Regional', 'Sedation', 'Transfer', 'Trauma and resuscitation'];
  // Ticked per stage (1 is core).
  const OFFERED = {
    'General anaesthesia': [1, 1, 0],
    'Obstetrics CCC': [0, 1, 1],
    'Paediatrics CCC': [0, 1, 0],
    Pain: [1, 1, 1],
    'Perioperative medicine': [0, 1, 1],
    Regional: [1, 1, 1],
    Sedation: [1, 0, 0],
    Transfer: [1, 1, 0],
    'Trauma and resuscitation': [0, 1, 1]
  };
  const SIAS = ['Cardiac', 'Difficult airway', 'ENT/Head & neck', 'Education', 'Intensive care medicine', 'Major trauma', 'Management & leadership', 'Neuro', 'Obstetric', 'Ophthalmic', 'Paediatric', 'Pain medicine', 'Perioperative medicine', 'Pre-hospital & retrieval', 'Regional', 'Research/Academic', 'Thoracic', 'Vascular'];
  const SIA_ON = new Set(['Cardiac', 'Education', 'Major trauma', 'Obstetric', 'Pain medicine', 'Perioperative medicine']);
  const SIA_TICK = 'Regional';
  const TRAINEE = 'Hannah Okonjo';
  const DETAILS = [['Email', 'h.okonjo@nhs.example'], ['Placement', TRUST_NAME], ['Dates', '5 Aug 2026 to 2 Feb 2027'], ['Grid note', 'No note'], ['Training programme', 'Anaesthetics'], ['Working pattern this rotation', '80%'], ['CCT date', '6 Feb 2029'], ['Modules', 'Obstetrics CCC, Regional'], ['Special interest areas', 'Regional, Pain medicine'], ['GMC number', '0000000']];
  const BOXES = [['Feb 2026', 'Harewood Vale'], ['Aug 2026', TRUST_NAME], ['Feb 2027', TRUST_NAME]];
  const EXAMS = [['FRCA Final Written', 'Passed 10 Sep 2024'], ['FRCA Final Viva', 'Passed 11 Dec 2024']];
  const MILESTONES = [['Stage 1 Certificate', 'Achieved 30 Jul 2022'], ['Stage 2 Certificate', 'Achieved 18 Jul 2025'], ['Stage 3 Certificate', 'Not yet achieved']];
  const HERE = [['Ada Whitlock', 'CT1 · a.whitlock@nhs.example'], ['Amara Okafor', 'ST7 · a.okafor@nhs.example', 'Completing training'], ['Daniel Frost', 'CT2 · d.frost@nhs.example'], ['Felix Ward', 'CT3 · f.ward@nhs.example', 'Leaving 3 Feb 2027 for Skelton Bridge'], [TRAINEE, 'ST6 · h.okonjo@nhs.example', 'LTFT (80%)'], ['Maya Choudhury', 'ST5 · m.choudhury@nhs.example', 'Leaving 3 Feb 2027 for Caldermere General']];
  const SECTIONS_HB = [['people', 'Who to call', 'Key contacts'], ['tasks', 'Before your first day', 'Checklist'], ['doc', 'Your first day', 'Text'], ['upload', 'Department guidelines', 'Attachments']];
  const at = (x, y, extra) => ({
    position: 'absolute',
    left: x,
    top: y,
    ...extra
  });

  // ── Home ─────────────────────────────────────────────────────────────────────
  function Home({
    t
  }) {
    const hl = t >= 12.6 && t < 15 ? Easing.easeOutCubic(clamp((t - 12.6) / 0.4, 0, 1)) : 0;
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: at(CX, TOP, {
        display: 'flex',
        gap: 48
      })
    }, /*#__PURE__*/React.createElement(Figure, {
      value: "18",
      caption: "trainees here this rotation"
    }), /*#__PURE__*/React.createElement(Figure, {
      value: "5",
      caption: `arriving in ${NEXT}`
    }), /*#__PURE__*/React.createElement(Figure, {
      value: "4",
      caption: "leaving"
    })), /*#__PURE__*/React.createElement("div", {
      style: at(CX, TODO_Y - 36, {
        width: CW
      })
    }, /*#__PURE__*/React.createElement(SectionTitle, {
      text: "To do"
    })), /*#__PURE__*/React.createElement("div", {
      style: at(CX, TODO_Y, {
        width: CW,
        borderTop: `1px solid ${C.line}`
      })
    }, TODOS.map(([text, record], i) => /*#__PURE__*/React.createElement(QuietRow, {
      key: text,
      height: 56,
      hl: i === 0 ? hl : 0,
      lead: /*#__PURE__*/React.createElement(Icon, {
        name: "alert",
        size: 20,
        color: C.warning
      }),
      title: text,
      trail: record ? /*#__PURE__*/React.createElement("span", {
        style: btnOutline(false, {
          height: 36,
          padding: '0 12px'
        })
      }, "Record date") : null,
      chevron: !record
    }))));
  }

  // ── Rotation changes ─────────────────────────────────────────────────────────
  function PersonList({
    t,
    rows,
    from
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        borderTop: `1px solid ${C.line}`
      }
    }, rows.map(([name, sub], i) => {
      const e = Easing.easeOutCubic(clamp((t - from - i * 0.15) / 0.45, 0, 1));
      return /*#__PURE__*/React.createElement("div", {
        key: name,
        style: {
          opacity: e,
          transform: `translateY(${(1 - e) * 8}px)`
        }
      }, /*#__PURE__*/React.createElement(QuietRow, {
        height: 60,
        lead: /*#__PURE__*/React.createElement(Avatar, {
          name: name,
          size: 34
        }),
        title: name,
        sub: sub,
        chevron: true
      }));
    }));
  }
  function RotationChanges({
    t
  }) {
    const msg = text => /*#__PURE__*/React.createElement("span", {
      style: btnOutline(false, {
        height: 36,
        padding: '0 12px'
      })
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "mail",
      size: 16,
      color: C.navy
    }), text);
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: at(CX, TOP - 6, {
        fontSize: 14.5,
        color: C.inkSoft
      })
    }, "Arriving and leaving in ", NEXT, "."), /*#__PURE__*/React.createElement("div", {
      style: at(CX, TOP + 24, {
        width: CW
      })
    }, /*#__PURE__*/React.createElement(SectionTitle, {
      text: `Arriving (${ARRIVING.length})`,
      right: msg('Message arrivals')
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        height: 8
      }
    }), /*#__PURE__*/React.createElement(PersonList, {
      t: t,
      rows: ARRIVING,
      from: 14.8
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        height: 24
      }
    }), /*#__PURE__*/React.createElement(SectionTitle, {
      text: `Leaving (${LEAVING.length})`,
      right: msg('Message leavers')
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        height: 8
      }
    }), /*#__PURE__*/React.createElement(PersonList, {
      t: t,
      rows: LEAVING,
      from: 14.8
    })));
  }

  // ── Modules ──────────────────────────────────────────────────────────────────
  const EDIT_BTNS = [['Edit modules offered', 196], ['Edit SIAs offered', 166], ['Edit other modules', 180]];
  const btnX = i => CX + EDIT_BTNS.slice(0, i).reduce((x, b) => x + b[1] + 8, 0);
  const btnF = i => film(btnX(i) + EDIT_BTNS[i][1] / 2, TOP + 22);
  const MOD_H = 188 + MODULES.length * 42 + 92,
    SIA_H = 88 + 6 * 54 + 12;
  const DONE_MOD = film(CX + EW - 40, TOP + MOD_H + 12 + 22);
  const siaPos = i => ({
    x: 24 + i % 3 * 226,
    y: 88 + Math.floor(i / 3) * 54
  });
  const REGIONAL_P = siaPos(SIAS.indexOf(SIA_TICK));
  const REGIONAL_F = film(CX + REGIONAL_P.x + 22, TOP + REGIONAL_P.y + 22);
  const DOING = [['General anaesthesia', ['Daniel Frost · CT2', 'Ada Whitlock · CT1']], ['Obstetrics CCC', ['Hannah Okonjo · ST6']], ['Pain', ['Felix Ward · CT3']], ['Regional', ['Hannah Okonjo · ST6']]];
  const pressed = (t, a) => t >= a - 0.12 && t < a + 0.2;
  const editorTitle = (title, sub) => /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: at(24, 18, {
      fontSize: 17,
      fontWeight: 600,
      color: C.ink
    })
  }, title), /*#__PURE__*/React.createElement("div", {
    style: at(24, 44, {
      fontSize: 14.5,
      color: C.inkSoft
    })
  }, sub));
  const doneBtn = (y, p) => /*#__PURE__*/React.createElement("div", {
    style: at(CX + EW - 80, y, btnOutline(p, {
      width: 80,
      padding: 0
    }))
  }, "Done");
  function ModuleList({
    t,
    y
  }) {
    let cy = y + 116;
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: at(CX, y, {
        display: 'flex',
        gap: 8
      })
    }, /*#__PURE__*/React.createElement(FilterChip, {
      text: "By module",
      on: true
    }), /*#__PURE__*/React.createElement(FilterChip, {
      text: "By trainee"
    }), /*#__PURE__*/React.createElement(FilterChip, {
      text: "No modules chosen (2)"
    })), /*#__PURE__*/React.createElement("div", {
      style: at(CX, y + 52, {
        width: 420,
        height: 44,
        border: `1px solid ${C.field}`,
        borderRadius: 4,
        background: '#fff',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '0 12px',
        fontSize: 15,
        color: C.inkSoft
      })
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "search",
      size: 18,
      color: C.inkSoft
    }), "Search trainees by name, email or grade"), DOING.map(([m, who]) => {
      const h = 86 + who.length * 26,
        top = cy;
      cy += h + 12;
      return /*#__PURE__*/React.createElement("div", {
        key: m,
        style: at(CX, top, card({
          width: CW,
          height: h
        }))
      }, /*#__PURE__*/React.createElement("div", {
        style: at(16, 16, {
          fontSize: 15.5,
          fontWeight: 600,
          color: C.ink
        })
      }, m), /*#__PURE__*/React.createElement("div", {
        style: at(16, 42, {
          fontSize: 14,
          color: C.inkSoft
        })
      }, who.length, " doing this module"), who.map((w, i) => /*#__PURE__*/React.createElement("div", {
        key: w,
        style: at(16, 72 + i * 26, {
          fontSize: 14.5,
          color: C.ink
        })
      }, w)), /*#__PURE__*/React.createElement("div", {
        style: at(CW - 84, 16, {
          display: 'flex',
          gap: 8,
          alignItems: 'center',
          fontSize: 14.5,
          color: C.navy,
          fontWeight: 500
        })
      }, /*#__PURE__*/React.createElement(Icon, {
        name: "edit",
        size: 16,
        color: C.navy
      }), "Edit"));
    }));
  }
  function Modules({
    t
  }) {
    const mods = t >= T_EDIT_MOD + 0.2 && t < T_DONE + 0.2;
    const sias = t >= T_EDIT_SIA + 0.2;
    if (mods) {
      return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
        style: at(CX, TOP, card({
          width: EW,
          height: MOD_H
        }))
      }, editorTitle('Curriculum modules by stage', 'What trainees placed here can choose, and how many each may take.'), /*#__PURE__*/React.createElement("div", {
        style: at(24, 78, {
          width: EW - 48,
          fontSize: 14,
          color: C.inkSoft,
          lineHeight: 1.45
        })
      }, "Tick the modules this trust offers. If nothing is ticked, core trainees are offered none and higher trainees are offered all of them."), /*#__PURE__*/React.createElement("div", {
        style: at(24, 136, {
          width: EW - 48,
          height: 40,
          display: 'flex',
          alignItems: 'center',
          borderBottom: `1px solid ${C.line}`,
          fontSize: 14,
          color: C.inkSoft
        })
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          flex: 1
        }
      }, "Module"), [1, 2, 3].map(n => /*#__PURE__*/React.createElement("span", {
        key: n,
        style: {
          width: 72,
          textAlign: 'center'
        }
      }, "Stage ", n))), MODULES.map((m, i) => /*#__PURE__*/React.createElement("div", {
        key: m,
        style: at(24, 180 + i * 42, {
          width: EW - 48,
          height: 42,
          display: 'flex',
          alignItems: 'center'
        })
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          flex: 1,
          fontSize: 15,
          color: C.ink
        }
      }, m), OFFERED[m].map((on, n) => /*#__PURE__*/React.createElement("div", {
        key: n,
        style: {
          width: 72,
          display: 'flex',
          justifyContent: 'center'
        }
      }, /*#__PURE__*/React.createElement(Tick, {
        on: on === 1
      }))))), /*#__PURE__*/React.createElement("div", {
        style: at(24, MOD_H - 74, {
          width: EW - 48,
          display: 'flex',
          alignItems: 'center',
          gap: 12
        })
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          flex: 1,
          lineHeight: 1.4
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 15,
          fontWeight: 600,
          color: C.ink
        }
      }, "Modules per trainee"), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 14,
          color: C.inkSoft
        }
      }, "A trainee may choose up to 3 of the modules above.")), /*#__PURE__*/React.createElement("span", {
        style: btnOutline(false, {
          padding: '0 12px'
        })
      }, "Fewer"), /*#__PURE__*/React.createElement("span", {
        style: {
          fontSize: 16,
          fontWeight: 600,
          color: C.ink
        }
      }, "3"), /*#__PURE__*/React.createElement("span", {
        style: btnOutline(false, {
          padding: '0 12px'
        })
      }, "More"))), doneBtn(TOP + MOD_H + 12, pressed(t, T_DONE)), /*#__PURE__*/React.createElement(ModuleList, {
        t: t,
        y: TOP + MOD_H + 72
      }));
    }
    if (sias) {
      return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
        style: at(CX, TOP, card({
          width: EW,
          height: SIA_H
        }))
      }, editorTitle('Special interest areas', 'Areas this trust can deliver for stage 3 trainees.'), SIAS.map((a, i) => {
        const p = siaPos(i),
          on = SIA_ON.has(a) || a === SIA_TICK && t >= SIA_TICK_AT;
        return /*#__PURE__*/React.createElement("div", {
          key: a,
          style: at(p.x, p.y, {
            width: 218,
            height: 44,
            border: `1px solid ${on ? C.navy : C.field}`,
            borderRadius: 4,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            padding: '0 12px',
            background: '#fff',
            fontSize: 14.5,
            color: C.ink,
            whiteSpace: 'nowrap'
          })
        }, /*#__PURE__*/React.createElement(Tick, {
          on: on
        }), a);
      })), doneBtn(TOP + SIA_H + 12), /*#__PURE__*/React.createElement(ModuleList, {
        t: t,
        y: TOP + SIA_H + 72
      }));
    }
    return /*#__PURE__*/React.createElement(React.Fragment, null, EDIT_BTNS.map(([l, w], i) => /*#__PURE__*/React.createElement("div", {
      key: l,
      style: at(btnX(i), TOP, btnOutline(pressed(t, i === 0 ? T_EDIT_MOD : i === 1 ? T_EDIT_SIA : 99), {
        width: w,
        padding: 0
      }))
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "edit",
      size: 16,
      color: C.navy
    }), l)), /*#__PURE__*/React.createElement(ModuleList, {
      t: t,
      y: TOP + 60
    }));
  }

  // ── The trainees, and one of them ────────────────────────────────────────────
  const LIST_Y = TOP + 206,
    LIST_ROW = 87;
  const HANNAH_F = film(CX + 300, LIST_Y + 4 * LIST_ROW + 43);
  function TraineeList({
    t
  }) {
    const chips = (y, l, xs) => /*#__PURE__*/React.createElement("div", {
      style: at(CX, y, {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        fontSize: 14.5,
        color: C.inkSoft
      })
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 58
      }
    }, l), xs.map(x => /*#__PURE__*/React.createElement(FilterChip, {
      key: x,
      text: x
    })));
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: at(CX, TOP - 8, {
        width: CW
      })
    }, /*#__PURE__*/React.createElement(SectionTitle, {
      text: `18 trainees at ${TRUST_NAME}`
    })), chips(TOP + 26, 'Level', ['Core', 'Higher']), chips(TOP + 68, 'Type', ['Core anaes', 'ACCS anaes']), chips(TOP + 110, 'Pattern', ['Full time', 'LTFT']), /*#__PURE__*/React.createElement("div", {
      style: at(CX, TOP + 156, btnOutline(false, {
        height: 34,
        padding: '0 12px'
      }))
    }, "Select all shown"), HERE.map(([n, sub, tg], i) => /*#__PURE__*/React.createElement("div", {
      key: n,
      style: at(CX, LIST_Y + i * LIST_ROW, {
        width: CW,
        height: LIST_ROW,
        borderTop: `1px solid ${C.line}`,
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '0 14px',
        background: n === TRAINEE && t > T_OPEN - 0.4 ? C.hover : 'transparent'
      })
    }, /*#__PURE__*/React.createElement(Tick, null), /*#__PURE__*/React.createElement(Avatar, {
      name: n,
      size: 36
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        lineHeight: 1.4
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15,
        fontWeight: 600,
        color: C.ink
      }
    }, n), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        color: C.inkSoft
      }
    }, sub), tg && /*#__PURE__*/React.createElement(Pill, {
      text: tg,
      size: 13.5,
      tone: tg.startsWith('LTFT') ? 'teal' : 'neutral'
    })), /*#__PURE__*/React.createElement(Icon, {
      name: "next",
      size: 16,
      color: C.inkSoft
    }))));
  }
  const LW = 540,
    RX = CX + LW + 24,
    RW = CW - LW - 24;
  function Trainee({
    t
  }) {
    const glow = (a, b) => Easing.easeOutCubic(clamp((t - a) / 0.4, 0, 1)) * (1 - clamp((t - b) / 0.4, 0, 1));
    const cell = ([l, v]) => {
      const done = !v.startsWith('Not');
      return /*#__PURE__*/React.createElement("div", {
        key: l,
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          height: 62
        }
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
          lineHeight: 1.35
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 14.5,
          color: C.ink
        }
      }, l), /*#__PURE__*/React.createElement("div", {
        style: {
          fontSize: 13.5,
          color: C.inkSoft
        }
      }, v)));
    };
    const col = (title, xs, x) => /*#__PURE__*/React.createElement("div", {
      style: at(x, 82)
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15,
        fontWeight: 600,
        color: C.ink
      }
    }, title), xs.map(cell));
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: at(CX, TOP - 6, {
        display: 'flex',
        alignItems: 'center',
        gap: 14
      })
    }, /*#__PURE__*/React.createElement(Avatar, {
      name: TRAINEE,
      size: 56
    }), /*#__PURE__*/React.createElement(Pill, {
      text: "ST6"
    }), /*#__PURE__*/React.createElement(Pill, {
      text: "LTFT (80%)",
      tone: "teal"
    })), /*#__PURE__*/React.createElement("div", {
      style: at(CX, TOP + 74, card({
        width: LW,
        height: 76 + DETAILS.length * 54
      }))
    }, /*#__PURE__*/React.createElement("div", {
      style: at(24, 24, {
        fontSize: 17,
        fontWeight: 600,
        color: C.ink
      })
    }, "Trainee details"), DETAILS.map(([k, v], i) => /*#__PURE__*/React.createElement("div", {
      key: k,
      style: at(16, 68 + i * 54, {
        width: LW - 32,
        height: 54,
        padding: '0 8px',
        borderTop: `1px solid ${C.line}`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: /^(Modules|Special)/.test(k) ? `rgba(30,58,95,${0.06 * glow(40.6, 42)})` : 'transparent'
      })
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 14.5,
        color: C.inkSoft
      }
    }, k), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 15,
        color: v === 'No note' ? C.inkSoft : C.ink
      }
    }, v)))), /*#__PURE__*/React.createElement("div", {
      style: at(RX, TOP + 74, card({
        width: RW,
        height: 196
      }))
    }, /*#__PURE__*/React.createElement("div", {
      style: at(24, 24, {
        fontSize: 17,
        fontWeight: 600,
        color: C.ink
      })
    }, "Placements"), /*#__PURE__*/React.createElement("div", {
      style: at(24, 68, {
        width: RW - 48,
        borderTop: `1px solid ${C.line}`
      })
    }), BOXES.map(([p, n], i) => /*#__PURE__*/React.createElement("div", {
      key: p,
      style: at(24 + i * ((RW - 48 + 8) / 3), 92, {
        width: (RW - 48 - 16) / 3
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        fontWeight: i === 1 ? 600 : 400,
        color: i === 1 ? C.ink : C.inkSoft,
        marginBottom: 6
      }
    }, p), /*#__PURE__*/React.createElement("div", {
      style: {
        height: 44,
        borderRadius: 3,
        background: trustColour(n),
        color: '#fff',
        fontSize: 14.5,
        fontWeight: 600,
        display: 'flex',
        alignItems: 'center',
        padding: '0 12px',
        whiteSpace: 'nowrap'
      }
    }, n)))), /*#__PURE__*/React.createElement("div", {
      style: at(RX, TOP + 294, card({
        width: RW,
        height: 320,
        background: `linear-gradient(rgba(30,58,95,${0.04 * glow(42, 43.4)}), rgba(30,58,95,${0.04 * glow(42, 43.4)})), #fff`
      }))
    }, /*#__PURE__*/React.createElement("div", {
      style: at(24, 18, {
        fontSize: 17,
        fontWeight: 600,
        color: C.ink
      })
    }, "Exams and milestones"), /*#__PURE__*/React.createElement("div", {
      style: at(24, 44, {
        fontSize: 14,
        color: C.inkSoft
      })
    }, "4 of 5 achieved"), /*#__PURE__*/React.createElement("div", {
      style: at(RW - 24 - 84, 18, btnOutline(false, {
        width: 84,
        padding: 0
      }))
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "edit",
      size: 16,
      color: C.navy
    }), "Edit"), col('Exams', EXAMS, 24), col('Milestones', MILESTONES, 24 + (RW - 48) / 2)));
  }

  // ── Induction handbook ───────────────────────────────────────────────────────
  const PUB_AT = 48.8;
  function Handbook({
    t
  }) {
    const published = t >= PUB_AT + 0.3;
    const toast = Easing.easeOutCubic(clamp((t - PUB_AT - 0.4) / 0.4, 0, 1)) * (1 - Easing.easeInCubic(clamp((t - 52.6) / 0.4, 0, 1)));
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: at(CX, TOP - 4, {
        fontSize: 14.5,
        color: C.inkSoft
      })
    }, "Trainees see this once you publish; it saves as a draft as you go."), /*#__PURE__*/React.createElement("div", {
      style: at(CX, TOP + 36, {
        display: 'flex',
        gap: 8
      })
    }, /*#__PURE__*/React.createElement(FilterChip, {
      text: "Edit",
      on: true
    }), /*#__PURE__*/React.createElement(FilterChip, {
      text: "Preview"
    })), /*#__PURE__*/React.createElement("div", {
      style: at(CX, TOP + 100)
    }, published ? /*#__PURE__*/React.createElement(Pill, {
      text: "Published 6 Oct 2026",
      tone: "success"
    }) : /*#__PURE__*/React.createElement(Pill, {
      text: "Draft: not published yet",
      tone: "warning"
    })), /*#__PURE__*/React.createElement("div", {
      style: at(PUBLISH.x - 84, PUBLISH.y + 11, {
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        fontSize: 15,
        color: C.inkSoft
      })
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 16,
      color: C.success,
      sw: 2
    }), "Saved"), /*#__PURE__*/React.createElement("div", {
      style: at(PUBLISH.x, PUBLISH.y, btnPrimary(pressed(t, PUB_AT), {
        width: PUBLISH.w,
        padding: 0
      }))
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "upload",
      size: 17,
      color: "#fff"
    }), "Publish"), SECTIONS_HB.map(([ic, title, kind], i) => /*#__PURE__*/React.createElement("div", {
      key: title,
      style: at(CX, TOP + 152 + i * 76, card({
        width: EW,
        height: 64,
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        padding: '0 16px'
      }))
    }, /*#__PURE__*/React.createElement(Icon, {
      name: ic,
      size: 20,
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
        fontSize: 14,
        color: C.inkSoft
      }
    }, kind)), /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'inline-flex',
        transform: 'rotate(180deg)',
        opacity: i === 0 ? 0.35 : 1
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "down",
      size: 18,
      color: C.inkSoft
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'inline-flex',
        opacity: i === SECTIONS_HB.length - 1 ? 0.35 : 1
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "down",
      size: 18,
      color: C.inkSoft
    })))), /*#__PURE__*/React.createElement("div", {
      style: at(CX, TOP + 152 + 4 * 76 + 4, btnOutline(false, {
        padding: '0 14px'
      }))
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "plus",
      size: 17,
      color: C.navy
    }), "Add a section", /*#__PURE__*/React.createElement(Icon, {
      name: "down",
      size: 16,
      color: C.navy
    })), /*#__PURE__*/React.createElement("div", {
      style: at(CX + (CW - 580) / 2, 628, {
        width: 580,
        height: 48,
        opacity: toast,
        background: C.ink,
        color: '#fff',
        borderRadius: 4,
        padding: '0 20px',
        fontSize: 15,
        display: 'flex',
        alignItems: 'center'
      })
    }, "Handbook published: trainees allocated to your trust can now see it."));
  }
  const TITLES = {
    Home: TRUST_NAME,
    'Rotation changes': 'Rotation changes',
    Modules: 'Modules',
    Trainees: 'Trainees',
    Trainee: TRAINEE,
    'Induction handbook': 'Induction handbook'
  };
  function TrustScreen({
    t
  }) {
    const s = sectionAt(t);
    const layer = (name, el) => {
      const o = sectionO(t, name);
      return o > 0.01 ? /*#__PURE__*/React.createElement("div", {
        key: name,
        style: {
          position: 'absolute',
          inset: 0,
          opacity: o
        }
      }, el) : null;
    };
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        background: C.ground
      }
    }, /*#__PURE__*/React.createElement(Sidebar, {
      active: s === 'Trainee' ? 'Trainees' : s,
      items: NAV,
      user: USER
    }), /*#__PURE__*/React.createElement(TopBar, {
      title: TITLES[s],
      back: s === 'Trainee',
      right: s === 'Trainees' ? /*#__PURE__*/React.createElement(PeriodSwitcher, {
        label: "Aug 2026 rotation",
        minW: 160
      }) : null
    }), layer('Home', /*#__PURE__*/React.createElement(Home, {
      t: t
    })), layer('Rotation changes', /*#__PURE__*/React.createElement(RotationChanges, {
      t: t
    })), layer('Modules', /*#__PURE__*/React.createElement(Modules, {
      t: t
    })), layer('Trainees', /*#__PURE__*/React.createElement(TraineeList, {
      t: t
    })), layer('Trainee', /*#__PURE__*/React.createElement(Trainee, {
      t: t
    })), layer('Induction handbook', /*#__PURE__*/React.createElement(Handbook, {
      t: t
    })));
  }

  // ── Camera and cursor (film coordinates) ─────────────────────────────────────
  const CLICKS = [13.4, 23.8, T_EDIT_MOD, T_DONE, T_EDIT_SIA, SIA_TICK_AT, 35.8, T_OPEN, 44.0, PUB_AT];
  const TRAINEES_NAV = navAt('Trainees'),
    MODULES_NAV = navAt('Modules'),
    HB_NAV = navAt('Induction handbook');
  const CURSOR = [{
    t: 10.6,
    x: 1300,
    y: 700,
    o: 0
  }, {
    t: 11.2,
    x: 1300,
    y: 700,
    o: 1
  }, {
    t: 13.0,
    x: TODO1.x,
    y: TODO1.y,
    o: 1
  }, {
    t: 14.0,
    x: TODO1.x,
    y: TODO1.y,
    o: 1
  }, {
    t: 14.6,
    x: TODO1.x + 40,
    y: TODO1.y + 60,
    o: 0
  }, {
    t: 21.6,
    x: 700,
    y: 700,
    o: 0
  }, {
    t: 22.0,
    x: 700,
    y: 700,
    o: 1
  }, {
    t: 23.4,
    x: MODULES_NAV.x,
    y: MODULES_NAV.y,
    o: 1
  }, {
    t: 24.2,
    x: MODULES_NAV.x,
    y: MODULES_NAV.y,
    o: 1
  }, {
    t: 25.7,
    x: btnF(0).x,
    y: btnF(0).y,
    o: 1
  }, {
    t: 26.4,
    x: btnF(0).x,
    y: btnF(0).y,
    o: 1
  }, {
    t: 29.6,
    x: DONE_MOD.x,
    y: DONE_MOD.y,
    o: 1
  }, {
    t: 30.3,
    x: DONE_MOD.x,
    y: DONE_MOD.y,
    o: 1
  }, {
    t: 30.9,
    x: btnF(1).x,
    y: btnF(1).y,
    o: 1
  }, {
    t: 31.6,
    x: btnF(1).x,
    y: btnF(1).y,
    o: 1
  }, {
    t: 32.8,
    x: REGIONAL_F.x,
    y: REGIONAL_F.y,
    o: 1
  }, {
    t: 34.2,
    x: REGIONAL_F.x,
    y: REGIONAL_F.y,
    o: 1
  }, {
    t: 35.4,
    x: TRAINEES_NAV.x,
    y: TRAINEES_NAV.y,
    o: 1
  }, {
    t: 36.2,
    x: TRAINEES_NAV.x,
    y: TRAINEES_NAV.y,
    o: 1
  }, {
    t: 37.4,
    x: HANNAH_F.x,
    y: HANNAH_F.y,
    o: 1
  }, {
    t: 38.2,
    x: HANNAH_F.x,
    y: HANNAH_F.y,
    o: 1
  }, {
    t: 38.8,
    x: HANNAH_F.x + 40,
    y: HANNAH_F.y + 40,
    o: 0
  }, {
    t: 42.6,
    x: 700,
    y: 800,
    o: 0
  }, {
    t: 43.0,
    x: 700,
    y: 800,
    o: 1
  }, {
    t: 43.8,
    x: HB_NAV.x,
    y: HB_NAV.y,
    o: 1
  }, {
    t: 44.6,
    x: HB_NAV.x,
    y: HB_NAV.y,
    o: 1
  }, {
    t: 48.4,
    x: PUBLISH_F.x,
    y: PUBLISH_F.y,
    o: 1
  }, {
    t: 49.6,
    x: PUBLISH_F.x,
    y: PUBLISH_F.y,
    o: 1
  }, {
    t: 50.2,
    x: PUBLISH_F.x + 30,
    y: PUBLISH_F.y + 50,
    o: 0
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
    t: 8.0,
    x: 1084,
    y: 440,
    z: 1.28
  }, {
    t: 14.6,
    x: 1084,
    y: 440,
    z: 1.28
  }, {
    t: 15.6,
    x: 1084,
    y: 500,
    z: 1.2
  }, {
    t: 22.2,
    x: 1084,
    y: 500,
    z: 1.2
  }, {
    t: 23.4,
    x: 960,
    y: 540,
    z: 1
  }, {
    t: 24.8,
    x: 960,
    y: 500,
    z: 1.08
  }, {
    t: 25.8,
    x: 960,
    y: 500,
    z: 1.08
  }, {
    t: 27.2,
    x: 860,
    y: 500,
    z: 1.15
  }, {
    t: 30.2,
    x: 860,
    y: 500,
    z: 1.15
  }, {
    t: 32.2,
    x: 800,
    y: 420,
    z: 1.35
  }, {
    t: 34.2,
    x: 800,
    y: 420,
    z: 1.35
  }, {
    t: 35.4,
    x: 960,
    y: 540,
    z: 1
  }, {
    t: 38.0,
    x: 960,
    y: 540,
    z: 1
  }, {
    t: 39.2,
    x: 1084,
    y: 510,
    z: 1.2
  }, {
    t: 42.8,
    x: 1084,
    y: 510,
    z: 1.2
  }, {
    t: 43.8,
    x: 960,
    y: 540,
    z: 1
  }, {
    t: 45.0,
    x: 960,
    y: 540,
    z: 1
  }, {
    t: 46.4,
    x: 860,
    y: 460,
    z: 1.3
  }, {
    t: 52.0,
    x: 860,
    y: 460,
    z: 1.3
  }, {
    t: 53.2,
    x: 960,
    y: 540,
    z: 1
  }, {
    t: 60,
    x: 960,
    y: 540,
    z: 1
  }];
  function Film({
    showCaptions
  }) {
    const t = useTime();
    return /*#__PURE__*/React.createElement(FilmRoot, {
      t: t
    }, /*#__PURE__*/React.createElement(Camera, {
      t: t,
      cam: CAM
    }, /*#__PURE__*/React.createElement(AppWindow, null, /*#__PURE__*/React.createElement(TrustScreen, {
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
      heading: "The college tutor's view",
      kicker: "Product tour \xB7 11 of 11"
    }), /*#__PURE__*/React.createElement(EndCard, {
      t: t,
      inAt: 53.4
    }));
  }
  function AdeptTrustVideo(props) {
    const showCaptions = !(props.showCaptions === false || props.showCaptions === 'false');
    return /*#__PURE__*/React.createElement(Stage, {
      width: 1920,
      height: 1080,
      duration: 60,
      background: C.backdrop,
      persistKey: "adeptch11"
    }, /*#__PURE__*/React.createElement(Film, {
      showCaptions: showCaptions
    }));
  }
  window.AdeptTrustVideo = AdeptTrustVideo;
})();
