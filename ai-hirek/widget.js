// Tech news from all over the world: stories that many people voted up on Hacker News, found by keywords.
// A big "Tech hírek" title with the count, then calm rows: the title, a colored dot with the keyword, the site and the age. The newest story stands on a soft card marked FRISS.
// The keywords have their own page (the sliders button), each a colored badge to tap on or off. The bookmark keeps a story under "Mentett".
const BASE = "https://hn.algolia.com/api/v1/search_by_date?tags=story&hitsPerPage=12&attributesToRetrieve=title,url,points,created_at_i&attributesToHighlight=none&numericFilters=points%3E", TALK = "https://news.ycombinator.com/item?id=";
// Keywords: the search word, the badge's words, its color, how many votes a story needs, and whether it starts on.
const KEYS = [
  { k: "AI", c: "#FFD15C", min: 100, on: true }, { k: "LLM", c: "#5EC8FF", min: 60, on: true }, { k: "OpenAI", c: "#6EE7A8", min: 60, on: true },
  { k: "Claude", c: "#FF9E6B", min: 40, on: true }, { k: "Gemini", c: "#C3B5FF", min: 40, on: true }, { k: "Rust", c: "#FF8FA3", min: 60, on: true },
  { k: "TypeScript", short: "TS", c: "#7AA2FF", min: 40, on: true }, { k: "React", c: "#61F0F0", min: 40, on: true }, { k: "Python", c: "#B8E986", min: 60, on: true },
  { k: "3D printing", label: "3D nyomtatás", short: "3D", c: "#F0B8FF", min: 20, on: true },
  { k: "Software engineering", label: "Software eng.", short: "SWE", c: "#E8E8E8", min: 40, on: true }, { k: "Programming", short: "Prog", c: "#FFC9A8", min: 100, on: true },
  { k: "Open source", short: "OSS", c: "#A8F0D8", min: 100, on: true }, { k: "Next.js", c: "#C8D0E0", min: 30, on: true }, { k: "Java", c: "#F5A97F", min: 60, on: true },
  { k: "ASP.NET Core", short: "ASP.NET", c: "#B9A6FF", min: 10, on: true }, { k: "C#", c: "#8FE3B0", min: 40, on: true }, { k: "SignalR", c: "#FFB3C7", min: 5, on: true },
  { k: "Spring Boot", short: "Spring", c: "#9EE06B", min: 10, on: true }, { k: "Angular", c: "#FF7A8A", min: 30, on: true },
  // For AI developers. MCP searches for the full name, Model Context Protocol.
  { k: "OpenAI API", c: "#7EE0C3", min: 30, on: true }, { k: "Codex", c: "#D0D8FF", min: 30, on: true }, { k: "Claude Code", c: "#FFB07A", min: 30, on: true },
  { k: "Model Context Protocol", label: "MCP", short: "MCP", c: "#FFE08A", min: 20, on: true }];
