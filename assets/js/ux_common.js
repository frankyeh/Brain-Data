/* Generated from AI-Skill/ux/kernel/ux_common.py (v2026-12-16 11:07 · kit.py · modified 2026-12-16 11:07:00) — do not hand-edit. */

const UX_ICO_MAP = {"orbit":"<svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"2.2\"/><ellipse cx=\"12\" cy=\"12\" rx=\"9.5\" ry=\"4\" transform=\"rotate(-24 12 12)\"/><ellipse cx=\"12\" cy=\"12\" rx=\"9.5\" ry=\"4\" transform=\"rotate(24 12 12)\"/></svg>","reset":"<svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"7\"/><line x1=\"12\" y1=\"2\" x2=\"12\" y2=\"5\"/><line x1=\"12\" y1=\"19\" x2=\"12\" y2=\"22\"/><line x1=\"2\" y1=\"12\" x2=\"5\" y2=\"12\"/><line x1=\"19\" y1=\"12\" x2=\"22\" y2=\"12\"/></svg>","sync":"<svg viewBox=\"0 0 24 24\"><polyline points=\"23 4 23 10 17 10\"/><polyline points=\"1 20 1 14 7 14\"/><path d=\"M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15\"/></svg>","fullscreen":"<svg viewBox=\"0 0 24 24\"><path d=\"M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3\"/></svg>","settings":"<svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9c.26.6.85 1 1.51 1H21a2 2 0 0 1 0 4h-.09c-.66 0-1.25.4-1.51 1z\"/></svg>","restart":"<svg viewBox=\"0 0 24 24\"><path d=\"M23 4v6h-6\"/><path d=\"M20.49 15a9 9 0 1 1-2.12-9.36L23 10\"/></svg>","search":"<svg viewBox=\"0 0 24 24\"><circle cx=\"11\" cy=\"11\" r=\"7\"/><line x1=\"21\" y1=\"21\" x2=\"16.65\" y2=\"16.65\"/></svg>","more":"<svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"1.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"19\" cy=\"12\" r=\"1.4\" fill=\"currentColor\" stroke=\"none\"/><circle cx=\"5\" cy=\"12\" r=\"1.4\" fill=\"currentColor\" stroke=\"none\"/></svg>","sliders":"<svg viewBox=\"0 0 24 24\"><line x1=\"4\" y1=\"21\" x2=\"4\" y2=\"14\"/><line x1=\"4\" y1=\"10\" x2=\"4\" y2=\"3\"/><line x1=\"12\" y1=\"21\" x2=\"12\" y2=\"12\"/><line x1=\"12\" y1=\"8\" x2=\"12\" y2=\"3\"/><line x1=\"20\" y1=\"21\" x2=\"20\" y2=\"16\"/><line x1=\"20\" y1=\"12\" x2=\"20\" y2=\"3\"/><line x1=\"1\" y1=\"14\" x2=\"7\" y2=\"14\"/><line x1=\"9\" y1=\"8\" x2=\"15\" y2=\"8\"/><line x1=\"17\" y1=\"16\" x2=\"23\" y2=\"16\"/></svg>","up":"<svg viewBox=\"0 0 24 24\"><line x1=\"12\" y1=\"19\" x2=\"12\" y2=\"5\"/><polyline points=\"5 12 12 5 19 12\"/></svg>","folder-plus":"<svg viewBox=\"0 0 24 24\"><path d=\"M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z\"/><line x1=\"12\" y1=\"11\" x2=\"12\" y2=\"17\"/><line x1=\"9\" y1=\"14\" x2=\"15\" y2=\"14\"/></svg>","folder-open":"<svg viewBox=\"0 0 24 24\"><path d=\"M2 6a2 2 0 0 1 2-2h5l2 2h9a2 2 0 0 1 2 2v2H2V6z\"/><path d=\"M2 10h20l-2 9a2 2 0 0 1-2 1H6a2 2 0 0 1-2-1l-2-9z\"/></svg>","upload":"<svg viewBox=\"0 0 24 24\"><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><polyline points=\"17 8 12 3 7 8\"/><line x1=\"12\" y1=\"3\" x2=\"12\" y2=\"15\"/></svg>","cut":"<svg viewBox=\"0 0 24 24\"><circle cx=\"6\" cy=\"6\" r=\"3\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><line x1=\"20\" y1=\"4\" x2=\"8.12\" y2=\"15.88\"/><line x1=\"14.47\" y1=\"14.48\" x2=\"20\" y2=\"20\"/><line x1=\"8.12\" y1=\"8.12\" x2=\"12\" y2=\"12\"/></svg>","copy":"<svg viewBox=\"0 0 24 24\"><rect x=\"9\" y=\"9\" width=\"13\" height=\"13\" rx=\"2\"/><path d=\"M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1\"/></svg>","paste":"<svg viewBox=\"0 0 24 24\"><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\"/><rect x=\"8\" y=\"2\" width=\"8\" height=\"4\" rx=\"1\"/></svg>","clip":"<svg viewBox=\"0 0 24 24\"><path d=\"M9 3h6a1 1 0 0 1 1 1v2H8V4a1 1 0 0 1 1-1z\"/><path d=\"M8 5H6a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6\"/><path d=\"M16 5h2a2 2 0 0 1 2 2v4\"/><path d=\"M8 10h7M8 14h4\"/><path d=\"M14 16h7m-2-2 2 2-2 2\"/><path d=\"M21 20h-7m2-2-2 2 2 2\"/></svg>","trash":"<svg viewBox=\"0 0 24 24\"><polyline points=\"3 6 5 6 21 6\"/><path d=\"M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6\"/><path d=\"M10 11v6\"/><path d=\"M14 11v6\"/><path d=\"M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2\"/></svg>","external":"<svg viewBox=\"0 0 24 24\"><path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\"/><polyline points=\"15 3 21 3 21 9\"/><line x1=\"10\" y1=\"14\" x2=\"21\" y2=\"3\"/></svg>","cloud":"<svg viewBox=\"0 0 24 24\"><path d=\"M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z\"/></svg>","expand":"<svg viewBox=\"0 0 24 24\"><polyline points=\"15 3 21 3 21 9\"/><polyline points=\"9 21 3 21 3 15\"/><line x1=\"21\" y1=\"3\" x2=\"14\" y2=\"10\"/><line x1=\"3\" y1=\"21\" x2=\"10\" y2=\"14\"/></svg>","close":"<svg viewBox=\"0 0 24 24\"><line x1=\"18\" y1=\"6\" x2=\"6\" y2=\"18\"/><line x1=\"6\" y1=\"6\" x2=\"18\" y2=\"18\"/></svg>","locate":"<svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"3\"/><path d=\"M12 2v3m0 14v3M2 12h3m14 0h3\"/><circle cx=\"12\" cy=\"12\" r=\"8\"/></svg>","pulse":"<svg viewBox=\"0 0 24 24\"><polyline points=\"22 12 18 12 15 21 9 3 6 12 2 12\"/></svg>","fly":"<svg viewBox=\"0 0 24 24\"><polygon points=\"3 11 22 2 13 21 11 13 3 11\"/></svg>","mic":"<svg viewBox=\"0 0 24 24\"><path d=\"M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z\"/><path d=\"M19 10v2a7 7 0 0 1-14 0v-2\"/><line x1=\"12\" y1=\"19\" x2=\"12\" y2=\"23\"/><line x1=\"8\" y1=\"23\" x2=\"16\" y2=\"23\"/></svg>","pause":"<svg viewBox=\"0 0 24 24\"><rect x=\"6\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\"/><rect x=\"14\" y=\"4\" width=\"4\" height=\"16\" rx=\"1\"/></svg>","group":"<svg viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"4\" width=\"7\" height=\"16\" rx=\"1.5\"/><rect x=\"14\" y=\"4\" width=\"7\" height=\"16\" rx=\"1.5\"/><line x1=\"10\" y1=\"12\" x2=\"14\" y2=\"12\"/></svg>","login":"<svg viewBox=\"0 0 24 24\"><path d=\"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4\"/><polyline points=\"10 17 15 12 10 7\"/><line x1=\"15\" y1=\"12\" x2=\"3\" y2=\"12\"/></svg>","layout":"<svg viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><line x1=\"9\" y1=\"3\" x2=\"9\" y2=\"21\"/></svg>","shuffle":"<svg viewBox=\"0 0 24 24\"><polyline points=\"16 3 21 3 21 8\"/><line x1=\"4\" y1=\"20\" x2=\"21\" y2=\"3\"/><polyline points=\"21 16 21 21 16 21\"/><line x1=\"15\" y1=\"15\" x2=\"21\" y2=\"21\"/><line x1=\"4\" y1=\"4\" x2=\"9\" y2=\"9\"/></svg>","check":"<svg viewBox=\"0 0 24 24\"><polyline points=\"20 6 9 17 4 12\"/></svg>","play":"<svg viewBox=\"0 0 24 24\"><polygon points=\"6 4 20 12 6 20 6 4\"/></svg>","reply":"<svg viewBox=\"0 0 24 24\"><polyline points=\"9 14 4 9 9 4\"/><path d=\"M20 20v-7a4 4 0 0 0-4-4H4\"/></svg>","send":"<svg viewBox=\"0 0 24 24\"><line x1=\"22\" y1=\"2\" x2=\"11\" y2=\"13\"/><polygon points=\"22 2 15 22 11 13 2 9 22 2\"/></svg>","sparkle":"<svg viewBox=\"0 0 24 24\"><path d=\"M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z\"/></svg>","calendar":"<svg viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\"/><line x1=\"16\" y1=\"2\" x2=\"16\" y2=\"6\"/><line x1=\"8\" y1=\"2\" x2=\"8\" y2=\"6\"/><line x1=\"3\" y1=\"10\" x2=\"21\" y2=\"10\"/></svg>","calendar-plus":"<svg viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"18\" rx=\"2\"/><line x1=\"16\" y1=\"2\" x2=\"16\" y2=\"6\"/><line x1=\"8\" y1=\"2\" x2=\"8\" y2=\"6\"/><line x1=\"3\" y1=\"10\" x2=\"21\" y2=\"10\"/><line x1=\"12\" y1=\"13\" x2=\"12\" y2=\"19\"/><line x1=\"9\" y1=\"16\" x2=\"15\" y2=\"16\"/></svg>","star":"<svg viewBox=\"0 0 24 24\"><polygon points=\"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2\"/></svg>","terminal":"<svg viewBox=\"0 0 24 24\"><polyline points=\"4 17 10 11 4 5\"/><line x1=\"12\" y1=\"19\" x2=\"20\" y2=\"19\"/></svg>","download":"<svg viewBox=\"0 0 24 24\"><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"/><polyline points=\"7 10 12 15 17 10\"/><line x1=\"12\" y1=\"15\" x2=\"12\" y2=\"3\"/></svg>","back":"<svg viewBox=\"0 0 24 24\"><line x1=\"19\" y1=\"12\" x2=\"5\" y2=\"12\"/><polyline points=\"12 19 5 12 12 5\"/></svg>","undo":"<svg viewBox=\"0 0 24 24\"><polyline points=\"9 14 4 9 9 4\"/><path d=\"M4 9h10.5a5.5 5.5 0 0 1 0 11H11\"/></svg>","globe":"<svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9.5\"/><ellipse cx=\"12\" cy=\"12\" rx=\"4.2\" ry=\"9.5\"/><line x1=\"2.5\" y1=\"12\" x2=\"21.5\" y2=\"12\"/></svg>","split":"<svg viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><line x1=\"12\" y1=\"4\" x2=\"12\" y2=\"20\"/></svg>","volume":"<svg viewBox=\"0 0 24 24\"><polygon points=\"11 5 6 9 2 9 2 15 6 15 11 19 11 5\"/><path d=\"M15.54 8.46a5 5 0 0 1 0 7.07\"/><path d=\"M19.07 4.93a10 10 0 0 1 0 14.14\"/></svg>","volume-mute":"<svg viewBox=\"0 0 24 24\"><polygon points=\"11 5 6 9 2 9 2 15 6 15 11 19 11 5\"/><line x1=\"23\" y1=\"9\" x2=\"17\" y2=\"15\"/><line x1=\"17\" y1=\"9\" x2=\"23\" y2=\"15\"/></svg>","edit":"<svg viewBox=\"0 0 24 24\"><path d=\"M12 20h9\"/><path d=\"M16.5 3.5a2.12 2.12 0 1 1 3 3L7 19l-4 1 1-4Z\"/></svg>","save":"<svg viewBox=\"0 0 24 24\"><path d=\"M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z\"/><polyline points=\"17 21 17 13 7 13 7 21\"/><polyline points=\"7 3 7 8 15 8\"/></svg>","eye":"<svg viewBox=\"0 0 24 24\"><path d=\"M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z\"/><circle cx=\"12\" cy=\"12\" r=\"3\"/></svg>","wrap":"<svg viewBox=\"0 0 24 24\"><line x1=\"3\" y1=\"6\" x2=\"21\" y2=\"6\"/><path d=\"M3 12h15a3 3 0 1 1 0 6h-4\"/><polyline points=\"16 16 14 18 16 20\"/><line x1=\"3\" y1=\"18\" x2=\"9\" y2=\"18\"/></svg>","users":"<svg viewBox=\"0 0 24 24\"><path d=\"M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2\"/><circle cx=\"9\" cy=\"7\" r=\"4\"/><path d=\"M23 21v-2a4 4 0 0 0-3-3.87\"/><path d=\"M16 3.13a4 4 0 0 1 0 7.75\"/></svg>","clock":"<svg viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><polyline points=\"12 7 12 12 15.5 14\"/></svg>","chat":"<svg viewBox=\"0 0 24 24\"><path d=\"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z\"/></svg>","list":"<svg viewBox=\"0 0 24 24\"><line x1=\"8\" y1=\"6\" x2=\"21\" y2=\"6\"/><line x1=\"8\" y1=\"12\" x2=\"21\" y2=\"12\"/><line x1=\"8\" y1=\"18\" x2=\"21\" y2=\"18\"/><circle cx=\"4\" cy=\"6\" r=\"1\"/><circle cx=\"4\" cy=\"12\" r=\"1\"/><circle cx=\"4\" cy=\"18\" r=\"1\"/></svg>","paperclip":"<svg viewBox=\"0 0 24 24\"><path d=\"M21.44 11.05l-9.19 9.19a6 6 0 0 1-8.49-8.49l9.19-9.19a4 4 0 0 1 5.66 5.66l-9.2 9.19a2 2 0 0 1-2.83-2.83l8.49-8.48\"/></svg>","home":"<svg viewBox=\"0 0 24 24\"><path d=\"M3 10.5L12 3l9 7.5\"/><path d=\"M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5\"/></svg>","music":"<svg viewBox=\"0 0 24 24\"><path d=\"M9 18V5l12-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"18\" cy=\"16\" r=\"3\"/></svg>","timeline":"<svg viewBox=\"0 0 24 24\"><line x1=\"3\" y1=\"12\" x2=\"21\" y2=\"12\"/><circle cx=\"7\" cy=\"12\" r=\"2.2\"/><circle cx=\"13\" cy=\"12\" r=\"2.2\"/><circle cx=\"19\" cy=\"12\" r=\"2.2\"/></svg>","clusters":"<svg viewBox=\"0 0 24 24\"><circle cx=\"7\" cy=\"8\" r=\"3\"/><circle cx=\"17\" cy=\"7\" r=\"2.5\"/><circle cx=\"13\" cy=\"17\" r=\"3.5\"/></svg>","image":"<svg viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\"/><circle cx=\"8.5\" cy=\"8.5\" r=\"1.5\"/><polyline points=\"21 15 16 10 5 21\"/></svg>","video":"<svg viewBox=\"0 0 24 24\"><rect x=\"2\" y=\"6\" width=\"14\" height=\"12\" rx=\"2\"/><polygon points=\"23 8 16 12 23 16 23 8\"/></svg>","camera":"<svg viewBox=\"0 0 24 24\"><path d=\"M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z\"/><circle cx=\"12\" cy=\"13\" r=\"4\"/></svg>","plus":"<svg viewBox=\"0 0 24 24\"><line x1=\"12\" y1=\"5\" x2=\"12\" y2=\"19\"/><line x1=\"5\" y1=\"12\" x2=\"19\" y2=\"12\"/></svg>","minus":"<svg viewBox=\"0 0 24 24\"><line x1=\"5\" y1=\"12\" x2=\"19\" y2=\"12\"/></svg>","chevron-down":"<svg viewBox=\"0 0 24 24\"><polyline points=\"6 9 12 15 18 9\"/></svg>","chevron-right":"<svg viewBox=\"0 0 24 24\"><polyline points=\"9 18 15 12 9 6\"/></svg>","chevron-left":"<svg viewBox=\"0 0 24 24\"><polyline points=\"15 18 9 12 15 6\"/></svg>","folder":"<svg viewBox=\"0 0 24 24\"><path d=\"M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z\"/></svg>","file":"<svg viewBox=\"0 0 24 24\"><path d=\"M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z\"/><polyline points=\"14 2 14 8 20 8\"/></svg>","lock":"<svg viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"11\" width=\"18\" height=\"11\" rx=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"/></svg>","unlock":"<svg viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"11\" width=\"18\" height=\"11\" rx=\"2\"/><path d=\"M7 11V7a5 5 0 0 1 9.9-1\"/></svg>","menu":"<svg viewBox=\"0 0 24 24\"><line x1=\"3\" y1=\"6\" x2=\"21\" y2=\"6\"/><line x1=\"3\" y1=\"12\" x2=\"21\" y2=\"12\"/><line x1=\"3\" y1=\"18\" x2=\"21\" y2=\"18\"/></svg>","filter":"<svg viewBox=\"0 0 24 24\"><polygon points=\"22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3\"/></svg>","link":"<svg viewBox=\"0 0 24 24\"><path d=\"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71\"/><path d=\"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71\"/></svg>","phone":"<svg viewBox=\"0 0 24 24\"><rect x=\"6\" y=\"2\" width=\"12\" height=\"20\" rx=\"2\"/><line x1=\"12\" y1=\"18\" x2=\"12.01\" y2=\"18\"/></svg>","bell":"<svg viewBox=\"0 0 24 24\"><path d=\"M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9\"/><path d=\"M13.73 21a2 2 0 0 1-3.46 0\"/></svg>","mail":"<svg viewBox=\"0 0 24 24\"><rect x=\"2\" y=\"4\" width=\"20\" height=\"16\" rx=\"2\"/><polyline points=\"22 6 12 13 2 6\"/></svg>"};
function uxIco(name, sz) {
  const raw = UX_ICO_MAP[name];
  if (!raw) return '';
  const n = sz || 12;
  return raw.replace('<svg ', `<svg style="width:${n}px;height:${n}px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round;vertical-align:middle;flex-shrink:0" `);
}
function isLocalOrigin() {
  const h = location.hostname;
  return h === "127.0.0.1" || h === "localhost" || h === "[::1]";
}
function isAppFocused() {
  try {
    if (window.top && window.top.document && typeof window.top.document.hasFocus === "function") {
      return window.top.document.hasFocus();
    }
  } catch (e) {}
  return document.hasFocus();
}
function isViewportHidden() {
  if (document.hidden || window.innerWidth === 0 || window.innerHeight === 0) return true;
  try {
    const fe = window.frameElement;
    if (fe && fe.classList && fe.classList.contains("cb-frame") && !fe.classList.contains("active")) return true;
  } catch (e) {}
  return false;
}
const _UX_POLLERS = new Set();
const _UX_WAKE_HOOKS = new Set();
let _uxWakeTimer = 0, _uxLastActEmit = 0;
function _uxActHost() {
  try { if (window.top && window.top.document) return window.top; } catch (e) {}
  return window;
}
function uxIdleMs() {
  const ts = Number(_uxActHost().__UX_LAST_ACT__ || 0);
  return ts ? Math.max(0, Date.now() - ts) : 0;
}
function _uxWakeLocal(fromActivity) {
  clearTimeout(_uxWakeTimer);
  _uxWakeTimer = setTimeout(() => {
    if (isViewportHidden()) return;
    for (const p of _UX_POLLERS) p.wake(Boolean(fromActivity));
    for (const fn of _UX_WAKE_HOOKS) { try { fn(Boolean(fromActivity)); } catch (e) {} }
  }, 150);
}
function uxNotifyActiveFrameWake(force) {
  try {
    const fr = document.querySelector(".cb-frame.active");
    if (fr && fr.contentWindow) fr.contentWindow.postMessage({ type: "cb-wake", force: Boolean(force) }, location.origin);
  } catch (e) {}
}
function _uxHasSleeping() {
  for (const p of _UX_POLLERS) if (p.isSleeping && p.isSleeping()) return true;
  return false;
}
function uxMarkActive(forceWake) {
  const h = _uxActHost();
  const now = Date.now();
  const prev = Number(h.__UX_LAST_ACT__ || 0);
  h.__UX_LAST_ACT__ = now;
  const wokeFromIdle = Boolean(forceWake || (prev && (now - prev) >= 90000) || _uxHasSleeping());
  if (!wokeFromIdle) return;
  _uxWakeLocal(!forceWake);
  try {
    if (window.top && window.top !== window) window.top.postMessage({ type: "cb-wake", force: Boolean(forceWake) }, location.origin);
    else uxNotifyActiveFrameWake(Boolean(forceWake));
  } catch (e) {}
}
if (!_uxActHost().__UX_LAST_ACT__) _uxActHost().__UX_LAST_ACT__ = Date.now();
for (const _ev of ["pointerdown", "keydown", "wheel", "touchstart"]) {
  window.addEventListener(_ev, () => uxMarkActive(false), { passive: true, capture: true });
}
window.addEventListener("pointermove", () => {
  const now = Date.now();
  if (now - _uxLastActEmit < 1500) return;
  _uxLastActEmit = now;
  uxMarkActive(false);
}, { passive: true, capture: true });
function _uxPollNotify(fnName, onlyIfVisible) {
  if (onlyIfVisible && isViewportHidden()) return;
  for (const p of _UX_POLLERS) if (p[fnName]) p[fnName]();
}
window.addEventListener("message", (ev) => {
  if (ev.origin !== location.origin || !ev.data) return;
  if (ev.data.type === "cb-hide") return _uxPollNotify("onHide", false);
  if (ev.data.type === "cb-chrome") return _uxPollNotify("onShow", true);
  if (ev.data.type === "cb-blur") return _uxPollNotify("reschedule", false);
  if (ev.data.type !== "cb-wake") return;
  _uxActHost().__UX_LAST_ACT__ = Date.now();
  _uxPollNotify("onShow", false);
  _uxWakeLocal(!ev.data.force);
});
document.addEventListener("visibilitychange", () => {
  if (!isViewportHidden()) { _uxPollNotify("onShow", false); uxMarkActive(true); }
  else _uxPollNotify("onHide", false);
});
window.addEventListener("focus", () => { if (!isViewportHidden()) uxMarkActive(true); });
window.addEventListener("blur", () => {
  _uxPollNotify("reschedule", false);
  if (window.top === window) {
    const fr = document.querySelector(".cb-frame.active");
    if (fr && fr.contentWindow) try { fr.contentWindow.postMessage({ type: "cb-blur" }, location.origin); } catch (e) {}
  }
});
let _uxWasHidden = isViewportHidden();
window.addEventListener("resize", () => {
  const hidden = isViewportHidden();
  const becameVisible = _uxWasHidden && !hidden;
  _uxWasHidden = hidden;
  if (becameVisible) { _uxPollNotify("onShow", false); uxMarkActive(true); }
  else if (hidden) _uxPollNotify("onHide", false);
});
function bindVisibilityWake(onWake, opts = {}) {
  const minMs = Number(opts.minMs != null ? opts.minMs : (isLocalOrigin() ? 800 : 3000));
  let wasHidden = isViewportHidden(), lastTs = 0;
  const fire = () => {
    if (isViewportHidden()) { wasHidden = true; return; }
    const now = Date.now();
    if (lastTs && (now - lastTs) < minMs) return;
    lastTs = now;
    onWake();
  };
  window.addEventListener("message", (ev) => {
    if (!ev || ev.origin !== location.origin || !ev.data || ev.data.type !== "cb-chrome") return;
    const h = isViewportHidden();
    const becameVisible = wasHidden && !h;
    wasHidden = h;
    if (becameVisible) fire();
  });
  _UX_WAKE_HOOKS.add(fire);
}
function uxCapMapSet(map, key, val, maxSize) {
  if (map.size >= maxSize && !map.has(key)) map.delete(map.keys().next().value);
  map.set(key, val);
  return val;
}
function createUXSingleFlight() {
  const map = new Map();
  return {
    has: (key) => map.has(key),
    keys: () => [...map.keys()],
    run: (key, fn) => {
      if (map.has(key)) return map.get(key);
      let raw;
      try { raw = fn(); } catch (err) { return Promise.reject(err); }
      const p = Promise.resolve(raw).finally(() => {
        if (map.get(key) === p) map.delete(key);
      });
      map.set(key, p);
      return p;
    },
    invalidate: (key) => {
      if (typeof key === "function") {
        for (const k of [...map.keys()]) if (key(k)) map.delete(k);
      } else if (key === undefined) {
        map.clear();
      } else {
        map.delete(key);
      }
    },
  };
}
function createUXBlobUrlCache(opts = {}) {
  const max = Math.max(1, Number(opts.max || 128));
  const fallbackTtlMs = Number(opts.fallbackTtlMs != null ? opts.fallbackTtlMs : 295000);
  const marginMs = Number(opts.marginMs != null ? opts.marginMs : 5000);
  const minTtlMs = Number(opts.minTtlMs != null ? opts.minTtlMs : 0);
  const negTtlMs = Number(opts.negTtlMs != null ? opts.negTtlMs : 0);
  const cache = new Map();
  const sf = createUXSingleFlight();
  const active = new Map();
  const revoke = (rec) => {
    if (rec && typeof rec.url === "string" && rec.url.startsWith("blob:")) {
      try { URL.revokeObjectURL(rec.url); } catch (_) {}
    }
  };
  const parseExp = (raw) => {
    if (typeof raw === "number" && Number.isFinite(raw) && raw > 0) return raw;
    if (typeof raw === "string" && raw) {
      const t = Date.parse(raw);
      if (Number.isFinite(t) && t > 0) return Math.max(minTtlMs ? Date.now() + minTtlMs : 0, t - marginMs);
    }
    return fallbackTtlMs > 0 ? (Date.now() + fallbackTtlMs) : 0;
  };
  const getEntry = (key) => {
    if (!cache.has(key)) return null;
    const rec = cache.get(key);
    if (rec.exp && Date.now() >= rec.exp) {
      cache.delete(key);
      revoke(rec);
      return null;
    }
    cache.delete(key);
    cache.set(key, rec);
    return rec;
  };
  const set = (key, url, exp) => {
    if (cache.has(key)) {
      const prev = cache.get(key);
      cache.delete(key);
      if (prev && prev.url !== url) revoke(prev);
    }
    while (cache.size >= max) {
      const oldK = cache.keys().next().value;
      const oldRec = cache.get(oldK);
      cache.delete(oldK);
      revoke(oldRec);
    }
    cache.set(key, { url: url || "", exp: Number(exp || 0) });
  };
  return {
    has: (key) => Boolean(getEntry(key)),
    get: (key) => { const r = getEntry(key); return r ? r.url : ""; },
    getEntry,
    set,
    delete: (key) => { active.delete(key); const prev = cache.get(key); cache.delete(key); revoke(prev); sf.invalidate(key); },
    prune: (keepFn) => {
      for (const [k, rec] of [...cache.entries()]) {
        if (!keepFn(k, rec)) { active.delete(k); cache.delete(k); revoke(rec); sf.invalidate(k); }
      }
      for (const k of sf.keys()) {
        if (!keepFn(k, null)) { active.delete(k); sf.invalidate(k); }
      }
    },
    clear: () => { active.clear(); for (const rec of cache.values()) revoke(rec); cache.clear(); sf.invalidate(); },
    resolve: (key, loader) => {
      const hit = getEntry(key);
      if (hit) return Promise.resolve(hit.url);
      return sf.run(key, async () => {
        const hit2 = getEntry(key);
        if (hit2) return hit2.url;
        const tok = {};
        active.set(key, tok);
        let res = null;
        try {
          try { res = await loader(); } catch (_) { res = { url: "", negTtlMs: opts.errTtlMs != null ? opts.errTtlMs : negTtlMs }; }
          const url = typeof res === "string" ? res : ((res && res.url) || "");
          const fresh = (active.get(key) === tok);
          if (url) {
            if (fresh) {
              const exp = (res && typeof res === "object" && res.exp != null) ? res.exp : parseExp(res && res.expiresAt);
              set(key, url, exp);
            }
            return url;
          }
          if (fresh) {
            const nttl = (res && typeof res === "object" && res.negTtlMs != null) ? Number(res.negTtlMs) : negTtlMs;
            if (nttl > 0) set(key, "", Date.now() + nttl);
          }
          return "";
        } finally {
          if (active.get(key) === tok) active.delete(key);
        }
      });
    },
  };
}
function createUXCoalescedRefresh(fn, mergeArgs) {
  const merge = typeof mergeArgs === "function"
    ? mergeArgs
    : (prev, next) => [Boolean((prev && prev[0]) || (next && next[0]))];
  let inFlight = null, pendingArgs = null, trailingPromise = null;
  const run = (...args) => {
    if (inFlight) {
      pendingArgs = pendingArgs ? merge(pendingArgs, args) : args;
      if (!trailingPromise) {
        trailingPromise = inFlight.catch(() => {}).then(() => {
          const next = pendingArgs;
          pendingArgs = null;
          trailingPromise = null;
          return next ? run(...next) : undefined;
        });
      }
      return trailingPromise;
    }
    let raw;
    try { raw = fn(...args); } catch (err) { raw = Promise.reject(err); }
    const p = Promise.resolve(raw).finally(() => {
      if (inFlight === p) inFlight = null;
    });
    inFlight = p;
    return p;
  };
  run.isBusy = () => Boolean(inFlight);
  return run;
}
function startVisibilityRaf(drawFn, onPause, opts = {}) {
  const { idleSleepMs = 0, blurSleepMs = 0, unfocusedFps = 0, isActive = null, shouldSleep = null } = opts;
  const unfocusedMinMs = unfocusedFps > 0 ? 1000 / unfocusedFps : 0;
  let rafId = 0, lastDrawTs = 0, sleeping = false, blurSince = 0, forceOnce = false;
  const canSleep = (ts, active) => {
    if (active) return false;
    if (shouldSleep && shouldSleep(ts)) return true;
    if (idleSleepMs > 0 && uxIdleMs() >= idleSleepMs) return true;
    if (!blurSleepMs) return false;
    if (isAppFocused()) { blurSince = 0; return false; }
    const now = ts || performance.now();
    if (!blurSince) blurSince = now;
    return (now - blurSince) >= blurSleepMs;
  };
  const stopRaf = (asSleep) => {
    if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    sleeping = asSleep;
    if (onPause) onPause();
  };
  const tick = (ts) => {
    rafId = 0;
    const active = Boolean(isActive && isActive(ts));
    if (isViewportHidden() || (!forceOnce && canSleep(ts, active))) { stopRaf(true); return; }
    const minMs = active || !unfocusedMinMs || isAppFocused() ? 0 : unfocusedMinMs;
    if (forceOnce || !lastDrawTs || !minMs || (ts - lastDrawTs) >= minMs) {
      lastDrawTs = ts;
      forceOnce = false;
      drawFn(ts);
    }
    if (!isViewportHidden() && !canSleep(ts, active)) rafId = requestAnimationFrame(tick);
    else stopRaf(true);
  };
  const wake = () => {
    sleeping = false; blurSince = 0; lastDrawTs = 0; forceOnce = true;
    if (!rafId && !isViewportHidden()) rafId = requestAnimationFrame(tick);
  };
  const poller = {
    wake, onShow: wake, onHide: () => stopRaf(false),
    reschedule() {
      if (isAppFocused()) { blurSince = 0; if (sleeping) wake(); }
      else if (!blurSince) blurSince = performance.now();
    },
    isSleeping() { return sleeping; },
  };
  _UX_POLLERS.add(poller);
  wake();
  return { wake, stop() { stopRaf(false); _UX_POLLERS.delete(poller); } };
}
function createAdaptivePoller(fn, opts = {}) {
  const local = isLocalOrigin();
  const readMs = (v, def) => (typeof v === "function" ? Number(v()) : Number(v != null ? v : def));
  const wakeMinMs = Number(opts.wakeMinMs != null ? opts.wakeMinMs : (local ? 800 : 4000));
  const activeIdleMs = Number(opts.activeIdleMs != null ? opts.activeIdleMs : 120000);
  const sleepAfterMs = Number(opts.sleepAfterMs != null ? opts.sleepAfterMs : 300000);
  let timer = 0, inFlight = false, lastRun = 0, sleeping = false, stopped = false;

  const isHidden = () => (opts.hidden ? Boolean(opts.hidden()) : isViewportHidden());
  const computeDelay = () => {
    const base = Math.max(500, local ? readMs(opts.localMs, 5000) : readMs(opts.remoteMs, readMs(opts.localMs, 30000)));
    const idle = uxIdleMs();
    const focused = isAppFocused();
    if (idle >= sleepAfterMs || (!focused && idle >= activeIdleMs)) return 0;
    if (!focused || idle >= activeIdleMs) {
      if (opts.idleMs === 0) return 0;
      return Math.max(base * 2, readMs(opts.idleMs, Math.max(base * 3, 120000)));
    }
    return base;
  };
  const schedule = (overrideMs) => {
    clearTimeout(timer); timer = 0;
    if (stopped) return;
    if (isHidden()) { sleeping = true; return; }
    const ms = overrideMs != null ? overrideMs : computeDelay();
    if (!ms || ms <= 0) { sleeping = true; return; }
    sleeping = false;
    timer = setTimeout(() => tick(false), ms);
  };
  const tick = async (isWake) => {
    clearTimeout(timer); timer = 0;
    if (stopped || isHidden()) { sleeping = true; return; }
    const now = Date.now();
    if (isWake && lastRun && (now - lastRun) < wakeMinMs) { schedule(); return; }
    if (!isWake && computeDelay() <= 0) { sleeping = true; return; }
    if (inFlight) { schedule(); return; }
    inFlight = true;
    lastRun = now;
    let err = false;
    try { await fn(Boolean(isWake)); } catch (e) { err = true; }
    finally {
      inFlight = false;
      if (err && opts.errorMs) schedule(readMs(opts.errorMs, 5000));
      else schedule();
    }
  };
  const api = {
    trigger(force = false) {
      if (stopped) return;
      if (force) lastRun = 0;
      tick(true);
    },
    wake(fromActivity = false) {
      if (stopped || isHidden()) return;
      if (sleeping || !fromActivity) tick(true);
      else if (!timer && !inFlight) schedule();
    },
    onHide() { clearTimeout(timer); timer = 0; sleeping = true; },
    isSleeping() { return sleeping && !stopped && !isHidden(); },
    reschedule() { if (!inFlight && !stopped) schedule(); },
    stop() { stopped = true; clearTimeout(timer); timer = 0; _UX_POLLERS.delete(api); },
  };
  _UX_POLLERS.add(api);
  if (opts.immediate) tick(true);
  else schedule();
  return api;
}
function createManagedSSE(url, opts = {}) {
  const local = isLocalOrigin();
  const activeIdleMs = Number(opts.activeIdleMs != null ? opts.activeIdleMs : 120000);
  const sleepAfterMs = Number(opts.sleepAfterMs != null ? opts.sleepAfterMs : 300000);
  const baseRetry = Number(opts.retryMs || 3500);
  const maxRetry = Number(opts.maxRetryMs || 60000);
  let es = null, retryTimer = 0, idleGuard = 0, backoff = baseRetry, stopped = false;

  const sleepRemainMs = () => {
    if (stopped || isViewportHidden()) return 0;
    const idle = uxIdleMs();
    const ms = Math.min(sleepAfterMs - idle, isAppFocused() ? Infinity : activeIdleMs - idle);
    return Math.max(0, ms);
  };
  const shouldSleep = () => sleepRemainMs() === 0;
  const clearIdleTimer = () => { if (idleGuard) { clearTimeout(idleGuard); idleGuard = 0; } };
  const armIdleSleep = () => {
    clearIdleTimer();
    if (!es) return;
    const rem = sleepRemainMs();
    if (rem <= 0) return closeES();
    idleGuard = setTimeout(() => { idleGuard = 0; armIdleSleep(); }, Math.min(rem + 250, 600000));
  };
  const closeES = () => {
    clearTimeout(retryTimer); retryTimer = 0;
    clearIdleTimer();
    if (es) { try { es.close(); } catch (e) {} es = null; }
  };
  const openES = () => {
    if (shouldSleep() || es) return;
    clearTimeout(retryTimer); retryTimer = 0;
    try {
      const conn = new EventSource(url);
      es = conn;
      armIdleSleep();
      conn.onopen = (ev) => { backoff = baseRetry; if (opts.onOpen) opts.onOpen(ev); };
      if (opts.onMessage) conn.onmessage = opts.onMessage;
      if (opts.events) {
        for (const [k, handler] of Object.entries(opts.events)) conn.addEventListener(k, handler);
      }
      conn.onerror = (ev) => {
        if (opts.onError) opts.onError(ev, conn);
        if (es === conn) { try { conn.close(); } catch (e) {} es = null; }
        clearIdleTimer();
        if (shouldSleep()) return;
        const delay = backoff;
        backoff = Math.min(maxRetry, Math.round(backoff * 2));
        retryTimer = setTimeout(openES, delay);
      };
    } catch (e) {}
  };
  const api = {
    wake() { if (!shouldSleep()) openES(); },
    onHide() { closeES(); },
    isSleeping() { return !es && !retryTimer && !stopped && !isViewportHidden(); },
    reschedule() { if (es) armIdleSleep(); },
    stop() { stopped = true; closeES(); _UX_POLLERS.delete(api); },
  };
  _UX_POLLERS.add(api);
  openES();
  return api;
}

