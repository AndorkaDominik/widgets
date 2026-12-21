// Mit hallgass: today's pick and a list of tracks, from the free Apple Music charts (most played songs, no key).
// Edzés: the dance, electronic, house and techno songs of the charts of HU, DE, GB, NL and US. Trendi: what is played most in Hungary now.
// Each track opens its search in YouTube Music. The motif: a yellow cassette label that names the tape (the mode) and its count.
const FEED = cc => "https://rss.marketingtools.apple.com/api/v2/" + cc + "/music/most-played/100/songs.json";
const COUNTRIES = ["hu", "de", "gb", "nl", "us"];
const WORKOUT = /dance|electronic|electronica|house|techno|trance|edm|hard dance|drum|bass/i;
const MODES = { gym: { name: "Edzés", long: "Edzős zenék" }, trend: { name: "Trendi", long: "Trendi most" } };
const ytm = s => "https://music.youtube.com/search?q=" + encodeURIComponent(s.a + " " + s.t);
// A title without its "(feat. ...)": the guest goes to the artist line.
const clean = (title, artist) => { const m = String(title || "").match(/\s*[\(\[](?:feat\.?|ft\.?|with) ([^\)\]]+)[\)\]]/i);
  const tidy = s => s.replace(/\s*[\(\[](?:extended|radio|original|club)(?: mix| edit| version)?[\)\]]/i, "").replace(/\s+-\s+(?:extended|radio)(?: mix| edit)$/i, "").trim();
  return m ? { t: tidy(title.replace(m[0], "")), a: artist + ", " + m[1].trim() } : { t: tidy(String(title || "")), a: String(artist || "").trim() }; };
// The first artist of the credit, for a row that has room for 1 line.
const lead = a => String(a || "").split(/,\s| & | x | és /i)[0];
const genresOf = s => (s.genres || []).map(g => typeof g === "string" ? g : g && g.name).filter(Boolean);

// from start.js, as they are
const DAY = 86400000;
const dayAt = (year, month, day) => Date.UTC(year, month - 1, day) / DAY;
const FORMATS = new Map(), formatOf = (locale, options) => { const key = locale + JSON.stringify(options); if (!FORMATS.has(key)) FORMATS.set(key, new Intl.DateTimeFormat(locale, options)); return FORMATS.get(key); };
const dayOf = (when, zone) => {
  if (typeof when === "string" && /^\d{4}-\d{2}-\d{2}([T ][\d:.]+)?$/.test(when)) return dayAt(+when.slice(0, 4), +when.slice(5, 7), +when.slice(8, 10));
  if (typeof when === "number" && Math.abs(when) < 1e7) return when;
  const date = new Date(typeof when === "number" && when >= 1e9 && when < 4e9 ? when * 1000 : when ?? NaN), p = {};
  if (isNaN(date)) return NaN;
  for (const { type, value } of formatOf("en-US", { timeZone: zone, year: "numeric", month: "numeric", day: "numeric" }).formatToParts(date)) p[type] = +value;
  return dayAt(p.year, p.month, p.day);
};
const midnights = (now, n = 3) => Array.from({ length: n }, (_, i) => { const d = new Date(now); return { at: new Date(d.getFullYear(), d.getMonth(), d.getDate() + i + 1).getTime() + 1000, state: {} }; });
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o }), pill = (label, color, { icon, font = 15, ...o }) => HStack({ spacing: 6, clip: "capsule", ...o }, icon ? Icon(icon, { font: 17, weight: "semibold", color }) : null, t(label, font, "semibold", { color, padding: { trailing: icon ? 4 : 0 } }));
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    main: (label, action, args, o) => Button({ action, args, hidden: o?.hidden }, pill(label, ground, { height: 40, padding: { horizontal: 16 }, background: ink, ...o, hidden: undefined })),
    quiet: (label, action, args, o) => Button({ action, args, hidden: o?.hidden }, pill(label, ink, { height: 32, padding: { horizontal: 12 }, border: { color: { color: ink, opacity: 0.2 }, width: 1 }, ...o, hidden: undefined })),
    round: (icon, label, action, args, o) => Button({ action, args, hidden: o?.hidden }, Icon(icon, { label, font: 17, color: gray, width: 32, height: 32, ...o, hidden: undefined })),
    tile: (name, o = {}) => Icon(name, { font: 20, color: accent, width: 36, height: 36, background: well, cornerRadius: 12, ...o }),
    hero: (label, value, font = 34, o = {}) => VStack({ align: "leading", spacing: 2 }, t(label, 15, "regular", { color: gray }), t(value, font, "bold", { contentTransition: "numericText", accentable: true, ...o })),
    pair: (title, line, font = 15, o = {}) => VStack({ align: "leading", spacing: font > 13 ? 6 : 4, maxWidth: "infinity", frameAlign: "leading" }, t(title, font, "semibold", o), line ? t(line, font, "regular", { color: gray, ...o }) : null),
    chip: (value, font = 15, o = {}) => t(value, font, "bold", { color: ground, background: accent, cornerRadius: 10, height: 36, padding: { horizontal: 8 }, ...o }),
    box: (o, ...kids) => VStack({ align: "leading", spacing: 6, padding: 12, background: well, cornerRadius: 16, ...o }, kids),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, ...FULL } }; };
