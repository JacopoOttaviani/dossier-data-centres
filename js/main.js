/* The Cormoran — Dossier Nº 3 chart engine (vanilla JS + SVG) */
(function () {
  "use strict";
  const D = window.DOSSIER, G = window.GEO;
  const SVGNS = "http://www.w3.org/2000/svg";
  const CREAM = "#F1EDE2", LAND = "#E5DDC8";

  const fmtN = n => n.toLocaleString("en-GB");
  const el = (tag, attrs, parent) => {
    const e = document.createElementNS(SVGNS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };

  /* ---------- tooltip: follows the pointer, or sits under a tap ---------- */
  function makeTip(container) {
    const tip = document.createElement("div");
    tip.className = "tip";
    tip.setAttribute("role", "status");
    container.appendChild(tip);
    return {
      show(html, px, py) {
        tip.innerHTML = html;
        tip.style.opacity = 1;
        const cw = container.clientWidth, tw = tip.offsetWidth, th = tip.offsetHeight;
        let x = px + 14, y = py - th - 10;
        if (x + tw > cw - 4) x = px - tw - 14;
        if (x < 4) x = 4;
        if (y < 4) y = py + 16;
        tip.style.left = x + "px";
        tip.style.top = y + "px";
      },
      hide() { tip.style.opacity = 0; }
    };
  }

  /* hover with a mouse, tap with a finger. A lifted finger fires "leave" at
     once, so a tap keeps its tooltip until the next tap somewhere else. */
  function pointTip(el, onPoint, onClear, scope) {
    el.addEventListener("pointermove", ev => { if (ev.pointerType !== "touch") onPoint(ev); });
    el.addEventListener("click", ev => onPoint(ev));
    el.addEventListener("pointerleave", ev => { if (ev.pointerType !== "touch") onClear(); });
    /* a tap outside closes it; "scope" lets two linked charts share one area */
    document.addEventListener("click", ev => { if (!(scope || el).contains(ev.target)) onClear(); });
  }

  /* a switch of buttons that shows one view at a time */
  function wireSwitch(id, onPick) {
    const sw = document.getElementById(id);
    if (!sw) return;
    sw.addEventListener("click", ev => {
      const b = ev.target.closest("button");
      if (!b) return;
      sw.querySelectorAll("button").forEach(x => x.setAttribute("aria-pressed", String(x === b)));
      onPick(b.dataset.view);
    });
  }

  /* keep text in an SVG at a readable size whatever the SVG's rendered width:
     sizes are given in CSS pixels and converted to the SVG's own units */
  function readable(svg, vbWidth, apply) {
    const run = () => {
      const w = svg.getBoundingClientRect().width;
      if (w > 0) apply(vbWidth / w, w);
    };
    if ("ResizeObserver" in window) new ResizeObserver(run).observe(svg);
    else window.addEventListener("resize", run);
    run();
  }

  /* ============================================================
     01 · EUROPE — what data centres reported to the EU's database, per
     country (2025, or 2024 hatched where 2025 is not out), three views;
     the FLAP-D hubs marked on top
     ============================================================ */
  (function europeMap() {
    const host = document.getElementById("eu-map");
    if (!host || !G) return;
    const E = G.europe, C = D.countries;
    const RAMP = ["#EFE7A6", "#C4D29A", "#8FB283", "#5C8868", "#33503D"];
    const NONE = "#E3C3C9";   /* nothing on record: a pale tint of the brand pink */
    const NOFIG = "url(#eu-nofig)";   /* not published (Ireland), or figures withheld for so few data centres */
    const row = k => { const c = C[k]; return { k, name: c[0], rep: c[1], gwh: c[2], mw: c[3], yr: c[4], np: c[1] === null }; };
    const fmtE = g => g >= 1000 ? (g / 1000).toFixed(1) + " TWh" : Math.round(g) + " GWh";
    const fmtP = m => m >= 10 ? fmtN(Math.round(m)) + " MW" : m.toFixed(1) + " MW";
    const VIEWS = {
      rep: {
        breaks: [10, 25, 50, 100], labels: ["1–9", "10–24", "25–49", "50–99", "100 or more"],
        value: r => r.rep, fmt: r => fmtN(r.rep),
        key: "How many data centres reported, 2025"
      },
      gwh: {
        breaks: [100, 500, 1000, 3000], labels: ["under 100", "100–499", "500–999", "1,000–2,999", "3,000 or more"],
        value: r => r.gwh, fmt: r => fmtE(r.gwh),
        key: "Electricity they used in 2025, in gigawatt-hours (GWh)",
        unit: "1,000 GWh make one terawatt-hour (TWh)"
      },
      mw: {
        breaks: [10, 50, 250, 1000], labels: ["under 10", "10–49", "50–249", "250–999", "1,000 or more"],
        value: r => r.mw, fmt: r => fmtP(r.mw),
        key: "Power of their computers in 2025, in megawatts (MW)",
        unit: "what the servers can draw, before cooling"
      }
    };
    let view = "rep";
    const colorOf = (r, v) => {
      if (r.np) return NOFIG;
      if (r.rep === 0) return NONE;
      const V = VIEWS[v], x = V.value(r);
      if (x === null) return NOFIG;
      let i = 0; while (i < V.breaks.length && x >= V.breaks[i]) i++;
      return RAMP[i];
    };

    const svg = el("svg", { viewBox: `0 0 ${E.w} ${E.h}`, role: "img",
      "aria-label": "Map of Europe: what large data centres reported to the EU, by country, with the five FLAP-D hubs and the area they span marked" }, host);
    svg.classList.add("eu-map");
    /* dots for "not published", so it cannot be mistaken for the fine
       hatching laid over 2024 figures */
    const defs = el("defs", {}, svg);
    const pNo = el("pattern", { id: "eu-nofig", width: 10, height: 10, patternUnits: "userSpaceOnUse" }, defs);
    el("rect", { width: 10, height: 10, fill: LAND }, pNo);
    el("circle", { cx: 2.5, cy: 2.5, r: 2, fill: "#A08E6B" }, pNo);
    el("circle", { cx: 7.5, cy: 7.5, r: 2, fill: "#A08E6B" }, pNo);
    const pYr = el("pattern", { id: "eu-y2024", width: 6, height: 6, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" }, defs);
    el("rect", { width: 1.3, height: 6, fill: "#201B12", "fill-opacity": 0.42 }, pYr);
    const gCtx = el("g", {}, svg), gData = el("g", {}, svg), gYr = el("g", {}, svg), gTiny = el("g", {}, svg),
      gBelt = el("g", {}, svg), gLab = el("g", {}, svg), gHub = el("g", {}, svg);
    const shapes = {};
    for (const k in E.c) {
      /* start from the land colour, so the first paint fades in from it, not from black */
      const p = el("path", { d: E.c[k].d, fill: LAND }, C[k] ? gData : gCtx);
      if (C[k]) { p.classList.add("cn", "data"); p.dataset.k = k; shapes[k] = p; }
      else { p.classList.add("ctx"); if (["UK", "NO", "CH"].includes(k)) p.dataset.k = k; }
    }
    /* hatching over the countries whose latest figures are for 2024 */
    const yrHatch = {};
    for (const k in shapes) if (C[k][4] === "2024") {
      const h = el("path", { d: E.c[k].d, fill: "url(#eu-y2024)" }, gYr);
      h.classList.add("yr-hatch");
      yrHatch[k] = h;
    }
    /* Malta and Luxembourg are too small to point at: give them a dot */
    const tiny = {};
    ["MT", "LU", "CY"].forEach(k => {
      const [x, y] = E.anchors[k];
      const c = el("circle", { cx: x, cy: y, r: 5 }, gTiny);
      c.classList.add("tiny");
      c.dataset.k = k;
      tiny[k] = c;
    });
    /* outside the EU database */
    const ctxLabs = [["UK", "UK"], ["NO", "Norway"], ["CH", "Switz."]].map(([k, t]) => {
      const [x, y] = E.anchors[k];
      const tx = el("text", { x, y: y + (k === "UK" ? 34 : 0), "text-anchor": "middle" }, gLab);
      tx.classList.add("ctx-lab");
      tx.textContent = t;
      return tx;
    });
    /* value labels on the countries big enough to carry one */
    const LABELLED = ["DE", "FR", "IT", "ES", "PL", "SE", "FI"];   /* Ireland and the Netherlands carry their hub's name instead; countries that sent nothing carry no label, the legend says "none" */
    const valLabs = LABELLED.map(k => {
      const [x, y] = E.anchors[k];
      const tx = el("text", { x, y, "text-anchor": "middle", "dominant-baseline": "middle" }, gLab);
      tx.classList.add("val-lab");
      tx.dataset.k = k;
      return tx;
    });

    /* FLAP-D: the five hubs. Labels go where they don't cover each other. */
    const HUB_LAB = {
      frankfurt: { dx: 14, dy: 4, a: "start", letter: "F" },
      london: { dx: -12, dy: 16, a: "end", letter: "L" },
      amsterdam: { dx: 6, dy: -14, a: "start", letter: "A" },
      paris: { dx: -12, dy: 12, a: "end", letter: "P" },
      dublin: { dx: -12, dy: -8, a: "end", letter: "D" }
    };
    const hubEls = Object.keys(D.hubs).map(h => {
      const [x, y] = E.cities[h].xy;
      const g = el("g", {}, gHub);
      const ring = el("circle", { cx: x, cy: y, r: 9 }, g); ring.classList.add("hub-ring");
      const dot = el("circle", { cx: x, cy: y, r: 4.5 }, g); dot.classList.add("hub-dot");
      const t = el("text", { x, y }, g); t.classList.add("hub-lab");
      return { h, x, y, ring, dot, t, cfg: HUB_LAB[h] };
    });

    /* the FLAP-D belt: a soft band round the five hubs, under their markers.
       It is the convex hull of a circle drawn round each hub, so its edge
       stays the same distance from every city. */
    const beltHalo = el("path", {}, gBelt); beltHalo.classList.add("belt-halo");
    const belt = el("path", {}, gBelt); belt.classList.add("belt");
    const beltLab = el("text", { "text-anchor": "middle" }, gBelt); beltLab.classList.add("belt-lab");
    beltLab.textContent = "FLAP-D";
    function hull(pts) {
      const P = pts.slice().sort((a, b) => a[0] - b[0] || a[1] - b[1]);
      const cross = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
      const lo = [], up = [];
      for (const p of P) { while (lo.length > 1 && cross(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
      for (const p of P.slice().reverse()) { while (up.length > 1 && cross(up[up.length - 2], up[up.length - 1], p) <= 0) up.pop(); up.push(p); }
      return lo.slice(0, -1).concat(up.slice(0, -1));
    }
    function drawBelt(k, narrow) {
      const pad = Math.max(32, 19 * k), N = 36, pts = [];
      hubEls.forEach(o => { for (let i = 0; i < N; i++) { const a = 2 * Math.PI * i / N; pts.push([o.x + pad * Math.cos(a), o.y + pad * Math.sin(a)]); } });
      const H = hull(pts);
      const dPath = "M" + H.map(p => p[0].toFixed(1) + "," + p[1].toFixed(1)).join("L") + "Z";
      belt.setAttribute("d", dPath); beltHalo.setAttribute("d", dPath);
      belt.setAttribute("stroke-width", 1.8 * k);
      beltHalo.setAttribute("stroke-width", 5 * k);
      belt.setAttribute("stroke-dasharray", `${5 * k} ${3.5 * k}`);
      /* the label runs along the band's upper edge, between Dublin and Amsterdam */
      const d = hubEls.find(o => o.h === "dublin"), a = hubEls.find(o => o.h === "amsterdam");
      const ang = Math.atan2(a.y - d.y, a.x - d.x), mx = (d.x + a.x) / 2, my = (d.y + a.y) / 2;
      const off = pad + 7 * k, lx = mx + off * Math.sin(ang), ly = my - off * Math.cos(ang);
      beltLab.setAttribute("x", lx); beltLab.setAttribute("y", ly);
      beltLab.setAttribute("transform", `rotate(${(ang * 180 / Math.PI).toFixed(1)} ${lx.toFixed(1)} ${ly.toFixed(1)})`);
      beltLab.setAttribute("font-size", 13 * k);
      beltLab.setAttribute("stroke-width", 3.5 * k);
      beltLab.style.display = narrow ? "none" : "";
    }

    readable(svg, E.w, (k, w) => {
      const narrow = w < 560;
      hubEls.forEach(o => {
        const f = narrow ? 1.25 : 1;
        o.ring.setAttribute("r", 9 * k * f * 0.8);
        o.ring.setAttribute("stroke-width", 2 * k);
        o.dot.setAttribute("r", 4 * k * f * 0.8);
        o.dot.setAttribute("stroke-width", 1.5 * k);
        o.t.setAttribute("font-size", (narrow ? 15 : 14.5) * k);
        o.t.setAttribute("stroke-width", 4 * k);
        o.t.setAttribute("x", o.x + o.cfg.dx * k);
        o.t.setAttribute("y", o.y + o.cfg.dy * k);
        o.t.setAttribute("text-anchor", o.cfg.a);
        /* on a phone the hubs spell out the acronym */
        o.t.textContent = narrow ? o.cfg.letter : E.cities[o.h].n;
      });
      valLabs.forEach(t => {
        t.setAttribute("font-size", 12.5 * k);
        t.style.display = w < 460 ? "none" : "";
      });
      ctxLabs.forEach(t => { t.setAttribute("font-size", 12.5 * k); t.style.display = w < 460 ? "none" : ""; });
      for (const kk in tiny) { tiny[kk].setAttribute("r", 4.5 * k); tiny[kk].setAttribute("stroke-width", 1 * k); }
      for (const kk in shapes) shapes[kk].style.strokeWidth = 0.8 * Math.min(k, 2.2);
      drawBelt(k, narrow);
    });

    function paint() {
      for (const k in shapes) shapes[k].style.fill = colorOf(row(k), view);
      for (const k in tiny) tiny[k].style.fill = colorOf(row(k), view);
      for (const k in yrHatch) yrHatch[k].style.display = colorOf(row(k), view) === NOFIG ? "none" : "";
      valLabs.forEach(t => {
        const r = row(t.dataset.k), fill = colorOf(r, view);
        t.textContent = r.np || r.rep === 0 || VIEWS[view].value(r) === null ? "" : VIEWS[view].fmt(r);
        const dark = fill === RAMP[3] || fill === RAMP[4];
        t.setAttribute("fill", dark ? CREAM : "#201B12");
      });
      /* legend */
      /* two groups, each with a heading: the colour scale, and what the other
         fills mean where there is no 2025 figure. The FLAP-D marks are keyed
         in the FLAP-D box below it. */
      const V = VIEWS[view];
      legend.innerHTML =
        `<div class="lg-group"><p class="lg-h">${V.key}</p>` +
        `<span class="steps">${V.labels.map((l, i) => `<span class="step"><i style="background:${RAMP[i]}"></i>${l}</span>`).join("")}</span>` +
        (V.unit ? `<p class="lg-unit">${V.unit}</p>` : "") + `</div>` +
        `<div class="lg-group"><p class="lg-h">Where there is no figure for 2025</p>` +
        `<span class="li"><span class="swatch y2024"></span>hatched: figure for 2024 instead</span>` +
        `<span class="li"><span class="swatch zero"></span>none reported</span>` +
        `<span class="li"><span class="swatch nofig"></span>not published by the EU</span>` +
        `<span class="li"><span class="swatch none"></span>outside the EU</span></div>`;
    }
    const legend = document.getElementById("eu-legend");

    /* hover, or tap, for the figures */
    const tip = makeTip(host);
    const html = k => {
      if (!C[k]) return `<b>${E.c[k].n}</b><div class="tnote" style="color:inherit">Outside the EU, so not covered by its data-centre database.</div>`;
      const r = row(k);
      const nd = "not shown";
      return `<b>${r.name}</b>` + (r.np ? ""
        : r.rep === 0
        ? `<div class="tnote" style="color:inherit">No data centre on the Commission's dashboard for 2025 or 2024.</div>`
        : `<div class="trow"><span>data centres that reported, ${r.yr}</span><span class="v">${fmtN(r.rep)}</span></div>` +
          `<div class="trow"><span>electricity they used</span><span class="v">${r.gwh === null ? nd : fmtE(r.gwh)}</span></div>` +
          `<div class="trow"><span>power of their computers</span><span class="v">${r.mw === null ? nd : fmtP(r.mw)}</span></div>` +
          (r.gwh === null ? `<div class="tnote">The Commission does not show figures for so few data centres.</div>` : "") +
          (r.yr === "2024" ? `<div class="tnote">Figures for 2024: the 2025 reports are not out yet.</div>` : "")) +
        (D.notes[k] ? `<div class="tnote">${D.notes[k]}</div>` : "");
    };
    let on = null;
    const clearEu = () => { tip.hide(); if (on) on.classList.remove("on"); on = null; };
    pointTip(svg, ev => {
      const t = ev.target.closest("[data-k]");
      if (on && on !== t) on.classList.remove("on");
      if (!t || !E.c[t.dataset.k]) { tip.hide(); on = null; return; }
      on = shapes[t.dataset.k] || null;
      if (on) on.classList.add("on");
      const bb = host.getBoundingClientRect();
      tip.show(html(t.dataset.k), ev.clientX - bb.left, ev.clientY - bb.top);
    }, clearEu);

    wireSwitch("eu-switch", v => { view = v; paint(); });
    paint();

    /* the table under the map */
    const tb = document.querySelector("#eu-table tbody");
    if (tb) {
      const v = x => x === null ? "not shown" : fmtN(Math.round(x));
      Object.keys(C).map(row).sort((a, b) => (b.gwh || 0) - (a.gwh || 0) || (b.rep || 0) - (a.rep || 0) || a.name.localeCompare(b.name)).forEach(r => {
        const hub = Object.keys(D.hubs).find(h => D.hubs[h] === r.k);
        const tr = document.createElement("tr");
        tr.innerHTML = `<td${hub ? ' class="hub"' : ""}>${r.name}${hub ? ` · ${E.cities[hub].n}` : ""}</td>` +
          (r.np ? `<td>–</td><td colspan="3">not published</td>`
            : r.rep === 0 ? `<td>–</td><td>0</td><td>–</td><td>–</td>`
            : `<td>${r.yr}</td><td>${fmtN(r.rep)}</td><td>${v(r.gwh)}</td><td>${v(r.mw)}</td>`);
        tb.appendChild(tr);
      });
      const tr = document.createElement("tr");
      tr.innerHTML = `<td><b>Total</b></td><td>mixed</td><td><b>${fmtN(D.eu.rep)}</b></td><td><b>${fmtN(D.eu.gwh)}</b></td><td><b>${fmtN(Math.round(D.eu.mw))}</b></td>`;
      tb.appendChild(tr);
    }
  })();

  /* ============================================================
     02 · EIGHT COUNTRIES — a strip of bubbles: area in proportion to the
     electricity data centres use, darker where their share of the
     country's power is higher; an empty dashed circle where no figure
     is published. Each bubble links to its country's card.
     ============================================================ */
  (function bubbleStrip() {
    const host = document.getElementById("bstrip");
    if (!host || !D.eight) return;
    /* biggest user first; countries with no official figure go last, in
       the order the data lists them (Array.sort is stable) */
    const eight = D.eight.slice().sort((a, b) => (b.twh || 0) - (a.twh || 0));
    const MAX = Math.max(...eight.filter(c => c.twh).map(c => c.twh));
    const tone = sh => sh === null || sh === undefined ? ["#CDBF9C", "#201B12"]
      : sh >= 15 ? ["#33503D", CREAM] : sh >= 4 ? ["#5C8868", CREAM] : ["#A9C49A", "#201B12"];
    /* the cards below follow the same order */
    const grid = document.querySelector(".grid8");
    if (grid) eight.forEach(c => { const el = document.getElementById("c-" + c.key); if (el) grid.appendChild(el); });
    eight.forEach(c => {
      const a = document.createElement("a");
      a.className = "bs" + (c.twh ? "" : " none");
      a.href = "#c-" + c.key;
      const k = c.twh ? Math.sqrt(c.twh / MAX) : 0.62;
      const [bg, ink] = tone(c.share);
      a.innerHTML =
        `<span class="bs-b" style="--k:${k.toFixed(3)};${c.twh ? `background:${bg};color:${ink}` : ""}">` +
          (c.twh ? `<span class="bs-v">${c.twh}</span>` : `<span class="bs-v na">?</span>`) + `</span>` +
        `<span class="bs-n">${c.name}</span>` +
        `<span class="bs-s">${c.twh ? (c.share !== null ? `<b>${c.shareTxt}</b> of its power` : c.shareTxt) : "no official figure"}</span>`;
      a.title = c.twh ? `${c.name}: ${c.twh} TWh (${c.year})${c.share !== null ? ", " + c.shareTxt + " of its electricity" : ""}` : `${c.name}: no official figure`;
      host.appendChild(a);
    });
  })();

  /* ============================================================
     03 · THE WORLD — the IEA's 2025 estimates by region, on a map and
     as a treemap that adds up to the world total; rings mark the
     countries whose governments publish their own figure
     ============================================================ */
  (function world() {
    const Wd = D.world;
    const mapHost = document.getElementById("world-map"), tmHost = document.getElementById("treemap");
    if (!Wd || !mapHost || !tmHost || !G) return;
    const W = G.world;
    const byKey = {}, regionOf = {}, offByCode = {};
    Wd.regions.forEach(r => { byKey[r.key] = r; r.members.forEach(m => { regionOf[m] = r; }); });
    Wd.official.forEach(o => { offByCode[o.code] = o; });
    const fmtT = v => (v >= 10 ? Math.round(v) : v.toFixed(1).replace(/\.0$/, "")) + " TWh";
    const pct = v => { const x = 100 * v / Wd.total; return x < 1 ? "under 1%" : Math.round(x) + "%"; };

    /* projection, the same Equal Earth maths as tools/geo.py */
    const [x0, y0, sc] = W.t;
    function project(lon, lat) {
      const A1 = 1.340264, A2 = -0.081106, A3 = 0.000893, A4 = 0.003796, M = Math.sqrt(3) / 2, RR = 6371;
      const l = lon * Math.PI / 180, p = lat * Math.PI / 180;
      const t = Math.asin(M * Math.sin(p)), t2 = t * t, t6 = t2 * t2 * t2;
      const x = l * Math.cos(t) / (M * (A1 + 3 * A2 * t2 + t6 * (7 * A3 + 9 * A4 * t2)));
      const y = t * (A1 + A2 * t2 + t6 * (A3 + A4 * t2));
      return [(x * RR - x0) * sc, (-y * RR - y0) * sc];
    }

    const svg = el("svg", { viewBox: `0 0 ${W.w} ${W.h}`, role: "img",
      "aria-label": `World map: data-centre electricity in ${Wd.year} by region, IEA estimates, with rings on the countries that publish their own figure` }, mapHost);
    svg.classList.add("world-map");
    const gC = el("g", {}, svg), gR = el("g", {}, svg), gL = el("g", {}, svg);
    const paths = [];
    for (const k in W.c) {
      const r = regionOf[k];
      const p = el("path", { d: W.c[k].d, fill: r ? r.color : "#D8CDB2" }, gC);
      p.classList.add("cn");
      if (r) { p.classList.add("data"); p.dataset.r = r.key; p.dataset.c = k; }
      paths.push(p);
    }
    /* rings: the countries whose own government publishes a figure */
    const rings = Wd.official.map(o => {
      const [x, y] = project(o.at[0], o.at[1]);
      const ci = el("circle", { cx: x, cy: y }, gR);
      ci.classList.add("ring");
      ci.dataset.c = o.code;
      ci.dataset.r = (regionOf[o.code] || {}).key || "";
      /* ink on light regions, cream on dark ones (China, Europe, America), so the ring always shows */
      if (regionOf[o.code] && !regionOf[o.code].light) ci.style.stroke = CREAM;
      return { o, x, y, ci };
    });
    const labs = Wd.regions.map(r => {
      const [x, y] = project(r.at[0], r.at[1]);
      const ink = r.light ? "#201B12" : CREAM;
      const t1 = el("text", { x, y, "text-anchor": "middle", fill: ink }, gL); t1.classList.add("rg-lab");
      t1.textContent = r.short || r.name;
      const t2 = el("text", { x, y, "text-anchor": "middle", fill: ink }, gL); t2.classList.add("rg-val");
      t2.textContent = fmtT(r.twh);
      t1.style.stroke = t2.style.stroke = r.color;
      t1.style.fill = t2.style.fill = ink;   /* as styles, so the stylesheet's label colours don't win */
      return { r, x, y, t1, t2, major: r.twh >= 60 };
    });
    readable(svg, W.w, (k, w) => {
      const rMax = (w < 520 ? 16 : 21) * k;
      const offMax = Math.max(...Wd.official.map(o => o.twh));
      rings.forEach(g => { g.ci.setAttribute("r", rMax * Math.sqrt(g.o.twh / offMax)); g.ci.setAttribute("stroke-width", 1.6 * k); });
      labs.forEach(o => {
        o.t1.setAttribute("font-size", 12.5 * k); o.t1.setAttribute("stroke-width", 3.5 * k);
        o.t2.setAttribute("font-size", 11.5 * k); o.t2.setAttribute("stroke-width", 3.5 * k);
        o.t1.setAttribute("y", o.y); o.t2.setAttribute("y", o.y + 13.5 * k);
        o.t1.style.display = o.t2.style.display = (w < 640 && !o.major) ? "none" : "";
      });
    });

    const html = (rk, code) => {
      const r = byKey[rk];
      let h = `<b>${r.name}</b>` +
        `<div class="trow"><span>data centres used, ${Wd.year}</span><span class="v">${fmtT(r.twh)}</span></div>` +
        `<div class="trow"><span>share of the world</span><span class="v">${pct(r.twh)}</span></div>` +
        `<div class="tnote">${r.derived ? "Our subtraction from the IEA's figures." : "IEA estimate."}${r.note ? " " + r.note : ""}</div>`;
      const o = code && offByCode[code];
      if (o) h += `<div class="tlink">${o.name}'s own figure: <b>${fmtT(o.twh)}</b> (${o.year}${o.share ? ", " + o.share + " of its electricity" : ""}), ${o.src}</div>`;
      return h;
    };
    const tip = makeTip(mapHost);
    function highlight(rk) {
      paths.forEach(p => p.classList.toggle("dim", !!rk && p.dataset.r !== rk));
      tmHost.querySelectorAll(".tm").forEach(t => { t.style.opacity = !rk || t.dataset.r === rk ? 1 : 0.35; });
    }
    const fig = mapHost.closest("figure");
    pointTip(svg, ev => {
      tmTip.hide();
      const p = ev.target.closest("[data-r]");
      if (!p || !p.dataset.r) { tip.hide(); highlight(null); return; }
      const bb = mapHost.getBoundingClientRect();
      tip.show(html(p.dataset.r, p.dataset.c), ev.clientX - bb.left, ev.clientY - bb.top);
      highlight(p.dataset.r);
    }, () => { tip.hide(); highlight(null); }, fig);

    /* squarified treemap: areas first, then the regions inside each */
    function squarify(items, x, y, w, h) {
      const out = [];
      const tot = items.reduce((a, b) => a + b.v, 0);
      const scale = (w * h) / tot;
      let rest = items.map(d => ({ d, a: d.v * scale }));
      while (rest.length) {
        const side = Math.min(w, h);
        let rowI = [rest[0]], best = worst(rowI, side);
        let i = 1;
        while (i < rest.length) {
          const tryRow = rowI.concat([rest[i]]), wv = worst(tryRow, side);
          if (wv > best) break;
          rowI = tryRow; best = wv; i++;
        }
        const sum = rowI.reduce((a, b) => a + b.a, 0);
        if (w >= h) {
          const cw = sum / h; let cy = y;
          rowI.forEach(o => { const ch = o.a / cw; out.push({ d: o.d, x, y: cy, w: cw, h: ch }); cy += ch; });
          x += cw; w -= cw;
        } else {
          const ch = sum / w; let cx = x;
          rowI.forEach(o => { const cw = o.a / ch; out.push({ d: o.d, x: cx, y, w: cw, h: ch }); cx += cw; });
          y += ch; h -= ch;
        }
        rest = rest.slice(rowI.length);
      }
      return out;
      function worst(r, side) {
        const s = r.reduce((a, b) => a + b.a, 0), mx = Math.max(...r.map(o => o.a)), mn = Math.min(...r.map(o => o.a));
        return Math.max((side * side * mx) / (s * s), (s * s) / (side * side * mn));
      }
    }
    const tiles = {};
    const tmTip = makeTip(tmHost);
    Wd.regions.forEach(r => {
      const t = document.createElement("div");
      t.className = "tm" + (r.light ? " light" : "");
      t.dataset.r = r.key;
      t.style.backgroundColor = r.color;
      t.innerHTML = `<b></b><span class="v">${fmtT(r.twh)}</span><span class="s">${pct(r.twh)} of the world</span>`;
      tmHost.appendChild(t);
      tiles[r.key] = t;
    });
    pointTip(tmHost, ev => {
      tip.hide();
      const t = ev.target.closest(".tm");
      if (!t) { tmTip.hide(); highlight(null); return; }
      const bb = tmHost.getBoundingClientRect();
      tmTip.show(html(t.dataset.r), ev.clientX - bb.left, ev.clientY - bb.top);
      highlight(t.dataset.r);
    }, () => { tmTip.hide(); highlight(null); }, fig);

    function layoutTreemap() {
      const w = tmHost.clientWidth;
      if (!w) return;
      const h = w < 420 ? Math.round(w * 1.25) : Math.max(280, Math.min(400, w * 0.38));
      tmHost.style.height = h + "px";
      const groups = Wd.areas.map(a => ({ a, v: Wd.regions.filter(r => r.area === a.key).reduce((s, r) => s + r.twh, 0) }))
        .filter(g => g.v > 0).sort((p, q) => q.v - p.v);
      squarify(groups, 0, 0, w, h).forEach(g => {
        const kids = Wd.regions.filter(r => r.area === g.d.a.key).map(r => ({ r, v: r.twh })).sort((p, q) => q.v - p.v);
        squarify(kids, g.x, g.y, g.w, g.h).forEach(k => {
          const t = tiles[k.d.r.key];
          t.style.left = k.x + "px"; t.style.top = k.y + "px";
          t.style.width = k.w + "px"; t.style.height = k.h + "px";
          t.classList.toggle("small", k.w < 120 || k.h < 74);
          t.classList.toggle("tiny", k.w < 46 || k.h < 36);
          /* a short name only where the full one does not fit */
          const b = t.querySelector("b"), r = k.d.r;
          b.textContent = r.short || r.name;
          if (b.scrollWidth > t.clientWidth - 16) b.textContent = r.abbr || b.textContent;
        });
      });
    }
    if ("ResizeObserver" in window) new ResizeObserver(layoutTreemap).observe(tmHost);
    else window.addEventListener("resize", layoutTreemap);
    layoutTreemap();

    const tot = document.getElementById("tm-total");
    if (tot) tot.innerHTML = `World: <b>${fmtT(Wd.total)}</b> in ${Wd.year}. The slivers are the Middle East (${fmtT(byKey.me.twh)}), Africa (${fmtT(byKey.af.twh)}) and Latin America (${fmtT(byKey.la.twh)}).`;
    const leg = document.getElementById("world-legend");
    if (leg) leg.innerHTML = (
      `<span class="li"><span class="swatch" style="background:#C53A19"></span>Americas</span>` +
      `<span class="li"><span class="swatch" style="background:#33503D"></span>Europe</span>` +
      `<span class="li"><span class="swatch" style="background:#8C4A2F"></span>Middle East and Africa</span>` +
      `<span class="li"><span class="swatch" style="background:#302B72"></span>Asia-Pacific</span>` +
      `<span class="li"><span class="swatch" style="background:#B9AA89"></span>Russia and Central Asia, not assigned</span>` +
      `<span class="li"><span class="swatch ring"></span>country that publishes its own figure</span>`);

    const tb = document.querySelector("#world-table tbody");
    if (tb) {
      Wd.regions.slice().sort((a, b) => b.twh - a.twh).forEach(r => {
        const offs = Wd.official.filter(o => regionOf[o.code] === r).map(o => `${o.name} ${fmtT(o.twh)} (${o.year})`).join("; ");
        const tr = document.createElement("tr");
        tr.innerHTML = `<td>${r.name}${r.derived ? " *" : ""}</td><td>${fmtT(r.twh).replace(" TWh", "")}</td><td>${pct(r.twh)}</td><td>${offs || "–"}</td>`;
        tb.appendChild(tr);
      });
      const tr = document.createElement("tr");
      tr.innerHTML = `<td><b>World</b></td><td><b>${Wd.total}</b></td><td>100%</td><td>* our subtraction from the IEA's figures</td>`;
      tb.appendChild(tr);
    }
  })();
})();

/* ---------- Methodology: collapsed by default, opens on demand ---------- */
(function () {
  const btn = document.getElementById("src-toggle");
  const body = document.getElementById("src-body");
  if (!btn || !body) return;
  document.documentElement.classList.add("js-src");
  const label = btn.querySelector(".lbl");
  function set(open) {
    body.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
    label.textContent = open ? "Show less" : "Read more";
  }
  set(false);
  btn.addEventListener("click", () => {
    const open = body.hidden;
    set(open);
    if (!open) document.getElementById("sources").scrollIntoView({ block: "start" });
  });
  // any link to the methodology opens it
  document.querySelectorAll('a[href="#sources"]').forEach(a => a.addEventListener("click", () => set(true)));
  if (location.hash === "#sources") set(true);
  window.addEventListener("hashchange", () => { if (location.hash === "#sources") set(true); });
})();

/* ---------- Embedded in an iframe (e.g. a WordPress page): report height and scroll targets to the host page ---------- */
(function () {
  if (window.self === window.top) return;
  const root = document.documentElement;
  root.classList.add("is-embedded");
  const post = msg => window.parent.postMessage(Object.assign({ source: "cormoran-dossier" }, msg), "*");
  // outside links open in a new tab instead of inside the frame
  document.querySelectorAll('a[href^="http"]').forEach(a => { a.target = "_blank"; a.rel = "noopener"; });
  // the frame is as tall as the page, so the host page does the scrolling
  let last = 0;
  const report = () => {
    const h = Math.ceil(document.body.getBoundingClientRect().height);
    if (h !== last) { last = h; post({ type: "height", height: h }); }
  };
  new ResizeObserver(report).observe(document.body);
  window.addEventListener("load", report);
  document.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    const el = a && document.getElementById(a.getAttribute("href").slice(1));
    if (!el) return;
    e.preventDefault();
    post({ type: "scroll", top: el.getBoundingClientRect().top + window.scrollY });
  });
})();