const MONO_FONT = '"JetBrains Mono", "Cascadia Code", "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace';
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, m => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[m]));
}
function fmtBytes(b, units = ["B", "KB", "MB", "GB", "TB"]) {
  if (!b || b <= 0) return "0 B";
  let i = 0, v = b;
  while (v >= 1024 && i < units.length - 1) { v /= 1024; i++; }
  return (v >= 100 ? v.toFixed(0) : v >= 10 ? v.toFixed(1) : v.toFixed(2)) + " " + units[i];
}
function fmtAgo(val, opts = {}) {
  if (val == null || val === "" || (opts.isAge ? val < 0 : Number(val) < (opts.minEpoch || 1))) return opts.empty != null ? opts.empty : "";
  const sec = Math.max(0, opts.isAge ? Number(val) : (Date.now() / 1000 - Number(val)));
  if (opts.justNowSec && sec < opts.justNowSec) return opts.justNow || "just now";
  const suf = opts.suffix || "";
  if (sec < 60) return opts.minUnit === "m" ? `1m${suf}` : `${Math.floor(sec)}s${suf}`;
  if (sec < 3600) return `${Math.floor(sec / 60)}m${suf}`;
  if (sec < 86400) return `${Math.floor(sec / 3600)}h${suf}`;
  const days = Math.floor(sec / 86400);
  if (opts.yesterday && days === 1) return "Yesterday";
  if (opts.maxDays && days >= opts.maxDays) {
    const d = new Date(Number(val) * 1000);
    return d.getFullYear() !== new Date().getFullYear()
      ? `${d.toLocaleString("en-US", { month: "short" })} '${String(d.getFullYear()).slice(-2)}`
      : d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
  }
  if (opts.months && days >= 30) return `${Math.round(days / 30)}mo${suf}`;
  return `${days}d${suf}`;
}
function mulberry32(a) {
  return function() {
    let t = a += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
function strHash(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}
const _CANVAS_CACHE = new WeakMap();
const _CANVAS_RO = (typeof ResizeObserver === "function")
  ? new ResizeObserver((entries) => {
      for (const e of entries) {
        const entry = _CANVAS_CACHE.get(e.target);
        if (entry) { entry.W = e.contentRect.width; entry.H = e.contentRect.height; }
      }
    })
  : null;
function prepCanvas(canvas, maxDpr = 1.5) {
  if (!canvas) return null;
  let entry = _CANVAS_CACHE.get(canvas);
  if (!entry) {
    const r = canvas.getBoundingClientRect();
    entry = { W: r.width, H: r.height, ctx: canvas.getContext("2d") };
    if (_CANVAS_RO) {
      _CANVAS_CACHE.set(canvas, entry);
      _CANVAS_RO.observe(canvas);
    }
  }
  if (entry.W < 10 || entry.H < 10) {
    const r = canvas.getBoundingClientRect();
    if (r.width < 10 || r.height < 10) return null;
    entry.W = r.width;
    entry.H = r.height;
  }
  const W = entry.W, H = entry.H;
  const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
  const pw = Math.round(W * dpr), ph = Math.round(H * dpr);
  if (canvas.width !== pw || canvas.height !== ph) {
    canvas.width = pw;
    canvas.height = ph;
  }
  const ctx = entry.ctx;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);
  return { ctx, W, H, dpr, rect: { width: W, height: H } };
}
const _HEX_RGB_CACHE = new Map();
function hexRgb(hex) {
  const k = String(hex || "#2563eb");
  let hit = _HEX_RGB_CACHE.get(k);
  if (hit) return hit;
  const m = k.replace("#", "");
  const n = parseInt(m.length === 3 ? m[0] + m[0] + m[1] + m[1] + m[2] + m[2] : m, 16);
  hit = Number.isFinite(n) ? [(n >> 16) & 255, (n >> 8) & 255, n & 255] : [37, 99, 235];
  if (_HEX_RGB_CACHE.size > 256) _HEX_RGB_CACHE.clear();
  _HEX_RGB_CACHE.set(k, hit);
  return hit;
}
function rgba(hex, a) {
  const [r, g, b] = hexRgb(hex);
  return `rgba(${r},${g},${b},${a})`;
}
function hash01(str) { return (strHash(str) % 10000) / 10000; }
function drawPoly3D(ctx, pts, fill, stroke, lw = 1) {
  const n = pts.length;
  if (!n) return;
  ctx.beginPath();
  ctx.moveTo(pts[0].sx, pts[0].sy);
  for (let i = 1; i < n; i++) ctx.lineTo(pts[i].sx, pts[i].sy);
  ctx.closePath();
  if (fill) { ctx.fillStyle = fill; ctx.fill(); }
  if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
}
function pointInPoly(px, py, pts) {
  let inside = false;
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const xi = pts[i].sx != null ? pts[i].sx : pts[i].x, yi = pts[i].sy != null ? pts[i].sy : pts[i].y;
    const xj = pts[j].sx != null ? pts[j].sx : pts[j].x, yj = pts[j].sy != null ? pts[j].sy : pts[j].y;
    if (((yi > py) !== (yj > py)) && (px < (xj - xi) * (py - yi) / ((yj - yi) || 1e-9) + xi)) inside = !inside;
  }
  return inside;
}
function drawHubMiniBar(c, bx, by, bw, bh, segs, trackCol, totalOverride) {
  c.save();
  c.beginPath();
  c.roundRect(bx, by, bw, bh, bh * 0.5);
  c.fillStyle = trackCol || "rgba(203, 213, 225, 0.55)";
  c.fill();
  c.clip();
  let sum = 0;
  for (let i = 0; i < segs.length; i++) sum += (segs[i].v || 0);
  const tot = (totalOverride && totalOverride > 0) ? Math.max(totalOverride, sum) : sum;
  if (tot > 0 && sum > 0) {
    let cx = bx;
    for (let i = 0; i < segs.length; i++) {
      const sg = segs[i];
      if (!sg.v || sg.v <= 0) continue;
      const sw = (sg.v / tot) * bw;
      c.fillStyle = sg.col;
      c.fillRect(cx, by, Math.max(1.5, sw), bh);
      cx += sw;
    }
  }
  c.restore();
}
function detectUXFormFactor() {
  const w = window.innerWidth || 1280, h = window.innerHeight || 800;
  const shortSide = Math.min(w, h), longSide = Math.max(w, h);
  const aspect = w / Math.max(1, h);
  const hasTouch = (navigator.maxTouchPoints > 0) || Boolean(window.matchMedia && window.matchMedia("(pointer: coarse)").matches);
  let device = "desktop", layout = "desktop";
  if (shortSide <= 560) {
    device = "phone";
    layout = (w >= h) ? "horizontal" : "upright";
  } else if ((hasTouch && longSide <= 1400) || w <= 1080) {
    device = "tablet";
    layout = (aspect < 1.15) ? "upright" : "horizontal";
  }
  return { device, layout, w, h, aspect, hasTouch };
}
function ensureMobileUXStyle(scope = "") {
  if (document.getElementById("uxMobileStyle")) return;
  const s = scope ? scope + " " : "";
  const sShell = scope ? scope + ".shell" : ".shell";
  const u = 'html[data-ux-layout="upright"]';
  const h = 'html[data-ux-layout="horizontal"]';
  const m = 'html:is([data-ux-layout="upright"],[data-ux-layout="horizontal"])';
  const ph = 'html[data-ux-device="phone"]';
  const ms = `${m} ${s}`;
  const ps = `${ph} ${s}`;
  const st = document.createElement("style");
  st.id = "uxMobileStyle";
  st.textContent = `
    .ux-mgrid { flex: 1 1 0; min-height: 0; min-width: 0; display: flex; gap: 5px; overflow: hidden; }
    ${u} .ux-mgrid { flex-direction: column; }
    ${h} .ux-mgrid { flex-direction: row; }
    ${u} .ux-mstage { flex: 1 1 59% !important; min-height: 185px !important; width: 100% !important; }
    ${u}[data-ux-device="tablet"] .ux-mstage { flex: 1 1 62% !important; min-height: 240px !important; }
    ${h} .ux-mstage { flex: 1 1 58% !important; min-width: 220px !important; height: 100% !important; }
    .ux-mdock {
      display: flex; flex-direction: column; min-height: 0; min-width: 0; overflow: hidden;
      border: 1px solid var(--line-strong, #c8d0e0); background: var(--bg, #fff);
      transition: flex-basis 0.22s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .ux-mdock.ux-mdragging { transition: none !important; }
    ${u} .ux-mdock { flex: 0 0 41%; min-height: 165px; }
    ${u}[data-ux-device="tablet"] .ux-mdock { flex: 0 0 38%; min-height: 190px; }
    ${u}[data-ux-device="phone"] .ux-mdock { flex: 0 0 41%; min-height: 158px; }
    ${u} .ux-mdock.ux-mdock-collapsed { flex: 0 0 auto !important; min-height: 0 !important; }
    ${u} .ux-mdock.ux-mdock-collapsed :is(.ux-mbar, .ux-mbody) { display: none !important; }
    ${u} .ux-mgrid.ux-mgrid-collapsed > .ux-mstage { flex: 1 1 auto !important; min-height: 185px !important; }
    ${h} .ux-mdock { flex: 0 0 42%; min-width: 230px; max-width: 440px; }
    ${h}[data-ux-device="phone"] .ux-mdock { flex: 0 0 44%; min-width: 220px; max-width: 390px; }
    ${m} .ux-mdock.ux-mdock-expanded {
      position: fixed !important; inset: 0 !important; z-index: 55 !important;
      flex: none !important; width: 100% !important; max-width: none !important; min-width: 0 !important;
      height: 100vh !important; height: 100dvh !important; min-height: 0 !important;
      border: 0 !important; border-radius: 0 !important;
      padding: env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left) !important;
      background: var(--bg, #ffffff) !important; transition: none !important;
    }
    ${m}[data-cb-merged="1"] .ux-mdock.ux-mdock-expanded {
      top: var(--cb-bar-h, 34px) !important;
      height: calc(100vh - var(--cb-bar-h, 34px)) !important;
      height: calc(100dvh - var(--cb-bar-h, 34px)) !important;
      padding-top: 0 !important; border-top: 1px solid var(--line-strong, #c8d0e0) !important;
    }
    html[data-ux-dock-fs="1"]:not([data-cb-merged="1"]) :is(${s}.topbar, ${s}header.top) { z-index: 10 !important; }
    .ux-mhandle {
      display: none; flex: 0 0 auto; align-items: center; justify-content: center; gap: 6px;
      width: 100%; border: 0; appearance: none; -webkit-appearance: none;
      min-height: 15px; padding: 3px 10px 2px; background: var(--bg-sub, #f7f9fc);
      border-bottom: 1px solid var(--line, #e2e6f0);
      cursor: ns-resize; touch-action: none; user-select: none; -webkit-user-select: none;
    }
    ${u} .ux-mhandle { display: flex; }
    ${u}[data-ux-device="phone"] .ux-mhandle { min-height: 24px; padding: 4px 10px; }
    ${u} .ux-mdock.ux-mdock-collapsed .ux-mhandle { min-height: 24px; padding: 4px 10px; border-bottom: 0; }
    .ux-mgrip {
      width: 36px; height: 3.5px; border-radius: 999px;
      background: var(--line-strong, #c5cee0); transition: background 0.15s, width 0.15s;
    }
    .ux-mhandle:active .ux-mgrip, .ux-mdock.ux-mdragging .ux-mgrip { width: 44px; background: var(--pink, var(--accent, #2563eb)); }
    .ux-mhandle-lbl {
      display: none; font-family: var(--mono); font-size: 9px; font-weight: 800;
      letter-spacing: 0.05em; color: var(--muted, #697489); white-space: nowrap;
    }
    ${u} .ux-mdock.ux-mdock-collapsed .ux-mhandle-lbl { display: inline; }
    .ux-mhandle-chev {
      width: 11px; height: 11px; stroke: var(--muted, #697489); fill: none;
      stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round;
      transition: transform 0.2s ease; flex-shrink: 0;
    }
    ${u} .ux-mdock.ux-mdock-collapsed .ux-mhandle-chev { transform: rotate(180deg); }
    .ux-mbar {
      flex: 0 0 auto; display: flex; align-items: stretch; min-width: 0;
      background: var(--bg-sub, #f7f9fc); border-bottom: 1px solid var(--line, #e2e6f0);
    }
    .ux-mtabs {
      flex: 1 1 auto; min-width: 0; display: flex; align-items: stretch; gap: 2px; padding: 2px 4px;
      overflow-x: auto; scrollbar-width: none; -webkit-overflow-scrolling: touch; touch-action: pan-x;
    }
    .ux-mtabs::-webkit-scrollbar { display: none; }
    .ux-mfs-btn {
      flex: 0 0 auto; display: inline-flex; align-items: center; justify-content: center; gap: 4px;
      min-width: 30px; min-height: 24px; padding: 0 7px; border: 0;
      border-left: 1px solid var(--line, #e2e6f0); background: var(--bg-sub, #f7f9fc);
      color: var(--muted, #697489); font-family: var(--mono); font-size: 8.5px; font-weight: 800;
      letter-spacing: 0.03em; cursor: pointer; touch-action: manipulation; white-space: nowrap;
      transition: background 0.14s, color 0.14s;
    }
    .ux-mfs-btn svg {
      width: 12px; height: 12px; stroke: currentColor; fill: none;
      stroke-width: 2; stroke-linecap: round; stroke-linejoin: round; flex-shrink: 0;
    }
    .ux-mfs-btn:active, .ux-mdock.ux-mdock-expanded .ux-mfs-btn {
      color: var(--pink, var(--accent, #2563eb));
      background: var(--pink-soft, var(--accent-soft, rgba(37,99,235,0.08)));
    }
    .ux-mfs-btn:active { background: var(--pink-soft, var(--accent-soft, rgba(37,99,235,0.12))); }
    .ux-mdock.ux-mdock-expanded .ux-mfs-btn { padding: 0 10px; min-height: var(--ux-btn-h, 36px); }
    ${ps}.ux-mfs-btn { min-width: var(--ux-btn-h, 36px); min-height: var(--ux-btn-h, 36px); padding: 0 10px; font-size: 11px; }
    ${ps}.ux-mfs-btn svg { width: 15px; height: 15px; }
    .ux-mtab {
      position: relative; flex: 0 0 auto; font-family: var(--mono); font-size: 9px; font-weight: 800;
      letter-spacing: 0.03em; padding: 4px 7px; border: 1px solid transparent; background: transparent;
      color: var(--muted, #697489); cursor: pointer; white-space: nowrap; touch-action: manipulation;
      overflow: hidden;
    }
    .ux-mtab.active {
      color: var(--pink, var(--accent, #2563eb)); border-color: var(--pink, var(--accent, #2563eb));
      background: var(--pink-soft, var(--accent-soft, rgba(37,99,235,0.08)));
    }
    ${ps}.ux-mtab { min-height: var(--ux-btn-h-sm, 32px); padding: 4px 10px; font-size: 11px; border-radius: 6px; letter-spacing: 0.01em; }
    .ux-mbody { flex: 1 1 0; min-height: 0; display: flex; flex-direction: column; overflow: hidden; position: relative; }
    .ux-mdock.ux-mdock-expanded .ux-mbody { overscroll-behavior: contain; }
    .ux-mbody > * { display: none !important; }
    .ux-mbody > .ux-mpanel-active {
      display: flex !important; flex-direction: column !important; flex: 1 1 0 !important;
      min-height: 0 !important; max-height: none !important; max-width: none !important;
      width: 100% !important; height: 100% !important; border: 0 !important; margin: 0 !important;
    }
    .ux-mbody > .panel > .panel-h { padding: 1.5px 6px; font-size: 8.5px; }
    ${m} .ux-mhide { display: none !important; }
    ${m} ${sShell} {
      padding: max(4px, env(safe-area-inset-top)) max(6px, env(safe-area-inset-right)) max(5px, env(safe-area-inset-bottom)) max(6px, env(safe-area-inset-left));
      gap: 4px;
    }
    ${ms}.topbar { flex-wrap: nowrap; overflow: hidden; padding-bottom: 0; gap: 5px; }
    ${ms}.topbar :is(.top-l, .top-r) { flex-shrink: 0; }
    ${ms}.topbar .top-c { flex: 1 1 auto; min-width: 0; justify-content: flex-start; overflow: hidden; }
    ${ms}.topbar .top-c::-webkit-scrollbar { display: none; }
    ${ms}.tb-pop {
      position: fixed !important; top: max(38px, calc(env(safe-area-inset-top) + 34px));
      right: max(8px, env(safe-area-inset-right)) !important; left: auto !important;
      width: min(304px, calc(100vw - 16px)) !important; max-width: calc(100vw - 16px) !important;
      max-height: calc(100dvh - 52px) !important; overflow-y: auto !important;
      -webkit-overflow-scrolling: touch; z-index: 950 !important;
    }
    ${ms}.tb-pop.filters {
      left: max(8px, env(safe-area-inset-left)) !important;
      right: max(8px, env(safe-area-inset-right)) !important;
      width: auto !important;
    }
    ${ms}.tb-pop-mhdr { display: flex; }
    ${ms}.brand .sub { display: none; }
    ${ph}[data-in-iframe="1"] ${s}.topbar .brand { display: none !important; }
    ${ps}.brand h1 { font-size: 12px; }
    ${ps}.brand-ver { font-size: 8.5px; }
    ${ps}:is(.counter-card, .minimap-box) { display: none !important; }
    ${ps}.spotlight-card { width: calc(100% - 12px); left: 6px; bottom: 4px; padding: 2.5px 7px; border-radius: 6px; }
    ${ps}.spotlight-card .spot-head { margin-bottom: 0; }
    ${ps}.spotlight-card .spot-title { font-size: 9.5px; }
    ${ps}.spotlight-card .spot-badge { font-size: 8px; padding: 1px 6px; }
    ${ps}.spotlight-card :is(.spot-desc, .spot-cli, .spot-foot) { display: none !important; }
    ${h}[data-ux-device="phone"] ${s}.spotlight-card { display: none; }
    html[data-ux-device="tablet"] ${s}.counter-card { width: 175px; padding: 4px 7px; }
    html[data-ux-device="tablet"] ${s}.counter-card .big { font-size: 18px; }
    html[data-ux-device="tablet"] ${s}.spotlight-card { width: 255px; padding: 4px 7px; }
    ${ms}.btn { min-height: var(--ux-btn-h, 36px); padding: var(--ux-btn-pad, 0 12px); font-size: var(--ux-btn-fs, 12px); border-radius: var(--ux-btn-r, 8px); flex-shrink: 0; }
    ${ms}.btn.mini { min-height: var(--ux-btn-h-sm, 32px); padding: var(--ux-btn-pad-sm, 0 9px); font-size: var(--ux-btn-fs-sm, 11px); border-radius: 7px; }
    ${ms}.btn.ibtn { min-width: var(--ux-btn-h, 36px); min-height: var(--ux-btn-h, 36px); height: var(--ux-btn-h, 36px); padding: 0 8px; }
  `;
  document.head.appendChild(st);
}
function initResponsiveUX(cfg) {
  const stageEl = typeof cfg.stageEl === "string" ? document.querySelector(cfg.stageEl) : cfg.stageEl;
  ensureMobileUXStyle(cfg.scope || (stageEl && stageEl.closest && stageEl.closest(".ux-app") ? ".ux-app" : ""));
  const panels = (cfg.panels || []).map((p, ord) => ({
    ...p,
    _ord: ord,
    el: typeof p.el === "string" ? document.querySelector(p.el) : p.el,
  })).filter(p => p.el);
  if (!stageEl || !panels.length) return null;
  if (panels.some(p => Number.isFinite(Number(p.priority)))) {
    panels.sort((a, b) => {
      const pa = Number.isFinite(Number(a.priority)) ? Number(a.priority) : -Infinity;
      const pb = Number.isFinite(Number(b.priority)) ? Number(b.priority) : -Infinity;
      return pb !== pa ? pb - pa : a._ord - b._ord;
    });
  }

  if (cfg.hideSelector) document.querySelectorAll(cfg.hideSelector).forEach(el => el.classList.add("ux-mhide"));

  const stageOrig = { parent: stageEl.parentNode, next: stageEl.nextSibling };
  const panelOrig = panels.map(p => ({ parent: p.el.parentNode, next: p.el.nextSibling }));
  const mk = (tag, cls, attrs) => {
    const el = document.createElement(tag);
    if (cls) el.className = cls;
    if (attrs) for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    return el;
  };

  const gridEl = mk("div", "ux-mgrid");
  const dockEl = mk("div", "ux-mdock");
  const handleEl = mk("button", "ux-mhandle", { type: "button", "aria-expanded": "true", "aria-label": "Drag down or tap to collapse bottom panel" });
  handleEl.innerHTML = `<span class="ux-mgrip"></span><span class="ux-mhandle-lbl"></span><svg class="ux-mhandle-chev" viewBox="0 0 24 24" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`;
  const handleLbl = handleEl.querySelector(".ux-mhandle-lbl");
  const barEl = mk("div", "ux-mbar");
  const tabsEl = mk("div", "ux-mtabs", { role: "tablist" });
  const fsBtn = mk("button", "ux-mfs-btn", { type: "button" });
  barEl.append(tabsEl, fsBtn);
  const bodyEl = mk("div", "ux-mbody");
  dockEl.append(handleEl, barEl, bodyEl);

  let activeIdx = 0, dockMode = "normal";
  let curInfo = { layout: "desktop", device: "desktop" };
  let dragState = null, dragRaf = 0, suppressClickUntil = 0, lastTouchEndTs = 0;
  const fsOverlayId = "ux-mdock-fs:" + Math.random().toString(36).slice(2, 8);
  const ICO_FS_ON = `<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="15 3 21 3 21 9"/><polyline points="9 21 3 21 3 15"/><line x1="21" y1="3" x2="14" y2="10"/><line x1="3" y1="21" x2="10" y2="14"/></svg>`;
  const ICO_FS_OFF = `<svg viewBox="0 0 24 24" aria-hidden="true"><polyline points="4 14 10 14 10 20"/><polyline points="20 10 14 10 14 4"/><line x1="14" y1="10" x2="21" y2="3"/><line x1="3" y1="21" x2="10" y2="14"/></svg><span>EXIT</span>`;

  function notifyResize(delayMs = 0) {
    if (!cfg.onLayoutChange) return;
    requestAnimationFrame(() => requestAnimationFrame(() => cfg.onLayoutChange(curInfo)));
    if (delayMs > 0) setTimeout(() => cfg.onLayoutChange(curInfo), delayMs);
  }
  function syncFsBtn() {
    const isExp = dockMode === "expanded";
    fsBtn.innerHTML = isExp ? ICO_FS_OFF : ICO_FS_ON;
    fsBtn.setAttribute("aria-pressed", isExp ? "true" : "false");
    setUXTip(fsBtn, isExp ? "Restore split view" : "Expand panel to full screen", isExp ? "Exit full screen panel" : "Expand panel to full screen");
  }
  function syncHandleLabel() {
    const cur = panels[activeIdx];
    if (handleLbl) handleLbl.textContent = cur ? cur.label : "PANEL";
    handleEl.setAttribute("aria-expanded", dockMode === "collapsed" ? "false" : "true");
    handleEl.setAttribute("aria-label", dockMode === "expanded"
      ? "Drag down or tap to exit full screen panel"
      : (dockMode === "collapsed" ? "Drag up or tap to reopen bottom panel" : "Drag down or tap to collapse bottom panel"));
  }
  function setDockMode(nextMode, silent = false) {
    const want = (nextMode === "expanded" && curInfo.layout !== "desktop") ? "expanded"
      : (nextMode === "collapsed" && curInfo.layout === "upright") ? "collapsed"
      : "normal";
    dockEl.style.flexBasis = "";
    dockEl.classList.remove("ux-mdragging");
    const prev = dockMode;
    const changed = prev !== want;
    dockMode = want;
    const isExp = want === "expanded";
    dockEl.classList.toggle("ux-mdock-expanded", isExp);
    dockEl.classList.toggle("ux-mdock-collapsed", want === "collapsed");
    gridEl.classList.toggle("ux-mgrid-collapsed", want === "collapsed");
    if (isExp) document.documentElement.setAttribute("data-ux-dock-fs", "1");
    else document.documentElement.removeAttribute("data-ux-dock-fs");
    if (prev !== "expanded" && isExp) {
      if (typeof window.uxNavPushOverlay === "function") {
        window.uxNavPushOverlay(fsOverlayId, () => { setDockMode("normal"); return true; }, () => dockMode === "expanded");
      }
      syncFsBtn();
    } else if (prev === "expanded" && !isExp) {
      if (typeof window.uxNavPopOverlay === "function") window.uxNavPopOverlay(fsOverlayId);
      syncFsBtn();
    }
    syncHandleLabel();
    if (silent) return;
    if (isExp || prev === "expanded") {
      const cur = panels[activeIdx];
      if (cur && cur.onShow) requestAnimationFrame(() => cur.onShow(curInfo));
    }
    notifyResize(changed ? ((isExp || prev === "expanded") ? 180 : 240) : 0);
  }
  const toggleHandle = () => setDockMode(dockMode === "normal" ? "collapsed" : "normal");

  syncFsBtn();
  fsBtn.addEventListener("click", (ev) => {
    ev.stopPropagation();
    if (performance.now() < suppressClickUntil) return;
    setDockMode(dockMode === "expanded" ? "normal" : "expanded");
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key !== "Escape" || dockMode !== "expanded") return;
    if (document.querySelector(".modal-bg.show, .modal-bg.open, .canvas-preview.show, .tb-pop.open, .ctx-menu.show")) return;
    ev.preventDefault();
    setDockMode("normal");
  });
  if (typeof MutationObserver === "function") {
    const stageObs = new MutationObserver(() => {
      if (dockMode !== "expanded") return;
      if (stageEl.querySelector(".reader-panel.open, .job-solar-dock.open, .solar-dock.open, .canvas-preview.show:not(.fullscreen)")) {
        setDockMode("normal");
      }
    });
    stageObs.observe(stageEl, { subtree: true, attributes: true, attributeFilter: ["class", "style"] });
  }

  const tabBtns = panels.map((p, idx) => {
    const b = mk("button", "ux-mtab", { type: "button", role: "tab", "aria-selected": "false" });
    b.dataset.mtab = p.id;
    b.textContent = p.label;
    b.addEventListener("click", () => {
      if (performance.now() < suppressClickUntil) return;
      if (dockMode === "collapsed") setDockMode("normal");
      setActive(idx, true);
    });
    tabsEl.appendChild(b);
    return b;
  });

  function setActive(idx, scrollTab = false) {
    if (!panels.length) return;
    activeIdx = ((idx % panels.length) + panels.length) % panels.length;
    panels.forEach((p, i) => p.el.classList.toggle("ux-mpanel-active", i === activeIdx));
    tabBtns.forEach((b, i) => {
      const on = i === activeIdx;
      b.classList.toggle("active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    if (scrollTab && tabBtns[activeIdx]) {
      try { tabBtns[activeIdx].scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" }); } catch (e) {}
    }
    syncHandleLabel();
    const cur = panels[activeIdx];
    if (cur && cur.onShow) requestAnimationFrame(() => cur.onShow(curInfo));
    if (cfg.onTabChange) requestAnimationFrame(() => cfg.onTabChange(cur, activeIdx, curInfo));
  }

  // Collapsible upright bottom panel: finger drag/swipe on handle, tab strip, or top-of-scroll body
  function findScrollableAncestor(target, boundary) {
    let el = target && target.nodeType === 1 ? target : null;
    while (el && el !== boundary && el !== document.body) {
      const oy = window.getComputedStyle(el).overflowY;
      if ((oy === "auto" || oy === "scroll" || oy === "overlay") && el.scrollHeight > el.clientHeight + 2) return el;
      el = el.parentElement;
    }
    return null;
  }
  function defaultOpenPx() {
    const gh = gridEl.clientHeight || Math.round(window.innerHeight * 0.85);
    return Math.max(170, Math.round(gh * (curInfo.device === "phone" ? 0.45 : 0.44)));
  }
  function startDrag(zone, x, y, target, isMouse) {
    if (curInfo.layout !== "upright" || (dockMode === "expanded" && zone !== "handle")) return;
    let scrollEl = null;
    if (zone === "body") {
      if (dockMode === "collapsed") return;
      if (target && target.closest && target.closest("input, textarea, select, [contenteditable], canvas")) return;
      scrollEl = findScrollableAncestor(target, bodyEl);
      if (scrollEl && scrollEl.scrollTop > 1) return;
    }
    const openPx = dockMode === "collapsed" ? defaultOpenPx() : Math.max(165, dockEl.getBoundingClientRect().height || defaultOpenPx());
    const minPx = Math.max(26, handleEl.getBoundingClientRect().height || 26);
    dragState = {
      zone, isMouse: Boolean(isMouse), scrollEl,
      startX: x, startY: y, lastY: y, lastTs: performance.now(), velY: 0,
      startMode: dockMode, openPx, minPx, locked: false, aborted: false, moved: false,
    };
  }
  function moveDrag(x, y, ev) {
    const ds = dragState;
    if (!ds || ds.aborted) return;
    const dx = x - ds.startX, dy = y - ds.startY;
    if (!ds.locked) {
      const thresh = ds.zone === "handle" ? 14 : 6;
      if (Math.abs(dx) < thresh && Math.abs(dy) < thresh) return;
      ds.moved = true;
      const badDrag = ds.startMode === "expanded" ? !(dy > 10 && dy > Math.abs(dx) * 1.4)
        : ds.zone === "handle" ? (Math.abs(dx) > Math.abs(dy) * 1.4)
        : ds.zone === "tabs" ? !(dy > 12 && dy > Math.abs(dx) * 1.4)
        : ((ds.scrollEl && ds.scrollEl.scrollTop > 1) || !(dy > 14 && dy > Math.abs(dx) * 1.5));
      if (badDrag) { ds.aborted = true; return; }
      ds.locked = true;
      if (ds.startMode !== "expanded") {
        dockEl.classList.add("ux-mdragging");
        if (ds.startMode === "collapsed") dockEl.classList.remove("ux-mdock-collapsed");
      }
    }
    if (ev && ev.cancelable) ev.preventDefault();
    const now = performance.now();
    ds.velY = (y - ds.lastY) / Math.max(1, now - ds.lastTs);
    ds.lastY = y;
    ds.lastTs = now;
    if (ds.startMode === "expanded") return;
    const baseH = ds.startMode === "collapsed" ? ds.minPx : ds.openPx;
    const maxH = Math.max(ds.openPx + 24, gridEl.clientHeight || window.innerHeight);
    dockEl.style.flexBasis = Math.round(Math.max(ds.minPx, Math.min(maxH, baseH - dy))) + "px";
    if (!dragRaf && cfg.onLayoutChange) {
      dragRaf = requestAnimationFrame(() => { dragRaf = 0; cfg.onLayoutChange(curInfo); });
    }
  }
  function endDrag(cancelled = false) {
    const ds = dragState;
    if (!ds) return;
    dragState = null;
    if (dragRaf) { cancelAnimationFrame(dragRaf); dragRaf = 0; }
    if (!ds.locked) {
      if (!ds.isMouse && !cancelled && !ds.moved && !ds.aborted && ds.zone === "handle") {
        suppressClickUntil = performance.now() + 350;
        toggleHandle();
      }
      return;
    }
    suppressClickUntil = performance.now() + 350;
    if (cancelled) {
      if (ds.startMode !== "expanded") setDockMode(ds.startMode);
      return;
    }
    const dy = ds.lastY - ds.startY;
    if (ds.startMode === "expanded") {
      if (dy > 44 || (dy > 18 && ds.velY > 0.32)) setDockMode("normal");
      return;
    }
    if (ds.zone === "handle" && Math.abs(dy) < 22) {
      setDockMode(ds.startMode === "collapsed" ? "normal" : "collapsed");
      return;
    }
    if (ds.startMode === "normal" && ds.zone === "handle" && (dy < -56 || (dy < -28 && ds.velY < -0.45))) {
      setDockMode("expanded");
      return;
    }
    const curH = dockEl.getBoundingClientRect().height;
    const midH = ds.minPx + (ds.openPx - ds.minPx) * (ds.startMode === "collapsed" ? 0.30 : 0.62);
    const wantOpen = ds.startMode === "collapsed"
      ? (dy < -32 || (dy < -14 && ds.velY < -0.32) || curH > midH)
      : !(dy > 44 || (dy > 18 && ds.velY > 0.32) || curH < midH);
    setDockMode(wantOpen ? "normal" : "collapsed");
  }

  for (const [el, zone] of [[handleEl, "handle"], [tabsEl, "tabs"], [bodyEl, "body"]]) {
    el.addEventListener("touchstart", (ev) => {
      if (ev.touches.length === 1) startDrag(zone, ev.touches[0].clientX, ev.touches[0].clientY, ev.target, false);
    }, { passive: true });
  }
  window.addEventListener("touchmove", (ev) => {
    if (!dragState || dragState.isMouse) return;
    if (ev.touches.length !== 1) { endDrag(true); return; }
    moveDrag(ev.touches[0].clientX, ev.touches[0].clientY, ev);
  }, { passive: false });
  for (const [evName, cancel] of [["touchend", false], ["touchcancel", true]]) {
    window.addEventListener(evName, () => {
      if (dragState && !dragState.isMouse) { lastTouchEndTs = performance.now(); endDrag(cancel); }
    }, { passive: true });
  }

  handleEl.addEventListener("mousedown", (ev) => {
    if (ev.button !== 0 || (performance.now() - lastTouchEndTs) < 500) return;
    startDrag("handle", ev.clientX, ev.clientY, ev.target, true);
  });
  window.addEventListener("mousemove", (ev) => { if (dragState && dragState.isMouse) moveDrag(ev.clientX, ev.clientY, ev); });
  window.addEventListener("mouseup", () => { if (dragState && dragState.isMouse) endDrag(false); });
  handleEl.addEventListener("click", () => {
    if (performance.now() < suppressClickUntil || curInfo.layout !== "upright") return;
    toggleHandle();
  });

  let mountedMobile = false;
  function mountMobile() {
    if (mountedMobile) return;
    mountedMobile = true;
    stageOrig.parent.insertBefore(gridEl, stageEl);
    stageEl.classList.add("ux-mstage");
    gridEl.append(stageEl, dockEl);
    panels.forEach(p => bodyEl.appendChild(p.el));
    setActive(activeIdx, false);
  }
  function restoreDesktop() {
    if (!mountedMobile) return;
    mountedMobile = false;
    dragState = null;
    if (dragRaf) { cancelAnimationFrame(dragRaf); dragRaf = 0; }
    setDockMode("normal", true);
    stageEl.classList.remove("ux-mstage");
    stageOrig.parent.insertBefore(stageEl, stageOrig.next && stageOrig.next.parentNode === stageOrig.parent ? stageOrig.next : gridEl);
    panels.forEach((p, i) => {
      p.el.classList.remove("ux-mpanel-active");
      const orig = panelOrig[i];
      if (orig && orig.parent) {
        orig.parent.insertBefore(p.el, orig.next && orig.next.parentNode === orig.parent ? orig.next : null);
      }
    });
    if (gridEl.parentNode) gridEl.parentNode.removeChild(gridEl);
  }

  function applyLayout(force = false) {
    const info = detectUXFormFactor();
    const changed = force || info.layout !== curInfo.layout || info.device !== curInfo.device;
    curInfo = info;
    document.documentElement.dataset.uxLayout = info.layout;
    document.documentElement.dataset.uxDevice = info.device;
    if (info.layout === "desktop") restoreDesktop();
    else {
      mountMobile();
      if (info.layout !== "upright" && dockMode === "collapsed") setDockMode("normal", true);
    }
    if (changed) {
      syncHandleLabel();
      notifyResize();
    }
  }

  let rszRaf = 0;
  window.addEventListener("resize", () => {
    if (rszRaf) cancelAnimationFrame(rszRaf);
    rszRaf = requestAnimationFrame(() => { rszRaf = 0; applyLayout(false); });
  });
  window.addEventListener("orientationchange", () => setTimeout(() => applyLayout(true), 120));

  applyLayout(true);
  return {
    getInfo: () => curInfo,
    isMobile: () => curInfo.layout !== "desktop",
    isCollapsed: () => dockMode === "collapsed",
    setCollapsed: (v) => setDockMode(v ? "collapsed" : (dockMode === "collapsed" ? "normal" : dockMode)),
    isExpanded: () => dockMode === "expanded",
    setExpanded: (v) => setDockMode(v ? "expanded" : (dockMode === "expanded" ? "normal" : dockMode)),
    getActiveTab: () => (panels[activeIdx] ? panels[activeIdx].id : null),
    getTabs: () => panels.map(p => p.id),
    setTab: (id) => { const i = panels.findIndex(p => p.id === id); if (i >= 0) setActive(i, true); },
    focusTab: (id) => {
      if (curInfo.layout === "desktop") return;
      const i = panels.findIndex(p => p.id === id);
      if (i >= 0) {
        if (dockMode === "collapsed") setDockMode("normal");
        setActive(i, true);
      }
    },
    pause: () => {},
    sync: () => applyLayout(true),
  };
}
function setUXTip(el, text, label = null) {
  if (!el) return;
  const t = String(text || "").trim();
  if (t) {
    el.dataset.tip = t;
    el.removeAttribute("title");
    el.setAttribute("aria-label", label ? String(label).trim() : t);
  }
}
function initUXTooltips() {
  if (typeof document === "undefined" || !document.addEventListener || window.__uxTooltipsInit) return;
  window.__uxTooltipsInit = true;
  const TIP_SEL = 'button, a.btn, [role="button"], .tb-ibtn, .tb-pill, .cam-pill, .cb-ibtn';
  let tipEl = null, activeEl = null, lpTimer = 0, hideTimer = 0;
  let lpStart = null, suppressClickEl = null, suppressClickUntil = 0;

  function ensureTipEl() {
    if (tipEl && tipEl.parentNode) return tipEl;
    tipEl = document.createElement("div");
    tipEl.className = "ux-tip";
    tipEl.setAttribute("role", "tooltip");
    document.body.appendChild(tipEl);
    return tipEl;
  }
  function getTipText(el) {
    if (!el || el.closest(".ux-mhandle")) return "";
    const tAttr = el.getAttribute("title");
    if (tAttr && tAttr.trim()) {
      el.dataset.tip = tAttr.trim();
      el.removeAttribute("title");
    }
    return (el.dataset.tip || el.getAttribute("aria-label") || "").trim();
  }
  function hideTip() {
    clearTimeout(hideTimer);
    activeEl = null;
    if (tipEl) tipEl.classList.remove("show");
  }
  function showTip(el, autoHideMs = 0) {
    const txt = getTipText(el);
    if (!txt) return false;
    const box = ensureTipEl();
    activeEl = el;
    box.textContent = txt;
    box.classList.add("show");
    const r = el.getBoundingClientRect();
    const bw = box.offsetWidth || 120, bh = box.offsetHeight || 24;
    const vw = window.innerWidth || 390, vh = window.innerHeight || 844;
    const left = Math.max(8, Math.min(vw - bw - 8, Math.round(r.left + r.width / 2 - bw / 2)));
    const above = r.top - bh - 7;
    const top = above >= 8 ? Math.round(above) : Math.min(vh - bh - 8, Math.round(r.bottom + 7));
    box.style.left = left + "px";
    box.style.top = top + "px";
    clearTimeout(hideTimer);
    if (autoHideMs > 0) hideTimer = setTimeout(hideTip, autoHideMs);
    return true;
  }
  function pickTarget(node) {
    const el = node && node.closest ? node.closest(TIP_SEL) : null;
    return (el && !el.closest(".ux-mhandle")) ? el : null;
  }

  document.addEventListener("mouseover", (ev) => {
    if (performance.now() < suppressClickUntil) return;
    const el = pickTarget(ev.target);
    if (el && el !== activeEl && getTipText(el)) showTip(el);
  }, true);
  document.addEventListener("mouseout", (ev) => {
    if (activeEl && (!ev.relatedTarget || !activeEl.contains(ev.relatedTarget))) hideTip();
  }, true);
  document.addEventListener("focusin", (ev) => {
    const el = pickTarget(ev.target);
    if (el && getTipText(el)) showTip(el);
  }, true);
  document.addEventListener("focusout", () => { hideTip(); }, true);
  document.addEventListener("keydown", (ev) => { if (ev.key === "Escape") hideTip(); }, true);
  window.addEventListener("scroll", hideTip, true);

  // Touch long-press hint (420ms hold, zero accidental click activation)
  document.addEventListener("touchstart", (ev) => {
    clearTimeout(lpTimer);
    lpStart = null;
    if (!ev.touches || ev.touches.length !== 1) return;
    const el = pickTarget(ev.target);
    if (!el || !getTipText(el)) { hideTip(); return; }
    const t = ev.touches[0];
    lpStart = { el, x: t.clientX, y: t.clientY, triggered: false };
    lpTimer = setTimeout(() => {
      if (!lpStart || lpStart.el !== el) return;
      lpStart.triggered = true;
      suppressClickEl = el;
      suppressClickUntil = performance.now() + 750;
      showTip(el, 2400);
    }, 420);
  }, { passive: true, capture: true });
  document.addEventListener("touchmove", (ev) => {
    if (!lpStart || !ev.touches || !ev.touches.length) return;
    const t = ev.touches[0];
    if (Math.hypot(t.clientX - lpStart.x, t.clientY - lpStart.y) > 10) {
      clearTimeout(lpTimer);
      lpStart = null;
    }
  }, { passive: true, capture: true });
  const endTouch = () => {
    clearTimeout(lpTimer);
    if (lpStart && lpStart.triggered) {
      suppressClickUntil = performance.now() + 750;
      clearTimeout(hideTimer);
      hideTimer = setTimeout(hideTip, 2200);
    }
    lpStart = null;
  };
  document.addEventListener("touchend", endTouch, { passive: true, capture: true });
  document.addEventListener("touchcancel", endTouch, { passive: true, capture: true });
  document.addEventListener("contextmenu", (ev) => {
    if ((lpStart && lpStart.triggered) || performance.now() < suppressClickUntil) ev.preventDefault();
  }, true);
  document.addEventListener("click", (ev) => {
    if (performance.now() < suppressClickUntil && suppressClickEl && (ev.target === suppressClickEl || suppressClickEl.contains(ev.target))) {
      ev.preventDefault();
      ev.stopImmediatePropagation();
      suppressClickEl = null;
      return;
    }
    hideTip();
  }, true);
}
function _uxOnReady(fn) {
  if (typeof document === "undefined") return;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn, { once: true });
  else fn();
}
_uxOnReady(initUXTooltips);
/* Priority+ Mobile Overflow Dropdown: moves overflowing topbar/toolbar controls into a labeled dropdown (no horizontal scrolling) */
const _UX_OV_BARS = [];
const _UX_OV_RIGHT_SEL = ":scope > .top-r, :scope > .tb-r, :scope > .ag-top-r";
function _uxOvLabel(el, txtEl) {
  const txt = ((txtEl || el).textContent || "").replace(/\s+/g, " ").trim();
  if (txt && txt.length > 1 && !/^[×✕⋮⋯+−-]+$/.test(txt)) return "";
  const raw = el.getAttribute("aria-label") || el.getAttribute("title") || el.getAttribute("data-ux-tip") || "";
  return raw.replace(/\s*\([^)]*\)\s*/g, " ").split(/[·:—–]/)[0].trim().slice(0, 28);
}
function _uxTagOvLbl(el) {
  const target = el.matches(".cat-tab") ? (el.querySelector(".lbl") || el) : el;
  const lbl = _uxOvLabel(el, target);
  if (lbl) target.setAttribute("data-ux-ov-lbl", lbl);
}
function _uxIsMobOvMode() {
  const r = document.documentElement;
  return (window.innerWidth || 1280) <= 900 || r.getAttribute("data-cb-tall-bar") === "1" || r.getAttribute("data-ux-device") === "phone";
}
function attachUXOverflowBar(bar) {
  if (!bar || bar.__uxOvState) return null;
  const isExp = bar.classList.contains("exp-toolbar");
  const ovBtn = document.createElement("button");
  ovBtn.type = "button";
  ovBtn.className = "ux-ov-btn";
  ovBtn.setAttribute("aria-label", "More controls");
  ovBtn.setAttribute("aria-expanded", "false");
  ovBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg><span class="ux-ov-cnt">0</span>';
  const cntEl = ovBtn.querySelector(".ux-ov-cnt");
  const pop = document.createElement("div");
  pop.className = "ux-ov-pop";
  pop.setAttribute("role", "menu");
  document.body.appendChild(pop);

  const moved = [];
  let rafId = 0, busy = false, lastW = -1;

  const setOpen = (on) => {
    pop.classList.toggle("open", on);
    ovBtn.classList.toggle("open", on);
    ovBtn.setAttribute("aria-expanded", on ? "true" : "false");
  };
  const closePop = () => setOpen(false);
  const posPop = () => {
    const br = ovBtn.getBoundingClientRect(), tr = bar.getBoundingClientRect();
    const vw = window.innerWidth || 390, vh = window.innerHeight || 800;
    const popW = Math.min(pop.offsetWidth || 264, vw - 16);
    const leftPx = Math.max(8, Math.min(vw - popW - 8, Math.round(br.right - popW)));
    const topEdge = Math.min(br.top, tr.top), botEdge = Math.max(br.bottom, tr.bottom);
    const below = vh - botEdge - 12, above = topEdge - 12;
    pop.style.left = leftPx + "px";
    pop.style.right = "auto";
    if (below < 200 && above > below) {
      pop.style.top = "auto";
      pop.style.bottom = Math.max(8, Math.round(vh - topEdge + 6)) + "px";
      pop.style.maxHeight = Math.max(120, Math.round(above)) + "px";
    } else {
      const topPx = Math.max(8, Math.min(vh - 140, Math.round(botEdge + 6)));
      pop.style.bottom = "auto";
      pop.style.top = topPx + "px";
      pop.style.maxHeight = Math.max(120, vh - topPx - 12) + "px";
    }
  };
  const restoreAll = () => {
    while (moved.length) {
      const { el, anchor } = moved.pop();
      el.removeAttribute("data-ux-ov-lbl");
      if (el.querySelectorAll) el.querySelectorAll("[data-ux-ov-lbl]").forEach(x => x.removeAttribute("data-ux-ov-lbl"));
      if (anchor && anchor.parentNode) { anchor.parentNode.insertBefore(el, anchor); anchor.remove(); }
    }
    ovBtn.classList.remove("has-items");
    cntEl.textContent = "0";
    closePop();
  };
  const isPinned = (el) => (
    !el || el === ovBtn || el.hasAttribute("data-ux-pin")
    || el.matches(".brand, .tb-pop, .tb-div, .spacer, script, style, #btnTopMore, #btnToggleSide, #btnCloseReader, .mob-back, .cb-mob-seg, .rh-reply-btn, #expFilter")
  );
  const isVis = (el) => {
    if (!el || el.nodeType !== 1 || el.hidden) return false;
    const cs = getComputedStyle(el);
    return cs.display !== "none" && cs.visibility !== "hidden";
  };
  const collectCandidates = () => {
    const out = [];
    const addRev = (parent) => {
      if (!parent || !isVis(parent)) return;
      for (let i = parent.children.length - 1; i >= 0; i--) {
        const c = parent.children[i];
        if (!isPinned(c) && isVis(c)) out.push(c);
      }
    };
    if (isExp) { addRev(bar.querySelector(".exp-tb-l")); return out; }
    const groups = [
      bar.querySelector(":scope > .top-c, :scope > .ag-top-c"),
      bar.querySelector(_UX_OV_RIGHT_SEL),
      bar.querySelector(":scope > .top-l, :scope > .tb-l, :scope > .ag-top-l"),
    ].filter(Boolean);
    if (groups.length) groups.forEach(addRev);
    else addRev(bar);
    return out;
  };
  const isOverflowing = () => {
    if (bar.clientWidth <= 0) return false;
    if (bar.scrollWidth > bar.clientWidth + 2) return true;
    const maxR = bar.getBoundingClientRect().right - (parseFloat(getComputedStyle(bar).paddingRight) || 0) + 2;
    for (const c of bar.children) {
      if (!isVis(c) || c.classList.contains("tb-pop")) continue;
      if (c.scrollWidth > c.clientWidth + 2 || c.getBoundingClientRect().right > maxR) return true;
    }
    return false;
  };
  let mo = null;
  const layoutNow = () => {
    rafId = 0;
    const mob = _uxIsMobOvMode();
    if (busy || (mob && pop.classList.contains("open"))) return;
    busy = true;
    try {
      restoreAll();
      lastW = bar.clientWidth;
      if (!mob || !isVis(bar) || !isOverflowing()) return;

      const host = (isExp ? bar.querySelector(".exp-tb-l") : bar.querySelector(_UX_OV_RIGHT_SEL)) || bar;
      const moreBtn = host.querySelector(":scope > #btnTopMore");
      if (moreBtn) host.insertBefore(ovBtn, moreBtn);
      else host.appendChild(ovBtn);
      ovBtn.classList.add("has-items");

      for (const el of collectCandidates()) {
        if (!isOverflowing()) break;
        const anchor = document.createComment("ux-ov");
        el.parentNode.insertBefore(anchor, el);
        if (el.matches("button, a, .cat-tab")) _uxTagOvLbl(el);
        else if (!el.matches(".tb-search, .acct-box") && el.querySelectorAll) {
          el.querySelectorAll("button, a, .cat-tab").forEach(_uxTagOvLbl);
        }
        pop.insertBefore(el, pop.firstChild);
        moved.push({ el, anchor });
      }
      if (!moved.length) { ovBtn.classList.remove("has-items"); return; }
      cntEl.textContent = String(moved.length);
    } finally {
      if (mo) mo.takeRecords();
      busy = false;
    }
  };
  const schedule = () => { if (!busy && !rafId) rafId = requestAnimationFrame(layoutNow); };

  ovBtn.addEventListener("click", (ev) => {
    ev.stopPropagation();
    const willOpen = !pop.classList.contains("open");
    _UX_OV_BARS.forEach(s => s.closePop());
    if (willOpen) { setOpen(true); posPop(); }
  });
  pop.addEventListener("click", (ev) => {
    ev.stopPropagation();
    const hit = ev.target && ev.target.closest && ev.target.closest("button, a.btn, .cat-tab");
    if (hit && !hit.closest(".seg, .recv-seg, .acct-box")) setTimeout(closePop, 0);
  });

  if (typeof ResizeObserver !== "undefined") {
    new ResizeObserver(() => { if (bar.clientWidth !== lastW) schedule(); }).observe(bar);
  }
  if (typeof MutationObserver !== "undefined") {
    mo = new MutationObserver((muts) => {
      if (busy || pop.classList.contains("open")) return;
      if (muts.every(m => m.target === ovBtn || ovBtn.contains(m.target))) return;
      schedule();
    });
    mo.observe(bar, { childList: true, subtree: true, attributes: true, attributeFilter: ["style", "class", "hidden"] });
  }
  const state = { bar, ovBtn, pop, schedule, closePop };
  bar.__uxOvState = state;
  _UX_OV_BARS.push(state);
  schedule();
  return state;
}
function initUXOverflowBars() {
  document.querySelectorAll('.topbar, header.top, .ag-topbar, .exp-toolbar, .reader-hdr .rh-tools, [data-ux-overflow="1"]').forEach(attachUXOverflowBar);
  window.addEventListener("resize", () => _UX_OV_BARS.forEach(s => s.schedule()), { passive: true });
  document.addEventListener("click", () => _UX_OV_BARS.forEach(s => s.closePop()));
  document.addEventListener("keydown", (ev) => { if (ev.key === "Escape") _UX_OV_BARS.forEach(s => s.closePop()); });
}
window.refreshUXOverflowBars = () => _UX_OV_BARS.forEach(s => s.schedule());
_uxOnReady(initUXOverflowBars);
function enhanceTopbarPopover(btn, menu, closeFn, title = "SETTINGS") {
  if (!btn || !menu) return () => {};
  if (!menu.querySelector(".tb-pop-mhdr")) {
    const hdr = document.createElement("div");
    hdr.className = "tb-pop-mhdr";
    const lbl = document.createElement("span");
    const bv = document.querySelector(".brand-ver");
    lbl.textContent = (bv && bv.textContent) ? `${title} · ${bv.textContent.trim()}` : title;
    const xBtn = document.createElement("button");
    xBtn.type = "button";
    xBtn.className = "tb-pop-close";
    xBtn.setAttribute("aria-label", `Close ${title.toLowerCase()}`);
    xBtn.innerHTML = "&times;";
    xBtn.addEventListener("click", (ev) => { ev.stopPropagation(); closeFn(); });
    hdr.appendChild(lbl);
    hdr.appendChild(xBtn);
    menu.insertBefore(hdr, menu.firstChild);
  }
  const positionFixed = () => {
    if (!menu.classList.contains("open")) return;
    if (getComputedStyle(menu).position !== "fixed") {
      menu.style.top = "";
      menu.style.right = "";
      menu.style.maxHeight = "";
      return;
    }
    const tb = btn.closest(".topbar, header") || btn;
    const tr = tb.getBoundingClientRect();
    const br = btn.getBoundingClientRect();
    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 800;
    const topPx = Math.max(8, Math.min(vh - 120, Math.round(tr.bottom + 6)));
    menu.style.top = topPx + "px";
    menu.style.maxHeight = Math.max(120, vh - topPx - 10) + "px";
    if (!menu.classList.contains("filters") && vw > 900 && br.width > 0) {
      const rightPx = Math.max(8, Math.min(vw - 290, Math.round(vw - br.right)));
      menu.style.right = rightPx + "px";
    } else {
      menu.style.right = "";
    }
  };
  const syncHasContent = () => {
    const items = Array.from(menu.querySelectorAll("button, select, input, label, .tb-pop-stat, .tb-pop-sub, .fcell")).filter(el => !el.closest(".tb-pop-mhdr"));
    const isShown = (el) => {
      for (let cur = el; cur && cur !== menu; cur = cur.parentElement) {
        if (getComputedStyle(cur).display === "none") return false;
      }
      return true;
    };
    const anyVisible = items.some(isShown);
    btn.style.display = anyVisible ? "" : "none";
  };
  window.addEventListener("resize", () => { positionFixed(); syncHasContent(); });
  syncHasContent();
  return positionFixed;
}
function initTopbarMenu(btnId = "btnTopMore", menuId = "topMoreMenu", title = "SETTINGS") {
  const btn = document.getElementById(btnId), menu = document.getElementById(menuId);
  if (!btn || !menu) return () => {};
  const close = () => {
    menu.classList.remove("open");
    btn.classList.remove("open");
    menu.style.top = "";
    menu.style.right = "";
    menu.style.maxHeight = "";
  };
  if (!menu.hasAttribute("tabindex")) { menu.setAttribute("tabindex", "-1"); menu.style.outline = "none"; }
  const posFn = enhanceTopbarPopover(btn, menu, close, title);
  btn.addEventListener("click", (ev) => {
    ev.stopPropagation();
    if (menu.classList.contains("open")) { close(); return; }
    menu.classList.add("open");
    btn.classList.add("open");
    posFn();
    try { menu.focus({ preventScroll: true }); } catch (e) {}
  });
  menu.addEventListener("click", (ev) => ev.stopPropagation());
  document.addEventListener("click", close);
  document.addEventListener("keydown", (ev) => { if (ev.key === "Escape") close(); });
  return close;
}
function bindFullscreenToggle(btn, opts = {}) {
  const el = typeof btn === "string" ? document.getElementById(btn) : btn;
  if (!el) return null;
  const activeCls = opts.activeClass || "active";
  const enterTitle = opts.enterTitle || "Toggle full screen";
  const exitTitle = opts.exitTitle || "Exit full screen";
  const isFull = () => Boolean(document.fullscreenElement || document.webkitFullscreenElement);
  const sync = () => {
    const on = isFull();
    el.classList.toggle(activeCls, on);
    el.title = on ? exitTitle : enterTitle;
    if (opts.onChange) opts.onChange(on, el);
  };
  const toggle = async () => {
    try {
      if (isFull()) {
        const ex = document.exitFullscreen || document.webkitExitFullscreen;
        if (ex) await ex.call(document);
        return;
      }
      const rawT = typeof opts.target === "function" ? opts.target()
        : (typeof opts.target === "string" ? document.querySelector(opts.target) : opts.target);
      const tgt = rawT || document.documentElement;
      const req = tgt.requestFullscreen || tgt.webkitRequestFullscreen
        || document.documentElement.requestFullscreen || document.documentElement.webkitRequestFullscreen;
      if (!req) throw new Error("Fullscreen API unavailable in this browser");
      await req.call((tgt.requestFullscreen || tgt.webkitRequestFullscreen) ? tgt : document.documentElement);
    } catch (err) {
      if (opts.onError) opts.onError(err);
    }
  };
  el.addEventListener("click", toggle);
  document.addEventListener("fullscreenchange", sync);
  document.addEventListener("webkitfullscreenchange", sync);
  return { isFull, toggle, sync };
}
function bindModalClose(bg, closeBtns = [], opts = {}) {
  const bgEl = typeof bg === "string" ? document.getElementById(bg) : bg;
  const close = () => {
    if (bgEl) bgEl.classList.remove("open", "show");
    if (opts.onClose) opts.onClose();
  };
  const list = Array.isArray(closeBtns) ? closeBtns : (closeBtns ? [closeBtns] : []);
  for (const b of list) {
    const el = typeof b === "string" ? document.getElementById(b) : b;
    if (el) el.addEventListener("click", close);
  }
  if (bgEl && opts.backdrop !== false) {
    bgEl.addEventListener("click", (ev) => { if (ev.target === bgEl) close(); });
  }
  return close;
}
function bindEscapeDismiss(steps, opts = {}) {
  const blurInputs = opts.blurInputs !== false;
  document.addEventListener("keydown", (ev) => {
    if (ev.key !== "Escape") return;
    const ae = document.activeElement;
    if (blurInputs && ae && /^(INPUT|TEXTAREA|SELECT)$/.test(ae.tagName || "")) {
      try { ae.blur(); } catch (_) {}
    }
    for (const step of steps) {
      if (typeof step === "function") { if (step(ev)) return; continue; }
      const [cond, act] = step;
      const el = typeof cond === "string" ? document.getElementById(cond) : (cond && cond.nodeType === 1 ? cond : null);
      const hit = typeof cond === "function" ? Boolean(cond(ev))
        : Boolean(el && (el.classList.contains("open") || el.classList.contains("show")));
      if (hit) { act(ev); return; }
    }
  });
}
function waitForUXRestart(probeFn, opts = {}) {
  const delayMs = Number(opts.delayMs != null ? opts.delayMs : 900);
  const intervalMs = Number(opts.intervalMs != null ? opts.intervalMs : 500);
  const timeoutMs = Number(opts.timeoutMs != null ? opts.timeoutMs : 15000);
  let done = false, pollTimer = 0, deadTimer = 0;
  const finish = (cb) => {
    if (done) return;
    done = true;
    clearTimeout(pollTimer);
    clearTimeout(deadTimer);
    if (typeof cb === "function") cb();
  };
  deadTimer = setTimeout(() => finish(opts.onTimeout || (() => location.reload())), timeoutMs);
  const tick = async () => {
    if (done) return;
    try {
      if (await probeFn()) { finish(opts.onReady || (() => location.reload())); return; }
    } catch (_) {}
    if (!done) pollTimer = setTimeout(tick, intervalMs);
  };
  const startPoll = () => { if (!done) pollTimer = setTimeout(tick, delayMs); };
  if (typeof opts.trigger === "function") Promise.resolve().then(opts.trigger).catch(() => {}).finally(startPoll);
  else startPoll();
  return { cancel: () => finish(null) };
}
function bindTwoStepRestart(btn, opts) {
  if (!btn) return;
  const lblEl = btn.querySelector("span") || btn;
  const idle = opts.idleLabel || (lblEl.textContent || "Restart Server").trim();
  let armed = false, tm = null;
  const disarm = () => { clearTimeout(tm); tm = null; armed = false; btn.classList.remove("confirm-warn"); lblEl.textContent = idle; };
  btn.addEventListener("click", async () => {
    if (!armed) {
      armed = true; btn.classList.add("confirm-warn"); lblEl.textContent = "Confirm Restart?";
      tm = setTimeout(disarm, 3500);
      return;
    }
    disarm();
    lblEl.textContent = "Restarting...";
    btn.disabled = true;
    if (opts.onRestarting) opts.onRestarting();
    let oldBoot = opts.getBootId ? (opts.getBootId() || "") : "";
    try {
      const rj = typeof opts.onRestart === "function"
        ? await opts.onRestart()
        : await fetch(opts.restartUrl || "/api/restart", { method: "POST" }).then(r => r.ok ? r.json() : null);
      if (rj && rj.boot_id) oldBoot = rj.boot_id;
    } catch (e) {}
    waitForUXRestart(async () => {
      const j = typeof opts.pollFn === "function"
        ? await opts.pollFn()
        : await fetch(opts.pollUrl, { cache: "no-store" }).then(r => r.ok ? r.json() : null);
      const bid = (j && (j.boot_id || (j.data && j.data.boot_id))) || "";
      return !oldBoot || Boolean(bid && bid !== oldBoot);
    }, { delayMs: 900, intervalMs: 500, timeoutMs: 900 + (opts.timeoutMs || 15000) });
  });
}
function stepHoverCalloutEase(anim, key, ts, durMs) {
  durMs = durMs || 150;
  const now = (typeof ts === "number" && Number.isFinite(ts)) ? ts : performance.now();
  if (!key) {
    if (anim) { anim.key = ""; anim.t0 = 0; }
    return 0;
  }
  if (anim && anim.key !== key) {
    anim.key = key;
    anim.t0 = now;
  }
  const t0 = anim ? anim.t0 : now;
  const rawP = Math.max(0, Math.min(1, (now - t0) / durMs));
  return 1 - Math.pow(1 - rawP, 3);
}
function clipCanvasText(ctx, txt, maxPx, minLen = 3) {
  const s = String(txt || "");
  if (!s || maxPx <= 0 || ctx.measureText(s).width <= maxPx) return s;
  let lo = Math.min(minLen, s.length), hi = s.length;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (ctx.measureText(s.slice(0, mid) + "…").width <= maxPx) lo = mid;
    else hi = mid - 1;
  }
  return s.slice(0, lo) + "…";
}
function draw3DHoverCallout(ctx, opts) {
  if (!ctx || !opts) return null;
  const ax = Number(opts.x), ay = Number(opts.y);
  if (!Number.isFinite(ax) || !Number.isFinite(ay)) return null;

  const ease = (typeof opts.ease === "number" && Number.isFinite(opts.ease))
    ? Math.max(0, Math.min(1, opts.ease))
    : stepHoverCalloutEase(opts.anim, opts.key || (opts.title || "hover"), opts.ts, opts.durMs || 150);
  if (ease <= 0.005) return { ease, animating: true };

  const W = Number(opts.W) || ctx.canvas.width || 1000;
  const H = Number(opts.H) || ctx.canvas.height || 600;
  const minX = opts.minX != null ? opts.minX : 14;
  const maxX = opts.maxX != null ? opts.maxX : (W - 14);
  const minY = opts.minY != null ? opts.minY : 38;
  const rimPad = opts.rimPad != null ? opts.rimPad : 4;
  const rimRx = Math.max(0, (opts.rx != null ? opts.rx : (opts.r != null ? opts.r : 8)) + rimPad);
  const rimRy = Math.max(0, (opts.ry != null ? opts.ry : (opts.r != null ? opts.r : 8)) + rimPad);
  const col = opts.col || "#2563eb";
  const prefix = opts.prefix ? String(opts.prefix) : "";
  const title = opts.title ? String(opts.title) : "";
  const sub = opts.sub ? String(opts.sub) : "";
  const sub2 = opts.sub2 ? String(opts.sub2) : "";
  const segs = Array.isArray(opts.segs) ? opts.segs : null;
  const haloCol = opts.haloCol || "rgba(255, 255, 255, 0.90)";
  const titleCol = opts.titleCol || "#172542";
  const prefixCol = opts.prefixCol || "#64748b";
  const subCol = opts.subCol || col;
  const sub2Col = opts.sub2Col || "#526077";
  const maxContentW = opts.maxW != null ? opts.maxW : Math.min(310, Math.max(130, (maxX - minX) * 0.48));

  // Build normalized body lines array (supports multi-line `opts.lines` OR legacy `sub`/`sub2`)
  const rawLines = [];
  if (Array.isArray(opts.lines) && opts.lines.length) {
    for (let li = 0; li < opts.lines.length; li++) {
      const it = opts.lines[li];
      if (!it) continue;
      const txt = typeof it === "string" ? it : String(it.txt || "");
      if (!txt.trim()) continue;
      rawLines.push({
        txt,
        col: (typeof it === "object" && it.col) ? it.col : (li === 0 ? subCol : sub2Col),
        font: (typeof it === "object" && it.font) ? it.font : ((li === 0 ? "700 8px " : "600 7.8px ") + MONO_FONT),
      });
    }
  } else {
    if (sub) rawLines.push({ txt: sub, col: subCol, font: "700 8px " + MONO_FONT });
    if (sub2) rawLines.push({ txt: sub2, col: sub2Col, font: "600 7.8px " + MONO_FONT });
  }
  const lineStep = opts.lineStep != null ? opts.lineStep : 11;
  const botSpan = rawLines.length > 0 ? (14 + (rawLines.length - 1) * lineStep) : 8;
  const maxY = opts.maxY != null ? Math.min(opts.maxY, H - botSpan - 8) : (H - Math.max(46, botSpan + 14));

  let ux, uy;
  if (opts.dirX != null && opts.dirY != null) {
    const dm = Math.hypot(opts.dirX, opts.dirY) || 1;
    ux = opts.dirX / dm; uy = opts.dirY / dm;
  } else {
    const px = opts.parentX != null ? opts.parentX : (minX + maxX) * 0.5;
    const py = opts.parentY != null ? opts.parentY : (minY + maxY) * 0.48;
    let vx = ax - px, vy = ay - py;
    let vm = Math.hypot(vx, vy);
    if (vm < 4) { vx = 0.72; vy = -0.69; vm = 1; }
    ux = vx / vm; uy = vy / vm;
  }

  ctx.save();
  ctx.font = "800 9.5px " + MONO_FONT;
  const prefW = prefix ? ctx.measureText(prefix).width : 0;
  const fitTitle = opts.titleWidth != null ? title : clipCanvasText(ctx, title, Math.max(44, maxContentW - prefW), 3);
  const titleW = opts.titleWidth != null ? opts.titleWidth : ctx.measureText(fitTitle).width;

  let maxLineW = 0;
  const fitLines = [];
  for (const ln of rawLines) {
    ctx.font = ln.font;
    const fTxt = clipCanvasText(ctx, ln.txt, maxContentW, 3);
    const w = fTxt ? ctx.measureText(fTxt).width : 0;
    if (w > maxLineW) maxLineW = w;
    fitLines.push({ txt: fTxt, col: ln.col, font: ln.font });
  }

  const contentW = Math.max(opts.minW != null ? opts.minW : 76, prefW + titleW, maxLineW);

  const leadLen = (opts.leadLen != null ? opts.leadLen : 26) * ease;
  const sx0 = ax + ux * rimRx;
  const sy0 = ay + uy * rimRy;
  let ex = sx0 + ux * leadLen;
  let ey = sy0 + uy * leadLen;
  if (Math.abs(uy) < 0.25) ey += (ay > (minY + maxY) * 0.45 ? -10 : 10) * ease;
  ey = Math.max(minY, Math.min(maxY, ey));

  let side = opts.side != null ? opts.side : (ux >= -0.08 ? 1 : -1);
  if (side > 0 && ex + contentW + 10 > maxX) side = -1;
  if (side < 0 && ex - contentW - 10 < minX) side = 1;

  if (Array.isArray(opts.avoidRects)) {
    const botPad = botSpan + 2;
    for (const rc of opts.avoidRects) {
      const lx1 = side > 0 ? ex : (ex - contentW);
      const lx2 = side > 0 ? (ex + contentW) : ex;
      const ly1 = ey - 16, ly2 = ey + botPad;
      if (lx2 > rc.x1 && lx1 < rc.x2 && ly2 > rc.y1 && ly1 < rc.y2) {
        if (ey > (minY + maxY) * 0.5 && rc.y1 - botPad >= minY) {
          ey = rc.y1 - botPad;
        } else if (rc.y2 + 18 <= maxY) {
          ey = rc.y2 + 18;
        }
      }
    }
  }
  ex = Math.max(minX + 4, Math.min(maxX - 4, ex));
  if (side > 0 && ex + contentW > maxX) ex = Math.max(minX + 4, maxX - contentW);
  if (side < 0 && ex - contentW < minX) ex = Math.min(maxX - 4, minX + contentW);

  const bw = contentW * ease;
  const shelfEnd = ex + side * bw;
  const drawHalo = (txt, tx, ty, fillCol) => {
    ctx.lineWidth = 3.4;
    ctx.lineJoin = "round";
    ctx.strokeStyle = haloCol;
    ctx.strokeText(txt, tx, ty);
    ctx.fillStyle = fillCol;
    ctx.fillText(txt, tx, ty);
  };

  ctx.globalAlpha = 0.96 * ease;
  // Soft feathered porcelain mist behind callout text (zero hard box edge, ~0.01ms)
  if (opts.mist !== false && bw > 2) {
    const mx = ex + side * bw * 0.5;
    const my = ey + (botSpan - 17) * 0.5;
    ctx.save();
    ctx.translate(mx, my);
    ctx.scale(Math.max(24, (bw + 16) * 0.62), Math.max(16, (botSpan + 22) * 0.72));
    const mist = ctx.createRadialGradient(0, 0, 0.25, 0, 0, 1);
    mist.addColorStop(0, "rgba(255, 255, 255, 0.94)");
    mist.addColorStop(0.62, "rgba(252, 252, 254, 0.82)");
    mist.addColorStop(1, "rgba(252, 252, 254, 0)");
    ctx.fillStyle = mist;
    ctx.beginPath(); ctx.arc(0, 0, 1, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }
  // Crisp anchor pin dot + angled 3D leader hairline + horizontal shelf (ZERO blocking box!)
  ctx.fillStyle = col;
  ctx.beginPath(); ctx.arc(sx0, sy0, 2.0, 0, Math.PI * 2); ctx.fill();

  ctx.strokeStyle = col;
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(sx0, sy0);
  ctx.lineTo(ex, ey);
  ctx.lineTo(shelfEnd, ey);
  ctx.stroke();

  // Optional 2.4px inline proportion/status micro-bar right along the shelf
  if (segs && segs.length > 0) {
    const barX = side > 0 ? ex : (ex - bw);
    const tot = segs.reduce((s, g) => s + (g && g.v > 0 ? g.v : 0), 0);
    if (tot > 0) {
      let cx = barX;
      for (const sg of segs) {
        if (!sg || !sg.v || sg.v <= 0) continue;
        const sw = (sg.v / tot) * bw;
        ctx.fillStyle = sg.col || col;
        ctx.fillRect(cx, ey - 1.2, Math.max(1.5, sw), 2.4);
        cx += sw;
      }
    }
  }

  // Line 1 (above shelf): dimmed prefix + crisp bold title
  const textX0 = side > 0 ? (ex + 2) : (ex - 2);
  ctx.font = "800 9.5px " + MONO_FONT;
  if (side > 0) {
    ctx.textAlign = "left";
    if (prefix) drawHalo(prefix, textX0, ey - 5.5, prefixCol);
    if (typeof opts.drawTitle === "function") {
      opts.drawTitle(ctx, textX0 + prefW, ey - 5.5, "left", fitTitle, titleCol);
    } else if (fitTitle) {
      drawHalo(fitTitle, textX0 + prefW, ey - 5.5, titleCol);
    }
  } else {
    ctx.textAlign = "right";
    if (typeof opts.drawTitle === "function") {
      opts.drawTitle(ctx, textX0, ey - 5.5, "right", fitTitle, titleCol);
    } else if (fitTitle) {
      drawHalo(fitTitle, textX0, ey - 5.5, titleCol);
    }
    if (prefix) drawHalo(prefix, textX0 - titleW, ey - 5.5, prefixCol);
  }

  // Body lines below shelf (supports 1..N compact lines cleanly)
  ctx.textAlign = side > 0 ? "left" : "right";
  for (let li = 0; li < fitLines.length; li++) {
    const ln = fitLines[li];
    ctx.font = ln.font;
    drawHalo(ln.txt, textX0, ey + 10.5 + li * lineStep, ln.col);
  }
  ctx.textAlign = "left";
  ctx.restore();
  return { ease, animating: ease < 0.999, sx0, sy0, ex, ey, side, contentW };
}

function ratioSegs(frac, col) {
  const f = Math.max(0, Math.min(1, Number(frac) || 0));
  return [{ v: f, col }, { v: Math.max(0, 1 - f), col: "rgba(148,163,184,0.28)" }];
}

function hitTestSolarTargets(hits, mx, my) {
  let best = null;
  for (const h of (hits || [])) {
    let hit = false, d = 0;
    if (h.x1 != null && h.x2 != null && h.y1 != null && h.y2 != null) {
      hit = mx >= h.x1 && mx <= h.x2 && my >= h.y1 && my <= h.y2;
      d = Math.hypot((h.x1 + h.x2) * 0.5 - mx, (h.y1 + h.y2) * 0.5 - my);
    } else {
      const dx = h.x - mx, dy = h.y - my;
      if (Math.abs(dx) > h.r || Math.abs(dy) > h.r) continue;
      d = Math.hypot(dx, dy);
      hit = d <= h.r;
    }
    if (!hit) continue;
    const pr = h.priority != null ? h.priority : 1;
    if (!best || pr < best.pr || (pr === best.pr && d < best.d)) best = { h, pr, d };
  }
  return best ? best.h : null;
}

function drawSolarHoverCallout(ctx, opts) {
  const hov = opts && opts.hovered;
  if (!hov || !hov.key) return;
  const live = (opts.hits || []).find(h => h.hitKey === hov.key);
  if (!live || !live.hover) return;
  const { W, H, parentP, ts } = opts;
  const maxX = (opts.boundMaxX != null && opts.boundMaxX < W) ? Math.max(150, opts.boundMaxX - 6) : (W - 8);
  const px = parentP ? parentP.x : maxX * 0.5;
  const py = parentP ? parentP.y : H * 0.52;
  const hr = Math.max(8, (live.hover.r || live.r || 10) + 4);
  const isCenter = live.hitKey === "sun" || live.hitKey === "core" || live.hitKey === "hub:su" || live.hitKey.endsWith(":core");
  const vx = live.x - px, vy = live.y - py;
  const sideThr = opts.sideThr || 52;
  const dirX = isCenter ? 1.0 : (Math.abs(vx) < sideThr ? (live.x >= px ? 1.0 : -1.0) : vx);
  const dirY = isCenter ? -0.35 : (Math.abs(vx) < sideThr ? (vy >= 0 ? 0.22 : -0.22) : (Math.abs(vy) < 18 ? (live.y > H * 0.52 ? -0.45 : 0.45) : vy * 0.55));
  const botM = opts.bottomMargin || 6;
  const avoidRects = [
    { x1: 0, y1: 0, x2: W, y2: opts.topAvoid || 18 },
    { x1: live.x - hr, y1: live.y - hr, x2: live.x + hr, y2: live.y + hr },
  ];
  if (botM > 8) avoidRects.push({ x1: 0, y1: H - botM + 1, x2: W, y2: H });
  if (!isCenter && opts.avoidCenter !== false) {
    avoidRects.push({ x1: px - 24, y1: py - 24, x2: px + 24, y2: py + 24 });
  }
  draw3DHoverCallout(ctx, {
    x: live.x, y: live.y,
    W, H, minX: 8, maxX, minY: opts.minY || 20, maxY: H - botM,
    maxW: opts.maxW || Math.min(224, Math.max(150, (maxX - 16) * 0.52)),
    leadLen: opts.leadLen || 20,
    parentX: px, parentY: py, dirX, dirY,
    avoidRects,
    anim: opts.hoverAnim,
    key: `${opts.modeKey || "solar"}:${live.hitKey}`,
    ts, durMs: opts.durMs || 80,
    ...live.hover,
  });
}

let _uxToastTimer = null;
function clearUXToastTimer() {
  clearTimeout(_uxToastTimer);
  _uxToastTimer = null;
}
function showUXToast(msg, isErr = false, opts = {}) {
  const tid = opts.id || "toast";
  let el = document.getElementById(tid);
  if (!el && document.body) {
    el = document.createElement("div");
    el.id = tid;
    el.className = "toast";
    document.body.appendChild(el);
  }
  if (!el) return;
  if (Array.isArray(opts.clearClasses) && opts.clearClasses.length) el.classList.remove(...opts.clearClasses);
  el.textContent = msg;
  el.classList.toggle(opts.errClass || "err", !!isErr);
  if (!opts.errClass) el.style.borderLeftColor = isErr ? (opts.errColor || "#c9564e") : (opts.okColor || "#2563eb");
  el.classList.add("show");
  clearUXToastTimer();
  _uxToastTimer = setTimeout(() => el.classList.remove("show"), opts.durationMs || 2700);
}
const uxPref = {
  _remote: {},
  _loaded: false,
  syncUser(uid) {
    try {
      const next = String(uid || "").trim().toLowerCase();
      if (!next) return;
      const prev = localStorage.getItem("_ux_uid") || "";
      if (prev && prev !== next) localStorage.clear();
      localStorage.setItem("_ux_uid", next);
    } catch (_) {}
  },
  async loadRemote() {
    try {
      const r = await fetch("/api/v1/system/queries/prefs", { credentials: "same-origin", headers: { "X-UX-Silent": "1" } });
      if (!r.ok) return null;
      const j = await r.json();
      const d = (j && j.data) || j || {};
      if (d.uid) this.syncUser(d.uid);
      if (d.prefs && typeof d.prefs === "object") this._remote = d.prefs;
      this._loaded = true;
      return d;
    } catch (_) { return null; }
  },
  async saveRemote(patch) {
    try {
      const p = (patch && typeof patch === "object") ? patch : {};
      Object.assign(this._remote, p);
      const r = await fetch("/api/v1/system/commands/prefs_save", {
        method: "POST", credentials: "same-origin",
        headers: { "Content-Type": "application/json", "X-UX-Silent": "1" },
        body: JSON.stringify({ prefs: p }),
      });
      return r.ok ? await r.json() : null;
    } catch (_) { return null; }
  },
  get(key, fallback = null) {
    try {
      const v = localStorage.getItem(key);
      if (v == null) return fallback;
      if ((fallback !== null && typeof fallback === "object") || (fallback === null && (v[0] === "{" || v[0] === "["))) {
        return JSON.parse(v);
      }
      return v;
    } catch (_) { return fallback; }
  },
  set(key, val) {
    try {
      if (val == null) localStorage.removeItem(key);
      else localStorage.setItem(key, typeof val === "string" ? val : JSON.stringify(val));
    } catch (_) {}
  },
  del(key) { try { localStorage.removeItem(key); } catch (_) {} },
};
function uxDebounce(fn, ms = 180) {
  let tm = 0;
  return function (...args) {
    clearTimeout(tm);
    tm = setTimeout(() => fn.apply(this, args), ms);
  };
}
function bindUXHotkeys(map, opts = {}) {
  const ignoreInInput = opts.allowInInput !== true;
  const onKey = (ev) => {
    const t = ev.target;
    if (ignoreInInput && t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (opts.guard && !opts.guard(ev)) return;
    const key = (ev.ctrlKey || ev.metaKey ? "mod+" : "") + (ev.shiftKey && ev.key.length > 1 ? "shift+" : "") + ev.key.toLowerCase();
    const fn = map[key] || map[ev.key];
    if (typeof fn === "function") fn(ev);
  };
  const tgt = opts.target || document;
  tgt.addEventListener("keydown", onKey);
  return () => tgt.removeEventListener("keydown", onKey);
}
function bindUXDropzone(target, onDrop, opts = {}) {
  const el = typeof target === "string" ? document.getElementById(target) : target;
  if (!el || typeof onDrop !== "function") return () => {};
  const cls = opts.activeClass || "over", ov = opts.overlay || el;
  const skip = (e) => typeof opts.ignore === "function" && opts.ignore(e);
  let depth = 0;
  const prep = (e) => { if (skip(e)) return false; e.preventDefault(); if (opts.stopPropagation) e.stopPropagation(); return true; };
  const handlers = [
    ["dragenter", (e) => { if (!prep(e)) return; depth++; ov.classList.add(cls); }],
    ["dragover", (e) => { if (prep(e)) ov.classList.add(cls); }],
    ["dragleave", (e) => { if (skip(e)) return; depth = Math.max(0, depth - 1); if (!depth) ov.classList.remove(cls); }],
    ["drop", (e) => {
      if (!prep(e)) return;
      depth = 0; ov.classList.remove(cls);
      const dt = e.dataTransfer;
      if (dt && dt.files && dt.files.length) onDrop(dt.files, e);
      else if (typeof opts.onText === "function") { const txt = dt && dt.getData("text/plain"); if (txt && txt.trim()) opts.onText(txt, e); }
    }],
  ];
  handlers.forEach(([ev, fn]) => el.addEventListener(ev, fn));
  return () => handlers.forEach(([ev, fn]) => el.removeEventListener(ev, fn));
}
function fmtNum(n) {
  const v = Number(n);
  if (!Number.isFinite(v)) return "0";
  const a = Math.abs(v);
  if (a >= 1e9) return (v / 1e9).toFixed(1).replace(/\.0$/, "") + "B";
  if (a >= 1e6) return (v / 1e6).toFixed(1).replace(/\.0$/, "") + "M";
  if (a >= 1e3) return (v / 1e3).toFixed(1).replace(/\.0$/, "") + "K";
  return String(Math.round(v));
}
function renderUXMarkdown(raw, opts = {}) {
  const inline = typeof opts.inlineFn === "function" ? opts.inlineFn : (s) => esc(s)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>")
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  const tblWrap = opts.tableWrapClass || "ux-md-tbl", tblCls = opts.tableClass ? ` class="${opts.tableClass}"` : "";
  const parts = String(raw || "").split(/```([a-zA-Z0-9_+-]*)\n([\s\S]*?)```/g);
  let out = "";
  for (let i = 0; i < parts.length; i += 3) {
    const prose = (parts[i] || "").trim();
    if (prose) {
      for (const blk of prose.split(/\n{2,}/)) {
        const lines = blk.split("\n").map(l => l.trimEnd()).filter(l => l.trim() && !/^\s*[-*_]{3,}\s*$/.test(l));
        if (!lines.length) continue;
        if (lines.length >= 2 && lines[0].includes("|") && /^\s*\|?[\s:-]+\|/.test(lines[1])) {
          const cells = (r) => r.trim().replace(/^\||\|$/g, "").split("|").map(c => inline(c.trim()));
          const bodyRows = lines.slice(2).filter(l => l.includes("|"));
          out += `<div class="${tblWrap}"><table${tblCls}><thead><tr>${cells(lines[0]).map(c => `<th>${c}</th>`).join("")}</tr></thead><tbody>${bodyRows.map(r => `<tr>${cells(r).map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
        } else if (lines.every(l => /^\s*[-*•]\s+/.test(l))) {
          out += `<ul>${lines.map(l => `<li>${inline(l.replace(/^\s*[-*•]\s+/, ""))}</li>`).join("")}</ul>`;
        } else if (lines.every(l => /^\s*\d+\.\s+/.test(l))) {
          out += `<ol>${lines.map(l => `<li>${inline(l.replace(/^\s*\d+\.\s+/, ""))}</li>`).join("")}</ol>`;
        } else {
          out += lines.map(l => {
            const hm = l.match(/^(#{1,4})\s+(.+)$/);
            if (hm) return `<h${hm[1].length}>${inline(hm[2])}</h${hm[1].length}>`;
            if (/^>\s?/.test(l)) return `<blockquote>${inline(l.replace(/^>\s?/, ""))}</blockquote>`;
            return `<p>${inline(l)}</p>`;
          }).join("");
        }
      }
    }
    if (i + 2 < parts.length) {
      const lang = parts[i + 1] || "", code = parts[i + 2] || "";
      out += typeof opts.codeBlockFn === "function" ? opts.codeBlockFn(code, lang) : `<pre><code>${esc(code)}</code></pre>`;
    }
  }
  const body = out || "<p></p>";
  return opts.wrap === false ? body : `<div class="${opts.className || "ux-md"}">${body}</div>`;
}
function bindUXSplitter(handleEl, panelEl, opts = {}) {
  const h = typeof handleEl === "string" ? document.getElementById(handleEl) : handleEl;
  const p = typeof panelEl === "string" ? document.getElementById(panelEl) : panelEl;
  if (!h || !p) return () => {};
  const isY = opts.axis === "y", sign = opts.invert ? -1 : 1, prop = isY ? "height" : "width";
  const minPx = Number(opts.min || 180), getMax = () => Math.max(minPx, Number(typeof opts.max === "function" ? opts.max() : (opts.max || 680)));
  const cssTarget = opts.cssTarget || document.documentElement, cssVar = opts.cssVar || "", bCls = opts.bodyClass || "";
  let desired = Number(opts.defaultPx || 0), drag = null;
  const applySize = (px, persist = false) => {
    const v = Math.max(minPx, Math.min(getMax(), Math.round(px)));
    if (cssVar) cssTarget.style.setProperty(cssVar, v + "px");
    else { if (opts.flex) p.style.flex = `0 0 ${v}px`; p.style[prop] = v + "px"; }
    if (persist) { desired = v; if (opts.storageKey) uxPref.set(opts.storageKey, String(v)); }
    if (typeof opts.onResize === "function") opts.onResize(v, persist);
    return v;
  };
  const setDragging = (on) => {
    h.classList.toggle("dragging", on);
    if (bCls) document.body.classList.toggle(bCls, on);
    document.body.style.userSelect = on ? "none" : "";
    const fn = on ? "addEventListener" : "removeEventListener";
    window[fn]("pointermove", onMove);
    window[fn]("pointerup", onUp);
    window[fn]("pointercancel", onUp);
  };
  const saved = opts.storageKey ? Number(uxPref.get(opts.storageKey, 0)) : 0;
  if (Number.isFinite(saved) && saved >= minPx) { desired = saved; applySize(saved, false); }
  const onMove = (ev) => {
    if (!drag) return;
    drag.last = applySize(drag.startSz + ((isY ? ev.clientY : ev.clientX) - drag.startPos) * sign, false);
  };
  const onUp = () => {
    if (!drag) return;
    if (drag.last) applySize(drag.last, true);
    drag = null;
    setDragging(false);
  };
  const onDown = (ev) => {
    if (ev.button !== 0 || (window.innerWidth || 1280) <= 760) return;
    if (typeof opts.canDrag === "function" && !opts.canDrag(ev)) return;
    ev.preventDefault();
    if (opts.stopPropagation) ev.stopPropagation();
    h.setPointerCapture?.(ev.pointerId);
    const r = p.getBoundingClientRect();
    drag = { startPos: isY ? ev.clientY : ev.clientX, startSz: (isY ? r.height : r.width) || desired || minPx, last: 0 };
    setDragging(true);
  };
  h.addEventListener("pointerdown", onDown);
  if (opts.dblClickReset) {
    h.addEventListener("dblclick", (ev) => {
      ev.preventDefault();
      if (opts.stopPropagation) ev.stopPropagation();
      if (opts.defaultPx) { applySize(opts.defaultPx, true); return; }
      if (cssVar) cssTarget.style.removeProperty(cssVar);
      else { if (opts.flex) p.style.flex = ""; p.style[prop] = ""; }
      if (opts.storageKey) uxPref.del(opts.storageKey);
      if (typeof opts.onReset === "function") opts.onReset();
    });
  }
  if (opts.clampOnResize && desired >= minPx) window.addEventListener("resize", () => applySize(desired, false), { passive: true });
  return () => { h.removeEventListener("pointerdown", onDown); onUp(); };
}
async function startUXOAuth(opts = {}) {
  const pop = opts.popup === false ? null : window.open("about:blank", opts.name || "ux_oauth", "width=560,height=680");
  const fail = (msg) => {
    if (pop && !pop.closed) pop.close();
    if (typeof opts.onError === "function") opts.onError(msg);
    else showUXToast(msg, true);
    return false;
  };
  let startRes = null;
  try { startRes = typeof opts.startFn === "function" ? await opts.startFn() : null; }
  catch (err) { return fail((err && err.message) || String(err) || "OAuth start failed"); }
  const url = String(opts.url || (startRes && (startRes.auth_url || startRes.url)) || "").trim();
  if (!url) return fail((startRes && startRes.error) || "OAuth start failed");
  if (pop && !pop.closed) pop.location.href = url;
  else (window.top || window).location.href = url;
  if (typeof opts.pollFn !== "function") return true;
  const timeoutMs = Number(opts.timeoutMs || 180000);
  const deadline = Date.now() + timeoutMs;
  const stepMs = Number(opts.intervalMs || 2000);
  let done = false, pollTimer = 0, deadTimer = 0;
  const finishOk = (res) => {
    if (done) return;
    done = true;
    clearTimeout(pollTimer);
    clearTimeout(deadTimer);
    try { if (pop && !pop.closed) pop.close(); } catch (_) {}
    if (typeof opts.onSuccess === "function") opts.onSuccess(res);
  };
  const finishErr = (msg) => {
    if (done) return;
    done = true;
    clearTimeout(pollTimer);
    clearTimeout(deadTimer);
    fail(msg);
  };
  deadTimer = setTimeout(() => finishErr("OAuth timed out"), timeoutMs);
  const tick = async () => {
    if (done) return;
    const wasClosed = !!(pop && pop.closed);
    try {
      const res = await opts.pollFn();
      if (res) { finishOk(res); return; }
    } catch (_) {}
    if (done) return;
    if (wasClosed) { finishErr("Sign-in window closed"); return; }
    if (Date.now() > deadline) { finishErr("OAuth timed out"); return; }
    pollTimer = setTimeout(tick, stepMs);
  };
  pollTimer = setTimeout(tick, stepMs);
  return true;
}
async function copyUXText(text, okMsg, opts = {}) {
  const s = String(text == null ? "" : text);
  if (!s) return false;
  const timeoutMs = Number(opts.timeoutMs != null ? opts.timeoutMs : 1500);
  let ok = false;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText && window.isSecureContext) {
      const wp = navigator.clipboard.writeText(s).then(() => true, () => false);
      ok = (timeoutMs > 0)
        ? Boolean(await Promise.race([wp, new Promise((res) => setTimeout(() => res(false), timeoutMs))]))
        : Boolean(await wp);
    }
  } catch (_) {}
  if (!ok) {
    try {
      const ta = document.createElement("textarea");
      ta.value = s; ta.setAttribute("readonly", "");
      ta.style.cssText = "position:fixed;left:-9999px;top:-9999px;opacity:0";
      document.body.appendChild(ta); ta.select();
      ok = !!document.execCommand("copy");
      document.body.removeChild(ta);
    } catch (_) {}
  }
  if (ok) {
    if (typeof opts.onOk === "function") opts.onOk();
    else if (okMsg) showUXToast(okMsg, false, opts.toastOpts);
  } else if (typeof opts.onErr === "function") opts.onErr();
  else if (opts.errMsg !== false) showUXToast(opts.errMsg || "Clipboard copy failed", true, opts.toastOpts);
  return ok;
}

function createUXApiClient(cfg = {}) {
  const checkOk = !!cfg.checkOk;
  async function _parseJsonResp(r) {
    const raw = await r.text();
    if (!raw || !raw.trim()) return { _nonJson: true, ok: false, error: `Empty response (HTTP ${r.status})` };
    try { return JSON.parse(raw); } catch (_) {
      return { _nonJson: true, ok: false, error: `Invalid server response (HTTP ${r.status})` };
    }
  }
  async function apiGet(url) {
    const r = await fetch(url, { cache: "no-store" });
    const j = await _parseJsonResp(r);
    if (checkOk && (!r.ok || j.ok === false)) throw new Error(j.error || `HTTP ${r.status}`);
    return j;
  }
  async function apiPost(url, body = {}, opts = {}, _retried = false) {
    const headers = { "Content-Type": "application/json" };
    if (cfg.csrfHeader && typeof cfg.getToken === "function") headers[cfg.csrfHeader] = cfg.getToken();
    const fetchOpts = { method: "POST", headers, body: JSON.stringify(body || {}) };
    if (opts && opts.signal) fetchOpts.signal = opts.signal;
    const r = await fetch(url, fetchOpts);
    const j = await _parseJsonResp(r);
    if (!_retried && j._nonJson && (r.status === 502 || r.status === 503 || r.status === 504 || r.status === 200)) {
      if (opts && opts.idempotent === true) {
        await new Promise(res => setTimeout(res, 350));
        return apiPost(url, body, opts, true);
      }
      j.ambiguous = true;
      j.error = `Ambiguous server response (HTTP ${r.status}) — verify whether the action completed before retrying`;
    }
    if (r.status === 403 && !_retried && typeof cfg.on403Refresh === "function" && (!cfg.csrfHeader || String((j && j.error) || "").includes(cfg.csrfHeader))) {
      if (await cfg.on403Refresh()) return apiPost(url, body, opts, true);
    }
    if (checkOk && (!r.ok || j.ok === false)) throw new Error(j.error || `HTTP ${r.status}`);
    return j;
  }
  async function apiPostOk(url, body = {}, errFallback = "Request failed", opts = {}) {
    const notify = cfg.toast || showUXToast;
    try {
      const r = await apiPost(url, body, opts);
      if (r && r.ok) return r;
      notify((r && r.error) || errFallback, true);
    } catch (err) {
      notify((err && err.message) || errFallback, true);
    }
    return null;
  }
  return { apiGet, apiPost, apiPostOk };
}

// screen basis of a world plane at (wx, wy, wz): u reads left to right along the floor axis (x, or z when the camera
// is turned so z is more horizontal on screen: zRead), v is the other floor axis ("xz") or downward ("xy")
function getUXPlaneBasis3D(pFn, wx, wy, wz, plane = "xz") {
  const o = pFn(wx, wy, wz), px = pFn(wx + 10, wy, wz), pz = pFn(wx, wy, wz + 10);
  const zRead = Math.abs(pz.sx - o.sx) > Math.abs(px.sx - o.sx);
  const pu = zRead ? pz : px;
  const pv = plane === "xy" ? pFn(wx, wy - 10, wz) : (zRead ? pFn(wx - 10, wy, wz) : pz);
  let ux = (pu.sx - o.sx) / 10, uy = (pu.sy - o.sy) / 10;
  let vx = (pv.sx - o.sx) / 10, vy = (pv.sy - o.sy) / 10;
  if (ux < 0) {
    ux = -ux; uy = -uy;
    if (plane === "xz") { vx = -vx; vy = -vy; }
  }
  return { o, ux, uy, vx, vy, zRead };
}

// 4x oversampled diegetic 3D floor typography (shared across isometric stage UXs)
function drawUXFloorText3D(ctx, pFn, text, wx, wz, fontSizeWorld, colorStr, opts = {}) {
  if (!text) return;
  const { o, ux, uy, vx, vy } = getUXPlaneBasis3D(pFn, wx, opts.wy != null ? opts.wy : 0.25, wz);
  if (Math.hypot(ux, uy) < 0.02 || Math.hypot(vx, vy) < 0.01) return;
  const S = 4;
  const zBoost = opts.zBoost != null ? opts.zBoost : 1.0;
  ctx.save();
  if (opts.alpha != null) ctx.globalAlpha = opts.alpha;
  ctx.transform(ux / S, uy / S, (vx * zBoost) / S, (vy * zBoost) / S, o.sx, o.sy);
  const fam = opts.fontFamily || (opts.mono ? '"JetBrains Mono", Consolas, monospace' : '"Segoe UI", Inter, -apple-system, BlinkMacSystemFont, sans-serif');
  const fs = fontSizeWorld * S;
  ctx.font = `${opts.weight || "500"} ${fs.toFixed(1)}px ${fam}`;
  if ("letterSpacing" in ctx) ctx.letterSpacing = opts.tracking ? `${(opts.tracking * fs).toFixed(2)}px` : "0px";
  ctx.textAlign = opts.align || "center";
  ctx.textBaseline = opts.baseline || "middle";
  const maxW = opts.maxW && opts.maxW > 0 ? opts.maxW * S : 0;
  const maxLines = opts.maxLines || 1;
  let lines = [String(text)];
  if (maxW > 0) {
    if (maxLines > 1 && typeof opts.wrapFn === "function") {
      lines = opts.wrapFn(ctx, text, maxW, maxLines);
    } else if (ctx.measureText(lines[0]).width > maxW) {
      lines = [clipCanvasText(ctx, lines[0], maxW, 2)];
    }
  }
  const lineH = fs * (opts.lineHeight || 1.15);
  const yStart = -((lines.length - 1) * lineH) * 0.5;
  if (opts.strokeColor) {
    ctx.strokeStyle = opts.strokeColor;
    ctx.lineWidth = (opts.strokeWidth || 0.75) * S;
    ctx.lineJoin = "round";
  }
  ctx.fillStyle = colorStr;
  for (let i = 0; i < lines.length; i++) {
    const yy = yStart + i * lineH;
    if (opts.strokeColor) ctx.strokeText(lines[i], 0, yy);
    if (!opts.strokeOnly) ctx.fillText(lines[i], 0, yy);
  }
  ctx.restore();
}

function bind3DGestures(canvasEl, cfg) {
  const pointers = new Map();
  const st = cfg.state;
  let pinchDist = 0, pinchMidX = 0, pinchMidY = 0, hadPinch = false;
  let lastTapTs = 0, lastTapX = 0, lastTapY = 0;

  const setDraggingUi = (on, pan = false) => {
    if (cfg.useDraggingClass) {
      canvasEl.classList.toggle("dragging", on && !pan);
      canvasEl.classList.toggle("panning", on && pan);
    } else {
      canvasEl.style.cursor = on ? (pan ? "move" : "grabbing") : "grab";
    }
  };
  const doOrbit = (dx, dy, isTouch) => {
    if (cfg.onOrbit) { cfg.onOrbit(dx, dy, isTouch); return; }
    st.az += dx * cfg.rotAz;
    st.el = Math.max(cfg.minEl, Math.min(cfg.maxEl, st.el + dy * cfg.rotEl));
  };
  const doPan = (dx, dy, isTouch) => {
    if (cfg.onPan) { cfg.onPan(dx, dy, isTouch); return; }
    const denom = Math.max(cfg.panMinZoom || 0.25, st.zoom || 1);
    st.panX += dx / denom;
    st.panY += dy / denom;
  };
  const doZoom = (factor, ev) => {
    if (cfg.onZoom) { cfg.onZoom(factor, ev); return; }
    st.zoom = Math.max(cfg.minZoom, Math.min(cfg.maxZoom, st.zoom * factor));
  };
  const syncPinch = () => {
    const pts = Array.from(pointers.values());
    if (pts.length < 2) { pinchDist = 0; return; }
    pinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
    pinchMidX = (pts[0].x + pts[1].x) * 0.5;
    pinchMidY = (pts[0].y + pts[1].y) * 0.5;
  };
  const canvasXY = (ev) => {
    const r = canvasEl.getBoundingClientRect();
    return [ev.clientX - r.left, ev.clientY - r.top];
  };
  const resetGestures = () => {
    pointers.clear();
    pinchDist = 0;
    hadPinch = st.dragging = st.panning = st.dragMoved = false;
    setDraggingUi(false, false);
    canvasEl.style.cursor = "grab";
  };
  const finishPointer = (ev, isCancel) => {
    try { canvasEl.releasePointerCapture(ev.pointerId); } catch (e) {}
    if (ev.pointerType !== "mouse") {
      if (!pointers.has(ev.pointerId)) return;
      pointers.delete(ev.pointerId);
      if (pointers.size >= 2) { syncPinch(); return; }
      if (pointers.size === 1) {
        pinchDist = 0;
        const rem = pointers.values().next().value;
        if (rem) { rem.startX = rem.x; rem.startY = rem.y; }
        return;
      }
      const tap = !isCancel && !st.dragMoved && !hadPinch;
      resetGestures();
      if (tap) {
        const [mx, my] = canvasXY(ev), now = performance.now();
        if (cfg.onDblClick && (now - lastTapTs) < 320 && Math.hypot(ev.clientX - lastTapX, ev.clientY - lastTapY) < 28) {
          lastTapTs = 0;
          cfg.onDblClick(mx, my, true);
        } else {
          lastTapTs = now; lastTapX = ev.clientX; lastTapY = ev.clientY;
          if (cfg.onTap) cfg.onTap(mx, my, true);
        }
      }
      return;
    }
    if (st.panning) { st.panning = false; setDraggingUi(false, false); canvasEl.style.cursor = "grab"; return; }
    if (!st.dragging) return;
    st.dragging = false;
    setDraggingUi(false, false);
    if (!isCancel && !st.dragMoved && ev.target === canvasEl && cfg.onTap) {
      const [mx, my] = canvasXY(ev);
      cfg.onTap(mx, my, false);
    }
  };

  canvasEl.style.touchAction = "none";
  canvasEl.addEventListener("auxclick", (ev) => { if (ev.button === 1) ev.preventDefault(); });
  if (cfg.rightPan) canvasEl.addEventListener("contextmenu", (ev) => ev.preventDefault());
  if (cfg.onLeave) canvasEl.addEventListener("pointerleave", cfg.onLeave);
  canvasEl.addEventListener("pointerdown", (ev) => {
    const isTouch = ev.pointerType !== "mouse";
    if (!isTouch && ev.button !== 0 && ev.button !== 1 && !(cfg.rightPan && ev.button === 2)) return;
    if (isTouch && ev.cancelable) ev.preventDefault();
    try { canvasEl.setPointerCapture(ev.pointerId); } catch (e) {}
    if (cfg.onInteract) cfg.onInteract();

    if (isTouch) {
      if (cfg.onHideHover) cfg.onHideHover();
      pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY, startX: ev.clientX, startY: ev.clientY });
      st.panning = false;
      st.dragging = true;
      setDraggingUi(true, false);
      if (pointers.size === 1) {
        st.dragMoved = hadPinch = false; pinchDist = 0;
        if (cfg.onDown) cfg.onDown(ev, true);
      } else {
        hadPinch = st.dragMoved = true; syncPinch();
      }
      return;
    }
    if (cfg.onDown) cfg.onDown(ev, false);
    st.dragMoved = false;
    st.dragStartX = st.dragLastX = ev.clientX;
    st.dragStartY = st.dragLastY = ev.clientY;
    if (ev.button === 1 || (cfg.rightPan && ev.button === 2) || (ev.button === 0 && ev.shiftKey)) {
      ev.preventDefault();
      st.panning = true;
      setDraggingUi(true, true);
      canvasEl.style.cursor = "move";
      return;
    }
    st.dragging = true;
    setDraggingUi(true, false);
  });
  window.addEventListener("pointermove", (ev) => {
    if (ev.pointerType !== "mouse") {
      const p = pointers.get(ev.pointerId);
      if (!p) return;
      if (ev.cancelable) ev.preventDefault();
      if (cfg.onInteract) cfg.onInteract();
      if (cfg.onHideHover) cfg.onHideHover();
      const dx = ev.clientX - p.x, dy = ev.clientY - p.y;
      p.x = ev.clientX; p.y = ev.clientY;
      if (pointers.size >= 2) {
        const pts = Array.from(pointers.values());
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        const midX = (pts[0].x + pts[1].x) * 0.5, midY = (pts[0].y + pts[1].y) * 0.5;
        if (pinchDist > 8 && dist > 8) {
          doZoom(dist / pinchDist, null);
          doPan(midX - pinchMidX, midY - pinchMidY, true);
        }
        pinchDist = dist; pinchMidX = midX; pinchMidY = midY;
        st.dragMoved = true;
        return;
      }
      if (Math.hypot(p.x - p.startX, p.y - p.startY) > 10) st.dragMoved = true;
      doOrbit(dx, dy, true);
      return;
    }
    if (st.panning || st.dragging) {
      if (ev.buttons === 0) { resetGestures(); return; }
      if (cfg.onInteract) cfg.onInteract();
      const dx = ev.clientX - st.dragLastX, dy = ev.clientY - st.dragLastY;
      st.dragLastX = ev.clientX; st.dragLastY = ev.clientY;
      if (Math.hypot(ev.clientX - st.dragStartX, ev.clientY - st.dragStartY) > 4) st.dragMoved = true;
      if (st.panning) doPan(dx, dy, false);
      else doOrbit(dx, dy, false);
      if (cfg.onHideHover) cfg.onHideHover();
      return;
    }
    if (cfg.onHover) cfg.onHover(ev);
  });
  window.addEventListener("pointerup", (ev) => finishPointer(ev, false));
  window.addEventListener("pointercancel", (ev) => finishPointer(ev, true));
  canvasEl.addEventListener("lostpointercapture", (ev) => { if (pointers.has(ev.pointerId)) finishPointer(ev, true); });
  window.addEventListener("blur", () => { if (pointers.size || st.dragging || st.panning) resetGestures(); });
  for (const name of ["touchstart", "touchmove"]) {
    canvasEl.addEventListener(name, (ev) => { if (ev.cancelable) ev.preventDefault(); }, { passive: false });
  }
  for (const name of ["gesturestart", "gesturechange"]) {
    canvasEl.addEventListener(name, (ev) => ev.preventDefault(), { passive: false });
  }
  canvasEl.addEventListener("wheel", (ev) => {
    ev.preventDefault();
    if (cfg.stopWheelPropagation) ev.stopPropagation();
    if (cfg.onInteract) cfg.onInteract();
    doZoom(Math.exp(-ev.deltaY * (cfg.wheelScale || 0.0014)), ev);
  }, { passive: false });
  if (cfg.onDblClick) canvasEl.addEventListener("dblclick", (ev) => { const [mx, my] = canvasXY(ev); cfg.onDblClick(mx, my, false); });
}

function syncUXSelectHtml(selEl, optHtml, { value = "", validIds = null, fallback = "", syncEls = [] } = {}) {
  if (!selEl) return "";
  if (selEl.dataset.sig !== optHtml) {
    selEl.innerHTML = optHtml;
    selEl.dataset.sig = optHtml;
  }
  const has = v => v && (!validIds || validIds.includes(v));
  const nextVal = has(value) ? value : (has(selEl.value) ? selEl.value : (fallback || ""));
  if (nextVal) selEl.value = nextVal;
  for (const el of syncEls) {
    if (!el) continue;
    if (el.dataset.sig !== optHtml) {
      el.innerHTML = optHtml;
      el.dataset.sig = optHtml;
    }
    if (selEl.value && (!validIds || validIds.includes(selEl.value))) el.value = selEl.value;
  }
  return selEl.value || "";
}
function createUXV1Client(appId, cfg = {}) {
  const app = String(appId || "").trim().toLowerCase();
  if (!app) throw new Error("appId is required for createUXV1Client");
  const base = String(cfg.base || "").replace(/\/+$/, "");
  const v1Base = `${base}/api/v1/${encodeURIComponent(app)}`;
  const cleanOp = (op) => {
    const raw = String(op || "").trim();
    const pref = app + ".";
    return (raw.toLowerCase().startsWith(pref) ? raw.slice(pref.length) : raw).replace(/^\/+|\/+$/g, "");
  };
  const cfgHeaders = () => (typeof cfg.headers === "function" ? (cfg.headers() || {}) : (cfg.headers || {}));
  const defaultNode = String(cfg.node || "").trim().toLowerCase();
  const mergeHeaders = (extra, nodeOverride) => {
    const h = Object.assign({}, cfgHeaders(), extra || {});
    const n = String(nodeOverride || defaultNode || "").trim().toLowerCase();
    if (n && !h["X-UX-Target-Node"]) h["X-UX-Target-Node"] = n;
    return h;
  };
  async function parseV1(resp, opts = {}) {
    const raw = await resp.text();
    let j = null;
    if (raw && raw.trim()) {
      try { j = JSON.parse(raw); } catch (_) { j = null; }
    }
    if (!j || typeof j !== "object") {
      const err = new Error(`Invalid server response (HTTP ${resp.status})`);
      err.status = resp.status;
      err.code = "INVALID_RESPONSE";
      err.raw = raw;
      throw err;
    }
    if (!resp.ok || j.ok === false) {
      const eObj = (j.error && typeof j.error === "object") ? j.error : null;
      const msg = (eObj && eObj.message) || (typeof j.error === "string" && j.error) || `HTTP ${resp.status}`;
      const err = new Error(msg);
      err.status = resp.status;
      err.code = (eObj && eObj.code) || j.code || "API_ERROR";
      err.details = (eObj && eObj.details) || j.details;
      err.requestId = j.request_id;
      err.raw = j;
      throw err;
    }
    return opts.raw ? j : ("data" in j ? j.data : j);
  }
  async function requestJson(url, init = {}, opts = {}) {
    const fetchOpts = Object.assign({}, init);
    if (opts.signal) fetchOpts.signal = opts.signal;
    const resp = await fetch(url, fetchOpts);
    return parseV1(resp, opts);
  }
  function query(op, params = {}, opts = {}) {
    const name = cleanOp(op);
    const p = (params && typeof params === "object") ? params : {};
    const hasNested = Object.values(p).some(v => v !== null && typeof v === "object");
    if (String(opts.method || "").toUpperCase() === "POST" || hasNested) {
      return requestJson(`${v1Base}/queries/${encodeURIComponent(name)}`, {
        method: "POST",
        headers: mergeHeaders(Object.assign({ "Content-Type": "application/json" }, opts.headers), opts.node),
        body: JSON.stringify(p),
      }, opts);
    }
    const qs = new URLSearchParams();
    for (const [k, v] of Object.entries(p)) {
      if (v !== null && v !== undefined) qs.set(k, String(v));
    }
    const qstr = qs.toString();
    return requestJson(`${v1Base}/queries/${encodeURIComponent(name)}${qstr ? "?" + qstr : ""}`, {
      method: "GET",
      cache: "no-store",
      headers: mergeHeaders(opts.headers, opts.node),
    }, opts);
  }
  function command(op, params = {}, opts = {}) {
    const name = cleanOp(op);
    const extra = { "Content-Type": "application/json" };
    if (opts.idempotencyKey) extra["X-Idempotency-Key"] = String(opts.idempotencyKey);
    if (opts.confirmToken) extra["X-CB-Confirm-Token"] = String(opts.confirmToken);
    return requestJson(`${v1Base}/commands/${encodeURIComponent(name)}`, {
      method: "POST",
      headers: mergeHeaders(Object.assign(extra, opts.headers), opts.node),
      body: JSON.stringify(params || {}),
    }, opts);
  }
  function confirm(op, params = {}, opts = {}) {
    return requestJson(`${v1Base}/confirm`, {
      method: "POST",
      headers: mergeHeaders(Object.assign({ "Content-Type": "application/json" }, opts.headers), opts.node),
      body: JSON.stringify({ op_id: cleanOp(op), params: params || {} }),
    }, opts);
  }
  function capabilities(opts = {}) {
    return requestJson(`${base}/api/v1/capabilities`, {
      method: "GET",
      cache: "no-store",
      headers: mergeHeaders(opts.headers, opts.node),
    }, opts);
  }
  async function hosts(opts = {}) {
    const d = await requestJson(`${base}/api/v1/system/queries/hosts`, {
      method: "GET",
      cache: "no-store",
      headers: mergeHeaders(opts.headers),
    }, opts);
    return Array.isArray(d && d.hosts) ? d.hosts : [];
  }
  const on = (nodeId) => createUXV1Client(app, Object.assign({}, cfg, { node: String(nodeId || "").trim().toLowerCase() }));
  const refOf = (x) => (x && typeof x === "object") ? String(x.ref || "").trim() : String(x || "").trim();
  const blob = {
    ref: refOf,
    url(x, opts = {}) {
      let u = (x && typeof x === "object" && typeof x.url === "string" && x.url.startsWith("/api/v1/"))
        ? `${base}${x.url}`
        : `${v1Base}/blobs/${encodeURIComponent(refOf(x))}`;
      const n = String((opts && opts.node) || defaultNode || "").trim().toLowerCase();
      if (n && !u.includes("_node=")) u += (u.includes("?") ? "&" : "?") + `_node=${encodeURIComponent(n)}`;
      if (opts && opts.download) u += (u.includes("?") ? "&" : "?") + "download=1";
      return u;
    },
    async put(data, opts = {}) {
      const qs = new URLSearchParams();
      const fname = opts.filename || (data && typeof data === "object" && typeof data.name === "string" ? data.name : "");
      if (fname) qs.set("filename", String(fname));
      const ttl = opts.ttlSec != null ? opts.ttlSec : opts.ttl;
      if (ttl != null) qs.set("ttl", String(ttl));
      const qstr = qs.toString();
      const ctype = opts.contentType || (data && typeof data === "object" && data.type) || "application/octet-stream";
      const res = await requestJson(`${v1Base}/blobs${qstr ? "?" + qstr : ""}`, {
        method: "POST",
        headers: mergeHeaders(Object.assign({ "Content-Type": ctype }, opts.headers), opts.node),
        body: data,
      }, Object.assign({}, opts, { raw: true }));
      return opts.raw ? res : res.blob;
    },
    async get(refOrObj, opts = {}) {
      const hdrs = mergeHeaders(opts.headers, opts.node);
      if (opts.range) hdrs.Range = String(opts.range);
      const fetchOpts = { method: "GET", headers: hdrs };
      if (opts.signal) fetchOpts.signal = opts.signal;
      const resp = await fetch(blob.url(refOrObj, opts), fetchOpts);
      if (!resp.ok) {
        let j = null;
        try { j = await resp.json(); } catch (_) {}
        const err = new Error((j && (j.error && (j.error.message || j.error))) || `HTTP ${resp.status}`);
        err.status = resp.status;
        err.code = (j && j.error && j.error.code) || "BLOB_ERROR";
        err.raw = j;
        throw err;
      }
      const mode = opts.as || "blob";
      if (mode === "response") return resp;
      if (mode === "arrayBuffer") return resp.arrayBuffer();
      if (mode === "text") return resp.text();
      if (mode === "json") return resp.json();
      return resp.blob();
    },
    delete(refOrObj, opts = {}) {
      return requestJson(`${v1Base}/blobs/${encodeURIComponent(refOf(refOrObj))}`, {
        method: "DELETE",
        headers: mergeHeaders(opts.headers, opts.node),
      }, opts);
    },
    clear(opts = {}) {
      return requestJson(`${v1Base}/blobs`, {
        method: "DELETE",
        headers: mergeHeaders(opts.headers, opts.node),
      }, opts);
    },
  };
  const decodeEv = (raw) => {
    if (typeof raw !== "string") return raw;
    try { return JSON.parse(raw); } catch (_) { return raw; }
  };
  const events = {
    url: (nodeOverride) => {
      const n = String(nodeOverride || defaultNode || "").trim().toLowerCase();
      return `${v1Base}/events${n ? `?_node=${encodeURIComponent(n)}` : ""}`;
    },
    subscribe(handlers = {}, opts = {}) {
      const h = typeof handlers === "function" ? { onMessage: handlers } : (handlers || {});
      const es = new EventSource(events.url(opts.node), opts.withCredentials ? { withCredentials: true } : undefined);
      if (typeof h.onOpen === "function") es.addEventListener("open", h.onOpen);
      if (typeof h.onError === "function") es.addEventListener("error", h.onError);
      if (typeof h.onMessage === "function") es.onmessage = (ev) => h.onMessage(decodeEv(ev.data), ev);
      for (const [k, fn] of Object.entries(h)) {
        if (k === "onOpen" || k === "onError" || k === "onMessage" || typeof fn !== "function") continue;
        es.addEventListener(k, (ev) => fn(decodeEv(ev.data), ev));
      }
      return { source: es, close: () => es.close() };
    },
  };
  const _wrapSafe = (fn) => async (op, params = {}, opts = {}) => {
    try { return await fn(op, params || {}, opts); }
    catch (e) { return Object.assign({ ok: false, error: (e && e.message) || String(e), status: (e && e.status) || 500 }, (e && e.details) || {}); }
  };
  const safeQuery = _wrapSafe(query), safeCmd = _wrapSafe(command);
  return { app, node: defaultNode, base: v1Base, on, hosts, query, command, cmd: command, safeQuery, safeCmd, confirm, capabilities, blob, events };
}
function openUXFilePreview(opts = {}) {
  let bg = document.getElementById("uxFilePreviewBg");
  if (!bg) {
    bg = document.createElement("div");
    bg.id = "uxFilePreviewBg";
    bg.className = "ux-pv-bg";
    bg.setAttribute("data-ux-overlay", "1");
    bg.setAttribute("role", "dialog");
    bg.setAttribute("aria-modal", "true");
    bg.innerHTML = `<div class="ux-pv-sheet">
      <div class="ux-pv-hdr">
        <div class="ux-pv-hinfo"><div class="ux-pv-title" id="uxPvTitle">Preview</div><div class="ux-pv-meta" id="uxPvMeta"></div></div>
        <div class="ux-pv-acts" id="uxPvActs"></div>
      </div>
      <div class="ux-pv-body" id="uxPvBody"></div>
    </div>`;
    document.body.appendChild(bg);
    bg.addEventListener("click", (ev) => { if (ev.target === bg) closeOv(); });
    document.addEventListener("keydown", (ev) => { if (ev.key === "Escape" && bg.classList.contains("open")) closeOv(); });
  }
  const closeOv = () => { bg.classList.remove("open"); document.getElementById("uxPvBody").innerHTML = ""; };
  const titleEl = document.getElementById("uxPvTitle");
  const metaEl = document.getElementById("uxPvMeta");
  const actsEl = document.getElementById("uxPvActs");
  const bodyEl = document.getElementById("uxPvBody");
  let reqSeq = (Number(bg.dataset.seq || "0") + 1);
  bg.dataset.seq = String(reqSeq);
  bg.classList.add("open");

  const renderCode = (text, lStart, lEnd) => {
    const lines = String(text || "").split("\n");
    const rows = lines.map((ln, idx) => {
      const n = idx + 1;
      const hl = lStart > 0 && n >= lStart && n <= (lEnd || lStart);
      return `<tr${hl ? ' class="ux-pv-hl"' : ""} data-ln="${n}"><td class="ln">${n}</td><td class="lc">${esc(ln || " ")}</td></tr>`;
    }).join("");
    bodyEl.innerHTML = `<table class="ux-pv-code"><tbody>${rows}</tbody></table>`;
    if (lStart > 0) {
      const targetRow = bodyEl.querySelector(`tr[data-ln="${lStart}"]`);
      if (targetRow) setTimeout(() => targetRow.scrollIntoView({ block: "center" }), 30);
    }
  };

  async function loadTarget(cur) {
    const curSeq = reqSeq;
    const rawPath = String(cur.path || cur.rel || "");
    const title = String(cur.title || rawPath.split(/[\\/]/).pop() || "Preview");
    titleEl.textContent = title;
    metaEl.textContent = "Resolving preview…";
    bodyEl.classList.remove("ux-pv-html-mode");
    bodyEl.innerHTML = `<div class="ux-pv-msg">Loading…</div>`;
    actsEl.innerHTML = "";
    const addBtn = (label, cls, onClick) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = `ux-pv-btn${cls ? " " + cls : ""}`;
      b.textContent = label;
      b.onclick = onClick;
      actsEl.appendChild(b);
      return b;
    };
    const addCloseBtn = () => {
      const b = addBtn("×", "close", closeOv);
      b.title = "Close (Esc)";
    };
    const renderImg = (url, alt) => {
      addCloseBtn();
      bodyEl.innerHTML = `<div class="ux-pv-img-wrap"><img class="ux-pv-img" src="${esc(url)}" alt="${esc(alt || "")}" /></div>`;
      const im = bodyEl.querySelector("img");
      if (im) im.onclick = () => im.classList.toggle("zoom");
    };
    const renderText = (txt, ext, lStart, lEnd) => {
      const lowExt = String(ext || "").toLowerCase();
      const isMd = lowExt === ".md", isHtml = lowExt === ".html" || lowExt === ".htm";
      let rendered = (isMd || isHtml) && !lStart;
      const draw = () => {
        bodyEl.classList.toggle("ux-pv-html-mode", isHtml && rendered);
        if (isHtml && rendered) {
          bodyEl.innerHTML = "";
          const fr = document.createElement("iframe");
          fr.className = "ux-pv-frame";
          fr.setAttribute("sandbox", "allow-scripts allow-forms allow-popups");
          fr.setAttribute("referrerpolicy", "no-referrer");
          fr.srcdoc = txt || "";
          bodyEl.appendChild(fr);
          return;
        }
        if (isMd && rendered) { bodyEl.innerHTML = renderUXMarkdown(txt || "", { className: "ux-md ux-pv-md" }); return; }
        renderCode(txt || "", lStart, lEnd);
      };
      if (isMd || isHtml) {
        const tgBtn = addBtn(rendered ? "Raw Lines" : (isHtml ? "Preview" : "Rendered"), "", () => {
          rendered = !rendered;
          tgBtn.textContent = rendered ? "Raw Lines" : (isHtml ? "Preview" : "Rendered");
          draw();
        });
      }
      addCloseBtn();
      draw();
    };

    const fileMod = String(cur.fileModule || "").trim();
    const openAppId = String(cur.openAppId || fileMod || "").trim();
    const host = String(cur.host || "").trim();
    const fileApi = fileMod ? createUXV1Client(fileMod, host ? { node: host } : {}) : null;

    let info = null;
    if (cur.rel && fileApi) {
      info = { ok: true, found: true, exists: true, rel: cur.rel, folder: cur.rel.includes("/") ? cur.rel.slice(0, cur.rel.lastIndexOf("/")) : "", name: title, kind: cur.kind || "text", ext: (cur.rel.match(/\.[^.\/]+$/) || [""])[0].toLowerCase(), line_start: Number(cur.lineStart || 0), line_end: Number(cur.lineEnd || 0) };
    } else if (fileApi && cur.path) {
      try { info = await fileApi.query("resolve_local", { path: cur.path }); } catch (_e) { info = null; }
    }
    if (Number(bg.dataset.seq) !== curSeq) return;

    let fallbackRes = null;
    if ((!info || !info.found || !info.exists) && typeof cur.fallbackFetch === "function") {
      try { fallbackRes = await cur.fallbackFetch(rawPath); } catch (_e) { fallbackRes = null; }
      if (Number(bg.dataset.seq) !== curSeq) return;
    }

    if (info && info.found && info.exists && fileApi) {
      if (info.name) titleEl.textContent = info.name;
      const lStart = Number(cur.lineStart || info.line_start || 0);
      const lEnd = Number(cur.lineEnd || info.line_end || lStart);
      const lnTxt = lStart > 0 ? ` · L${lStart}${lEnd > lStart ? "-" + lEnd : ""}` : "";
      metaEl.textContent = `${info.rel}${info.size_str ? " · " + info.size_str : ""}${lnTxt}`;

      if (openAppId) {
        addBtn(cur.openLabel || "Open Folder", "pri", () => {
          closeOv();
          if (window.parent && window.parent !== window) {
            window.parent.postMessage({ type: "cb-switch-app", app: openAppId, payload: { type: "cb-open-item", folder: info.folder || "", rel: info.rel || "" } }, location.origin);
          } else {
            window.open(`/${encodeURIComponent(openAppId)}/?folder=${encodeURIComponent(info.folder || "")}&preview=${encodeURIComponent(info.rel || "")}`, "_blank", "noopener");
          }
        });
      }
      if (!info.is_dir) {
        addBtn("Copy Path", "", () => copyUXText(cur.path || info.rel, "Path copied"));
      }

      if (info.kind === "dir") {
        addCloseBtn();
        const dirData = await fileApi.query("list_folder", { path: info.rel, limit: 120 });
        if (Number(bg.dataset.seq) !== curSeq) return;
        const rows = (dirData && dirData.items) || [];
        bodyEl.innerHTML = rows.length
          ? `<div class="ux-pv-dir-list">${rows.map((it) => `<button type="button" class="ux-pv-dir-row" data-rel="${esc(it.rel)}" data-kind="${it.is_dir ? "dir" : "auto"}"><span>${it.is_dir ? "📁" : "📄"} ${esc(it.name)}</span><span style="color:#64748b;font-family:var(--mono);font-size:10px">${esc(it.size_str || "")}</span></button>`).join("")}</div>`
          : `<div class="ux-pv-msg">Empty folder</div>`;
        bodyEl.querySelectorAll(".ux-pv-dir-row").forEach((r) => {
          r.onclick = async () => {
            const nxtRel = r.dataset.rel;
            if (r.dataset.kind === "dir") return loadTarget({ ...cur, path: "", rel: nxtRel, kind: "dir", title: r.textContent.trim(), lineStart: 0, lineEnd: 0 });
            const p = await fileApi.query("read_text", { path: nxtRel, mode: "preview" }).catch(() => null);
            const k = (p && p.kind === "image") ? "image" : (nxtRel.toLowerCase().endsWith(".pdf") ? "pdf" : "text");
            loadTarget({ ...cur, path: "", rel: nxtRel, kind: k, title: nxtRel.split("/").pop(), lineStart: 0, lineEnd: 0 });
          };
        });
        return;
      }

      try {
        if (info.kind === "image") {
          const b = await fileApi.query("get_blob", { kind: "raw", path: info.rel });
          if (Number(bg.dataset.seq) !== curSeq) return;
          const u = fileApi.blob.url(b.blob);
          addBtn("Download", "", () => { window.open(fileApi.blob.url(b.blob, { download: true }), "_blank", "noopener"); });
          renderImg(u, info.name);
          return;
        }
        if (info.kind === "pdf" || info.kind === "doc") {
          const di = await fileApi.query("read_text", { path: info.rel, mode: "doc_info" });
          if (Number(bg.dataset.seq) !== curSeq) return;
          const total = Math.max(1, Number((di && di.page_count) || 1));
          let curPage = 0;
          addCloseBtn();
          const showPage = async (pg) => {
            curPage = Math.max(0, Math.min(total - 1, pg));
            bodyEl.innerHTML = `<div class="ux-pv-doc-bar"><button type="button" class="ux-pv-btn" id="uxPvPrev" ${curPage <= 0 ? "disabled" : ""}>← Prev</button><span>Page ${curPage + 1} / ${total}</span><button type="button" class="ux-pv-btn" id="uxPvNext" ${curPage >= total - 1 ? "disabled" : ""}>Next →</button></div><div class="ux-pv-msg">Rendering page…</div>`;
            const b = await fileApi.query("get_blob", { kind: "doc_page", path: info.rel, page: curPage, w: 1200 });
            if (Number(bg.dataset.seq) !== curSeq) return;
            bodyEl.innerHTML = `<div class="ux-pv-doc-bar"><button type="button" class="ux-pv-btn" id="uxPvPrev" ${curPage <= 0 ? "disabled" : ""}>← Prev</button><span>Page ${curPage + 1} / ${total}</span><button type="button" class="ux-pv-btn" id="uxPvNext" ${curPage >= total - 1 ? "disabled" : ""}>Next →</button></div><div class="ux-pv-img-wrap"><img class="ux-pv-img" src="${esc(fileApi.blob.url(b.blob))}" alt="Page ${curPage + 1}" /></div>`;
            const pv = document.getElementById("uxPvPrev"); const nx = document.getElementById("uxPvNext");
            if (pv) pv.onclick = () => showPage(curPage - 1);
            if (nx) nx.onclick = () => showPage(curPage + 1);
          };
          await showPage(0);
          return;
        }
        if (info.kind === "video" || info.kind === "audio") {
          const b = await fileApi.query("get_blob", { kind: "raw", path: info.rel });
          if (Number(bg.dataset.seq) !== curSeq) return;
          addCloseBtn();
          const u = esc(fileApi.blob.url(b.blob));
          bodyEl.innerHTML = info.kind === "video"
            ? `<video controls style="width:100%;max-height:80vh;border-radius:8px" src="${u}"></video>`
            : `<div style="padding:28px 12px"><audio controls style="width:100%" src="${u}"></audio></div>`;
          return;
        }
        if (info.kind === "xlsx" || info.kind === "gdoc") {
          const pv = await fileApi.query("read_text", { path: info.rel, mode: "preview" });
          if (Number(bg.dataset.seq) !== curSeq) return;
          if (pv && pv.web_url) addBtn("Open Web", "", () => window.open(pv.web_url, "_blank", "noopener"));
          addCloseBtn();
          bodyEl.innerHTML = (pv && pv.text) ? `<pre style="font-family:var(--mono);font-size:11.5px;white-space:pre-wrap">${esc(pv.text)}</pre>` : `<div class="ux-pv-msg">Google/Office document metadata loaded.${pv && pv.web_url ? " Click Open Web above." : ""}</div>`;
          return;
        }
        const isHtmlExt = info.ext === ".html" || info.ext === ".htm";
        const td = await fileApi.query("read_text", isHtmlExt ? { path: info.rel, mode: "text", full: true } : { path: info.rel, mode: "text", full: false, max_chars: 60000 });
        if (Number(bg.dataset.seq) !== curSeq) return;
        renderText(td.text || "", info.ext, lStart, lEnd);
        return;
      } catch (err) {
        if (Number(bg.dataset.seq) !== curSeq) return;
        addCloseBtn();
        bodyEl.innerHTML = `<div class="ux-pv-msg">Preview failed: ${esc(err.message || err)}</div>`;
        return;
      }
    }

    if (fallbackRes && fallbackRes.ok) {
      const lStart = Number(cur.lineStart || fallbackRes.line_start || 0);
      const lEnd = Number(cur.lineEnd || fallbackRes.line_end || lStart);
      metaEl.textContent = `${fallbackRes.name || title}${lStart > 0 ? ` · L${lStart}${lEnd > lStart ? "-" + lEnd : ""}` : ""}`;
      if (rawPath) addBtn("Copy Path", "", () => copyUXText(rawPath, "Path copied"));
      if (fallbackRes.kind === "image" && fallbackRes.data_url) {
        renderImg(fallbackRes.data_url, fallbackRes.name);
        return;
      }
      if (fallbackRes.kind === "text") {
        renderText(fallbackRes.text || "", fallbackRes.ext, lStart, lEnd);
        return;
      }
    }

    metaEl.textContent = (info && info.rel) || rawPath;
    if (rawPath) addBtn("Copy Path", "", () => copyUXText(rawPath, "Path copied"));
    addCloseBtn();
    const notFoundMsg = (info && info.found && !info.exists)
      ? `File not found on this host: ${esc(info.rel || rawPath)}`
      : `File is outside mounted storage vaults or unavailable on this host.`;
    bodyEl.innerHTML = `<div class="ux-pv-msg">${notFoundMsg}</div>`;
  }

  loadTarget(opts);
}

