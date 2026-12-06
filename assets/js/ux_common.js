/* Generated from AI-Skill/ux/ux_common.py (v2026-12-05 21:28 · ux_common.py · modified 2026-12-05 21:28:30) — do not hand-edit. */

const MONO_FONT = '"JetBrains Mono", "Cascadia Code", "SFMono-Regular", Consolas, "Liberation Mono", Menlo, monospace';
function isAppFocused() {
  try {
    if (window.top && window.top.document && typeof window.top.document.hasFocus === "function") {
      return window.top.document.hasFocus();
    }
  } catch (e) {}
  return document.hasFocus();
}
function isViewportHidden() {
  return document.hidden || window.innerWidth === 0 || window.innerHeight === 0;
}
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, m => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[m]));
}
function fmtBytes(b, units = ["B", "KB", "MB", "GB", "TB"]) {
  if (!b || b <= 0) return "0 B";
  let i = 0, v = b;
  while (v >= 1024 && i < units.length - 1) { v /= 1024; i++; }
  return (v >= 100 ? v.toFixed(0) : v >= 10 ? v.toFixed(1) : v.toFixed(2)) + " " + units[i];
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
function prepCanvas(canvas, maxDpr = 1.5) {
  if (!canvas) return null;
  const rect = canvas.getBoundingClientRect();
  if (rect.width < 10 || rect.height < 10) return null;
  const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
  const pw = Math.round(rect.width * dpr), ph = Math.round(rect.height * dpr);
  if (canvas.width !== pw || canvas.height !== ph) {
    canvas.width = pw;
    canvas.height = ph;
  }
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, rect.width, rect.height);
  return { ctx, W: rect.width, H: rect.height, rect };
}
function bindVisibilityWake(onWake) {
  document.addEventListener("visibilitychange", () => {
    if (!isViewportHidden()) onWake();
  });
  let wasZero = (window.innerWidth === 0 || window.innerHeight === 0);
  window.addEventListener("resize", () => {
    const isZero = (window.innerWidth === 0 || window.innerHeight === 0);
    if (wasZero && !isZero && !document.hidden) onWake();
    wasZero = isZero;
  });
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
    layout = (aspect < 0.92) ? "upright" : "horizontal";
  }
  return { device, layout, w, h, aspect, hasTouch };
}
function ensureMobileUXStyle(scope = "") {
  if (document.getElementById("uxMobileStyle")) return;
  const s = scope ? scope + " " : "";
  const sShell = scope ? scope + ".shell" : ".shell";
  const st = document.createElement("style");
  st.id = "uxMobileStyle";
  st.textContent = `
    .ux-mgrid { flex: 1 1 0; min-height: 0; min-width: 0; display: flex; gap: 5px; overflow: hidden; }
    html[data-ux-layout="upright"] .ux-mgrid { flex-direction: column; }
    html[data-ux-layout="horizontal"] .ux-mgrid { flex-direction: row; }
    html[data-ux-layout="upright"] .ux-mstage { flex: 1 1 56% !important; min-height: 180px !important; width: 100% !important; }
    html[data-ux-layout="horizontal"] .ux-mstage { flex: 1 1 58% !important; min-width: 220px !important; height: 100% !important; }
    .ux-mdock {
      display: flex; flex-direction: column; min-height: 0; min-width: 0; overflow: hidden;
      border: 1px solid var(--line-strong, #c8d0e0); background: var(--bg, #fff);
      transition: flex-basis 0.22s cubic-bezier(0.22, 1, 0.36, 1);
    }
    .ux-mdock.ux-mdragging { transition: none !important; }
    html[data-ux-layout="upright"] .ux-mdock { flex: 0 0 44%; min-height: 175px; }
    html[data-ux-layout="upright"][data-ux-device="phone"] .ux-mdock { flex: 0 0 45%; min-height: 165px; }
    html[data-ux-layout="upright"] .ux-mdock.ux-mdock-collapsed { flex: 0 0 auto !important; min-height: 0 !important; }
    html[data-ux-layout="upright"] .ux-mdock.ux-mdock-collapsed .ux-mtabs,
    html[data-ux-layout="upright"] .ux-mdock.ux-mdock-collapsed .ux-mbody { display: none !important; }
    html[data-ux-layout="horizontal"] .ux-mdock { flex: 0 0 42%; min-width: 230px; max-width: 440px; }
    html[data-ux-layout="horizontal"][data-ux-device="phone"] .ux-mdock { flex: 0 0 44%; min-width: 220px; max-width: 390px; }
    .ux-mhandle {
      display: none; flex: 0 0 auto; align-items: center; justify-content: center; gap: 6px;
      min-height: 18px; padding: 4px 10px 3px; background: var(--bg-sub, #f7f9fc);
      border-bottom: 1px solid var(--line, #e2e6f0);
      cursor: ns-resize; touch-action: none; user-select: none; -webkit-user-select: none;
    }
    html[data-ux-layout="upright"] .ux-mhandle { display: flex; }
    html[data-ux-layout="upright"] .ux-mdock.ux-mdock-collapsed .ux-mhandle {
      min-height: 26px; padding: 5px 10px; border-bottom: 0;
    }
    .ux-mgrip {
      width: 36px; height: 4px; border-radius: 999px;
      background: var(--line-strong, #c5cee0); transition: background 0.15s, width 0.15s;
    }
    .ux-mhandle:active .ux-mgrip, .ux-mdock.ux-mdragging .ux-mgrip {
      width: 44px; background: var(--pink, var(--accent, #2563eb));
    }
    .ux-mhandle-lbl {
      display: none; font-family: var(--mono); font-size: 9px; font-weight: 800;
      letter-spacing: 0.05em; color: var(--muted, #697489); white-space: nowrap;
    }
    html[data-ux-layout="upright"] .ux-mdock.ux-mdock-collapsed .ux-mhandle-lbl { display: inline; }
    .ux-mhandle-chev {
      width: 11px; height: 11px; stroke: var(--muted, #697489); fill: none;
      stroke-width: 2.2; stroke-linecap: round; stroke-linejoin: round;
      transition: transform 0.2s ease; flex-shrink: 0;
    }
    html[data-ux-layout="upright"] .ux-mdock.ux-mdock-collapsed .ux-mhandle-chev { transform: rotate(180deg); }
    .ux-mtabs {
      flex: 0 0 auto; display: flex; align-items: stretch; gap: 2px; padding: 3px 4px;
      background: var(--bg-sub, #f7f9fc); border-bottom: 1px solid var(--line, #e2e6f0);
      overflow-x: auto; scrollbar-width: none; -webkit-overflow-scrolling: touch; touch-action: pan-x;
    }
    .ux-mtabs::-webkit-scrollbar { display: none; }
    .ux-mtab {
      position: relative; flex: 0 0 auto; font-family: var(--mono); font-size: 9px; font-weight: 800;
      letter-spacing: 0.03em; padding: 5px 8px; border: 1px solid transparent; background: transparent;
      color: var(--muted, #697489); cursor: pointer; white-space: nowrap; touch-action: manipulation;
      overflow: hidden;
    }
    .ux-mtab.active {
      color: var(--pink, var(--accent, #2563eb)); border-color: var(--pink, var(--accent, #2563eb));
      background: var(--pink-soft, var(--accent-soft, rgba(37,99,235,0.08)));
    }
    .ux-mtab-prog {
      position: absolute; left: 0; bottom: 0; height: 2px; width: 0%;
      background: var(--pink, var(--accent, #2563eb)); opacity: 0.85; pointer-events: none;
    }
    .ux-mtab-auto {
      margin-left: auto; flex: 0 0 auto; font-family: var(--mono); font-size: 8.5px; font-weight: 800;
      padding: 4px 7px; border: 1px solid var(--line-strong, #c8d0e0); background: var(--bg, #fff);
      color: var(--muted, #697489); cursor: pointer; white-space: nowrap; touch-action: manipulation;
    }
    .ux-mtab-auto.on { color: #239168; border-color: #239168; background: rgba(35,145,104,0.08); }
    .ux-mbody { flex: 1 1 0; min-height: 0; display: flex; flex-direction: column; overflow: hidden; position: relative; }
    .ux-mbody > * { display: none !important; }
    .ux-mbody > .ux-mpanel-active {
      display: flex !important; flex-direction: column !important; flex: 1 1 0 !important;
      min-height: 0 !important; width: 100% !important; height: 100% !important;
      border: 0 !important; margin: 0 !important;
    }
    html[data-ux-layout="upright"] .ux-mhide, html[data-ux-layout="horizontal"] .ux-mhide { display: none !important; }
    html[data-ux-layout="upright"] ${sShell}, html[data-ux-layout="horizontal"] ${sShell} {
      padding: max(4px, env(safe-area-inset-top)) max(6px, env(safe-area-inset-right)) max(5px, env(safe-area-inset-bottom)) max(6px, env(safe-area-inset-left));
      gap: 4px;
    }
    html[data-ux-layout="upright"] ${s}.topbar, html[data-ux-layout="horizontal"] ${s}.topbar {
      flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; padding-bottom: 3px; gap: 6px;
    }
    html[data-ux-layout="upright"] ${s}.topbar::-webkit-scrollbar, html[data-ux-layout="horizontal"] ${s}.topbar::-webkit-scrollbar { display: none; }
    html[data-ux-layout="upright"] ${s}.tb-pop, html[data-ux-layout="horizontal"] ${s}.tb-pop {
      position: fixed !important; top: max(38px, calc(env(safe-area-inset-top) + 34px));
      right: max(8px, env(safe-area-inset-right)) !important; left: auto !important;
      width: min(304px, calc(100vw - 16px)) !important; max-width: calc(100vw - 16px) !important;
      max-height: calc(100dvh - 52px) !important; overflow-y: auto !important;
      -webkit-overflow-scrolling: touch; z-index: 950 !important;
    }
    html[data-ux-layout="upright"] ${s}.tb-pop.filters, html[data-ux-layout="horizontal"] ${s}.tb-pop.filters {
      left: max(8px, env(safe-area-inset-left)) !important;
      right: max(8px, env(safe-area-inset-right)) !important;
      width: auto !important;
    }
    html[data-ux-layout="upright"] ${s}.tb-pop-mhdr, html[data-ux-layout="horizontal"] ${s}.tb-pop-mhdr { display: flex; }
    html[data-ux-layout="upright"] ${s}.brand .sub, html[data-ux-layout="horizontal"] ${s}.brand .sub { display: none; }
    html[data-ux-device="phone"] ${s}.brand h1 { font-size: 12px; }
    html[data-ux-device="phone"] ${s}.brand-ver { font-size: 8.5px; }
    html[data-ux-device="phone"] ${s}.counter-card, html[data-ux-device="phone"] ${s}.minimap-box, html[data-ux-device="phone"] ${s}.legend-bar { display: none !important; }
    html[data-ux-device="phone"] ${s}.spotlight-card { width: calc(100% - 14px); left: 7px; bottom: 5px; padding: 4px 7px; }
    html[data-ux-device="phone"] ${s}.graph-meta-tr { display: none; }
    html[data-ux-layout="horizontal"][data-ux-device="phone"] ${s}.spotlight-card { display: none; }
    html[data-ux-device="tablet"] ${s}.legend-bar { display: none !important; }
    html[data-ux-device="tablet"] ${s}.counter-card { width: 175px; padding: 4px 7px; }
    html[data-ux-device="tablet"] ${s}.counter-card .big { font-size: 18px; }
    html[data-ux-device="tablet"] ${s}.spotlight-card { width: 255px; padding: 4px 7px; }
    html[data-ux-layout="upright"] ${s}.btn, html[data-ux-layout="horizontal"] ${s}.btn { padding: 3px 7px; font-size: 9.5px; flex-shrink: 0; }
  `;
  document.head.appendChild(st);
}
function initResponsiveUX(cfg) {
  const stageEl = typeof cfg.stageEl === "string" ? document.querySelector(cfg.stageEl) : cfg.stageEl;
  ensureMobileUXStyle(cfg.scope || (stageEl && stageEl.closest && stageEl.closest(".ux-app") ? ".ux-app" : ""));
  const panels = (cfg.panels || []).map(p => ({
    ...p,
    el: typeof p.el === "string" ? document.querySelector(p.el) : p.el,
  })).filter(p => p.el);
  if (!stageEl || !panels.length) return null;

  const rotateMs = cfg.rotateMs || 7000;
  const resumeIdleMs = cfg.resumeIdleMs || 20000;
  const hideEls = cfg.hideSelector ? Array.from(document.querySelectorAll(cfg.hideSelector)) : [];
  hideEls.forEach(el => el.classList.add("ux-mhide"));

  const stageOrig = { parent: stageEl.parentNode, next: stageEl.nextSibling };
  const panelOrig = panels.map(p => ({ parent: p.el.parentNode, next: p.el.nextSibling }));

  const gridEl = document.createElement("div");
  gridEl.className = "ux-mgrid";
  const dockEl = document.createElement("div");
  dockEl.className = "ux-mdock";
  const handleEl = document.createElement("div");
  handleEl.className = "ux-mhandle";
  handleEl.setAttribute("role", "button");
  handleEl.setAttribute("tabindex", "0");
  handleEl.setAttribute("aria-expanded", "true");
  handleEl.setAttribute("aria-label", "Drag down or tap to collapse bottom panel");
  handleEl.innerHTML = `<span class="ux-mgrip"></span><span class="ux-mhandle-lbl"></span><svg class="ux-mhandle-chev" viewBox="0 0 24 24" aria-hidden="true"><polyline points="6 9 12 15 18 9"/></svg>`;
  const handleLbl = handleEl.querySelector(".ux-mhandle-lbl");
  const tabsEl = document.createElement("div");
  tabsEl.className = "ux-mtabs";
  const bodyEl = document.createElement("div");
  bodyEl.className = "ux-mbody";
  dockEl.append(handleEl, tabsEl, bodyEl);

  let activeIdx = 0, autoOn = true, manualLock = false, collapsed = false;
  let lastInteractTs = 0, stepStartTs = Date.now(), curInfo = { layout: "desktop", device: "desktop" };
  let dragState = null, dragRaf = 0, suppressClickUntil = 0, lastTouchEndTs = 0;

  function notifyResize() {
    if (cfg.onLayoutChange) {
      requestAnimationFrame(() => requestAnimationFrame(() => cfg.onLayoutChange(curInfo)));
    }
  }
  function syncHandleLabel() {
    const cur = panels[activeIdx];
    if (handleLbl) handleLbl.textContent = cur ? cur.label : "PANEL";
    handleEl.setAttribute("aria-expanded", collapsed ? "false" : "true");
    handleEl.setAttribute("aria-label", collapsed ? "Drag up or tap to reopen bottom panel" : "Drag down or tap to collapse bottom panel");
  }
  function setCollapsed(next, silent = false) {
    const want = Boolean(next) && curInfo.layout === "upright";
    dockEl.style.flexBasis = "";
    dockEl.classList.remove("ux-mdragging");
    const changed = collapsed !== want;
    collapsed = want;
    dockEl.classList.toggle("ux-mdock-collapsed", collapsed);
    if (collapsed) pauseByUser();
    syncHandleLabel();
    syncAutoUi();
    if (!silent) {
      notifyResize();
      if (changed) setTimeout(() => { if (cfg.onLayoutChange) cfg.onLayoutChange(curInfo); }, 240);
    }
  }

  const tabBtns = panels.map((p, idx) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "ux-mtab";
    b.dataset.mtab = p.id;
    b.innerHTML = `${esc(p.label)}<span class="ux-mtab-prog"></span>`;
    b.addEventListener("click", () => {
      if (performance.now() < suppressClickUntil) return;
      if (collapsed) setCollapsed(false);
      pauseByUser();
      setActive(idx, true);
    });
    tabsEl.appendChild(b);
    return b;
  });

  const autoBtn = document.createElement("button");
  autoBtn.type = "button";
  autoBtn.className = "ux-mtab-auto on";
  autoBtn.title = "Toggle auto-rotating info panels";
  autoBtn.addEventListener("click", () => {
    if (autoOn) { manualLock = true; autoOn = false; }
    else { manualLock = false; autoOn = true; stepStartTs = Date.now(); }
    syncAutoUi();
  });
  tabsEl.appendChild(autoBtn);

  function syncAutoUi() {
    autoBtn.classList.toggle("on", autoOn);
    autoBtn.textContent = autoOn ? "↻ AUTO" : "⏸ HOLD";
    tabBtns.forEach((b, i) => {
      const pr = b.querySelector(".ux-mtab-prog");
      if (!pr) return;
      if (!autoOn || i !== activeIdx) {
        pr.style.transition = "none";
        pr.style.width = "0%";
      }
    });
    if (autoOn && curInfo.layout !== "desktop" && !collapsed) {
      const pr = tabBtns[activeIdx] && tabBtns[activeIdx].querySelector(".ux-mtab-prog");
      if (pr) {
        pr.style.transition = "none";
        pr.style.width = "0%";
        requestAnimationFrame(() => {
          pr.style.transition = `width ${rotateMs}ms linear`;
          pr.style.width = "100%";
        });
      }
    }
  }

  function pauseByUser() {
    lastInteractTs = Date.now();
    if (autoOn) {
      autoOn = false;
      syncAutoUi();
    }
  }

  function setActive(idx, scrollTab = false) {
    if (!panels.length) return;
    activeIdx = ((idx % panels.length) + panels.length) % panels.length;
    panels.forEach((p, i) => p.el.classList.toggle("ux-mpanel-active", i === activeIdx));
    tabBtns.forEach((b, i) => b.classList.toggle("active", i === activeIdx));
    stepStartTs = Date.now();
    if (scrollTab && tabBtns[activeIdx]) {
      try { tabBtns[activeIdx].scrollIntoView({ behavior: "smooth", inline: "nearest", block: "nearest" }); } catch (e) {}
    }
    syncHandleLabel();
    syncAutoUi();
    const cur = panels[activeIdx];
    if (cur && cur.onShow) requestAnimationFrame(() => cur.onShow(curInfo));
    if (cfg.onTabChange) requestAnimationFrame(() => cfg.onTabChange(cur, activeIdx, curInfo));
  }

  // Collapsible upright bottom panel: finger drag/swipe on handle, tab strip, or top-of-scroll body
  function findScrollableAncestor(target, boundary) {
    let el = target && target.nodeType === 1 ? target : null;
    while (el && el !== boundary && el !== document.body) {
      const oy = window.getComputedStyle(el).overflowY;
      if ((oy === "auto" || oy === "scroll" || oy === "overlay") && el.scrollHeight > el.clientHeight + 2) {
        return el;
      }
      el = el.parentElement;
    }
    return null;
  }
  function defaultOpenPx() {
    const gh = gridEl.clientHeight || Math.round(window.innerHeight * 0.85);
    return Math.max(170, Math.round(gh * (curInfo.device === "phone" ? 0.45 : 0.44)));
  }
  function startDrag(zone, x, y, target, isMouse) {
    if (curInfo.layout !== "upright") return;
    let scrollEl = null;
    if (zone === "body") {
      if (collapsed) return;
      if (target && target.closest && target.closest("input, textarea, select, [contenteditable], canvas")) return;
      scrollEl = findScrollableAncestor(target, bodyEl);
      if (scrollEl && scrollEl.scrollTop > 1) return;
    }
    const openPx = collapsed ? defaultOpenPx() : Math.max(165, dockEl.getBoundingClientRect().height || defaultOpenPx());
    const minPx = Math.max(26, handleEl.getBoundingClientRect().height || 26);
    dragState = {
      zone, isMouse: Boolean(isMouse), scrollEl,
      startX: x, startY: y, lastY: y, lastTs: performance.now(), velY: 0,
      startCollapsed: collapsed, openPx, minPx,
      locked: false, aborted: false, moved: false,
    };
  }
  function moveDrag(x, y, ev) {
    const ds = dragState;
    if (!ds || ds.aborted) return;
    const dx = x - ds.startX, dy = y - ds.startY;
    if (!ds.locked) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      ds.moved = true;
      if (ds.zone === "handle") {
        if (Math.abs(dx) > Math.abs(dy) * 1.4) { ds.aborted = true; return; }
      } else if (ds.zone === "tabs") {
        if (!(dy > 12 && dy > Math.abs(dx) * 1.4)) { ds.aborted = true; return; }
      } else {
        if (ds.scrollEl && ds.scrollEl.scrollTop > 1) { ds.aborted = true; return; }
        if (!(dy > 14 && dy > Math.abs(dx) * 1.5)) { ds.aborted = true; return; }
      }
      ds.locked = true;
      pauseByUser();
      dockEl.classList.add("ux-mdragging");
      if (ds.startCollapsed) dockEl.classList.remove("ux-mdock-collapsed");
    }
    if (ev && ev.cancelable) ev.preventDefault();
    const now = performance.now();
    const dt = Math.max(1, now - ds.lastTs);
    ds.velY = (y - ds.lastY) / dt;
    ds.lastY = y;
    ds.lastTs = now;
    const baseH = ds.startCollapsed ? ds.minPx : ds.openPx;
    const nextH = Math.max(ds.minPx, Math.min(ds.openPx + 24, baseH - dy));
    dockEl.style.flexBasis = Math.round(nextH) + "px";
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
      if (!cancelled && !ds.moved && !ds.aborted && ds.zone === "handle") {
        suppressClickUntil = performance.now() + 350;
        setCollapsed(!collapsed);
      }
      return;
    }
    suppressClickUntil = performance.now() + 350;
    if (cancelled) { setCollapsed(ds.startCollapsed); return; }
    const dy = ds.lastY - ds.startY;
    const curH = dockEl.getBoundingClientRect().height;
    const midH = ds.minPx + (ds.openPx - ds.minPx) * (ds.startCollapsed ? 0.30 : 0.62);
    if (ds.startCollapsed) {
      const open = dy < -32 || (dy < -14 && ds.velY < -0.32) || curH > midH;
      setCollapsed(!open);
    } else {
      const close = dy > 44 || (dy > 18 && ds.velY > 0.32) || curH < midH;
      setCollapsed(close);
    }
  }

  handleEl.addEventListener("touchstart", (ev) => {
    if (ev.touches.length === 1) startDrag("handle", ev.touches[0].clientX, ev.touches[0].clientY, ev.target, false);
  }, { passive: true });
  tabsEl.addEventListener("touchstart", (ev) => {
    if (ev.touches.length === 1) startDrag("tabs", ev.touches[0].clientX, ev.touches[0].clientY, ev.target, false);
  }, { passive: true });
  bodyEl.addEventListener("touchstart", (ev) => {
    if (ev.touches.length === 1) startDrag("body", ev.touches[0].clientX, ev.touches[0].clientY, ev.target, false);
  }, { passive: true });
  window.addEventListener("touchmove", (ev) => {
    if (!dragState || dragState.isMouse) return;
    if (ev.touches.length !== 1) { endDrag(true); return; }
    moveDrag(ev.touches[0].clientX, ev.touches[0].clientY, ev);
  }, { passive: false });
  window.addEventListener("touchend", () => {
    if (dragState && !dragState.isMouse) { lastTouchEndTs = performance.now(); endDrag(false); }
  }, { passive: true });
  window.addEventListener("touchcancel", () => {
    if (dragState && !dragState.isMouse) { lastTouchEndTs = performance.now(); endDrag(true); }
  }, { passive: true });

  handleEl.addEventListener("mousedown", (ev) => {
    if (ev.button !== 0 || (performance.now() - lastTouchEndTs) < 500) return;
    startDrag("handle", ev.clientX, ev.clientY, ev.target, true);
  });
  window.addEventListener("mousemove", (ev) => {
    if (dragState && dragState.isMouse) moveDrag(ev.clientX, ev.clientY, ev);
  });
  window.addEventListener("mouseup", () => {
    if (dragState && dragState.isMouse) endDrag(false);
  });
  handleEl.addEventListener("click", () => {
    if (performance.now() < suppressClickUntil) return;
    if (curInfo.layout === "upright") setCollapsed(!collapsed);
  });
  handleEl.addEventListener("keydown", (ev) => {
    if ((ev.key === "Enter" || ev.key === " ") && curInfo.layout === "upright") {
      ev.preventDefault();
      setCollapsed(!collapsed);
    }
  });

  for (const evName of ["pointerdown", "touchstart", "wheel", "input", "focusin"]) {
    bodyEl.addEventListener(evName, pauseByUser, { passive: true });
  }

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
    collapsed = false;
    dockEl.style.flexBasis = "";
    dockEl.classList.remove("ux-mdock-collapsed", "ux-mdragging");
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
      if (info.layout !== "upright" && collapsed) setCollapsed(false, true);
    }
    if (changed) {
      syncHandleLabel();
      syncAutoUi();
      if (cfg.onLayoutChange) requestAnimationFrame(() => requestAnimationFrame(() => cfg.onLayoutChange(info)));
    }
  }

  let rszTimer = null;
  const onResize = () => {
    clearTimeout(rszTimer);
    rszTimer = setTimeout(() => applyLayout(false), 80);
  };
  window.addEventListener("resize", onResize);
  window.addEventListener("orientationchange", () => setTimeout(() => applyLayout(true), 120));

  setInterval(() => {
    if (curInfo.layout === "desktop" || collapsed || isViewportHidden()) return;
    const now = Date.now();
    const ae = document.activeElement;
    const typingInDock = Boolean(ae && dockEl.contains(ae) && (ae.tagName === "INPUT" || ae.tagName === "TEXTAREA" || ae.tagName === "SELECT"));
    if (!autoOn) {
      if (!manualLock && !typingInDock && lastInteractTs > 0 && (now - lastInteractTs) >= resumeIdleMs) {
        autoOn = true;
        stepStartTs = now;
        syncAutoUi();
      }
      return;
    }
    if (typingInDock) return;
    if ((now - stepStartTs) >= rotateMs) {
      setActive((activeIdx + 1) % panels.length, true);
    }
  }, 500);

  applyLayout(true);
  return {
    getInfo: () => curInfo,
    isMobile: () => curInfo.layout !== "desktop",
    isCollapsed: () => collapsed,
    setCollapsed: (v) => setCollapsed(Boolean(v)),
    setTab: (id) => { const i = panels.findIndex(p => p.id === id); if (i >= 0) setActive(i, true); },
    focusTab: (id) => {
      if (curInfo.layout === "desktop") return;
      const i = panels.findIndex(p => p.id === id);
      if (i >= 0) {
        if (collapsed) setCollapsed(false);
        pauseByUser();
        setActive(i, true);
      }
    },
    pause: pauseByUser,
    sync: () => applyLayout(true),
  };
}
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
      menu.style.maxHeight = "";
      return;
    }
    const tb = btn.closest(".topbar, header") || btn;
    const tr = tb.getBoundingClientRect();
    const topPx = Math.max(8, Math.min(window.innerHeight - 120, Math.round(tr.bottom + 6)));
    menu.style.top = topPx + "px";
    menu.style.maxHeight = Math.max(120, window.innerHeight - topPx - 10) + "px";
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
    menu.style.maxHeight = "";
  };
  const posFn = enhanceTopbarPopover(btn, menu, close, title);
  btn.addEventListener("click", (ev) => {
    ev.stopPropagation();
    const nowOpen = menu.classList.toggle("open");
    btn.classList.toggle("open", nowOpen);
    if (nowOpen) posFn();
    else { menu.style.top = ""; menu.style.maxHeight = ""; }
  });
  menu.addEventListener("click", (ev) => ev.stopPropagation());
  document.addEventListener("click", close);
  document.addEventListener("keydown", (ev) => { if (ev.key === "Escape") close(); });
  return close;
}
function bindTwoStepRestart(btn, opts) {
  if (!btn) return;
  let timer = null, armed = false;
  const lblEl = btn.querySelector("span") || btn;
  const idleLabel = opts.idleLabel || (lblEl.textContent || "Restart Server").trim();
  btn.addEventListener("click", async () => {
    if (!armed) {
      armed = true;
      btn.classList.add("confirm-warn");
      lblEl.textContent = "Confirm Restart?";
      timer = setTimeout(() => {
        armed = false;
        btn.classList.remove("confirm-warn");
        lblEl.textContent = idleLabel;
      }, 3500);
      return;
    }
    clearTimeout(timer);
    armed = false;
    btn.classList.remove("confirm-warn");
    lblEl.textContent = "Restarting...";
    btn.disabled = true;
    if (opts.onRestarting) opts.onRestarting();
    let oldBoot = opts.getBootId ? (opts.getBootId() || "") : "";
    try {
      const rr = await fetch(opts.restartUrl || "/api/restart", { method: "POST" });
      if (rr.ok) {
        const rj = await rr.json();
        if (rj && rj.boot_id) oldBoot = rj.boot_id;
      }
    } catch (e) {}
    setTimeout(() => {
      const pollBack = setInterval(async () => {
        try {
          const r = await fetch(opts.pollUrl, { cache: "no-store" });
          if (!r.ok) return;
          const j = await r.json();
          if (!oldBoot || (j && j.boot_id && j.boot_id !== oldBoot)) {
            clearInterval(pollBack);
            location.reload();
          }
        } catch (e) {}
      }, 500);
      setTimeout(() => { clearInterval(pollBack); location.reload(); }, opts.timeoutMs || 15000);
    }, 900);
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

  const clipText = (txt, maxPx) => {
    if (!txt || ctx.measureText(txt).width <= maxPx) return txt;
    let s = txt;
    while (s.length > 3 && ctx.measureText(s + "…").width > maxPx) s = s.slice(0, -1);
    return s + "…";
  };

  ctx.save();
  ctx.font = "800 9.5px " + MONO_FONT;
  const prefW = prefix ? ctx.measureText(prefix).width : 0;
  const fitTitle = opts.titleWidth != null ? title : clipText(title, Math.max(44, maxContentW - prefW));
  const titleW = opts.titleWidth != null ? opts.titleWidth : ctx.measureText(fitTitle).width;

  let maxLineW = 0;
  const fitLines = [];
  for (const ln of rawLines) {
    ctx.font = ln.font;
    const fTxt = clipText(ln.txt, maxContentW);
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

const DOT_SPRITE_CACHE = {};
function hexToRgbStr(col) {
  if (col.includes(",")) return col;
  const h = col.replace("#", "");
  const n = parseInt(h.length === 3 ? h.split("").map(c => c + c).join("") : h, 16);
  return `${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}`;
}
function getDotSprite(col) {
  const rgb = hexToRgbStr(col);
  if (DOT_SPRITE_CACHE[rgb]) return DOT_SPRITE_CACHE[rgb];
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d");
  const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  gr.addColorStop(0.00, `rgba(${rgb}, 1.00)`);
  gr.addColorStop(0.42, `rgba(${rgb}, 0.95)`);
  gr.addColorStop(0.70, `rgba(${rgb}, 0.35)`);
  gr.addColorStop(1.00, `rgba(${rgb}, 0.00)`);
  g.fillStyle = gr;
  g.fillRect(0, 0, 64, 64);
  DOT_SPRITE_CACHE[rgb] = c;
  return c;
}
function drawSoftDot(ctx, x, y, r, col, alpha = 1) {
  const spr = getDotSprite(col);
  const sz = r * 1.75;
  const prev = ctx.globalAlpha;
  ctx.globalAlpha = prev * alpha;
  ctx.drawImage(spr, x - sz, y - sz, sz * 2, sz * 2);
  ctx.globalAlpha = prev;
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
  } else if (solid) {
    ctx.strokeStyle = col;
    ctx.globalAlpha = 0.80;
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
    ctx.globalAlpha = 1;
    const b = r + 6, arm = 6.5;
    ctx.strokeStyle = "#1a1a22";
    ctx.lineWidth = 1.15;
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      ctx.beginPath();
      ctx.moveTo(x + sx * b, y + sy * (b - arm));
      ctx.lineTo(x + sx * b, y + sy * b);
      ctx.lineTo(x + sx * (b - arm), y + sy * b);
      ctx.stroke();
    }
  } else {
    ctx.translate(x, y);
    ctx.rotate(ts * 0.00045);
    ctx.strokeStyle = col;
    ctx.setLineDash([4, 4]);
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    ctx.save();
    const b = r + 7, arm = 7;
    ctx.strokeStyle = "#1a1a22";
    ctx.lineWidth = 1.2;
    for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      ctx.beginPath();
      ctx.moveTo(x + sx * b, y + sy * (b - arm));
      ctx.lineTo(x + sx * b, y + sy * b);
      ctx.lineTo(x + sx * (b - arm), y + sy * b);
      ctx.stroke();
    }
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
  const dockRect = opts.dockEl.getBoundingClientRect();
  const cRect = opts.canvasEl.getBoundingClientRect();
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
function bind3DGestures(canvasEl, cfg) {
  const pointers = new Map();
  const st = cfg.state;
  let pinchDist = 0, pinchMidX = 0, pinchMidY = 0, hadPinch = false;
  let lastTapTs = 0, lastTapX = 0, lastTapY = 0;

  const setDraggingUi = (on) => {
    if (cfg.useDraggingClass) canvasEl.classList.toggle("dragging", on);
    else canvasEl.style.cursor = on ? "grabbing" : "grab";
  };
  const syncPinch = () => {
    const pts = Array.from(pointers.values());
    if (pts.length < 2) { pinchDist = 0; return; }
    pinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
    pinchMidX = (pts[0].x + pts[1].x) * 0.5;
    pinchMidY = (pts[0].y + pts[1].y) * 0.5;
  };
  const fireTap = (ev) => {
    if (!cfg.onTap) return;
    const rect = canvasEl.getBoundingClientRect();
    cfg.onTap(ev.clientX - rect.left, ev.clientY - rect.top);
  };
  const resetGestures = () => {
    pointers.clear();
    pinchDist = 0;
    hadPinch = st.dragging = st.panning = st.dragMoved = false;
    setDraggingUi(false);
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
        const now = performance.now();
        if (cfg.onDblClick && (now - lastTapTs) < 320 && Math.hypot(ev.clientX - lastTapX, ev.clientY - lastTapY) < 28) {
          lastTapTs = 0;
          cfg.onDblClick();
        } else {
          lastTapTs = now; lastTapX = ev.clientX; lastTapY = ev.clientY;
          fireTap(ev);
        }
      }
      return;
    }
    if (st.panning) { st.panning = false; canvasEl.style.cursor = "grab"; return; }
    if (!st.dragging) return;
    st.dragging = false;
    setDraggingUi(false);
    if (!isCancel && !st.dragMoved && ev.target === canvasEl) fireTap(ev);
  };

  canvasEl.style.touchAction = "none";
  canvasEl.addEventListener("auxclick", (ev) => { if (ev.button === 1) ev.preventDefault(); });
  canvasEl.addEventListener("pointerdown", (ev) => {
    const isTouch = ev.pointerType !== "mouse";
    if (!isTouch && ev.button !== 0 && ev.button !== 1) return;
    if (isTouch && ev.cancelable) ev.preventDefault();
    try { canvasEl.setPointerCapture(ev.pointerId); } catch (e) {}
    if (cfg.onInteract) cfg.onInteract();

    if (isTouch) {
      if (cfg.onHideHover) cfg.onHideHover();
      pointers.set(ev.pointerId, { x: ev.clientX, y: ev.clientY, startX: ev.clientX, startY: ev.clientY });
      st.panning = false;
      st.dragging = true;
      setDraggingUi(true);
      if (pointers.size === 1) { st.dragMoved = hadPinch = false; pinchDist = 0; }
      else { hadPinch = st.dragMoved = true; syncPinch(); }
      return;
    }
    st.dragMoved = false;
    st.dragStartX = st.dragLastX = ev.clientX;
    st.dragStartY = st.dragLastY = ev.clientY;
    if (ev.button === 1 || (ev.button === 0 && ev.shiftKey)) {
      ev.preventDefault();
      st.panning = true;
      canvasEl.style.cursor = "move";
      return;
    }
    st.dragging = true;
    setDraggingUi(true);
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
          st.zoom = Math.max(cfg.minZoom, Math.min(cfg.maxZoom, st.zoom * (dist / pinchDist)));
          st.panX += (midX - pinchMidX) / Math.max(cfg.panMinZoom, st.zoom);
          st.panY += (midY - pinchMidY) / Math.max(cfg.panMinZoom, st.zoom);
        }
        pinchDist = dist; pinchMidX = midX; pinchMidY = midY;
        st.dragMoved = true;
        return;
      }
      if (Math.hypot(p.x - p.startX, p.y - p.startY) > 10) st.dragMoved = true;
      st.az += dx * cfg.rotAz;
      st.el = Math.max(cfg.minEl, Math.min(cfg.maxEl, st.el + dy * cfg.rotEl));
      return;
    }
    if (st.panning || st.dragging) {
      if (cfg.onInteract) cfg.onInteract();
      const dx = ev.clientX - st.dragLastX, dy = ev.clientY - st.dragLastY;
      st.dragLastX = ev.clientX; st.dragLastY = ev.clientY;
      if (Math.hypot(ev.clientX - st.dragStartX, ev.clientY - st.dragStartY) > 4) st.dragMoved = true;
      if (st.panning) {
        st.panX += dx / Math.max(cfg.panMinZoom, st.zoom);
        st.panY += dy / Math.max(cfg.panMinZoom, st.zoom);
      } else {
        st.az += dx * cfg.rotAz;
        st.el = Math.max(cfg.minEl, Math.min(cfg.maxEl, st.el + dy * cfg.rotEl));
      }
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
    st.zoom = Math.max(cfg.minZoom, Math.min(cfg.maxZoom, st.zoom * Math.exp(-ev.deltaY * cfg.wheelScale)));
  }, { passive: false });
  if (cfg.onDblClick) canvasEl.addEventListener("dblclick", () => cfg.onDblClick());
}
function rotLocal3(v, ay, ax, az0 = 0) {
  const cY = Math.cos(ay), sY = Math.sin(ay), cX = Math.cos(ax), sX = Math.sin(ax);
  const x1 = v[0] * cY - v[2] * sY, z1 = v[0] * sY + v[2] * cY;
  const y2 = v[1] * cX - z1 * sX,   z2 = v[1] * sX + z1 * cX;
  if (!az0) return [x1, y2, z2];
  const cZ = Math.cos(az0), sZ = Math.sin(az0);
  return [x1 * cZ - y2 * sZ, x1 * sZ + y2 * cZ, z2];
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

  function drawTilted3DOrbit(cx, cy, cz, rad, tiltX, tiltZ, segs, lineW, centerRz, drawBack) {
    const cCam = toCam(cx, cy, cz);
    if (fov + cCam.rz + 320 <= rad + 80) return;
    const vx = cCam.rx, vy = cCam.ry, vz = cCam.rz + fov + 320;
    const vm = Math.hypot(vx, vy, vz) || 1;
    const vUx = vx / vm, vUy = vy / vm, vUz = vz / vm;
    const totalSteps = 72;

    ctx.save();
    ctx.lineJoin = "round";
    for (const sg of segs) {
      const span = sg.a1 - sg.a0;
      if (Math.abs(span) < 1e-5) continue;
      const steps = Math.max(6, Math.ceil((Math.abs(span) / (Math.PI * 2)) * totalSteps));
      const pts = [];
      for (let i = 0; i <= steps; i++) {
        const a = sg.a0 + (i / steps) * span;
        const v = rotLocal3([Math.cos(a) * rad, 0, Math.sin(a) * rad], 0, tiltX, tiltZ);
        const pc = toCam(cx + v[0], cy + v[1], cz + v[2]);
        const scP = (fov * scaleMul) / Math.max(minDenom, fov + pc.rz + 320);
        const depth = (pc.rx - cCam.rx) * vUx + (pc.ry - cCam.ry) * vUy + (pc.rz - cCam.rz) * vUz;
        pts.push({ x: cx0 + pc.rx * scP, y: cy0 + pc.ry * scP, depth });
      }
      ctx.strokeStyle = sg.col;
      ctx.lineWidth = sg.lw || lineW;
      ctx.lineCap = sg.cap || "butt";
      ctx.globalAlpha = (sg.alpha != null ? sg.alpha : 1.0) * (drawBack ? 0.44 : 0.96);
      if (sg.dash) ctx.setLineDash(sg.dash); else ctx.setLineDash([]);

      let openRun = false;
      ctx.beginPath();
      for (let i = 0; i < steps; i++) {
        const A = pts[i], B = pts[i + 1];
        const aIn = drawBack ? (A.depth > 0) : (A.depth <= 0);
        const bIn = drawBack ? (B.depth > 0) : (B.depth <= 0);
        if (aIn && bIn) {
          if (!openRun) { ctx.moveTo(A.x, A.y); openRun = true; }
          ctx.lineTo(B.x, B.y);
        } else if (aIn !== bIn) {
          const t = A.depth / ((A.depth - B.depth) || 1e-6);
          const mx = A.x + (B.x - A.x) * t, my = A.y + (B.y - A.y) * t;
          if (aIn) {
            if (!openRun) ctx.moveTo(A.x, A.y);
            ctx.lineTo(mx, my);
            openRun = false;
          } else {
            ctx.moveTo(mx, my);
            ctx.lineTo(B.x, B.y);
            openRun = true;
          }
        } else {
          openRun = false;
        }
      }
      ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;
    ctx.lineCap = "butt";
    ctx.restore();
  }

  function drawSaturnRingText(cx, cy, cz, textR3, tiltX, tiltZ, segs, fontWorldPx, spinAng, drawBack, sc, haloCol = "rgba(255, 255, 255, 0.90)") {
    if (!segs || !segs.length) return;
    if (fontWorldPx * sc < 4.2) return;
    const cCam = toCam(cx, cy, cz);
    if (fov + cCam.rz + 320 <= textR3 + 80) return;
    const vx = cCam.rx, vy = cCam.ry, vz = cCam.rz + fov + 320;
    const vm = Math.hypot(vx, vy, vz) || 1;
    const vUx = vx / vm, vUy = vy / vm, vUz = vz / vm;

    const eX = rotLocal3([1, 0, 0], 0, tiltX, tiltZ);
    const eY = rotLocal3([0, 1, 0], 0, tiltX, tiltZ);
    const eZ = rotLocal3([0, 0, 1], 0, tiltX, tiltZ);
    const eYc = camDir(eY[0], eY[1], eY[2]);
    const ringFaceDot = Math.abs(eYc[0] * vUx + eYc[1] * vUy + eYc[2] * vUz);
    if (ringFaceDot < 0.14) return;

    const eXc = camDir(eX[0], eX[1], eX[2]);
    const eZc = camDir(eZ[0], eZ[1], eZ[2]);
    const dA = eXc[0] * vUx + eXc[1] * vUy + eXc[2] * vUz;
    const dB = eZc[0] * vUx + eZc[1] * vUy + eZc[2] * vUz;
    const aFront = Math.atan2(-dB, -dA);

    const sampleRingBasis = (ang) => {
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const rxW = ca * eX[0] + sa * eZ[0], ryW = ca * eX[1] + sa * eZ[1], rzW = ca * eX[2] + sa * eZ[2];
      const txW = -sa * eX[0] + ca * eZ[0], tyW = -sa * eX[1] + ca * eZ[1], tzW = -sa * eX[2] + ca * eZ[2];
      const wx = cx + rxW * textR3, wy = cy + ryW * textR3, wz = cz + rzW * textR3;
      const pc = toCam(wx, wy, wz);
      const depth = (pc.rx - cCam.rx) * vUx + (pc.ry - cCam.ry) * vUy + (pc.rz - cCam.rz) * vUz;
      const eps = 6;
      const p0 = project(wx, wy, wz);
      const pT = project(wx + txW * eps, wy + tyW * eps, wz + tzW * eps);
      const pR = project(wx + rxW * eps, wy + ryW * eps, wz + rzW * eps);
      return {
        x: p0.x, y: p0.y, depth,
        t2x: (pT.x - p0.x) / eps, t2y: (pT.y - p0.y) / eps,
        r2x: (pR.x - p0.x) / eps, r2y: (pR.y - p0.y) / eps,
      };
    };

    const fB = sampleRingBasis(aFront);
    const advSign = fB.t2x >= 0 ? 1 : -1;
    const rawDet = advSign * (fB.t2x * fB.r2y - fB.t2y * fB.r2x);
    const radSign = rawDet >= 0 ? 1 : -1;

    const glyphs = [];
    for (const sg of segs) {
      const s = String(sg.txt || "");
      for (let i = 0; i < s.length; i++) glyphs.push({ ch: s[i], col: sg.col });
    }
    if (!glyphs.length) return;

    const charW = fontWorldPx * 0.63;
    const da = charW / textR3;
    const totalArc = glyphs.length * da;
    const copies = totalArc <= Math.PI * 0.88 ? 2 : 1;
    const tiltAlpha = Math.min(1, (ringFaceDot - 0.14) / 0.24);

    ctx.save();
    ctx.font = `800 ${fontWorldPx.toFixed(2)}px ` + fontFamily;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineJoin = "round";
    ctx.strokeStyle = haloCol;
    ctx.lineWidth = Math.max(1.8, fontWorldPx * 0.28);

    for (let cp = 0; cp < copies; cp++) {
      const baseAng = spinAng + cp * Math.PI - advSign * (totalArc * 0.5);
      for (let gi = 0; gi < glyphs.length; gi++) {
        const g = glyphs[gi];
        if (g.ch === " ") continue;
        const ang = baseAng + advSign * ((gi + 0.5) * da);
        const b = sampleRingBasis(ang);
        const isBehind = b.depth > 0;
        if (isBehind !== drawBack) continue;
        const mA = advSign * b.t2x, mB = advSign * b.t2y;
        const mC = radSign * b.r2x, mD = radSign * b.r2y;
        if (mA * mD - mB * mC <= 1e-4) continue;
        const frontness = Math.min(1, Math.abs(b.depth) / (textR3 * 0.35 + 1e-4));
        const charAlpha = tiltAlpha * (drawBack ? (0.16 + 0.22 * frontness) : (0.42 + 0.56 * frontness));
        ctx.save();
        ctx.globalAlpha = charAlpha;
        ctx.transform(mA, mB, mC, mD, b.x, b.y);
        ctx.strokeText(g.ch, 0, 0);
        ctx.fillStyle = g.col;
        ctx.fillText(g.ch, 0, 0);
        ctx.restore();
      }
    }
    ctx.textAlign = "left";
    ctx.textBaseline = "alphabetic";
    ctx.restore();
  }

  function drawTilted3DAnnularSector(cx, cy, cz, innerR3, outerR3, tiltX, tiltZ, a0, a1, drawBack, style) {
    const span = a1 - a0;
    if (Math.abs(span) < 1e-5 || outerR3 <= innerR3) return;
    const cCam = toCam(cx, cy, cz);
    if (fov + cCam.rz + 320 <= outerR3 + 80) return;
    const vx = cCam.rx, vy = cCam.ry, vz = cCam.rz + fov + 320;
    const vm = Math.hypot(vx, vy, vz) || 1;
    const vUx = vx / vm, vUy = vy / vm, vUz = vz / vm;

    const eX = rotLocal3([1, 0, 0], 0, tiltX, tiltZ);
    const eZ = rotLocal3([0, 0, 1], 0, tiltX, tiltZ);
    const eXc = camDir(eX[0], eX[1], eX[2]);
    const eZc = camDir(eZ[0], eZ[1], eZ[2]);
    const dX = eXc[0] * vUx + eXc[1] * vUy + eXc[2] * vUz;
    const dZ = eZc[0] * vUx + eZc[1] * vUy + eZc[2] * vUz;

    const isFullCircle = Math.abs(span) >= Math.PI * 2 - 1e-4;
    const steps = Math.max(8, Math.ceil((Math.abs(span) / (Math.PI * 2)) * 96));

    const sampleRay = (ang) => {
      const ca = Math.cos(ang), sa = Math.sin(ang);
      const ux = ca * eX[0] + sa * eZ[0], uy = ca * eX[1] + sa * eZ[1], uz = ca * eX[2] + sa * eZ[2];
      const d = ca * dX + sa * dZ;
      const pIn  = project(cx + ux * innerR3, cy + uy * innerR3, cz + uz * innerR3);
      const pOut = project(cx + ux * outerR3, cy + uy * outerR3, cz + uz * outerR3);
      return { ang, d, inX: pIn.x, inY: pIn.y, outX: pOut.x, outY: pOut.y };
    };

    const pts = [];
    for (let i = 0; i <= steps; i++) {
      pts.push(sampleRay(a0 + (i / steps) * span));
    }

    const inHalf = (d) => (drawBack ? (d > 0) : (d <= 0));
    const runs = [];
    let cur = null;
    for (let i = 0; i < steps; i++) {
      const A = pts[i], B = pts[i + 1];
      const aIn = inHalf(A.d), bIn = inHalf(B.d);
      if (aIn && bIn) {
        if (!cur) {
          cur = { pts: [A], isTrueStart: i === 0, isTrueEnd: false };
          runs.push(cur);
        }
        cur.pts.push(B);
        if (i === steps - 1) cur.isTrueEnd = true;
      } else if (aIn !== bIn) {
        const t = A.d / ((A.d - B.d) || 1e-9);
        const M = sampleRay(A.ang + (B.ang - A.ang) * Math.max(0, Math.min(1, t)));
        if (aIn) {
          if (!cur) {
            cur = { pts: [A], isTrueStart: i === 0, isTrueEnd: false };
            runs.push(cur);
          }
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
        if (isFullLoop) {
          ctx.moveTo(rp[0].outX, rp[0].outY);
          for (let i = 1; i < rp.length; i++) ctx.lineTo(rp[i].outX, rp[i].outY);
          ctx.closePath();
          ctx.moveTo(rp[rp.length - 1].inX, rp[rp.length - 1].inY);
          for (let i = rp.length - 2; i >= 0; i--) ctx.lineTo(rp[i].inX, rp[i].inY);
          ctx.closePath();
          ctx.fill("evenodd");
        } else {
          ctx.moveTo(rp[0].outX, rp[0].outY);
          for (let i = 1; i < rp.length; i++) ctx.lineTo(rp[i].outX, rp[i].outY);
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
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(rp[0].inX, rp[0].inY);
        for (let i = 1; i < rp.length; i++) ctx.lineTo(rp[i].inX, rp[i].inY);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      if (!isFullCircle && style.capCol && style.capW > 0) {
        ctx.strokeStyle = style.capCol;
        ctx.lineWidth = style.capW;
        if (run.isTrueStart) {
          ctx.beginPath();
          ctx.moveTo(rp[0].inX, rp[0].inY);
          ctx.lineTo(rp[0].outX, rp[0].outY);
          ctx.stroke();
        }
        if (run.isTrueEnd) {
          const last = rp[rp.length - 1];
          ctx.beginPath();
          ctx.moveTo(last.inX, last.inY);
          ctx.lineTo(last.outX, last.outY);
          ctx.stroke();
        }
      }
    }
    ctx.restore();
  }

  function drawSaturnRings(cx, cy, cz, innerR3, outerR3, tiltX, tiltZ, outerSegs, innerSegs, shelfRgb, selCol, isSelOrHov, arrivalPulse, drawBack, sc, ringText = null, bandStyle = null) {
    const scClamped = Math.max(0.55, Math.min(1.55, sc));
    const shelfR3 = (innerR3 + outerR3) * 0.5;
    if (bandStyle && bandStyle.mode === "proportional") {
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
        });
      } else if (pct >= 99.8) {
        drawTilted3DAnnularSector(cx, cy, cz, innerR3, outerR3, tiltX, tiltZ, aStart, aStart + Math.PI * 2, drawBack, {
          fillCol: `rgba(${fillRgb}, ${Math.min(0.62, usedFillA).toFixed(3)})`,
          edgeCol: `rgba(${fillRgb}, ${usedEdgeA.toFixed(3)})`,
          edgeW: usedEdgeW,
        });
      } else {
        const fillSpan = (minVisPct / 100) * Math.PI * 2;
        drawTilted3DAnnularSector(cx, cy, cz, innerR3, outerR3, tiltX, tiltZ, aStart + fillSpan, aStart + Math.PI * 2, drawBack, {
          fillCol: `rgba(${trackRgb}, ${trackFillA.toFixed(3)})`,
          edgeCol: `rgba(${trackRgb}, ${trackEdgeA.toFixed(3)})`,
          edgeW: trackEdgeW,
        });
        drawTilted3DAnnularSector(cx, cy, cz, innerR3, outerR3, tiltX, tiltZ, aStart, aStart + fillSpan, drawBack, {
          fillCol: `rgba(${fillRgb}, ${Math.min(0.62, usedFillA).toFixed(3)})`,
          edgeCol: `rgba(${fillRgb}, ${usedEdgeA.toFixed(3)})`,
          edgeW: usedEdgeW,
          capCol: `rgba(${fillRgb}, ${Math.min(1, usedEdgeA + 0.10).toFixed(3)})`,
          capW,
        });
      }

      if (ringText && ringText.segs && ringText.segs.length) {
        drawSaturnRingText(
          cx, cy, cz, shelfR3, tiltX, tiltZ,
          ringText.segs, ringText.fontWorldPx || 8.8, ringText.spinAng || 0, drawBack, sc,
          ringText.haloCol || "rgba(255, 255, 255, 0.94)"
        );
      }
      return;
    }

    const shelfW = Math.max(5.5, (outerR3 - innerR3) * sc * 0.98);
    const shelfSegs = [
      { a0: 0, a1: Math.PI * 2, col: `rgba(${shelfRgb}, ${drawBack ? "0.08" : "0.135"})`, lw: shelfW, alpha: 1.0 },
    ];
    drawTilted3DOrbit(cx, cy, cz, shelfR3, tiltX, tiltZ, shelfSegs, shelfW, 0, drawBack);
    drawTilted3DOrbit(cx, cy, cz, outerR3 + 2.2, tiltX, tiltZ, [
      { a0: 0, a1: Math.PI * 2, col: `rgba(${shelfRgb}, ${drawBack ? "0.22" : "0.35"})`, lw: Math.max(0.7, 0.95 * scClamped), alpha: 1.0 },
    ], 0.9, 0, drawBack);
    drawTilted3DOrbit(cx, cy, cz, Math.max(4, innerR3 - 2.0), tiltX, tiltZ, [
      { a0: 0, a1: Math.PI * 2, col: `rgba(${shelfRgb}, ${drawBack ? "0.18" : "0.28"})`, lw: Math.max(0.65, 0.85 * scClamped), alpha: 1.0 },
    ], 0.85, 0, drawBack);

    if (innerSegs && innerSegs.length) {
      drawTilted3DOrbit(cx, cy, cz, innerR3, tiltX, tiltZ, innerSegs, Math.max(1.8, 2.5 * scClamped), 0, drawBack);
    }
    if (outerSegs && outerSegs.length) {
      drawTilted3DOrbit(cx, cy, cz, outerR3, tiltX, tiltZ, outerSegs, Math.max(2.3, 3.6 * scClamped), 0, drawBack);
    }
    if (ringText && ringText.segs && ringText.segs.length) {
      drawSaturnRingText(
        cx, cy, cz, shelfR3, tiltX, tiltZ,
        ringText.segs, ringText.fontWorldPx || 8.8, ringText.spinAng || 0, drawBack, sc,
        ringText.haloCol || "rgba(255, 255, 255, 0.90)"
      );
    }
    if (isSelOrHov || arrivalPulse > 0.08) {
      const hAlpha = isSelOrHov ? 0.72 : Math.min(0.85, arrivalPulse * 0.85);
      drawTilted3DOrbit(cx, cy, cz, outerR3 * 1.07, tiltX, tiltZ, [
        { a0: 0, a1: Math.PI * 2, col: selCol, lw: Math.max(1.1, 1.5 * scClamped), alpha: hAlpha },
      ], 1.4, 0, drawBack);
    }
  }

  return { buildSurfaceFrame, drawTilted3DOrbit, drawTilted3DAnnularSector, drawSaturnRingText, drawSaturnRings };
}
