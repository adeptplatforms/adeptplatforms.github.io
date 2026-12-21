// Compiled from chapter8-security.jsx by scripts/site/site_compile_videos.js - edit the .jsx, not this.
// Adept walkthrough — Chapter 8: "Security" (58s)
// Redrawn 21 Dec 2026 with screens the app has: Invitations, the sign-in code,
// a trainee's Change history, then the security facts from the website.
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
    Icon,
    Tile,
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
    Avatar,
    card,
    btnPrimary,
    btnOutline
  } = window.AdeptKit;

  // ── Layout (window coordinates; film = window + WIN.x / WIN.y) ──────────────
  const CX = SB_W + PAD,
    CW = WIN.w - SB_W - 2 * PAD,
    GAP = 24,
    COL = (CW - GAP) / 2;
  const RX = CX + COL + GAP;
  const at = (x, y, extra) => ({
    position: 'absolute',
    left: x,
    top: y,
    ...extra
  });
  const tip = (x, y) => ({
    x: WIN.x + x - 4,
    y: WIN.y + y - 3
  });
  const SI = {
    x: (WIN.w - 440) / 2,
    y: 190,
    w: 440,
    h: 400
  }; // the sign-in card
  const HIST_Y = 88 + 62; // the Change history row
  const T = {
    signIn: 21.8,
    verify: 27.4,
    history: 30.0,
    load: 32.4,
    facts: 38.8
  };
  const T_VERIFY = tip(SI.x + SI.w / 2, SI.y + 282);
  const T_LOAD = tip(CX + CW - 24 - 58, HIST_Y + 26);
  const CAPTIONS = [[6.6, 12.8, 'You can only join Adept if you are invited.'], [14.2, 20.6, 'Programme directors invite their own trainees and tutors.'], [22.6, 29.0, 'Every account needs a second step to sign in.'], [31.0, 37.6, 'You can see who changed a trainee\'s record, and when.'], [39.6, 44.6, 'Training records are held in the EU and files in London.'], [45.6, 49.8, 'Backups go back to any point in the last 7 days.']];
  const CAM = [{
    t: 0.0,
    x: 960,
    y: 540,
    z: 1
  }, {
    t: 12.4,
    x: 960,
    y: 520,
    z: 1.05
  }, {
    t: 14.2,
    x: 1084,
    y: 460,
    z: 1.28
  }, {
    t: 21.0,
    x: 1084,
    y: 464,
    z: 1.28
  }, {
    t: 22.6,
    x: 960,
    y: 480,
    z: 1.4
  }, {
    t: 29.4,
    x: 960,
    y: 484,
    z: 1.4
  }, {
    t: 30.8,
    x: 1084,
    y: 450,
    z: 1.28
  }, {
    t: 38.0,
    x: 1084,
    y: 454,
    z: 1.28
  }, {
    t: 39.4,
    x: 960,
    y: 540,
    z: 1
  }, {
    t: 58,
    x: 960,
    y: 540,
    z: 1
  }];
  const CLICKS = [T.verify, T.load];
  const CURSOR = [{
    t: 25.6,
    x: 1240,
    y: 700,
    o: 0
  }, {
    t: 26.0,
    x: 1240,
    y: 700,
    o: 1
  }, {
    t: 27.0,
    ...T_VERIFY,
    o: 1
  }, {
    t: 28.2,
    ...T_VERIFY,
    o: 1
  }, {
    t: 28.8,
    x: T_VERIFY.x + 30,
    y: T_VERIFY.y + 50,
    o: 0
  }, {
    t: 30.8,
    x: 1200,
    y: 560,
    o: 0
  }, {
    t: 31.2,
    x: 1200,
    y: 560,
    o: 1
  }, {
    t: 32.1,
    ...T_LOAD,
    o: 1
  }, {
    t: 33.2,
    ...T_LOAD,
    o: 1
  }, {
    t: 34.0,
    x: T_LOAD.x + 20,
    y: T_LOAD.y + 320,
    o: 0
  }];
  const ease = (t, a, d = 0.45) => Easing.easeOutCubic(clamp((t - a) / d, 0, 1));
  const pressed = (t, c) => t >= c - 0.12 && t < c + 0.2;

  // ── Invitations ──────────────────────────────────────────────────────────────
  const PENDING = [['Farah Fenwick', 'farah.fenwick@nhs.example'], ['Ravi Singh', 'ravi.singh@nhs.example']];
  const ACCEPTED = [['Harleen Kaur', 'harleen.kaur@nhs.example'], ['Jonah Bekele', 'jonah.bekele@nhs.example'], ['Dr S. Lindqvist', 's.lindqvist@nhs.example'], ['Dr P. Naylor', 'p.naylor@nhs.example']];
  function Field({
    x = 0,
    y,
    w = COL - 48,
    label,
    text,
    icon
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: at(24 + x, y, {
        width: w
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14.5,
        color: C.inkSoft,
        height: 24
      }
    }, label), /*#__PURE__*/React.createElement("div", {
      style: {
        height: 44,
        border: `1px solid ${C.field}`,
        borderRadius: 4,
        display: 'flex',
        alignItems: 'center',
        padding: '0 14px',
        fontSize: 15.5,
        color: C.ink
      }
    }, text, icon && /*#__PURE__*/React.createElement("span", {
      style: {
        marginLeft: 'auto'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: icon,
      size: 16,
      color: C.ink
    }))));
  }
  function PersonRow({
    n,
    mail,
    y,
    joined
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: at(24, y, {
        width: COL - 48,
        height: 60,
        border: `1px solid ${C.line}`,
        borderRadius: 4,
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '0 14px'
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        lineHeight: 1.35
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15.5,
        color: C.ink
      }
    }, n), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        color: C.inkSoft
      }
    }, mail)), /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 6,
        fontSize: 14.5,
        color: C.inkSoft,
        marginRight: joined ? 0 : 8
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 14,
      color: C.success,
      sw: 2.2
    }), joined ? 'Accepted' : 'Delivered'), !joined && ['Resend', 'Delete'].map(l => /*#__PURE__*/React.createElement("span", {
      key: l,
      style: btnOutline(false, {
        height: 32,
        fontSize: 14.5,
        padding: '0 12px'
      })
    }, l)));
  }
  function InvitationsScreen() {
    const half = (COL - 48 - 16) / 2;
    const title = (text, y = 20) => /*#__PURE__*/React.createElement("div", {
      style: at(24, y, {
        fontSize: 17,
        fontWeight: 600,
        color: C.ink
      })
    }, text);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        background: C.ground
      }
    }, /*#__PURE__*/React.createElement(Sidebar, {
      active: "Invitations"
    }), /*#__PURE__*/React.createElement(TopBar, {
      title: "Invitations"
    }), /*#__PURE__*/React.createElement("div", {
      style: at(CX, 88, card({
        width: COL,
        height: 738
      }))
    }, title('Issue invitation'), /*#__PURE__*/React.createElement("div", {
      style: at(24, 54, {
        fontSize: 14.5,
        color: C.inkSoft
      })
    }, "Invite type"), /*#__PURE__*/React.createElement("div", {
      style: at(24, 78, {
        display: 'flex',
        gap: 8
      })
    }, ['Trainee', 'College Tutor', 'TPD', 'Programme coordinator'].map((c, i) => /*#__PURE__*/React.createElement(FilterChip, {
      key: c,
      text: c,
      on: i === 0
    }))), /*#__PURE__*/React.createElement(Field, {
      y: 128,
      w: half,
      label: "Name"
    }), /*#__PURE__*/React.createElement(Field, {
      x: half + 16,
      y: 128,
      w: half,
      label: "Email address"
    }), /*#__PURE__*/React.createElement(Field, {
      y: 206,
      label: "Trainee type",
      text: "New starter",
      icon: "down"
    }), /*#__PURE__*/React.createElement(Field, {
      y: 284,
      label: "Specialty",
      text: "Anaesthetics",
      icon: "down"
    }), /*#__PURE__*/React.createElement(Field, {
      y: 362,
      label: "Additional specialty",
      text: "Not applicable",
      icon: "down"
    }), /*#__PURE__*/React.createElement(Field, {
      y: 440,
      label: "Grade",
      text: "ST4",
      icon: "down"
    }), /*#__PURE__*/React.createElement(Field, {
      y: 518,
      label: "Start date",
      text: "5 Aug 2026",
      icon: "calendar"
    }), /*#__PURE__*/React.createElement("div", {
      style: at(24, 614, btnPrimary(false, {
        width: COL - 48
      }))
    }, "Issue invitation"), /*#__PURE__*/React.createElement("div", {
      style: at(24, 670, btnOutline(false, {
        width: COL - 48
      }))
    }, "Add without inviting")), /*#__PURE__*/React.createElement("div", {
      style: at(RX, 88, card({
        width: COL,
        height: 530
      }))
    }, title('Pending'), PENDING.map(([n, m], i) => /*#__PURE__*/React.createElement(PersonRow, {
      key: n,
      n: n,
      mail: m,
      y: 56 + i * 68
    })), /*#__PURE__*/React.createElement("div", {
      style: at(24, 204, {
        width: COL - 48,
        borderTop: `1px solid ${C.line}`
      })
    }), title('Accepted', 220), ACCEPTED.map(([n, m], i) => /*#__PURE__*/React.createElement(PersonRow, {
      key: n,
      n: n,
      mail: m,
      y: 256 + i * 66,
      joined: true
    }))));
  }

  // ── The sign-in code ─────────────────────────────────────────────────────────
  function SignInScreen({
    t
  }) {
    const code = '394718'.slice(0, Math.floor(clamp((t - 23.8) / 2.0, 0, 1) * 6));
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        background: C.ground
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: at(SI.x, SI.y, card({
        width: SI.w,
        height: SI.h
      }))
    }, /*#__PURE__*/React.createElement("div", {
      style: at(0, 44, {
        width: SI.w,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 12
      })
    }, /*#__PURE__*/React.createElement(Tile, {
      size: 36,
      fs: 20
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 28,
        fontWeight: 600,
        color: C.ink,
        letterSpacing: '-0.01em'
      }
    }, "adept")), /*#__PURE__*/React.createElement("div", {
      style: at(40, 116, {
        width: SI.w - 80,
        fontSize: 15.5,
        color: C.ink,
        lineHeight: 1.4
      })
    }, "Enter the 6-digit code from your authenticator app."), /*#__PURE__*/React.createElement("div", {
      style: at(40, 172, {
        fontSize: 14.5,
        color: C.inkSoft
      })
    }, "Authenticator code"), /*#__PURE__*/React.createElement("div", {
      style: at(40, 196, {
        width: SI.w - 80,
        height: 46,
        border: `${t < T.verify ? 2 : 1}px solid ${t < T.verify ? C.navy : C.field}`,
        borderRadius: 4,
        display: 'flex',
        alignItems: 'center',
        padding: '0 14px',
        fontSize: 18,
        color: C.ink,
        fontVariantNumeric: 'tabular-nums'
      })
    }, code), /*#__PURE__*/React.createElement("div", {
      style: at(40, 260, btnPrimary(pressed(t, T.verify), {
        width: SI.w - 80
      }))
    }, "Verify"), /*#__PURE__*/React.createElement("div", {
      style: at(40, 326, {
        width: SI.w - 80,
        display: 'flex',
        justifyContent: 'space-between',
        fontSize: 15,
        fontWeight: 500,
        color: C.navy
      })
    }, /*#__PURE__*/React.createElement("span", null, "Back"), /*#__PURE__*/React.createElement("span", null, "Can't get a code?"))));
  }

  // ── A trainee's change history ───────────────────────────────────────────────
  const HISTORY = ['2026-10-14 14:32  ARCP outcome recorded, by e.marsh@nhs.example', '2026-10-02 09:15  Working pattern changed to 80%, by e.marsh@nhs.example', '2026-07-06 11:40  Allocated to Caldermere General, by e.marsh@nhs.example', '2026-07-06 11:38  Next ARCP date set, by r.lowe@nhs.example'];
  function HistoryScreen({
    t
  }) {
    const o = ease(t, T.load + 0.4);
    const open = 132 * o;
    const lw = 420,
      dw = CW - lw - GAP;
    const rows = [['GMC number', '7612345'], ['Email', 'j.bekele@nhs.example'], ['Region', 'Northdale Deanery'], ['National post number', 'NDL/ANA/0412'], ['Training programme', 'Anaesthetics'], ['Training start', '4 Aug 2021']];
    const row = (k, v, y) => /*#__PURE__*/React.createElement("div", {
      key: k,
      style: at(24, y, {
        width: dw - 48,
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
    }, v));
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        background: C.ground
      }
    }, /*#__PURE__*/React.createElement(Sidebar, {
      active: "Trainees"
    }), /*#__PURE__*/React.createElement(TopBar, {
      title: "Jonah Bekele",
      back: true
    }), /*#__PURE__*/React.createElement("div", {
      style: at(CX, 88, card({
        width: lw,
        height: 336
      }))
    }, /*#__PURE__*/React.createElement("div", {
      style: at(24, 22, {
        fontSize: 17,
        fontWeight: 600,
        color: C.ink
      })
    }, "Rotations"), [['Caldermere General', 'Aug 2026 – Feb 2027 · ST6', 'Current'], ['Ellerbeck Royal Infirmary', 'Feb 2026 – Aug 2026 · ST5', 'Past'], ['Netherfield & District', 'Aug 2025 – Feb 2026 · ST5', 'Past']].map(([n, d, st], i) => /*#__PURE__*/React.createElement("div", {
      key: n,
      style: at(24, 62 + i * 86, {
        width: lw - 48,
        height: 86,
        borderTop: `1px solid ${C.line}`,
        display: 'flex',
        alignItems: 'center'
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        lineHeight: 1.45
      }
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
    }, d)), /*#__PURE__*/React.createElement(Pill, {
      text: st
    })))), /*#__PURE__*/React.createElement("div", {
      style: at(CX + lw + GAP, 88, card({
        width: dw,
        height: 62 + 7 * 52 + open
      }))
    }, /*#__PURE__*/React.createElement("div", {
      style: at(24, 22, {
        fontSize: 17,
        fontWeight: 600,
        color: C.ink
      })
    }, "Trainee details"), row('Change history', /*#__PURE__*/React.createElement("span", {
      style: btnOutline(pressed(t, T.load), {
        height: 34,
        width: 116,
        fontSize: 14,
        padding: 0
      })
    }, "Load history"), 62), o > 0.01 && /*#__PURE__*/React.createElement("div", {
      style: at(24, 114, {
        width: dw - 48,
        opacity: o,
        border: `1px solid ${C.line}`,
        borderRadius: 4,
        padding: '10px 14px',
        fontSize: 15,
        color: C.ink,
        lineHeight: 1.65,
        whiteSpace: 'pre'
      })
    }, HISTORY.join('\n')), rows.map(([k, v], i) => row(k, v, 114 + open + i * 52))));
  }

  // ── The facts, as the website gives them ─────────────────────────────────────
  const FACTS = [['Where data is held', 'Training records in the EU. Uploaded files and server functions in London.'], ['Encryption', 'In transit and at rest.'], ['Access', 'People see only what their role and region allow.'], ['Backups', 'Any point in the last 7 days, and weekly backups kept for 14 weeks.'], ['Patient data', 'None. Adept is not a clinical system.']];
  function Facts() {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        background: C.ground
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: at(300, 170, {
        width: 1100
      })
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 34,
        fontWeight: 600,
        color: C.ink,
        marginBottom: 28
      }
    }, "Security"), FACTS.map(([k, v]) => /*#__PURE__*/React.createElement("div", {
      key: k,
      style: {
        display: 'flex',
        alignItems: 'center',
        minHeight: 92,
        borderTop: `1px solid ${C.line}`,
        fontSize: 21,
        color: C.ink
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 300,
        fontWeight: 600
      }
    }, k), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1
      }
    }, v)))));
  }
  function Film({
    showCaptions
  }) {
    const t = useTime();
    const layer = (from, el) => {
      const o = ease(t, from);
      return o > 0.01 && /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          inset: 0,
          opacity: o
        }
      }, el);
    };
    return /*#__PURE__*/React.createElement(FilmRoot, {
      t: t
    }, /*#__PURE__*/React.createElement(Camera, {
      t: t,
      cam: CAM
    }, /*#__PURE__*/React.createElement(AppWindow, null, /*#__PURE__*/React.createElement(InvitationsScreen, null), layer(T.signIn, /*#__PURE__*/React.createElement(SignInScreen, {
      t: t
    })), layer(T.history, /*#__PURE__*/React.createElement(HistoryScreen, {
      t: t
    })), layer(T.facts, /*#__PURE__*/React.createElement(Facts, null))), /*#__PURE__*/React.createElement(Cursor, {
      t: t,
      path: CURSOR,
      clicks: CLICKS
    })), /*#__PURE__*/React.createElement(Captions, {
      t: t,
      list: CAPTIONS,
      show: showCaptions
    }), /*#__PURE__*/React.createElement(TitleCard, {
      t: t,
      heading: "Security",
      kicker: "Product tour \xB7 8 of 11"
    }), /*#__PURE__*/React.createElement(EndCard, {
      t: t,
      inAt: 50
    }));
  }
  function AdeptSecurityVideo(props) {
    const showCaptions = !(props.showCaptions === false || props.showCaptions === 'false');
    return /*#__PURE__*/React.createElement(Stage, {
      width: 1920,
      height: 1080,
      duration: 58,
      background: C.backdrop,
      persistKey: "adeptch8"
    }, /*#__PURE__*/React.createElement(Film, {
      showCaptions: showCaptions
    }));
  }
  window.AdeptSecurityVideo = AdeptSecurityVideo;
})();