function formatUXAgentTarget(t, opts = {}) {
  const s = (t && t.source) || "";
  let lbl;
  if (s === "agent_universe") lbl = `★ ${(t && (t.session_key || t.agent)) || ""}`;
  else if (s === "kernel_ide" || s === "kernel_remote_ide") lbl = `◈ ${(t && t.agent) || ""}`;
  else if (s === "kernel_remote_cli") lbl = `⬡ ${(t && t.agent) || ""}`;
  else if (typeof opts.fallback === "function") lbl = opts.fallback(t);
  else {
    const sk = t && t.session_key;
    lbl = (sk && !["fresh", "local", "direct"].includes(sk)) ? sk : ((t && t.agent) || "");
  }
  return (opts.withStatus && t && t.status != null) ? `${lbl} (${t.status})` : lbl;
}

function mountUXKernelRuns(boxOrId, opts = {}) {
  const api = createUXV1Client("cli_agents");
  const compact = !!opts.compact;
  const limit = Number(opts.limit || 20);
  let sse = null, inFlight = false, pending = false, boundBox = null;
  const getBox = () => (typeof boxOrId === "string" ? document.getElementById(boxOrId) : boxOrId);
  const onBoxClick = async (ev) => {
    const btn = ev.target && ev.target.closest && ev.target.closest("[data-kstop-run]");
    if (!btn || btn.disabled) return;
    ev.stopPropagation();
    btn.disabled = true;
    try {
      await api.on(btn.dataset.kstopHost || "local").command("stop", { run_id: btn.dataset.kstopRun || "", conversation_id: btn.dataset.kstopCid || "" });
      await refresh();
    } catch (err) {
      if (typeof opts.onError === "function") opts.onError((err && err.message) || "Failed to stop CLI run");
    } finally {
      btn.disabled = false;
    }
  };

  async function refresh() {
    if (inFlight) { pending = true; return; }
    inFlight = true;
    try {
      do {
        pending = false;
        const box = getBox();
        if (!box) return;
        if (boundBox !== box) {
          if (boundBox) boundBox.removeEventListener("click", onBoxClick);
          box.addEventListener("click", onBoxClick);
          boundBox = box;
        }
        try {
          const d = await api.query("runs", { host: "all" }, { headers: { "X-UX-Silent": "1" } });
          const active = (Array.isArray(d && d.runs) ? d.runs : []).filter(r => r && (r.status === "running" || r.status === "queued"));
          if (!active.length) {
            box.innerHTML = `<div style="font-size:${compact ? 10 : 11}px;color:var(--muted);${compact ? "" : "padding:6px"}">No active Kernel CLI runs.</div>`;
            continue;
          }
          const rowsHtml = active.slice(0, limit).map(r => {
            const hid = String(r.host_id || "local"), cid = String(r.conversation_id || ""), prov = String(r.provider || "");
            const attrs = `data-kstop-run="${esc(r.id || "")}" data-kstop-cid="${esc(cid)}" data-kstop-host="${esc(hid)}"`;
            if (compact) {
              const lbl = `${r.caller || prov || "cli"} @ ${r.host_label || hid} (${r.status})`;
              return `<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;padding:2px 0;font-size:10px;">
                <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1 1 0;" title="${esc(r.label || cid)}">${esc(lbl)}</span>
                <button type="button" class="tb-pop-btn" style="padding:1px 6px;width:auto;font-size:9.5px;" ${attrs}>Stop</button>
              </div>`;
            }
            return `<div class="dc-audit-item" style="display:flex;align-items:center;justify-content:space-between;gap:8px">
              <div style="min-width:0;flex:1 1 0">
                <div style="font-weight:800;color:var(--ink);display:flex;align-items:center;gap:6px;flex-wrap:wrap">
                  <span>${esc(r.caller || prov || "cli")}</span>
                  <span style="font-family:var(--mono);font-size:8.5px;color:var(--muted)">[${esc(prov)} @ ${esc(r.host_label || hid)}]</span>
                  <span class="pill" style="font-size:8px">${esc(r.status)}</span>
                </div>
                <div style="font-size:10px;color:var(--muted);margin-top:2px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${esc(r.label || cid || r.id)}</div>
              </div>
              <button class="btn mini" type="button" ${attrs}>Stop</button>
            </div>`;
          }).join("");
          box.innerHTML = (compact ? `<div style="font-size:9.5px;font-weight:700;color:var(--muted);margin-bottom:3px;">ACTIVE KERNEL RUNS (${active.length})</div>` : "") + rowsHtml;
        } catch (e) {
          if (!compact) box.innerHTML = `<div style="font-size:11px;color:var(--muted);padding:6px">Failed to query Kernel CLI runs: ${esc((e && e.message) || e)}</div>`;
        }
      } while (pending);
    } finally {
      inFlight = false;
    }
  }

  return {
    refresh,
    open() {
      refresh();
      if (!sse && typeof createManagedSSE === "function") {
        sse = createManagedSSE("/api/v1/cli_agents/events", { events: { run_state_update: refresh }, retryMs: 4000, maxRetryMs: 60000 });
      }
    },
    close() { if (sse) { sse.stop(); sse = null; } },
  };
}