const KEY = Object.fromEntries(KEYS.map(x => [x.k, x])), LOC = "hu-HU";
// Sites of the makers themselves: their stories get a yellow seal.
const OFFICIAL = ["openai.com", "anthropic.com", "deepmind.google", "blog.google", "ai.google.dev", "ai.meta.com", "mistral.ai", "huggingface.co", "github.blog", "microsoft.com", "nvidia.com", "apple.com", "arxiv.org", "rust-lang.org", "typescriptlang.org", "react.dev", "python.org", "prusa3d.com", "bambulab.com", "x.ai"];
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const BLACK = { light: "#0B0B0C", dark: "#000000" }, INK = "#FFFFFF", SOFT = "#FFFFFFD0", SUN = "#FFD15C", DARK = "#0B0B0C", HOT = "#FF8A4C", FRESH = "#8EC5FF", BLUE = "#5B9BE6";
const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: INK, lineLimit: 1, ...o });
const second = (s, font = 15, o = {}) => t(s, font, "regular", { color: SOFT, ...o });
const icon = (name, label, action, args, o = {}) => Button({ action, args }, Icon(name, { label, font: 20, color: INK, width: 32, height: 32, ...o }));
const root = { containerBackground: { linear: [BLACK, BLACK] }, tint: SUN, color: INK, lineGap: 3, padding: 4, ...FULL };
const LEFT = { textAlign: "leading", maxWidth: "infinity", frameAlign: "leading" };
const need = (n, w, s) => Math.max(1, Math.ceil(n * s * 0.6 / (w * 0.95)));
const siteOf = u => { const m = /^https:\/\/(?:www\.)?([^\/?#:]+)/.exec(u || ""); return m ? m[1] : "HN"; };
// The site's own short name for the meta line: "devblogs.microsoft.com" shows as "microsoft.com".
const shortSite = site => { const p = site.split("."); return p.length > 2 && !/^(co|com|org|ac|gov)$/.test(p[p.length - 2]) ? p.slice(-2).join(".") : site; };
const official = site => OFFICIAL.some(d => site === d || site.endsWith("." + d));
const ago = (at, now) => { const m = Math.max(0, Math.round((now - at) / 60000)); return m < 60 ? m + " perce" : m < 1440 ? Math.round(m / 60) + " órája" : Math.round(m / 1440) + " napja"; };
// The total under the big title: how many stories the keywords that are on give, and how many came in all.
const total = (s, shownN) => shownN < s.news.length ? shownN + " hír a kulcsszavakra · " + s.news.length + " összesen" : s.news.length + " hír összesen";
const urlOf = x => BASE + x.min + "&query=" + encodeURIComponent(x.k);
const isOn = (s, k) => s.on[k] ?? KEY[k]?.on ?? false;

widget = {
  layout: 2,
  initialState: { news: [], on: {}, saved: [], view: "news" }, refreshMinutes: 30,
  async load(ctx) {
    const lists = await Promise.all(KEYS.map(async x => { const r = await fetch(urlOf(x));
      if (!r.ok) throw new Error("HTTP " + r.status + " for news search " + x.k + ": " + (await r.text()).slice(0, 200));
      const d = await r.json(); if (!d || !Array.isArray(d.hits)) throw new Error("search gave another shape"); return d.hits.map(h => ({ h, k: x.k })); }));
    const by = new Map();
    for (const { h, k } of lists.flat()) { if (!h || !h.title || !h.objectID) continue; const id = String(h.objectID), had = by.get(id);
      if (had) { if (!had.kws.includes(k)) had.kws.push(k); continue; }
      by.set(id, { id, title: String(h.title), points: h.points || 0, at: (h.created_at_i || 0) * 1000, url: /^https:\/\/[^\/?#\s]+\/?[^\s]*$/.test(h.url || "") ? h.url : TALK + id, site: siteOf(h.url), kws: [k] }); }
    ctx.state.news = [...by.values()].sort((a, b) => b.at - a.at).slice(0, 24);
  },
  leftOut: { small: ["refresh", "toggle", "save", "view"] },
  actions: {
    async refresh(ctx) { await widget.load(ctx); },
    toggle(ctx, args) { const k = args?.k; if (KEY[k]) ctx.state.on[k] = !isOn(ctx.state, k); },
    save(ctx, args) { const s = ctx.state, i = s.saved.findIndex(x => x.id === args?.id);
      if (i >= 0) s.saved.splice(i, 1); else { const n = s.news.find(x => x.id === args?.id); if (n) s.saved.unshift({ ...n }); s.saved = s.saved.slice(0, 14); } },
    view(ctx, args) { if (["news", "saved", "keys"].includes(args?.to)) ctx.state.view = args.to; },
  },
  extraWide: ctx => widget.render(ctx),
  render(ctx) {
    const W = ctx.width, H = ctx.height, f = ctx.family, s = ctx.state, wide = f === "extraWide", w = W - 40;
    const view = s.view || "news", isSaved = id => s.saved.some(x => x.id === id);
    const shown = s.news.filter(n => n.kws.some(k => isOn(s, k))), onCount = KEYS.filter(x => isOn(s, x.k)).length;
    const base = { ...root, spacing: 0, align: "leading" }, headed = { ...base, padding: { horizontal: 4, bottom: 4 } };
    const kwOf = n => n.kws.find(k => isOn(s, k)) || n.kws[0];
    // The newest story gets the FRISS card while it is under 6 hours old.
    const freshId = shown[0] && ctx.now - shown[0].at < 6 * 3600000 ? shown[0].id : null;
    const dot = k => Circle({ fill: KEY[k]?.c || SUN, width: 9, height: 9 });
    // The keyword page: the badges flow in rows. Full color is on, a colored outline is off.
    const keyW = x => Math.max(44, (x.label || x.k).length * 8 + 26);
    const keyBtn = x => Button({ action: "toggle", args: { k: x.k } }, isOn(s, x.k)
      ? t(x.label || x.k, 13, "bold", { color: DARK, height: 32, width: keyW(x), textAlign: "center", background: x.c, cornerRadius: 8, label: (x.label || x.k) + ", be" })
      : t(x.label || x.k, 13, "semibold", { color: x.c, height: 32, width: keyW(x), textAlign: "center", border: { color: x.c, width: 1.5 }, cornerRadius: 8, label: (x.label || x.k) + ", ki" }));
    const done = Button({ action: "view", args: { to: "news" } }, HStack({ spacing: 4, height: 32, padding: { horizontal: 10 }, background: INK, cornerRadius: 16 }, Icon("check", { font: 15, weight: "bold", color: DARK }), t("Kész", 13, "bold", { color: DARK })));
    const flow = (cw, gap, extra, rowH = 32) => { const rows = [[]]; let x = 0;
      for (const [node, bw] of [...KEYS.map(k => [keyBtn(k), keyW(k)]), ...(extra ? [extra] : [])]) { if (x && x + gap + bw > cw) { rows.push([]); x = 0; } rows[rows.length - 1].push(node); x += (x ? gap : 0) + bw; }
      return rows.map(r => HStack({ spacing: gap, height: rowH, maxWidth: "infinity", frameAlign: "leading" }, r)); };
    const again = icon("arrow-clockwise", "Frissítés", "refresh", {});
    // The badge rows are a List in every size, so the host pages them; "Kész" stands on the title line.
    // large and up: the big title with "Kész" in the corner's place, then the count over the badges.
    const keysPage = (cw, compact) => compact
      ? List({ id: "keys", spacing: 6 }, Header({ height: 32, spacing: 8 }, t("Kulcsszavak", 17, "semibold", { minScale: 0.8, ...LEFT }), done), flow(cw, 6, null, 36))
      : VStack({ align: "leading", spacing: 0, width: cw, maxHeight: "infinity" },
          HStack({ height: titleH, maxWidth: "infinity", spacing: 4 }, t("Kulcsszavak", 28, "bold", { minScale: 0.8, ...LEFT }), wide ? HStack({ spacing: 8 }, icon("check", "Kész", "view", { to: "news" }), again) : done),
          // The count stands under the title; the List has no Header, so its page arrows sit centered under the rows.
          second(onCount + " bekapcsolva", 15, { height: 24, padding: { bottom: 4 }, ...LEFT }), List({ id: "keys", spacing: 8 }, flow(cw, 8, null, 36)));
    // The corner beside the big title: keywords, saved or news, refresh. The same 3 slots in each view.
    const corner = savedView => HStack({ spacing: 8 }, icon("sliders-horizontal", "Kulcsszavak", "view", { to: "keys" }),
      wide ? null : savedView ? icon("newspaper", "Hírek", "view", { to: "news" }) : icon("bookmark-simple", "Mentett hírek", "view", { to: "saved" }),
      savedView && !wide ? icon("arrow-clockwise", "Frissítés", "refresh", {}, { hidden: true }) : again);
    const quiet = (name, a, b) => VStack({ align: "leading", spacing: 4, ...FULL, padding: { top: 8 } }, f === "medium" ? null : Icon(name, { font: 28, style: "duotone", color: INK, fill: SUN }), Spacer({ minLength: 0 }), t(a, 17, "semibold", { lineLimit: 2 }), second(b, 15, { lineLimit: 2 }));
    // A story: its whole title, then a dot and its keyword, the site and the age; the bookmark at the right, in the middle.
    // Titles are 15 pt when the longest fits in 2 lines, else 13 pt, so 4 stories fit in large.
    const fit = (items, cw, avail) => { const longest = Math.max(1, ...items.map(n => n.title.length)), size = need(longest, cw - 64, 15) <= 2 ? 15 : 13,
        bl = Math.min(4, need(longest, cw - 64, size)), min = Math.ceil(bl * size * 1.2) + 30, k = Math.max(1, Math.floor(avail / min));
      return { size, bl, k, rh: Math.min(Math.floor(avail / k), min + 10) }; };
    const rowsOf = (items, cw, avail) => { const { size, bl, rh } = fit(items, cw, avail);
      return items.map(n => { const on = isSaved(n.id), off = official(n.site), fresh = n.id === freshId, kw = kwOf(n);
        return VStack({ align: "leading", spacing: 0, height: rh, maxWidth: "infinity" },
          // The newest story: a blue-tinted card with a blue bar along its left edge.
          HStack({ spacing: 0, maxWidth: "infinity", maxHeight: "infinity", background: fresh ? "#5B9BE62E" : undefined, cornerRadius: fresh ? 12 : undefined },
            fresh ? Rectangle({ fill: BLUE, width: 4, maxHeight: "infinity" }) : null,
            HStack({ spacing: 8, maxWidth: "infinity", maxHeight: "infinity", padding: { leading: fresh ? 12 : 0, trailing: fresh ? 8 : 0 } },
              Link(n.url, VStack({ align: "leading", spacing: 4, maxWidth: "infinity" }, t(n.title, size, "semibold", { lineLimit: bl, lineGap: 0, ...LEFT }),
                HStack({ spacing: 6, height: 18, maxWidth: "infinity", frameAlign: "leading" },
                  dot(kw), t(KEY[kw]?.short || kw, 13, "semibold", { fixedSize: true }),
                  second("· " + shortSite(n.site) + " · " + ago(n.at, ctx.now), 13, { minScale: 0.75, ...LEFT })))),
              icon("bookmark-simple", (on ? "Mentve, " : "Mentés, ") + n.title, "save", { id: n.id }, { style: on ? "fill" : undefined, color: on ? SUN : INK }))),
          // A hairline under each story, so the stories stand apart.
          Divider({ color: "#FFFFFF24" })); }); };
    const titleH = 36, compact = f === "medium";
    const empty = savedView => savedView ? quiet("bookmarks-simple", "Nincs mentett hír", "A könyvjelzővel menthetsz")
          : quiet("sparkle", !s.news.length ? (ctx.loadError ? "Most nincs hír" : "Betöltés") : "Nincs hír ezekre", !s.news.length ? (ctx.loadError ? "Hamarosan újra" : "Egy pillanat") : onCount + " kulcsszó bekapcsolva");
    // large and up: the big title with the corner, then the count over the stories. medium: the count is the title, the corner lies over its line.
    const listBlock = (items, cw, title, count, savedView, id, withCorner) => compact
      ? ZStack({ align: "topTrailing", width: cw, maxHeight: "infinity" },
          items.length ? List({ id, spacing: 0 }, Header({ height: 32, padding: { trailing: 120 } }, t(items.length + (title === "Mentett" ? " mentett" : " hír"), 17, "semibold", { minScale: 0.7, ...LEFT })), rowsOf(items, cw, H - 72))
            : VStack({ ...FULL }, HStack({ height: 32, maxWidth: "infinity" }, t(title, 17, "semibold", LEFT)), empty(savedView)),
          corner(savedView))
      : VStack({ align: "leading", spacing: 0, width: cw, maxHeight: "infinity" },
          HStack({ height: titleH, maxWidth: "infinity", spacing: 4 }, t(title, 28, "bold", LEFT), withCorner ? corner(savedView) : null),
          second(count, 15, { height: 20, minScale: 0.8, ...LEFT }),
          // No Header: the page arrows sit centered on their own line under the stories.
          // No Header: the page arrows sit centered on their own line under the stories.
          items.length ? List({ id, spacing: 0 }, rowsOf(items, cw, H - 40 - titleH - 20 - 28))
            : empty(savedView));
    // small: 1 story a page, its whole title, as large as it fits; its keyword and an arrow open it.
    if (f === "small") { const h = H - 64;
      if (!shown.length) return VStack(base, quiet("sparkle", "Hírek", s.news.length ? "Nincs hír" : ctx.loadError ? "Hamarosan újra" : "Egy pillanat"));
      return VStack(headed, List({ id: "news", spacing: 0 }, shown.map(n => VStack({ align: "leading", spacing: 0, height: h, maxWidth: "infinity" },
        (size => t(n.title, size, "semibold", { lineLimit: 5, lineGap: 0, minScale: 0.75, ...LEFT, maxHeight: "infinity", frameAlign: "topLeading" }))(need(n.title.length, w, 17) <= 3 ? 17 : need(n.title.length, w, 15) <= 3 ? 15 : 13),
        Link(n.url, HStack({ spacing: 6, height: 32, maxWidth: "infinity", frameAlign: "leading" }, dot(kwOf(n)), t(KEY[kwOf(n)]?.short || kwOf(n), 13, "semibold", { color: "#FFFFFF99" }), Spacer({ minLength: 0 }), Icon("arrow-up-right", { font: 17, color: SOFT, label: "Megnyitás" }))))))); }
    // iPad: the news at the left; the saved stories, or the keywords, at the right.
    if (wide) { const cw = (W - 72) / 2;
      return HStack({ ...base, spacing: 32, align: "top" }, listBlock(shown, cw, "Tech hírek", total(s, shown.length), false, "news", false),
        view === "keys" ? keysPage(cw, false) : listBlock(s.saved.slice(0, 6), cw, "Mentett", s.saved.length + " mentett hír", true, "saved", true)); }
    if (view === "keys") return VStack({ ...base, padding: f === "medium" ? { horizontal: 4, top: 4 } : 4 }, keysPage(w, f === "medium"));
    const saving = view === "saved";
    return VStack({ ...base, padding: { horizontal: 4, top: 4, bottom: f === "medium" ? 4 : 0 } },
      listBlock(saving ? s.saved : shown, w, saving ? "Mentett" : "Tech hírek", saving ? s.saved.length + " mentett hír" : total(s, shown.length), saving, saving ? "saved" : "news", true));
  },
};