// The black design of the other widgets: black ground, white ink, a yellow accent.
const BLACK = { light: "#0B0B0C", dark: "#000000" }, SUN = "#FFD15C", DARK = "#0B0B0C";
const { ink, well, t, second, round, root } = system({ ground: BLACK, well: "#2C2C2F", ink: "#FFFFFF", gray: "#FFFFFFB3", accent: SUN, muted: "#FFFFFF8C" });
const LEFT = { textAlign: "leading", maxWidth: "infinity", frameAlign: "leading" };
// How many lines a text of n letters needs in w at size s (a semibold letter is about 0.55 of its size), and how many fit in h.
const need = (n, w, s) => Math.ceil(n * s * 0.55 / (w * 0.9)), room = (h, s) => Math.floor((h + 3) / (s * 1.2 + 3));
const fit = (n, w, h, sizes) => sizes.find(s => need(n, w, s) <= room(h, s)) || sizes[sizes.length - 1];

widget = {
  layout: 2,
  initialState: { mode: "gym", gym: [], trend: [] },
  refreshMinutes: 180,
  timeline(ctx) { return midnights(ctx.now); },
  // The 5 charts at once. Edzés: their dance and electronic songs, each once, by their best place. Trendi: the top 30 of Hungary.
  async load(ctx) {
    const feeds = await Promise.all(COUNTRIES.map(async cc => { const r = await fetch(FEED(cc));
      if (!r.ok) throw new Error("HTTP " + r.status + " for Apple Music chart " + cc + ": " + (await r.text()).slice(0, 200));
      const j = await r.json(); return (j && j.feed && j.feed.results) || []; }));
    const songs = (list, cc) => list.filter(s => s && s.name && s.artistName).map((s, i) => ({ ...clean(s.name, s.artistName), r: i + 1, c: cc, g: genresOf(s) }));
    const seen = new Map();
    feeds.forEach((list, k) => songs(list, COUNTRIES[k]).filter(s => s.g.some(g => WORKOUT.test(g))).forEach(s => { const key = (s.a + "|" + s.t).toLowerCase(); const was = seen.get(key); if (!was || s.r < was.r) seen.set(key, s); }));
    const gym = [...seen.values()].sort((a, b) => a.r - b.r).slice(0, 30).map(({ t, a, r, c }) => ({ t, a, r, c }));
    const trend = songs(feeds[0], "hu").slice(0, 30).map(({ t, a, r }) => ({ t, a, r, c: "hu" }));
    if (!gym.length && !trend.length) throw new Error("Apple Music charts gave no songs");
    ctx.state.gym = gym; ctx.state.trend = trend;
  },
  actions: {
    mode(ctx, args) { ctx.state.mode = MODES[args?.to] ? args.to : ctx.state.mode === "gym" ? "trend" : "gym"; },
    async refresh(ctx) { await widget.load(ctx); },
  },
  leftOut: { small: ["refresh"] },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => { const p = pickOf(ctx); return VStack({ spacing: 0 }, Icon("music-notes", { font: 20, label: "Mai szám" }), Text(p ? MODES[ctx.state.mode].name : "Zene", { font: 13, weight: "semibold", lineLimit: 1, minScale: 0.6 })); },
    rectangular: ctx => { const p = pickOf(ctx); return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" },
      Text("Mai szám · " + MODES[ctx.state.mode].name, { font: 15, weight: "semibold", lineLimit: 1, minScale: 0.6 }),
      Text(p ? p.t : "Hamarosan", { font: 15, lineLimit: 1, minScale: 0.6 }), p ? Text(p.a, { font: 15, color: "secondary", lineLimit: 1, minScale: 0.6 }) : null); },
    inline: ctx => { const p = pickOf(ctx); return Text(p ? "♪ " + p.t : "Mai szám", { lineLimit: 1, minScale: 0.6 }); },
  },
  render(ctx) {
    const f = ctx.family, s = ctx.state, mode = MODES[s.mode] ? s.mode : "gym", M = MODES[mode], list = s[mode] || [], pick = pickOf(ctx);
    const H = ctx.height, w = ctx.width - 40, small = f === "small", medium = f === "medium", xl = f === "extraLarge", wide = f === "extraWide";
    const base = { ...root, spacing: 0, align: "leading" }, headed = { ...base, padding: { horizontal: 4, bottom: 4 } };
    // The cassette label: the tape's name and its count on a flat yellow strip, the motif of each family.
    const label = (txt, font = 15) => t(txt, font, "semibold", { color: DARK, fixedSize: true, height: 28, padding: { horizontal: 8 }, background: SUN, cornerRadius: 8 });
    const swap = round("swap", "Váltás erre: " + MODES[mode === "gym" ? "trend" : "gym"].name, "mode", {}, { color: ink });
    const again = round("arrow-clockwise", "Frissítés", "refresh", {}, { frameAlign: "trailing" });
    if (!list.length) return VStack({ ...base, spacing: 6 }, small ? Icon("cassette-tape", { font: 28, style: "duotone", color: ink, fill: SUN }) : HStack({ spacing: 8, height: 32, ...LEFT }, label(M.name), Spacer({ minLength: 0 }), swap),
      Spacer({ minLength: 0 }), t(ctx.loadError ? "Most nincs lista" : "A lista úton van", small ? 15 : 20, "semibold", { lineLimit: 2, ...LEFT }),
      second(ctx.loadError ? "Újra próbálja" : "Egy pillanat", 13));
    // Play: the main button, filled with the ink. With font 0 only its icon (small).
    const play = (x, h = 36, o = {}, font = 15) => Link(ytm(x), HStack({ spacing: 6, height: h, padding: { horizontal: 12 }, background: ink, cornerRadius: 12, ...o }, Icon("play", { font: 17, style: "fill", color: DARK, label: font ? undefined : "Lejátszás YouTube Musicban" }), font ? t("Hallgasd", font, "semibold", { color: DARK, minScale: 0.8, padding: { trailing: 4 } }) : null));
    // A row: the chart place in yellow, the title over its artist (1 size), the play mark. The whole row opens YouTube Music.
    const row = (x, h, z, lines, tw) => Link(ytm(x), HStack({ spacing: 10, height: h, maxWidth: "infinity" },
      t(x.r, z, "bold", { color: SUN, width: 28, frameAlign: "leading", monospacedDigit: true }),
      VStack({ align: "leading", spacing: z > 13 ? 6 : 4, ...LEFT }, t(x.t, z, "semibold", { lineLimit: lines, ...LEFT }), second(lead(x.a), z, LEFT)),
      Icon("play", { font: 17, color: { color: ink, opacity: 0.7 }, label: "Lejátszás: " + x.t })));
    const longest = Math.max(...list.map(x => x.t.length)), tw = w - 28 - 10 - 17 - 10;
    // small: 1 track a page, the place of the pick of the day first; its title, artist and Play.
    // small: the title on up to 3 lines at 13 (no room for the artist), then Play and the switch.
    if (small) { const h = H - 68, order = [pick, ...list.filter(x => x !== pick)];
      return VStack(headed, List({ id: mode, spacing: 0 }, Header({ height: 32 }, second(M.name, 13, { minScale: 0.8, ...LEFT })),
        order.map(x => VStack({ align: "leading", spacing: 4, height: h, maxWidth: "infinity" }, t(x.t, 13, "semibold", { lineLimit: 3, ...LEFT }), need(x.t.length, w, 13) <= 1 ? second(lead(x.a), 13, LEFT) : null, Spacer({ minLength: 0 }),
          HStack({ spacing: 8, height: 36, maxWidth: "infinity" }, play(x, 36, { maxWidth: "infinity", padding: { horizontal: 8 } }, 0), swap))))); }
    // medium: the label with the tape's name, then 2 tracks a page (1 if a title needs 2 lines).
    if (medium) { const per = need(longest, tw, 15) > 1 ? 1 : 2, h = (H - 68) / per;
      // The yellow label is the switch: a tap on the tape's name turns to the other tape.
      return ZStack({ ...headed, align: "topTrailing" }, List({ id: mode, spacing: 0 }, Header({ height: 32, padding: { trailing: 40 } },
        HStack(LEFT, Button({ action: "mode" }, t(M.name + " ⇄", 15, "semibold", { color: DARK, width: 96, textAlign: "center", height: 32, padding: { horizontal: 10 }, background: SUN, cornerRadius: 8, label: "Váltás erre: " + MODES[mode === "gym" ? "trend" : "gym"].name })))),
        list.map(x => row(x, h, 13, per > 1 ? 1 : 2, tw))), again); }
    // The tall families: today's pick on top (its title, artist, Play and the 2 tapes), then the list.
    // The 2 tapes, each in a slot of its own width, so that neither moves at a tap.
    const both = HStack({ spacing: 8, height: 36 }, [["gym", 76], ["trend", 84]].map(([k, width]) => Button({ action: "mode", args: { to: k } },
      t(MODES[k].name, 15, k === mode ? "bold" : "semibold", { height: 36, width, textAlign: "center", color: k === mode ? DARK : ink, background: k === mode ? SUN : well, cornerRadius: 12, ...(k === mode ? { label: "kiválasztva" } : {}) }))));
    const col = wide ? (w - 32) / 2 : w, pz = xl || wide ? (need(pick.t.length, col, 28) <= 2 ? 28 : 20) : 20, plines = xl || wide ? 2 : 1;
    const top = VStack({ align: "leading", spacing: 6, maxWidth: "infinity" }, second("Mai szám · " + M.long, 15),
      t(pick.t, pz, "bold", { lineLimit: plines, minScale: plines === 1 ? 0.7 : undefined, ...LEFT, frameAlign: "topLeading", accentable: true }), second(pick.a, 15, { minScale: 0.7, ...LEFT }),
      HStack({ spacing: 8, padding: { top: 6 }, ...LEFT }, play(pick, 36), Spacer({ minLength: 0 }), both));
    // The rows fill the room under the pick: 15 over 15 in extraLarge and on iPad, 13 over 13 in large, whole rows, the rest on pages.
    const topH = 18 + 6 + Math.ceil(plines * (pz * 1.2) + (plines - 1) * 3) + 6 + 18 + 6 + 42, z = xl || wide ? 15 : 13;
    const rest = list.filter(x => x !== pick), lines = need(Math.max(...rest.map(x => x.t.length), 1), wide ? col - 65 : tw, z) > 1 ? 2 : 1;
    const area = (H - 40) - (wide ? 0 : topH + 16) - 32, pitch = lines > 1 ? (z > 13 ? 76 : 66) : (z > 13 ? 56 : 48), n = Math.max(1, Math.floor(area / pitch)), rh = Math.floor(area / n);
    const table = id => ZStack({ align: "topTrailing", ...FULL }, List({ id, spacing: 0 }, Header({ height: 32, padding: { trailing: 40 } }, HStack(LEFT, label(list.length + " szám"))), rest.map(x => row(x, rh, z, lines, tw))), again);
    if (wide) return VStack({ ...base, padding: 4 }, HStack({ spacing: 32, align: "top", ...FULL }, VStack({ align: "leading", spacing: 0, width: col, maxHeight: "infinity" }, top, Spacer({ minLength: 0 })), VStack({ width: col, maxHeight: "infinity" }, table(mode))));
    return VStack({ ...base, padding: 4 }, top, VStack({ height: 16 }), table(mode));
  },
};
// The pick of the day: 1 track of the tape, a new one each day.
function pickOf(ctx) { const s = ctx.state, list = s[MODES[s.mode] ? s.mode : "gym"] || []; if (!list.length) return null; const d = dayOf(ctx.now, ctx.timeZone); return list[((d * 7) % list.length + list.length) % list.length]; }