const _uxClipBus = {
  async text(text, opts = {}) {
    const val = String(text || "");
    if (!val.trim()) return null;
    try {
      const res = await createUXV1Client("clip").command("put_text", {
        text: val,
        title: String(opts.title || "").slice(0, 180),
        source_app: String(opts.source_app || opts.app || "app"),
        pin: !!opts.pin,
      });
      if (opts.toast !== false && typeof showUXToast === "function") showUXToast(opts.okMsg || "Sent to Clip");
      return res;
    } catch (err) {
      if (opts.toast !== false && typeof showUXToast === "function") showUXToast((err && err.message) || "Send to Clip failed", true);
      return null;
    }
  },
  async pointer(opts = {}) {
    const p = String(opts.path || "").trim();
    if (!p) return null;
    try {
      const res = await createUXV1Client("clip").command("put_pointer", {
        path: p,
        filename: String(opts.filename || "").slice(0, 220),
        size: Number(opts.size || 0),
        mime: String(opts.mime || ""),
        node: String(opts.node || ""),
        scope: String(opts.scope || "local"),
        local_path: String(opts.local_path || ""),
        source_app: String(opts.source_app || opts.app || "files"),
        pin: !!opts.pin,
      });
      if (opts.toast !== false && typeof showUXToast === "function") showUXToast(opts.okMsg || ("Clipped: " + (opts.filename || p.split("/").pop())));
      return res;
    } catch (err) {
      if (opts.toast !== false && typeof showUXToast === "function") showUXToast((err && err.message) || "Clip pointer failed", true);
      return null;
    }
  },
  async blob(fileOrBlob, opts = {}) {
    if (!fileOrBlob) return null;
    const fname = String(opts.filename || fileOrBlob.name || "clip.bin");
    const mime = String(opts.mime || fileOrBlob.type || "application/octet-stream");
    try {
      const qs = new URLSearchParams({ filename: fname, ttl: "600" });
      const resp = await fetch(`/api/v1/clip/blobs?${qs.toString()}`, {
        method: "POST",
        headers: { "Content-Type": mime },
        body: fileOrBlob,
      });
      const j = await resp.json();
      const ref = (j && j.blob && j.blob.ref) || (j && j.ref) || "";
      if (!resp.ok || !ref) throw new Error((j && j.error) || `Upload failed (${resp.status})`);
      const res = await createUXV1Client("clip").command("put_blob", {
        blob_ref: ref, filename: fname, mime,
        source_app: String(opts.source_app || opts.app || "app"),
        pin: !!opts.pin,
      });
      if (opts.toast !== false && typeof showUXToast === "function") showUXToast(opts.okMsg || ("Sent to Clip: " + fname));
      return res;
    } catch (err) {
      if (opts.toast !== false && typeof showUXToast === "function") showUXToast((err && err.message) || "Send file to Clip failed", true);
      return null;
    }
  },
  list: (params = {}) => createUXV1Client("clip").query("list", params),
};

