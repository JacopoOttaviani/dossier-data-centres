/* The Cormoran — Dossier Nº 3 · v1/v2 comparison switch
   Shown only when the page is opened with ?confronto, so ordinary readers
   never see it. v1 (in v1/) is the page as published on 14 December 2026;
   v2 (the main page) has the 2025 data. Switching keeps the reader at the
   same place: the section in view and how far into it they had scrolled. */
(function () {
  const me = document.currentScript;
  if (!me || !new URLSearchParams(location.search).has("confronto")) return;
  const ver = me.dataset.version, other = me.dataset.other;
  const KEY = "dc-confronto-pos";

  const css = document.createElement("style");
  css.textContent =
    ".vswitch{position:fixed;right:16px;bottom:16px;z-index:9999;display:flex;align-items:center;gap:6px;" +
    "padding:6px 6px 6px 12px;background:#f1ede2;border:1px solid #33503D;border-radius:999px;" +
    "box-shadow:0 2px 10px rgba(32,27,18,.18);font:600 13px/1 'IBM Plex Sans',system-ui,sans-serif;color:#201B12}" +
    ".vswitch span{font-weight:400;color:#5b5446;margin-right:2px}" +
    ".vswitch a{display:inline-block;min-width:38px;padding:7px 10px;border-radius:999px;text-align:center;" +
    "text-decoration:none;color:#33503D;border:1px solid #33503D}" +
    ".vswitch a[aria-current]{background:#33503D;color:#f1ede2;cursor:default}" +
    ".vswitch a:not([aria-current]):hover{background:#dfe6d6}" +
    "@media print{.vswitch{display:none}}";
  document.head.appendChild(css);

  const box = document.createElement("nav");
  box.className = "vswitch";
  box.setAttribute("aria-label", "Compare versions");
  const titles = { v1: "As published on 14 December 2026", v2: "Updated with 2025 data" };
  box.innerHTML = '<span>Confronto</span>' + ["v1", "v2"].map(v =>
    `<a href="${v === ver ? "#" : other + "?confronto"}" title="${titles[v]}"${v === ver ? ' aria-current="page"' : ""}>${v}</a>`).join("");
  document.body.appendChild(box);

  /* remember where the reader is: the last block with an id whose top has
     scrolled past, and how far into it */
  const blocks = () => [...document.querySelectorAll("header[id], section[id], article[id], figure[id], div[id].srcrow, .cc[id]")];
  box.addEventListener("click", ev => {
    const a = ev.target.closest("a");
    if (!a) return;
    ev.preventDefault();
    if (a.hasAttribute("aria-current")) return;
    let at = null;
    blocks().forEach(b => { if (b.getBoundingClientRect().top <= 1) at = b; });
    const pos = at ? { id: at.id, off: -at.getBoundingClientRect().top } : { id: null, off: window.scrollY };
    try { sessionStorage.setItem(KEY, JSON.stringify(pos)); } catch (e) {}
    location.href = a.getAttribute("href");
  });

  /* and put them back there on arrival, once the charts have drawn */
  let pos = null;
  try { pos = JSON.parse(sessionStorage.getItem(KEY) || "null"); sessionStorage.removeItem(KEY); } catch (e) {}
  if (!pos) return;
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  const go = () => {
    const el = pos.id && document.getElementById(pos.id);
    const y = el ? el.getBoundingClientRect().top + window.scrollY + pos.off : pos.off;
    /* jump, not glide: the page's smooth scrolling would animate from the top */
    window.scrollTo({ top: Math.max(0, y), behavior: "instant" });
  };
  if (document.readyState === "complete") requestAnimationFrame(go);
  else window.addEventListener("load", () => requestAnimationFrame(go));
})();
