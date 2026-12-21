// Compiled from adept-video-kit.jsx by scripts/site/site_compile_videos.js - edit the .jsx, not this.
// Adept video kit — shared chrome + helpers for all walkthrough chapters.
// Load AFTER animations.jsx. Exposes window.AdeptKit.
//
// Redrawn 21 Dec 2026 for the app as it is now: one warm ground for the page
// and the sidebar, white cards on it, sections divided by space and
// hairlines, sentence-case headings, Instrument Sans never heavier than
// semibold (600), outlined tags, no shadows, trust colours as small swatches
// and bars beside the name. Sizes are the app's own at 1440 px: the film's
// window draws the same 248 px sidebar.
/* global React */
(() => {
  const {
    Easing,
    clamp
  } = window;

  // The app's light theme (lib/ui/adept_theme.dart) plus the older names the
  // chapters used, mapped onto it.
  const C = {
    navy: '#1E3A5F',
    navyDeep: '#13273F',
    ink: '#0B1E3A',
    inkSoft: '#55617A',
    line: '#DCDCD5',
    paper: '#FFFFFF',
    ground: '#F4F4F0',
    soft: '#F4F4F0',
    backdrop: '#DCDCD5',
    winLine: '#B9B9B0',
    // the film window's own edge
    field: '#7F8A9D',
    activeTint: 'rgba(30,58,95,.16)',
    hover: 'rgba(30,58,95,.05)',
    success: '#047857',
    successFill: 'rgba(4,120,87,.12)',
    warning: '#9A5B13',
    warningFill: 'rgba(154,91,19,.12)',
    error: '#C81E1E',
    errorFill: 'rgba(200,30,30,.10)',
    teal: '#0F766E',
    tealFill: 'rgba(15,118,110,.12)',
    amber: '#9A5B13',
    amberFill: 'rgba(154,91,19,.12)',
    green: '#047857',
    greenFill: 'rgba(4,120,87,.12)',
    red: '#C81E1E',
    redFill: 'rgba(200,30,30,.10)',
    blue: '#1D4ED8',
    blueFill: 'rgba(29,78,216,.10)',
    purple: '#6D4FB3',
    purpleFill: 'rgba(109,79,179,.12)',
    stage2: '#AF6005',
    stage3: '#04855D',
    paused: '#9AA5B4'
  };
  // Trust colours: the app's deeper palette (hospital_colors.dart), each at
  // least 4.5:1 with white. A trust keeps its colour in every chapter.
  const TRUST = {
    'Caldermere General': '#4F46E5',
    'Ellerbeck Royal Infirmary': '#0B8177',
    'Skelton Bridge': '#E11D48',
    'Harewood Vale': '#AF6005',
    'Wharfemoor Park': '#04855D',
    'Netherfield & District': '#027AB8',
    'Ousegate Teaching': '#7C3AED'
  };
  const trustColour = name => TRUST[name] || '#64748B';
  const FONT = "'Instrument Sans', system-ui, sans-serif";
  // The app's corners (kRadiusSurface, kRadiusChip).
  const R = 4,
    RT = 3;
  const WIN = {
    x: 110,
    y: 64,
    w: 1700,
    h: 952,
    r: 8
  };
  const SB_W = 248,
    TB_H = 64,
    PAD = 24;
  const CIX = WIN.x + SB_W + PAD;
  const CIW = WIN.x + WIN.w - PAD - CIX;
  const CARD_W = (CIW - 3 * 20) / 4;
  const ICONS = {
    home: 'M3 8.500L9 3l6 5.500V15H3zM7.500 15v-4h3v4',
    alert: 'M9 16A7 7 0 109 2a7 7 0 000 14zM9 5.500v4M9 12.500h.01',
    book: 'M9 4.500C7 3.300 4.500 3 2 3v11c2.500 0 5 .3 7 1.500 2-1.200 4.500-1.500 7-1.500V3c-2.500 0-5 .3-7 1.500zM9 4.500v11',
    grid: 'M3 3h5v5H3zM10 3h5v5h-5zM3 10h5v5H3zM10 10h5v5h-5z',
    tasks: 'M3 4h9M3 9h9M3 14h6M14 3l1.5 1.5L18 2',
    people: 'M6.5 8a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM12.5 9a2 2 0 100-4M2 15c0-2.5 2-4 4.5-4s4.5 1.5 4.5 4M12 11.5c2 .3 3.5 1.6 3.5 3.5',
    building: 'M3 15V4l6-2v13M9 15V6l6 2v7M2 15h14M6 6h.01M6 9h.01M12 10h.01M12 12h.01',
    trust: 'M3 3h12v12H3zM9 6v6M6 9h6',
    arcp: 'M3 4h12v11H3zM3 7.5h12M6 2.5V5M12 2.5V5M6.5 11l2 1.8 3.2-3.3',
    group: 'M9 8a2 2 0 100-4 2 2 0 000 4zM4 9.5a1.4 1.4 0 100-2.8 1.4 1.4 0 000 2.8zM14 9.5a1.4 1.4 0 100-2.8 1.4 1.4 0 000 2.8zM5.5 14c0-2 1.500-3.200 3.500-3.200s3.500 1.200 3.500 3.200M1.500 13.500c0-1.300.9-2.200 2.300-2.200M16.500 13.500c0-1.300-.9-2.200-2.300-2.200',
    trend: 'M2.500 13.500l4-4.500 3 3 6-7',
    bell: 'M9 2.500a4 4 0 00-4 4c0 4-1.500 5.500-1.500 5.500h11S13 10.500 13 6.500a4 4 0 00-4-4zM7.500 14.500a1.500 1.500 0 003 0',
    collapse: 'M2.500 5h9M2.500 9h7M2.500 13h9M16 6l-3 3 3 3',
    clipboard: 'M6 3h6v2H6zM5 4H4v12h10V4h-1M7 9h4M7 12h4',
    calendar: 'M3 5h12v10H3zM3 8h12M6 3v3M12 3v3',
    door: 'M4 16V3h8v13M2 16h14M10 9h.01',
    cap: 'M1.5 7L9 3.5 16.5 7 9 10.5zM4.5 8.5v4c1.2 1.2 2.7 1.8 4.5 1.8s3.3-.6 4.5-1.8v-4M16.5 7v4',
    chart: 'M3 15V9M8 15V4M13 15v-7',
    mail: 'M2 4h14v10H2zM2 5l7 5 7-5',
    help: 'M9 16A7 7 0 109 2a7 7 0 000 14zM7 7a2 2 0 113.4 1.4c-.7.7-1.4 1-1.4 2M9 13h.01',
    back: 'M11 3L5 9l6 6',
    next: 'M7 3l6 6-6 6',
    down: 'M4 7l5 5 5-5',
    arrow: 'M3 9h12M10 4l5 5-5 5',
    search: 'M8 13A5 5 0 108 3a5 5 0 000 10zM12 12l4 4',
    plus: 'M9 3v12M3 9h12',
    check: 'M3 10l4 4 8-9',
    x: 'M4 4l10 10M14 4L4 14',
    doc: 'M5 2h6l3 3v11H5zM11 2v3h3M7 9h4M7 12h4',
    upload: 'M9 12V3m0 0L5.5 6.5M9 3l3.5 3.5M3 15h12',
    download: 'M9 3v9m0 0L5.5 8.5M9 12l3.5-3.5M3 15h12',
    shield: 'M9 2l6 2v5c0 4-2.5 6-6 7-3.5-1-6-3-6-7V4z',
    lock: 'M5 8V6a4 4 0 018 0v2M4 8h10v7H4zM9 11v2',
    menu: 'M3 5h12M3 9h12M3 13h12',
    list: 'M6 5h9M6 9h9M6 13h9M3 5h.01M3 9h.01M3 13h.01',
    tiles: 'M3 3h5v5H3zM10 3h5v5h-5zM3 10h5v5H3zM10 10h5v5h-5z',
    edit: 'M3 15l1-4 8-8 3 3-8 8zM11 4l3 3',
    filter: 'M3 4h12M5 9h8M7 14h4',
    more: 'M4 9h.01M9 9h.01M14 9h.01',
    gear: 'M9 11.5a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM9 1.8v2M9 14.2v2M1.8 9h2M14.2 9h2M3.9 3.9l1.4 1.4M12.7 12.7l1.4 1.4M3.9 14.1l1.4-1.4M12.7 5.3l1.4-1.4',
    sun: 'M9 12a3 3 0 100-6 3 3 0 000 6zM9 1.5v1.8M9 14.7v1.8M1.5 9h1.8M14.7 9h1.8',
    moon: 'M15 10.5A6.5 6.5 0 017.5 3 6.5 6.5 0 1015 10.5z',
    swap: 'M3 6h11l-3-3M15 12H4l3 3'
  };
  function Icon({
    name,
    size = 18,
    color = 'currentColor',
    sw = 1.6
  }) {
    return /*#__PURE__*/React.createElement("svg", {
      width: size,
      height: size,
      viewBox: "0 0 18 18",
      fill: "none",
      style: {
        display: 'block',
        flexShrink: 0
      }
    }, /*#__PURE__*/React.createElement("path", {
      d: ICONS[name],
      stroke: color,
      strokeWidth: sw,
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }));
  }
  // The "a" tile of the logo. Semibold, like the app's wordmark.
  function Tile({
    size = 30,
    fs = 18,
    r = R,
    inv
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        width: size,
        height: size,
        borderRadius: r,
        background: inv ? '#fff' : C.navy,
        color: inv ? C.navy : '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: FONT,
        fontWeight: 600,
        fontSize: fs,
        flexShrink: 0
      }
    }, "a");
  }
  function Flip({
    from,
    to,
    p,
    style
  }) {
    if (from === to || p >= 1) return /*#__PURE__*/React.createElement("div", {
      style: {
        whiteSpace: 'nowrap',
        ...style
      }
    }, to);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        whiteSpace: 'nowrap',
        ...style
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        opacity: 1 - p,
        transform: `translateY(${-10 * p}px)`
      }
    }, from), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        opacity: p,
        transform: `translateY(${10 * (1 - p)}px)`
      }
    }, to));
  }
  function kf(list, t, key, ease = Easing.easeInOutCubic) {
    if (t <= list[0].t) return list[0][key];
    for (let i = 0; i < list.length - 1; i++) {
      const a = list[i],
        b = list[i + 1];
      if (t >= a.t && t <= b.t) {
        const p = b.t === a.t ? 1 : (t - a.t) / (b.t - a.t);
        return a[key] + (b[key] - a[key]) * ease(p);
      }
    }
    return list[list.length - 1][key];
  }

  // ── Chrome ───────────────────────────────────────────────────────────────────
  const NAV = [['grid', 'Dashboard'], ['people', 'Trainees'], ['trust', 'Trusts'], ['tasks', 'Tasks'], ['arcp', 'ARCPs'], ['group', 'Meetings'], ['cap', 'Teaching'], ['chart', 'Summaries'], ['trend', 'Reports'], ['mail', 'Invitations'], ['help', 'Help & support']];
  // The app's sidebar: on the ground, the page you are on in a navy tint with
  // semibold navy text, the appearance control and who is signed in at the foot.
  function Sidebar({
    active,
    items = NAV,
    user = {
      initials: 'EM',
      name: 'Dr E. Marsh',
      role: 'TPD',
      region: 'Northdale Deanery'
    }
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        top: 0,
        width: SB_W,
        height: WIN.h,
        background: C.soft,
        borderRight: `1px solid ${C.line}`,
        display: 'flex',
        flexDirection: 'column',
        padding: '24px 16px 16px'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 9,
        padding: '0 0 24px'
      }
    }, /*#__PURE__*/React.createElement(Tile, null), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: FONT,
        fontWeight: 600,
        fontSize: 24,
        color: C.ink,
        letterSpacing: '-0.01em'
      }
    }, "adept"), /*#__PURE__*/React.createElement("div", {
      style: {
        marginLeft: 'auto',
        display: 'flex',
        gap: 16
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "bell",
      size: 18,
      color: C.inkSoft
    }), /*#__PURE__*/React.createElement(Icon, {
      name: "collapse",
      size: 18,
      color: C.inkSoft
    }))), items.map(([ic, label]) => {
      const on = label === active;
      return /*#__PURE__*/React.createElement("div", {
        key: label,
        style: {
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          height: 42,
          padding: '0 14px',
          borderRadius: R,
          marginBottom: 6,
          background: on ? C.activeTint : 'transparent',
          color: on ? C.navy : C.ink,
          fontSize: 15.5,
          fontWeight: on ? 600 : 400
        }
      }, /*#__PURE__*/React.createElement(Icon, {
        name: ic,
        size: 20,
        color: on ? C.navy : C.inkSoft
      }), /*#__PURE__*/React.createElement("span", null, label));
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 'auto',
        borderTop: `1px solid ${C.line}`,
        paddingTop: 10
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        border: `1px solid ${C.field}`,
        borderRadius: R,
        overflow: 'hidden',
        height: 32
      }
    }, ['gear', 'sun', 'moon'].map((ic, i) => /*#__PURE__*/React.createElement("div", {
      key: ic,
      style: {
        flex: 1,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: i === 0 ? '#fff' : 'transparent'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: ic,
      size: 14,
      color: i === 0 ? C.navy : C.inkSoft
    })))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '14px 8px 0'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: 34,
        height: 34,
        borderRadius: 17,
        background: C.tealFill,
        color: C.teal,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 13,
        fontWeight: 600
      }
    }, user.initials), /*#__PURE__*/React.createElement("div", {
      style: {
        lineHeight: 1.3
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        fontWeight: 600,
        color: C.ink
      }
    }, user.name), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        color: C.inkSoft
      }
    }, user.role), user.region && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 13,
        color: C.inkSoft
      }
    }, user.region)))));
  }
  // The page header: the ground, a hairline below, a 22 px semibold title.
  function TopBar({
    title,
    back,
    right
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: SB_W,
        top: 0,
        width: WIN.w - SB_W,
        height: TB_H,
        background: C.ground,
        borderBottom: `1px solid ${C.line}`,
        display: 'flex',
        alignItems: 'center',
        padding: `0 ${PAD}px`,
        gap: 16
      }
    }, back && /*#__PURE__*/React.createElement(Icon, {
      name: "back",
      size: 20,
      color: C.ink
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: FONT,
        fontWeight: 600,
        fontSize: 22,
        color: C.ink
      }
    }, title), /*#__PURE__*/React.createElement("div", {
      style: {
        marginLeft: 'auto',
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        fontSize: 15,
        color: C.inkSoft
      }
    }, right));
  }
  // Film root: backdrop + box-sizing guard + timestamp label.
  function FilmRoot({
    t,
    children,
    bg
  }) {
    return /*#__PURE__*/React.createElement("div", {
      "data-screen-label": `video t=${Math.floor(t)}s`,
      style: {
        position: 'absolute',
        inset: 0,
        background: bg || C.backdrop,
        fontFamily: FONT,
        overflow: 'hidden',
        boxSizing: 'border-box'
      }
    }, /*#__PURE__*/React.createElement("style", null, '[data-screen-label]{box-sizing:border-box}[data-screen-label] *{box-sizing:border-box}'), children);
  }
  function Camera({
    t,
    cam,
    children
  }) {
    const cx = kf(cam, t, 'x'),
      cy = kf(cam, t, 'y'),
      z = kf(cam, t, 'z');
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        transform: `translate(${960 - cx * z}px, ${540 - cy * z}px) scale(${z})`,
        transformOrigin: '0 0'
      }
    }, children);
  }
  // The app window, on the app's warm ground.
  function AppWindow({
    children
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: WIN.x,
        top: WIN.y,
        width: WIN.w,
        height: WIN.h,
        borderRadius: WIN.r,
        background: C.ground,
        border: `1px solid ${C.winLine}`,
        overflow: 'hidden'
      }
    }, children);
  }
  function Cursor({
    t,
    path,
    clicks = []
  }) {
    const o = kf(path, t, 'o', Easing.linear);
    if (o <= 0.01) return null;
    const x = kf(path, t, 'x'),
      y = kf(path, t, 'y');
    let s = 1,
      ripple = null;
    for (const ct of clicks) {
      const p = (t - ct) / 0.55;
      if (t >= ct - 0.12 && t < ct) s = 0.88;
      if (p >= 0 && p <= 1) {
        const e = Easing.easeOutCubic(p);
        ripple = /*#__PURE__*/React.createElement("div", {
          style: {
            position: 'absolute',
            left: -26 * e,
            top: -26 * e,
            width: 52 * e,
            height: 52 * e,
            borderRadius: '50%',
            border: `2.5px solid ${C.navy}`,
            opacity: 1 - p
          }
        });
      }
    }
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: x,
        top: y,
        opacity: o,
        zIndex: 40
      }
    }, ripple, /*#__PURE__*/React.createElement("svg", {
      width: "30",
      height: "30",
      viewBox: "0 0 24 24",
      style: {
        transform: `scale(${s})`,
        transformOrigin: '4px 4px'
      }
    }, /*#__PURE__*/React.createElement("path", {
      d: "M5 3l14 8-6.5 1.5L9 19z",
      fill: "#fff",
      stroke: "#1a1a1a",
      strokeWidth: "1.4",
      strokeLinejoin: "round"
    })));
  }
  function Captions({
    t,
    list,
    show = true
  }) {
    if (!show) return null;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 984,
        display: 'flex',
        justifyContent: 'center',
        zIndex: 60,
        pointerEvents: 'none'
      }
    }, list.map(([a, b, text]) => {
      if (t < a - 0.5 || t > b + 0.5) return null;
      const oIn = Easing.easeOutCubic(clamp((t - a) / 0.45, 0, 1));
      const oOut = 1 - Easing.easeInCubic(clamp((t - (b - 0.35)) / 0.35, 0, 1));
      const o = Math.min(oIn, oOut);
      return /*#__PURE__*/React.createElement("div", {
        key: text,
        style: {
          position: 'absolute',
          opacity: o,
          transform: `translateY(${(1 - oIn) * 14}px)`,
          background: C.ink,
          color: '#fff',
          fontFamily: FONT,
          fontWeight: 500,
          fontSize: 30,
          padding: '14px 28px',
          borderRadius: R,
          whiteSpace: 'nowrap'
        }
      }, text);
    }));
  }
  function TitleCard({
    t,
    outAt = 5.7,
    heading,
    kicker
  }) {
    const o = t < outAt ? 1 : 1 - Easing.easeInCubic(clamp((t - outAt) / 0.7, 0, 1));
    if (o <= 0) return null;
    const e1 = Easing.easeOutCubic(clamp((t - 0.3) / 0.7, 0, 1));
    const e2 = Easing.easeOutCubic(clamp((t - 0.9) / 0.7, 0, 1));
    const e3 = Easing.easeOutCubic(clamp((t - 1.5) / 0.7, 0, 1));
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        background: C.ink,
        zIndex: 80,
        opacity: o,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        transform: `scale(1)`,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 34
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 20,
        opacity: e1,
        transform: `translateY(${(1 - e1) * 20}px)`
      }
    }, /*#__PURE__*/React.createElement(Tile, {
      inv: true,
      size: 84,
      fs: 50,
      r: 10
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: FONT,
        fontWeight: 600,
        fontSize: 72,
        color: '#fff',
        letterSpacing: '-0.01em'
      }
    }, "adept")), /*#__PURE__*/React.createElement("div", {
      style: {
        opacity: e2,
        transform: `translateY(${(1 - e2) * 16}px)`,
        fontFamily: FONT,
        fontWeight: 600,
        fontSize: 54,
        color: '#fff',
        letterSpacing: '-0.015em',
        textAlign: 'center',
        maxWidth: 1400
      }
    }, heading), /*#__PURE__*/React.createElement("div", {
      style: {
        opacity: e3,
        transform: `translateY(${(1 - e3) * 12}px)`,
        fontSize: 26,
        fontWeight: 400,
        color: 'rgba(255,255,255,0.7)'
      }
    }, kicker)));
  }
  function EndCard({
    t,
    inAt
  }) {
    const o = Easing.easeOutCubic(clamp((t - inAt) / 0.8, 0, 1));
    if (o <= 0) return null;
    const e2 = Easing.easeOutCubic(clamp((t - inAt - 0.8) / 0.7, 0, 1));
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        inset: 0,
        background: C.ink,
        zIndex: 80,
        opacity: o,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 30,
        transform: `scale(1)`
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 18
      }
    }, /*#__PURE__*/React.createElement(Tile, {
      inv: true,
      size: 72,
      fs: 43,
      r: 9
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: FONT,
        fontWeight: 600,
        fontSize: 62,
        color: '#fff',
        letterSpacing: '-0.01em'
      }
    }, "adept")), /*#__PURE__*/React.createElement("div", {
      style: {
        opacity: e2,
        fontFamily: FONT,
        fontWeight: 500,
        fontSize: 36,
        color: 'rgba(255,255,255,0.9)',
        textAlign: 'center',
        maxWidth: 1100,
        lineHeight: 1.3
      }
    }, "Contact us to see it with your own programme."), /*#__PURE__*/React.createElement("div", {
      style: {
        opacity: e2,
        fontSize: 22,
        fontWeight: 400,
        color: 'rgba(255,255,255,0.6)'
      }
    }, "support@adept-platforms.com")));
  }

  // ── The redesign's building blocks (lib/ui/quiet_ui.dart) ─────────
  // Use these rather than inventing a card: the app divides by space and
  // hairlines, and keeps cards for a few framed panels (filters, dialogs,
  // profile sections).

  // A tag, as the app draws it: an outline and text in the tone, no fill.
  // Tones: 'neutral' (grade), 'success', 'warning', 'error', 'teal', 'blue',
  // 'purple'. Never uppercase.
  const TONES = {
    neutral: C.ink,
    success: C.success,
    warning: C.warning,
    error: C.error,
    teal: C.teal,
    blue: C.blue,
    purple: C.purple
  };
  const tag = (color, size) => ({
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    color,
    border: `1px solid ${color}`,
    fontSize: size,
    fontWeight: 500,
    padding: '2px 8px',
    borderRadius: RT,
    whiteSpace: 'nowrap',
    lineHeight: 1.45
  });
  function Pill({
    text,
    tone = 'neutral',
    size = 14,
    style
  }) {
    return /*#__PURE__*/React.createElement("span", {
      style: {
        ...tag(TONES[tone] || TONES.neutral, size),
        ...style
      }
    }, text);
  }
  // A tag from a raw colour, for the chapters that name one.
  const chip = (label, bg, color, extra) => /*#__PURE__*/React.createElement("div", {
    style: {
      ...tag(color, 13),
      ...extra
    }
  }, label);
  // A framed panel, where the app still has one.
  const card = extra => ({
    background: '#fff',
    border: `1px solid ${C.line}`,
    borderRadius: R,
    ...extra
  });
  // Buttons: 44 px high, the app's corners, semibold.
  const btnPrimary = (pressed, extra) => ({
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    height: 44,
    background: C.navy,
    color: '#fff',
    fontFamily: FONT,
    fontWeight: 600,
    fontSize: 15,
    padding: '0 20px',
    borderRadius: R,
    transform: pressed ? 'scale(0.97)' : 'none',
    whiteSpace: 'nowrap',
    ...extra
  });
  const btnOutline = (pressed, extra) => ({
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    height: 44,
    background: '#fff',
    color: C.navy,
    border: `1px solid ${C.navy}`,
    fontFamily: FONT,
    fontWeight: 500,
    fontSize: 15,
    padding: '0 18px',
    borderRadius: R,
    transform: pressed ? 'scale(0.97)' : 'none',
    whiteSpace: 'nowrap',
    ...extra
  });
  // A filter chip: navy fill when on, outlined when off.
  function FilterChip({
    text,
    on,
    style
  }) {
    return /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        height: 36,
        padding: '0 12px',
        borderRadius: RT,
        background: on ? C.navy : '#fff',
        color: on ? '#fff' : C.ink,
        border: `1px solid ${on ? C.navy : C.field}`,
        fontSize: 15,
        fontWeight: on ? 500 : 400,
        whiteSpace: 'nowrap',
        ...style
      }
    }, text);
  }
  // Section heading: sentence case, 18 px semibold; an arrow when it opens a page.
  function SectionTitle({
    text,
    arrow,
    right,
    style
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8,
        ...style
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 18,
        fontWeight: 600,
        color: C.ink
      }
    }, text), arrow && /*#__PURE__*/React.createElement(Icon, {
      name: "arrow",
      size: 16,
      color: C.navy
    }), right && /*#__PURE__*/React.createElement("span", {
      style: {
        marginLeft: 'auto',
        fontSize: 15,
        color: C.inkSoft
      }
    }, right));
  }
  // A row between hairlines: an optional lead (figure or icon), a title and a
  // subtitle, an optional trailing part and chevron.
  function QuietRow({
    lead,
    title,
    sub,
    trail,
    chevron,
    height = 56,
    hl = 0,
    style
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 16,
        height,
        padding: '0 8px',
        borderBottom: `1px solid ${C.line}`,
        background: hl > 0.01 ? `rgba(30,58,95,${0.06 * hl})` : 'transparent',
        ...style
      }
    }, lead !== undefined && /*#__PURE__*/React.createElement("div", {
      style: {
        width: 48,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center'
      }
    }, lead), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        minWidth: 0,
        lineHeight: 1.3
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15,
        fontWeight: 600,
        color: C.ink,
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      }
    }, title), sub && /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14.5,
        color: C.inkSoft,
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      }
    }, sub)), trail, chevron && /*#__PURE__*/React.createElement(Icon, {
      name: "next",
      size: 16,
      color: C.inkSoft
    }));
  }
  // The leading count of a "Needs your attention" row (warning when non-zero),
  // or a green tick when there is nothing to do.
  function Count({
    n,
    tone = 'warning',
    size = 22
  }) {
    if (n === 0 || n === '0') {
      return /*#__PURE__*/React.createElement("div", {
        style: {
          width: 22,
          height: 22,
          borderRadius: 11,
          background: C.success,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }
      }, /*#__PURE__*/React.createElement(Icon, {
        name: "check",
        size: 13,
        color: "#fff",
        sw: 2.2
      }));
    }
    return /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: size,
        fontWeight: 600,
        color: tone === 'warning' ? C.warning : C.ink,
        fontVariantNumeric: 'tabular-nums'
      }
    }, n);
  }
  // A figure and its caption: "121" over "trainees in this rotation".
  function Figure({
    value,
    caption,
    style
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        lineHeight: 1.25,
        ...style
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 22,
        fontWeight: 500,
        color: C.ink,
        fontVariantNumeric: 'tabular-nums'
      }
    }, value), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14.5,
        color: C.inkSoft
      }
    }, caption));
  }
  // A trust's colour swatch, always beside its name.
  function Swatch({
    name,
    color,
    size = 12
  }) {
    return /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'inline-block',
        width: size,
        height: size,
        borderRadius: 2,
        background: color || trustColour(name),
        flexShrink: 0
      }
    });
  }
  function TrustName({
    name,
    size = 15,
    weight = 400,
    color = C.ink
  }) {
    return /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: 8,
        fontSize: size,
        fontWeight: weight,
        color,
        whiteSpace: 'nowrap'
      }
    }, /*#__PURE__*/React.createElement(Swatch, {
      name: name,
      size: 10
    }), name);
  }
  // Capacity bar in the trust's own colour on a pale track. Over capacity, a
  // tick marks the capacity and the rest is red, as in the app.
  function CapBar({
    value,
    cap,
    color,
    width = 160
  }) {
    if (value > cap) {
      const c = width * cap / value;
      return /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'relative',
          width,
          height: 6,
          borderRadius: 3,
          background: C.error
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          width: c,
          height: 6,
          borderRadius: '3px 0 0 3px',
          background: color
        }
      }), /*#__PURE__*/React.createElement("div", {
        style: {
          position: 'absolute',
          left: c - 1,
          top: -4,
          width: 2,
          height: 14,
          background: C.ink
        }
      }));
    }
    const pct = Math.max(0, Math.min(value / cap, 1));
    return /*#__PURE__*/React.createElement("div", {
      style: {
        width,
        height: 6,
        borderRadius: 3,
        background: C.line,
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        width: `${pct * 100}%`,
        height: '100%',
        borderRadius: 3,
        background: color
      }
    }));
  }
  // Initials avatar: a stone circle with ink initials.
  function Avatar({
    name,
    size = 32
  }) {
    const initials = name.replace(/^Dr\.? /, '').split(' ').map(s => s[0]).join('').replace('.', '').slice(0, 2);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        width: size,
        height: size,
        borderRadius: size / 2,
        background: C.line,
        color: C.ink,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: size * 0.38,
        fontWeight: 600,
        flexShrink: 0
      }
    }, initials);
  }
  // A 44 x 44 square button with a 3:1 outline (period switcher, toggles).
  function Square({
    icon,
    pressed,
    size = 44
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        width: size,
        height: size,
        borderRadius: R,
        border: `1px solid ${C.field}`,
        background: pressed ? C.activeTint : '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transform: pressed ? 'scale(0.92)' : 'none'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: icon,
      size: 18,
      color: C.ink
    }));
  }
  // Previous / label / next. [label] may be a node (a Flip).
  function PeriodSwitcher({
    label,
    pressPrev,
    pressNext,
    minW = 130,
    w
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement(Square, {
      icon: "back",
      pressed: pressPrev
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        minWidth: minW,
        width: w,
        padding: '0 10px',
        textAlign: 'center',
        fontSize: 15,
        fontWeight: 600,
        color: C.ink
      }
    }, label), /*#__PURE__*/React.createElement(Square, {
      icon: "next",
      pressed: pressNext
    }));
  }
  // The list / grid switch every list screen has.
  function ViewToggle({
    grid
  }) {
    const half = (ic, on) => /*#__PURE__*/React.createElement("div", {
      style: {
        width: 44,
        height: 42,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: on ? C.activeTint : '#fff'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: ic,
      size: 17,
      color: on ? C.navy : C.inkSoft
    }));
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        border: `1px solid ${C.field}`,
        borderRadius: R,
        overflow: 'hidden'
      }
    }, half('list', !grid), half('tiles', grid));
  }
  // A tick box, as on the trainee table.
  function Tick({
    on,
    size = 18
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        width: size,
        height: size,
        flexShrink: 0,
        borderRadius: 3,
        border: `1.5px solid ${on ? C.navy : C.field}`,
        background: on ? C.navy : '#fff',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }
    }, on && /*#__PURE__*/React.createElement(Icon, {
      name: "check",
      size: 12,
      color: "#fff",
      sw: 2.2
    }));
  }
  // A search field (44 px, white, field outline).
  function SearchField({
    text = 'Search trainees by name',
    width = 420,
    value
  }) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        height: 44,
        width,
        padding: '0 14px',
        border: `1px solid ${C.field}`,
        borderRadius: R,
        background: '#fff',
        fontSize: 16,
        color: value ? C.ink : C.inkSoft
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "search",
      size: 18,
      color: C.inkSoft
    }), value || text);
  }
  window.AdeptKit = {
    C,
    R,
    RT,
    TRUST,
    trustColour,
    FONT,
    WIN,
    SB_W,
    TB_H,
    PAD,
    CIX,
    CIW,
    CARD_W,
    ICONS,
    Icon,
    Tile,
    Flip,
    kf,
    Sidebar,
    TopBar,
    FilmRoot,
    Camera,
    AppWindow,
    Cursor,
    Captions,
    TitleCard,
    EndCard,
    chip,
    card,
    btnPrimary,
    btnOutline,
    Pill,
    FilterChip,
    SectionTitle,
    QuietRow,
    Count,
    Figure,
    Swatch,
    TrustName,
    CapBar,
    Avatar,
    Square,
    PeriodSwitcher,
    ViewToggle,
    Tick,
    SearchField
  };
})();