if (typeof window !== "undefined") {
  window.UX = Object.assign(window.UX || {}, {
    v1: createUXV1Client,
    pref: uxPref,
    clip: _uxClipBus,
    hosts: (opts = {}) => createUXV1Client("system", opts).hosts(opts),
    previewFile: openUXFilePreview,
    formatAgentTarget: formatUXAgentTarget,
    mountKernelRuns: mountUXKernelRuns,
    listAgents: () => createUXV1Client("cli_agents").query("discover"),
    appAgent: (appId = "") => createUXV1Client("system").query("app_agent", appId ? { app: appId } : undefined),
    setAppAgent: (appId, cfg = {}) => createUXV1Client("system").command("app_agent_set", { app: appId, ...cfg }),
  });

  // Throttled, fingerprinted browser/WebView error reporter -> RAM-Disk (zero R2 writes)
  (function() {
    const seen = new Map(), uiApp = (location.pathname.split("/").filter(Boolean)[0] || "portal").toLowerCase().slice(0, 32);
    const uiHost = /Android/i.test(navigator.userAgent || "") ? "android_ui" : "browser_ui";
    const uiInst = Math.random().toString(36).slice(2, 10);
    const hashFp = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0).toString(16); };
    let timer = null, winTs = 0, pushes = 0;
    const flush = () => {
      timer = null;
      const now = Date.now();
      if (now - winTs >= 60000) { winTs = now; pushes = 0; }
      if (pushes >= 3) { timer = setTimeout(flush, Math.max(1000, 60000 - (now - winTs))); return; }
      const items = Array.from(seen.values());
      if (!items.length) return;
      pushes++;
      fetch("/api/v1/system/commands/error_report", {
        method: "POST", keepalive: true, credentials: "same-origin",
        headers: { "Content-Type": "application/json", "X-UX-Silent": "1" },
        body: JSON.stringify({ host: uiHost, app: uiApp, instance_id: uiInst, items }),
      }).catch(() => {});
    };
    const reportError = (msg, kind = "ui_error", detail = "") => {
      const m = String(msg || "").trim();
      if (!m || /AbortError|ResizeObserver loop/i.test(m)) return;
      const fp = hashFp(kind + "|" + String(detail || "").slice(0, 160) + "|" + m.toLowerCase().replace(/[0-9a-f]{8,}|\d+/g, "#").slice(0, 120));
      const now = Date.now() / 1000, prev = seen.get(fp);
      if (prev) { prev.count++; prev.last_ts = now; }
      else {
        if (seen.size >= 30) seen.delete(seen.keys().next().value);
        seen.set(fp, { fp, app: uiApp, kind, detail: String(detail || "").slice(0, 400), count: 1, first_ts: now, last_ts: now });
      }
      if (!timer) timer = setTimeout(flush, 2500);
    };
    window.UX.reportError = reportError;
    window.addEventListener("error", (ev) => reportError(ev.message || (ev.error && ev.error.message), "window_error", (ev.error && ev.error.stack) ? String(ev.error.stack) : (ev.filename ? `${ev.filename}:${ev.lineno || 0}` : "")));
    window.addEventListener("unhandledrejection", (ev) => {
      const r = ev && ev.reason;
      reportError((r && (r.message || r)) || "Unhandled promise rejection", "unhandledrejection", r && r.stack ? String(r.stack) : "");
    });
  })();
  // Sync active user identity & clear stale cross-user localStorage hints on page load
  if (typeof fetch === "function") uxPref.loadRemote();
}

const DOT_SPRITE_CACHE = {};
const GLOW_SPRITE_CACHE = {};
const RING_GLYPH_CACHE = new Map();
const _UNIT_CIRC_CACHE = {};
const _RETICLE_RECT_CACHE = new WeakMap();
function _getCachedRect(el, now) {
  let ent = _RETICLE_RECT_CACHE.get(el);
  if (!ent || (now - ent.ts) > 250) {
    ent = { ts: now, r: el.getBoundingClientRect() };
    _RETICLE_RECT_CACHE.set(el, ent);
  }
  return ent.r;
}
function getUnitCircle(steps) {
  let tbl = _UNIT_CIRC_CACHE[steps];
  if (tbl) return tbl;
  const cs = new Float32Array(steps + 1), sn = new Float32Array(steps + 1);
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    cs[i] = Math.cos(a);
    sn[i] = Math.sin(a);
  }
  tbl = { cs, sn };
  _UNIT_CIRC_CACHE[steps] = tbl;
  return tbl;
}
function hexToRgbStr(col) {
  if (col.includes(",")) return col;
  if (typeof hexRgb === "function") return hexRgb(col).join(", ");
  const h = col.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map(c => c + c).join("") : h, 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
}
function _getRadialSprite(cache, col, stops) {
  const rgb = hexToRgbStr(col);
  if (cache[rgb]) return cache[rgb];
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d");
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  for (const [off, a] of stops) gr.addColorStop(off, `rgba(${rgb}, ${a})`);
  g.fillStyle = gr;
  g.fillRect(0, 0, 64, 64);
  cache[rgb] = c;
  return c;
}
const _DOT_STOPS = [[0.00, "1.00"], [0.42, "0.95"], [0.70, "0.35"], [1.00, "0.00"]];
const _GLOW_STOPS = [[0.00, "1.00"], [0.48, "0.42"], [0.76, "0.13"], [1.00, "0.00"]];
function getDotSprite(col) { return _getRadialSprite(DOT_SPRITE_CACHE, col, _DOT_STOPS); }
function drawSoftDot(ctx, x, y, r, col, alpha = 1) {
  const spr = getDotSprite(col);
  const sz = r * 1.75;
  const prev = ctx.globalAlpha;
  ctx.globalAlpha = prev * alpha;
  ctx.drawImage(spr, x - sz, y - sz, sz * 2, sz * 2);
  ctx.globalAlpha = prev;
}
function getGlowSprite(col) { return _getRadialSprite(GLOW_SPRITE_CACHE, col, _GLOW_STOPS); }
function drawGlowSprite(ctx, x, y, r, col, alpha = 1) {
  if (r <= 0.5 || alpha <= 0.003) return;
  const prev = ctx.globalAlpha;
  ctx.globalAlpha = prev * alpha;
  ctx.drawImage(getGlowSprite(col), x - r, y - r, r * 2, r * 2);
  ctx.globalAlpha = prev;
}
function getRingGlyphStamp(ch, col, haloCol, fontFamily) {
  const key = `${ch}|${col}|${haloCol}|${fontFamily}`;
  const hit = RING_GLYPH_CACHE.get(key);
  if (hit) return hit;
  const refFs = 24, cw = 36, chH = 40;
  const c = document.createElement("canvas");
  c.width = cw; c.height = chH;
  const g = c.getContext("2d");
  g.font = `800 ${refFs}px ` + fontFamily;
  g.textAlign = "center";
  g.textBaseline = "middle";
  g.lineJoin = "round";
  g.strokeStyle = haloCol;
  g.lineWidth = refFs * 0.28;
  g.strokeText(ch, cw * 0.5, chH * 0.5);
  g.fillStyle = col;
  g.fillText(ch, cw * 0.5, chH * 0.5);
  const stamp = { cvs: c, refFs, hx: cw * 0.5, hy: chH * 0.5 };
  if (RING_GLYPH_CACHE.size > 512) RING_GLYPH_CACHE.delete(RING_GLYPH_CACHE.keys().next().value);
  RING_GLYPH_CACHE.set(key, stamp);
  return stamp;
}
const SURFACE_STAMP_CACHE = new Map();
function getSurfaceStamp(key, w, h, drawFn) {
  const hit = SURFACE_STAMP_CACHE.get(key);
  if (hit) return hit;
  const scale = 2;
  const c = document.createElement("canvas");
  c.width = Math.ceil(w * scale);
  c.height = Math.ceil(h * scale);
  const g = c.getContext("2d");
  g.setTransform(scale, 0, 0, scale, c.width * 0.5, c.height * 0.5);
  drawFn(g);
  const entry = { cvs: c, w, h, hx: w * 0.5, hy: h * 0.5 };
  if (SURFACE_STAMP_CACHE.size > 128) SURFACE_STAMP_CACHE.delete(SURFACE_STAMP_CACHE.keys().next().value);
  SURFACE_STAMP_CACHE.set(key, entry);
  return entry;
}
function makeLabelPlacer() {
  const placed = [];
  return function tryPlace(x1, y1, x2, y2, padX = 4, padY = 3, force = false) {
    const bx1 = x1 - padX, by1 = y1 - padY, bx2 = x2 + padX, by2 = y2 + padY;
    if (!force) {
      for (const b of placed) {
        if (bx1 < b.x2 && bx2 > b.x1 && by1 < b.y2 && by2 > b.y1) return false;
      }
    }
    placed.push({ x1: bx1, y1: by1, x2: bx2, y2: by2 });
    return true;
  };
}
function strokePoly2d(ctx, pts, close = false) {
  if (!pts.length) return;
  ctx.beginPath();
  ctx.moveTo(pts[0].x, pts[0].y);
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
  if (close) ctx.closePath();
  ctx.stroke();
}
const OCT_ROT = -Math.PI / 2 - Math.PI / 8;
const HEX_ROT = -Math.PI / 2;
function polyVertices(cx, cy, r, sides, rotRad = -Math.PI / 2) {
  const pts = [];
  for (let i = 0; i < sides; i++) {
    const a = (i / sides) * Math.PI * 2 + rotRad;
    pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  return pts;
}
function tracePolygon(ctx, cx, cy, r, sides, rotRad = -Math.PI / 2) {
  const pts = polyVertices(cx, cy, r, sides, rotRad);
  ctx.beginPath();
  for (let i = 0; i < pts.length; i++) {
    if (i === 0) ctx.moveTo(pts[i][0], pts[i][1]);
    else ctx.lineTo(pts[i][0], pts[i][1]);
  }
  ctx.closePath();
  return pts;
}
function strokePolygonProgress(ctx, cx, cy, r, sides, frac, rotRad = -Math.PI / 2, startMidEdge = false) {
  const f = Math.max(0.025, Math.min(1, frac));
  const pts = polyVertices(cx, cy, r, sides, rotRad);
  const seq = startMidEdge
    ? [[(pts[0][0] + pts[1][0]) * 0.5, (pts[0][1] + pts[1][1]) * 0.5], ...pts.slice(1), pts[0], [(pts[0][0] + pts[1][0]) * 0.5, (pts[0][1] + pts[1][1]) * 0.5]]
    : [...pts, pts[0]];
  let totalLen = 0;
  const segLens = [];
  for (let i = 0; i < seq.length - 1; i++) {
    const len = Math.hypot(seq[i + 1][0] - seq[i][0], seq[i + 1][1] - seq[i][1]);
    segLens.push(len);
    totalLen += len;
  }
  let rem = totalLen * f;
  ctx.beginPath();
  ctx.moveTo(seq[0][0], seq[0][1]);
  for (let i = 0; i < segLens.length && rem > 0; i++) {
    const sl = segLens[i];
    if (rem >= sl) {
      ctx.lineTo(seq[i + 1][0], seq[i + 1][1]);
      rem -= sl;
    } else {
      const u = rem / Math.max(1e-6, sl);
      ctx.lineTo(seq[i][0] + (seq[i + 1][0] - seq[i][0]) * u, seq[i][1] + (seq[i + 1][1] - seq[i][1]) * u);
      rem = 0;
    }
  }
  ctx.stroke();
}
function solveKepler(M, ecc) {
  const normM = ((M % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
  let E = normM;
  for (let it = 0; it < 5; it++) E -= (E - ecc * Math.sin(E) - normM) / (1 - ecc * Math.cos(E));
  return E;
}
function drawTargetingReticle(ctx, target, ts, opts) {
  opts = opts || {};
  const { x, y, r, label, meta, shape, solid } = target;
  const col = target.color || opts.color || "#2563eb";
  ctx.save();
  if (shape === "oct" || shape === "hex") {
    ctx.strokeStyle = col;
    ctx.lineWidth = 1.65;
    ctx.lineJoin = "miter";
    tracePolygon(ctx, x, y, r, shape === "oct" ? 8 : 6, shape === "oct" ? OCT_ROT : HEX_ROT);
    ctx.stroke();
  } else {
    if (solid) {
      ctx.strokeStyle = col;
      ctx.globalAlpha = 0.80;
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
      ctx.globalAlpha = 1;
    } else {
      ctx.translate(x, y);
      ctx.rotate(ts * 0.00045);
      ctx.strokeStyle = col;
      ctx.setLineDash([4, 4]);
      ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
      ctx.save();
    }
    const b = r + (solid ? 6 : 7), arm = solid ? 6.5 : 7;
    ctx.strokeStyle = "#1a1a22";
    ctx.lineWidth = solid ? 1.15 : 1.2;
    ctx.beginPath();
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      ctx.moveTo(x + sx * b, y + sy * (b - arm));
      ctx.lineTo(x + sx * b, y + sy * b);
      ctx.lineTo(x + sx * (b - arm), y + sy * b);
    }
    ctx.stroke();
  }
  ctx.restore();

  if (label) {
    ctx.font = "800 10px " + MONO_FONT;
    const tw = ctx.measureText(label).width;
    const px = Math.max(opts.minX, Math.min(opts.W - tw - opts.padR, x - tw / 2));
    const py = Math.max(26, y - r - 20);
    ctx.fillStyle = col;
    ctx.fillRect(px - 5, py - 10, tw + 10, 14);
    ctx.fillStyle = "#ffffff";
    ctx.fillText(label, px, py);

    if (meta) {
      ctx.font = "600 8.5px " + MONO_FONT;
      ctx.fillStyle = "#3a3a4a";
      ctx.fillText(meta, px - 3, py + 11);
    }
  }

  if (!opts.dockEl || !opts.canvasEl) return;
  const dockRect = opts.dockRect || _getCachedRect(opts.dockEl, ts);
  const cRect = opts.canvasRect || _getCachedRect(opts.canvasEl, ts);
  ctx.save();
  ctx.strokeStyle = col;
  ctx.globalAlpha = 0.50;
  ctx.lineWidth = 1.1;
  if (opts.dockBelow) {
    const ty = dockRect.top - cRect.top;
    if (ty > y + r + 8) {
      ctx.beginPath(); ctx.moveTo(x, y + r + 4); ctx.lineTo(x, ty); ctx.stroke();
    }
  } else {
    const tx = dockRect.left - cRect.left;
    const ty = Math.max(40, Math.min(opts.H - 40, y));
    if (tx > x + r + 8) {
      ctx.beginPath(); ctx.moveTo(x + r + 4, y); ctx.lineTo((x + r + tx) * 0.5, y); ctx.lineTo(tx, ty); ctx.stroke();
    }
  }
  ctx.restore();
}
function rotLocal3(v, ay, ax, az0 = 0) {
  const cY = Math.cos(ay), sY = Math.sin(ay), cX = Math.cos(ax), sX = Math.sin(ax);
  const x1 = v[0] * cY - v[2] * sY, z1 = v[0] * sY + v[2] * cY;
  const y2 = v[1] * cX - z1 * sX,   z2 = v[1] * sX + z1 * cX;
  if (!az0) return [x1, y2, z2];
  const cZ = Math.cos(az0), sZ = Math.sin(az0);
  return [x1 * cZ - y2 * sZ, x1 * sZ + y2 * cZ, z2];
}
function createGalaxyCamera(cfg) {
  const { cosA, sinA, cosE, sinE, cx0, cy0, fZoom, fovOff, minDenom = 140, xStretch = 1 } = cfg;
  const toCam = (x, y, z) => {
    const rx = x * cosA - z * sinA, rz0 = x * sinA + z * cosA;
    return { rx, ry: y * cosE - rz0 * sinE, rz: y * sinE + rz0 * cosE };
  };
  const camDir = (dx, dy, dz) => {
    const rx = dx * cosA - dz * sinA, rz0 = dx * sinA + dz * cosA;
    return [rx, dy * cosE - rz0 * sinE, dy * sinE + rz0 * cosE];
  };
  const project = (x, y, z) => {
    const c = toCam(x, y, z);
    const sc = fZoom / Math.max(minDenom, fovOff + c.rz);
    return { x: cx0 + c.rx * sc * xStretch, y: cy0 + c.ry * sc, sc, rz: c.rz };
  };
  return {
    toCam, camDir, project,
    camRightW: [cosA, 0, -sinA],
    camDownW: [-sinE * sinA, cosE, -sinE * cosA],
  };
}
function createSaturn3DHelpers(ctx, cam) {
  const {
    toCam, camDir, project, cx0, cy0, fov,
    scaleMul = 1, minDenom = 140, camRightW, camDownW,
    fontFamily = MONO_FONT,
  } = cam;

  function buildSurfaceFrame(cx, cy, cz, surfR, nW, nPosW = nW) {
    const wx = cx + surfR * nPosW[0], wy = cy + surfR * nPosW[1], wz = cz + surfR * nPosW[2];
    const pCam = toCam(wx, wy, wz);
    if (fov + pCam.rz + 320 <= 120) return null;
    const nCam = camDir(nW[0], nW[1], nW[2]);
    const vLen = Math.hypot(pCam.rx, pCam.ry, pCam.rz + fov + 320) || 1;
    const frontDot = -(nCam[0] * pCam.rx + nCam[1] * pCam.ry + nCam[2] * (pCam.rz + fov + 320)) / vLen;
    if (frontDot <= 0.14) return null;
    const poleBlend = Math.min(1, Math.max(0, (Math.abs(nW[1]) - 0.55) / 0.35));
    const downRefX = camDownW[0] * poleBlend;
    const downRefY = (1 - poleBlend) + camDownW[1] * poleBlend;
    const downRefZ = camDownW[2] * poleBlend;
    const dn = downRefX * nW[0] + downRefY * nW[1] + downRefZ * nW[2];
    let tdx = downRefX - dn * nW[0], tdy = downRefY - dn * nW[1], tdz = downRefZ - dn * nW[2];
    let tdm = Math.hypot(tdx, tdy, tdz);
    if (tdm < 1e-4) {
      const cdn = camDownW[0] * nW[0] + camDownW[1] * nW[1] + camDownW[2] * nW[2];
      tdx = camDownW[0] - cdn * nW[0]; tdy = camDownW[1] - cdn * nW[1]; tdz = camDownW[2] - cdn * nW[2];
      tdm = Math.hypot(tdx, tdy, tdz) || 1;
    }
    tdx /= tdm; tdy /= tdm; tdz /= tdm;
    let trx = tdy * nW[2] - tdz * nW[1];
    let try_ = tdz * nW[0] - tdx * nW[2];
    let trz = tdx * nW[1] - tdy * nW[0];
    const trm = Math.hypot(trx, try_, trz) || 1;
    trx /= trm; try_ /= trm; trz /= trm;
    if (trx * camRightW[0] + try_ * camRightW[1] + trz * camRightW[2] < 0) {
      trx = -trx; try_ = -try_; trz = -trz;
    }
    if (tdx * camDownW[0] + tdy * camDownW[1] + tdz * camDownW[2] < 0) {
      tdx = -tdx; tdy = -tdy; tdz = -tdz;
    }
    const p0 = project(wx, wy, wz);
    const pR = project(wx + trx * 10, wy + try_ * 10, wz + trz * 10);
    const pD = project(wx + tdx * 10, wy + tdy * 10, wz + tdz * 10);
    const a = (pR.x - p0.x) / 10, b = (pR.y - p0.y) / 10;
    const c = (pD.x - p0.x) / 10, d = (pD.y - p0.y) / 10;
    if (a * d - b * c <= 1e-4 || d <= 1e-4) return null;
    return { a, b, c, d, e: p0.x, f: p0.y, frontDot, p0 };
  }

  function buildRingCamBasis(cx, cy, cz, maxR, tiltX, tiltZ, needY = false) {
    const cCam = toCam(cx, cy, cz);
    if (fov + cCam.rz + 320 <= maxR + 80) return null;
    const vx = cCam.rx, vy = cCam.ry, vz = cCam.rz + fov + 320;
    const vm = Math.hypot(vx, vy, vz) || 1;
    const vUx = vx / vm, vUy = vy / vm, vUz = vz / vm;
    const eX = rotLocal3([1, 0, 0], 0, tiltX, tiltZ);
    const eZ = rotLocal3([0, 0, 1], 0, tiltX, tiltZ);
    const eXc = camDir(eX[0], eX[1], eX[2]);
    const eZc = camDir(eZ[0], eZ[1], eZ[2]);
    const dX = eXc[0] * vUx + eXc[1] * vUy + eXc[2] * vUz;
    const dZ = eZc[0] * vUx + eZc[1] * vUy + eZc[2] * vUz;
    let ringFaceDot = 1;
    if (needY) {
      const eY = rotLocal3([0, 1, 0], 0, tiltX, tiltZ);
      const eYc = camDir(eY[0], eY[1], eY[2]);
      ringFaceDot = Math.abs(eYc[0] * vUx + eYc[1] * vUy + eYc[2] * vUz);
    }
    return { cCam, eXc, eZc, dX, dZ, ringFaceDot };
  }

  function drawTilted3DOrbit(cx, cy, cz, rad, tiltX, tiltZ, segs, lineW, centerRz, drawBack, _rb = null) {
    const rb = _rb || buildRingCamBasis(cx, cy, cz, rad, tiltX, tiltZ);
    if (!rb) return;
    const { cCam, eXc, eZc, dX, dZ } = rb;
    const fScale = fov * scaleMul;
    const totalSteps = 48;
    const unit48 = getUnitCircle(totalSteps);
    const TWO_PI = Math.PI * 2;

    ctx.save();
    ctx.lineJoin = "round";
    for (const sg of segs) {
      const span = sg.a1 - sg.a0;
      if (Math.abs(span) < 1e-5) continue;
      const isFull = Math.abs(span) >= TWO_PI - 1e-4 && Math.abs(sg.a0) < 1e-4;
      const steps = isFull ? totalSteps : Math.max(6, Math.ceil((Math.abs(span) / TWO_PI) * totalSteps));

      ctx.strokeStyle = sg.col;
      ctx.lineWidth = sg.lw || lineW;
      ctx.lineCap = sg.cap || "butt";
      ctx.globalAlpha = (sg.alpha != null ? sg.alpha : 1.0) * (drawBack ? 0.44 : 0.96);
      if (sg.dash) ctx.setLineDash(sg.dash); else ctx.setLineDash([]);

      let openRun = false, prevX = 0, prevY = 0, prevD = 0, prevIn = false;
      ctx.beginPath();
      for (let i = 0; i <= steps; i++) {
        let ca, sa;
        if (isFull) {
          ca = unit48.cs[i]; sa = unit48.sn[i];
        } else {
          const a = sg.a0 + (i / steps) * span;
          ca = Math.cos(a); sa = Math.sin(a);
        }
        const rx = cCam.rx + rad * (ca * eXc[0] + sa * eZc[0]);
        const ry = cCam.ry + rad * (ca * eXc[1] + sa * eZc[1]);
        const rz = cCam.rz + rad * (ca * eXc[2] + sa * eZc[2]);
        const scP = fScale / Math.max(minDenom, fov + rz + 320);
        const sx = cx0 + rx * scP, sy = cy0 + ry * scP;
        const depth = ca * dX + sa * dZ;
        const curIn = drawBack ? (depth > 0) : (depth <= 0);
        if (i > 0) {
          if (prevIn && curIn) {
            if (!openRun) { ctx.moveTo(prevX, prevY); openRun = true; }
            ctx.lineTo(sx, sy);
          } else if (prevIn !== curIn) {
            const t = prevD / ((prevD - depth) || 1e-6);
            const mx = prevX + (sx - prevX) * t, my = prevY + (sy - prevY) * t;
            if (prevIn) {
              if (!openRun) ctx.moveTo(prevX, prevY);
              ctx.lineTo(mx, my);
              openRun = false;
            } else {
              ctx.moveTo(mx, my);
              ctx.lineTo(sx, sy);
              openRun = true;
            }
          } else {
            openRun = false;
          }
        }
        prevX = sx; prevY = sy; prevD = depth; prevIn = curIn;
      }
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
    ctx.lineCap = "butt";
    ctx.restore();
  }

  function drawSaturnRingText(cx, cy, cz, textR3, tiltX, tiltZ, segs, fontWorldPx, spinAng, drawBack, sc, haloCol = "rgba(255, 255, 255, 0.90)", _rb = null) {
    if (!segs || !segs.length || fontWorldPx * sc < 4.2) return;
    const rb = _rb || buildRingCamBasis(cx, cy, cz, textR3, tiltX, tiltZ, true);
    if (!rb || rb.ringFaceDot < 0.14) return;
    const { cCam, eXc, eZc, dX, dZ, ringFaceDot } = rb;
    const fScale = fov * scaleMul;

    const sampleAnalytic = (ang) => {
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const rCx = ca * eXc[0] + sa * eZc[0], rCy = ca * eXc[1] + sa * eZc[1], rCz = ca * eXc[2] + sa * eZc[2];
      const tCx = -sa * eXc[0] + ca * eZc[0], tCy = -sa * eXc[1] + ca * eZc[1], tCz = -sa * eXc[2] + ca * eZc[2];
      const px = cCam.rx + rCx * textR3, py = cCam.ry + rCy * textR3, pz = cCam.rz + rCz * textR3;
      const denom = Math.max(minDenom, fov + pz + 320);
      const scP = fScale / denom;
      const invD = 1 / denom;
      return {
        x: cx0 + px * scP, y: cy0 + py * scP,
        depth: ca * dX + sa * dZ,
        t2x: (tCx - px * tCz * invD) * scP, t2y: (tCy - py * tCz * invD) * scP,
        r2x: (rCx - px * rCz * invD) * scP, r2y: (rCy - py * rCz * invD) * scP,
      };
    };

    const fB = sampleAnalytic(Math.atan2(-dZ, -dX));
    const advSign = fB.t2x >= 0 ? 1 : -1;
    const radSign = (advSign * (fB.t2x * fB.r2y - fB.t2y * fB.r2x)) >= 0 ? 1 : -1;

    let totalChars = 0;
    for (const sg of segs) totalChars += String(sg.txt || "").length;
    if (!totalChars) return;

    const da = (fontWorldPx * 0.63) / textR3;
    const totalArc = totalChars * da;
    const copies = totalArc <= Math.PI * 0.88 ? 2 : 1;
    const tiltAlpha = Math.min(1, (ringFaceDot - 0.14) / 0.24);
    const bm = ctx.getTransform();
    const prevAlpha = ctx.globalAlpha;

    for (let cp = 0; cp < copies; cp++) {
      const baseAng = spinAng + cp * Math.PI - advSign * (totalArc * 0.5);
      let gi = 0;
      for (const sg of segs) {
        const s = String(sg.txt || "");
        for (let ci = 0; ci < s.length; ci++, gi++) {
          const ch = s[ci];
          if (ch === " ") continue;
          const b = sampleAnalytic(baseAng + advSign * ((gi + 0.5) * da));
          if ((b.depth > 0) !== drawBack) continue;
          const mA = advSign * b.t2x, mB = advSign * b.t2y;
          const mC = radSign * b.r2x, mD = radSign * b.r2y;
          if (mA * mD - mB * mC <= 1e-4) continue;
          const stamp = getRingGlyphStamp(ch, sg.col, haloCol, fontFamily);
          const u = fontWorldPx / stamp.refFs;
          const aU = mA * u, bU = mB * u, cU = mC * u, dU = mD * u;
          const frontness = Math.min(1, Math.abs(b.depth) / 0.35);
          ctx.globalAlpha = prevAlpha * tiltAlpha * (drawBack ? (0.16 + 0.22 * frontness) : (0.42 + 0.56 * frontness));
          ctx.setTransform(
            bm.a * aU + bm.c * bU, bm.b * aU + bm.d * bU,
            bm.a * cU + bm.c * dU, bm.b * cU + bm.d * dU,
            bm.a * b.x + bm.c * b.y + bm.e, bm.b * b.x + bm.d * b.y + bm.f
          );
          ctx.drawImage(stamp.cvs, -stamp.hx, -stamp.hy);
        }
      }
    }
    ctx.setTransform(bm);
    ctx.globalAlpha = prevAlpha;
  }

  function drawTilted3DAnnularSector(cx, cy, cz, innerR3, outerR3, tiltX, tiltZ, a0, a1, drawBack, style, _rb = null) {
    const span = a1 - a0;
    if (Math.abs(span) < 1e-5 || outerR3 <= innerR3) return;
    const rb = _rb || buildRingCamBasis(cx, cy, cz, outerR3, tiltX, tiltZ);
    if (!rb) return;
    const { cCam, eXc, eZc, dX, dZ } = rb;
    const fScale = fov * scaleMul;
    const isFullCircle = Math.abs(span) >= Math.PI * 2 - 1e-4;
    const steps = Math.max(8, Math.ceil((Math.abs(span) / (Math.PI * 2)) * 64));

    const sampleRay = (ang) => {
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const uCx = ca * eXc[0] + sa * eZc[0], uCy = ca * eXc[1] + sa * eZc[1], uCz = ca * eXc[2] + sa * eZc[2];
      const scIn  = fScale / Math.max(minDenom, fov + cCam.rz + uCz * innerR3 + 320);
      const scOut = fScale / Math.max(minDenom, fov + cCam.rz + uCz * outerR3 + 320);
      return {
        ang, d: ca * dX + sa * dZ,
        inX: cx0 + (cCam.rx + uCx * innerR3) * scIn,   inY: cy0 + (cCam.ry + uCy * innerR3) * scIn,
        outX: cx0 + (cCam.rx + uCx * outerR3) * scOut, outY: cy0 + (cCam.ry + uCy * outerR3) * scOut,
      };
    };

    const pts = new Array(steps + 1);
    for (let i = 0; i <= steps; i++) pts[i] = sampleRay(a0 + (i / steps) * span);

    const runs = [];
    let cur = null;
    for (let i = 0; i < steps; i++) {
      const A = pts[i], B = pts[i + 1];
      const aIn = drawBack ? (A.d > 0) : (A.d <= 0);
      const bIn = drawBack ? (B.d > 0) : (B.d <= 0);
      if (aIn && bIn) {
        if (!cur) { cur = { pts: [A], isTrueStart: i === 0, isTrueEnd: false }; runs.push(cur); }
        cur.pts.push(B);
        if (i === steps - 1) cur.isTrueEnd = true;
      } else if (aIn !== bIn) {
        const t = Math.max(0, Math.min(1, A.d / ((A.d - B.d) || 1e-9)));
        const M = sampleRay(A.ang + (B.ang - A.ang) * t);
        if (aIn) {
          if (!cur) { cur = { pts: [A], isTrueStart: i === 0, isTrueEnd: false }; runs.push(cur); }
          cur.pts.push(M);
          cur = null;
        } else {
          cur = { pts: [M, B], isTrueStart: false, isTrueEnd: i === steps - 1 };
          runs.push(cur);
        }
      } else {
        cur = null;
      }
    }
    if (!runs.length) return;
    if (isFullCircle && runs.length >= 2 && runs[0].isTrueStart && runs[runs.length - 1].isTrueEnd) {
      const lastRun = runs.pop();
      runs[0].pts = lastRun.pts.concat(runs[0].pts.slice(1));
      runs[0].isTrueStart = lastRun.isTrueStart;
    }

    ctx.save();
    ctx.lineJoin = "round";
    ctx.lineCap = "round";
    for (const run of runs) {
      const rp = run.pts;
      if (rp.length < 2) continue;
      const isFullLoop = isFullCircle && run.isTrueStart && run.isTrueEnd && runs.length === 1;

      if (style.fillCol) {
        ctx.fillStyle = style.fillCol;
        ctx.beginPath();
        ctx.moveTo(rp[0].outX, rp[0].outY);
        for (let i = 1; i < rp.length; i++) ctx.lineTo(rp[i].outX, rp[i].outY);
        if (isFullLoop) {
          ctx.closePath();
          ctx.moveTo(rp[rp.length - 1].inX, rp[rp.length - 1].inY);
          for (let i = rp.length - 2; i >= 0; i--) ctx.lineTo(rp[i].inX, rp[i].inY);
          ctx.closePath();
          ctx.fill("evenodd");
        } else {
          for (let i = rp.length - 1; i >= 0; i--) ctx.lineTo(rp[i].inX, rp[i].inY);
          ctx.closePath();
          ctx.fill();
        }
      }

      if (style.edgeCol && style.edgeW > 0) {
        ctx.strokeStyle = style.edgeCol;
        ctx.lineWidth = style.edgeW;
        if (style.dash) ctx.setLineDash(style.dash); else ctx.setLineDash([]);
        ctx.beginPath();
        ctx.moveTo(rp[0].outX, rp[0].outY);
        for (let i = 1; i < rp.length; i++) ctx.lineTo(rp[i].outX, rp[i].outY);
        ctx.moveTo(rp[0].inX, rp[0].inY);
        for (let i = 1; i < rp.length; i++) ctx.lineTo(rp[i].inX, rp[i].inY);
        ctx.stroke();
        if (style.dash) ctx.setLineDash([]);
      }

      if (!isFullCircle && style.capCol && style.capW > 0 && (run.isTrueStart || run.isTrueEnd)) {
        ctx.strokeStyle = style.capCol;
        ctx.lineWidth = style.capW;
        ctx.beginPath();
        if (run.isTrueStart) { ctx.moveTo(rp[0].inX, rp[0].inY); ctx.lineTo(rp[0].outX, rp[0].outY); }
        if (run.isTrueEnd) {
          const last = rp[rp.length - 1];
          ctx.moveTo(last.inX, last.inY); ctx.lineTo(last.outX, last.outY);
        }
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawSaturnRings(cx, cy, cz, innerR3, outerR3, tiltX, tiltZ, outerSegs, innerSegs, shelfRgb, selCol, isSelOrHov, arrivalPulse, drawBack, sc, ringText = null, bandStyle = null) {
    const hasRingText = Boolean(ringText && ringText.segs && ringText.segs.length);
    const propMode = Boolean(bandStyle && bandStyle.mode === "proportional");
    const maxR = propMode ? outerR3 : Math.max(outerR3 * 1.07, outerR3 + 2.2);
    const rb = buildRingCamBasis(cx, cy, cz, maxR, tiltX, tiltZ, hasRingText);
    if (!rb) return;
    const scClamped = Math.max(0.55, Math.min(1.55, sc));
    const shelfR3 = (innerR3 + outerR3) * 0.5;
    if (propMode) {
      // True 3D proportional Saturn band: the wide band ITSELF encodes usage % (zero decorative hairlines or thin mystery lines!)
      const pctRaw = bandStyle.pct;
      const hasPct = pctRaw != null && Number.isFinite(Number(pctRaw));
      const pct = hasPct ? Math.max(0, Math.min(100, Number(pctRaw))) : null;
      const aStart = bandStyle.aStart != null ? bandStyle.aStart : -Math.PI * 0.78;
      const fillRgb = bandStyle.fillRgb || shelfRgb;
      const trackRgb = bandStyle.trackRgb || shelfRgb;
      const active = Boolean(bandStyle.active || arrivalPulse > 0.08);
      const subtleHub = Boolean(bandStyle.hubActive) && !active;

      const trackFillA = drawBack
        ? (active ? 0.065 : 0.042)
        : (active ? 0.115 : (subtleHub ? 0.095 : 0.075));
      const trackEdgeA = drawBack
        ? (active ? 0.24 : 0.12)
        : (active ? 0.48 : (subtleHub ? 0.30 : 0.22));
      const trackEdgeW = Math.max(0.65, (active ? 1.15 : 0.80) * scClamped);

      const smallBoost = (pct != null && pct > 0 && pct < 10) ? 0.08 : 0;
      const usedFillA = drawBack
        ? (active ? 0.27 : 0.19) + smallBoost * 0.4
        : (active ? 0.48 : (subtleHub ? 0.41 : 0.36)) + smallBoost;
      const usedEdgeA = drawBack
        ? (active ? 0.56 : 0.40)
        : (active ? 0.94 : 0.80);
      const usedEdgeW = Math.max(0.95, (active ? 1.75 : 1.30) * scClamped);
      const capW = Math.max(1.05, (active ? 1.85 : 1.40) * scClamped);

      const minVisPct = (pct != null && pct > 0 && pct < 1.2) ? 1.2 : pct;
      if (!hasPct || pct <= 0) {
        drawTilted3DAnnularSector(cx, cy, cz, innerR3, outerR3, tiltX, tiltZ, aStart, aStart + Math.PI * 2, drawBack, {
          fillCol: `rgba(${trackRgb}, ${trackFillA.toFixed(3)})`,
          edgeCol: `rgba(${trackRgb}, ${trackEdgeA.toFixed(3)})`,
          edgeW: trackEdgeW,
          dash: !hasPct ? [4, 4] : null,
        }, rb);
      } else if (pct >= 99.8) {
        drawTilted3DAnnularSector(cx, cy, cz, innerR3, outerR3, tiltX, tiltZ, aStart, aStart + Math.PI * 2, drawBack, {
          fillCol: `rgba(${fillRgb}, ${Math.min(0.62, usedFillA).toFixed(3)})`,
          edgeCol: `rgba(${fillRgb}, ${usedEdgeA.toFixed(3)})`,
          edgeW: usedEdgeW,
        }, rb);
      } else {
        const fillSpan = (minVisPct / 100) * Math.PI * 2;
        drawTilted3DAnnularSector(cx, cy, cz, innerR3, outerR3, tiltX, tiltZ, aStart + fillSpan, aStart + Math.PI * 2, drawBack, {
          fillCol: `rgba(${trackRgb}, ${trackFillA.toFixed(3)})`,
          edgeCol: `rgba(${trackRgb}, ${trackEdgeA.toFixed(3)})`,
          edgeW: trackEdgeW,
        }, rb);
        drawTilted3DAnnularSector(cx, cy, cz, innerR3, outerR3, tiltX, tiltZ, aStart, aStart + fillSpan, drawBack, {
          fillCol: `rgba(${fillRgb}, ${Math.min(0.62, usedFillA).toFixed(3)})`,
          edgeCol: `rgba(${fillRgb}, ${usedEdgeA.toFixed(3)})`,
          edgeW: usedEdgeW,
          capCol: `rgba(${fillRgb}, ${Math.min(1, usedEdgeA + 0.10).toFixed(3)})`,
          capW,
        }, rb);
      }

      if (hasRingText) {
        drawSaturnRingText(
          cx, cy, cz, shelfR3, tiltX, tiltZ,
          ringText.segs, ringText.fontWorldPx || 8.8, ringText.spinAng || 0, drawBack, sc,
          ringText.haloCol || "rgba(255, 255, 255, 0.94)", rb
        );
      }
      return;
    }

    const shelfW = Math.max(5.5, (outerR3 - innerR3) * sc * 0.98);
    const shelfSegs = [
      { a0: 0, a1: Math.PI * 2, col: `rgba(${shelfRgb}, ${drawBack ? "0.08" : "0.135"})`, lw: shelfW, alpha: 1.0 },
    ];
    drawTilted3DOrbit(cx, cy, cz, shelfR3, tiltX, tiltZ, shelfSegs, shelfW, 0, drawBack, rb);
    drawTilted3DOrbit(cx, cy, cz, outerR3 + 2.2, tiltX, tiltZ, [
      { a0: 0, a1: Math.PI * 2, col: `rgba(${shelfRgb}, ${drawBack ? "0.22" : "0.35"})`, lw: Math.max(0.7, 0.95 * scClamped), alpha: 1.0 },
    ], 0.9, 0, drawBack, rb);
    drawTilted3DOrbit(cx, cy, cz, Math.max(4, innerR3 - 2.0), tiltX, tiltZ, [
      { a0: 0, a1: Math.PI * 2, col: `rgba(${shelfRgb}, ${drawBack ? "0.18" : "0.28"})`, lw: Math.max(0.65, 0.85 * scClamped), alpha: 1.0 },
    ], 0.85, 0, drawBack, rb);

    if (innerSegs && innerSegs.length) {
      drawTilted3DOrbit(cx, cy, cz, innerR3, tiltX, tiltZ, innerSegs, Math.max(1.8, 2.5 * scClamped), 0, drawBack, rb);
    }
    if (outerSegs && outerSegs.length) {
      drawTilted3DOrbit(cx, cy, cz, outerR3, tiltX, tiltZ, outerSegs, Math.max(2.3, 3.6 * scClamped), 0, drawBack, rb);
    }
    if (hasRingText) {
      drawSaturnRingText(
        cx, cy, cz, shelfR3, tiltX, tiltZ,
        ringText.segs, ringText.fontWorldPx || 8.8, ringText.spinAng || 0, drawBack, sc,
        ringText.haloCol || "rgba(255, 255, 255, 0.90)", rb
      );
    }
    if (isSelOrHov || arrivalPulse > 0.08) {
      const hAlpha = isSelOrHov ? 0.72 : Math.min(0.85, arrivalPulse * 0.85);
      drawTilted3DOrbit(cx, cy, cz, outerR3 * 1.07, tiltX, tiltZ, [
        { a0: 0, a1: Math.PI * 2, col: selCol, lw: Math.max(1.1, 1.5 * scClamped), alpha: hAlpha },
      ], 1.4, 0, drawBack, rb);
    }
  }

  return { buildSurfaceFrame, drawTilted3DOrbit, drawTilted3DAnnularSector, drawSaturnRingText, drawSaturnRings };
}

function prepUXMiniMap(canvasEl, { maxDpr = 1.5, cyRatio = 0.54, padX = 5, padTop = 12, padBot = 3 } = {}) {
  const cv = prepCanvas(canvasEl, maxDpr);
  if (!cv) return null;
  const { ctx, W, H, dpr } = cv;
  const mx0 = W * 0.5, my0 = H * cyRatio;
  ctx.strokeStyle = "rgba(180,180,200,0.35)";
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(mx0, padTop); ctx.lineTo(mx0, H - padBot);
  ctx.moveTo(padX, my0); ctx.lineTo(W - padX, my0);
  ctx.stroke();
  const batches = new Map();
  const pushDot = (col, x, y, r) => {
    let arr = batches.get(col);
    if (!arr) { arr = []; batches.set(col, arr); }
    arr.push(x, y, r);
  };
  const flushDots = () => {
    for (const [col, pts] of batches.entries()) {
      ctx.fillStyle = col;
      ctx.beginPath();
      for (let i = 0; i < pts.length; i += 3) {
        ctx.moveTo(pts[i] + pts[i + 2], pts[i + 1]);
        ctx.arc(pts[i], pts[i + 1], pts[i + 2], 0, Math.PI * 2);
      }
      ctx.fill();
    }
    batches.clear();
  };
  return { ctx, W, H, dpr, mx0, my0, pushDot, flushDots };
}
