const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const draw = (d, w, h, paint) => Path({ d, width: w, height: h, ...paint });
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o });
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    round: (icon, label, action, args, o = {}) => Button({ action, args }, Icon(icon, { label, font: 17, color: gray, width: 32, height: 32, ...o })),
    root: { containerBackground: { linear: [ground, ground] }, tint: accent, color: ink, lineGap: 3, padding: 4, ...FULL } }; };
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
const sayDay = (day, locale, options = { weekday: "short", month: "short", day: "numeric" }) => formatOf(locale, { ...options, timeZone: "UTC" }).format(new Date(day * DAY));
const line = (color, lineWidth = 2) => ({ stroke: color, lineWidth, lineCap: "round" });
const onGrid = s => s.match(/[A-Z][^A-Z]*/g).map(c => [c[0], ...(c.slice(1).match(/[\d.]+/g) || []).map((v, i) => (c[0] === "A" && i > 2 ? +v : v / 20))]);
const SKY_GLYPHS = { low: "M5 17.4C3.3 17.4 2 16.1 2 14.4C2 12.9 3.1 11.6 4.6 11.4C5.3 9.6 7 8.4 9 8.4C11.4 8.4 13.3 10.1 13.7 12.4C14.9 12.7 15.8 13.7 15.8 14.9C15.8 16.3 14.7 17.4 13.3 17.4Z", mid: "M5.6 15.6C3.7 15.6 2.2 14.1 2.2 12.2C2.2 10.5 3.5 9 5.2 8.8C6 6.4 7.9 4.6 10.2 4.6C12.9 4.6 15.1 6.8 15.5 9.6C16.9 9.9 17.8 11.2 17.8 12.6C17.8 14.3 16.6 15.6 15 15.6Z", high: "M5.6 12.4C3.7 12.4 2.2 10.9 2.2 9C2.2 7.3 3.5 5.8 5.2 5.6C6 3.6 7.9 2.2 10.2 2.2C12.9 2.2 15.1 4.2 15.5 6.8C16.9 7.1 17.8 8.2 17.8 9.6C17.8 11.2 16.6 12.4 15 12.4Z",
  sun: "M9.4 6.8C9.9 5.2 11.4 4.2 13 4.2C15.1 4.2 16.8 5.9 16.8 8C16.8 9.1 16.3 10.1 15.6 10.8C15.3 10.7 15.1 10.6 14.9 10.6C14 8.4 11.9 6.9 9.4 6.8Z", rays: "M13 1L13 2.2M17.9 3.1L17.1 3.9M20 8L18.8 8M8.1 3.1L8.9 3.9", moon: "M10.4 6.9C10.5 4.6 11.9 2.7 13.9 2C13.5 4.9 15.6 7.6 18.6 7.7C18.1 9.3 16.9 10.5 15.4 11C15.2 10.9 15.1 10.8 14.9 10.7C14.1 8.7 12.4 7.3 10.4 6.9Z",
  rain: "M6.4 14.6L5.4 17.8M10.4 14.6L9.4 17.8M14.4 14.6L13.4 17.8", drizzle: "M6 14.8L5.7 15.8M10 16.6L9.7 17.6M14 14.8L13.7 15.8", snow: "M6 15.2L6 15.3M10 15.2L10 15.3M14 15.2L14 15.3M8 17.8L8 17.9M12 17.8L12 17.9", fog: "M4 14.9L14 14.9M6 17.6L16 17.6", storm: "M10.8 13.2L7.6 16.6L9.8 16.6L9 19.4L12.6 15.6L10.2 15.6Z" };
const skyGlyph = (kind, font, cloud, sun, wet = cloud, night = false) => { const s = font * 1.2, fill = (k, c) => draw(onGrid(SKY_GLYPHS[k]), s, s, { fill: c }), rule = (k, c, w = 13) => draw(onGrid(SKY_GLYPHS[k]), s, s, line(c, s / w));
  return kind === "clear" ? Icon(night ? "moon" : "sun", { style: "fill", font, color: sun, label: kind }) : ZStack({ width: s, height: s, label: kind }, kind === "partly" ? [fill("low", cloud), fill(night ? "moon" : "sun", sun), night ? null : rule("rays", sun, 16)] : kind === "cloud" ? fill("mid", cloud) : [fill("high", cloud), kind === "storm" ? fill(kind, sun) : rule(kind, kind === "rain" || kind === "drizzle" ? wet : cloud, kind === "snow" ? 11 : 13)]); };

const P = (light, dark) => ({ light, dark });
const LOOKS = { clearDay: P("#1A62C4", "#0E3566"), cloudyDay: P("#33629F", "#1C3760"), rain: P("#2C4A8C", "#18284F"), snow: P("#41659F", "#273C63"), clearNight: "#1D2870", cloudyNight: "#2B3554" };
const INK = "#FFFFFF", SOFT = "#FFFFFFD0", TRACK = "#FFFFFF2E", SUN = "#FFD15C", LOC = "hu-HU";
const wet = c => (c >= 51 && c <= 67) || (c >= 80 && c <= 82) || c >= 95, white = c => (c >= 71 && c <= 77) || c === 85 || c === 86;
const kind = (c, day) => (white(c) ? "snow" : wet(c) ? "rain" : c >= 3 ? (day ? "cloudyDay" : "cloudyNight") : day ? "clearDay" : "clearNight");
const word = c => (c === 0 ? "Derült" : c === 1 ? "Többnyire derült" : c === 2 ? "Részben felhős" : c === 3 ? "Borult" : c <= 48 ? "Köd" : c <= 57 ? "Szitálás" : c <= 67 ? "Eső" : c <= 77 ? "Havazás" : c <= 82 ? "Zápor" : c <= 86 ? "Hózápor" : "Zivatar");
const skyOf = (c, day, size = 17) => skyGlyph(c === 0 ? "clear" : c <= 2 ? "partly" : c === 3 ? "cloud" : c <= 48 ? "fog" : c <= 57 ? "drizzle" : white(c) ? "snow" : c >= 95 ? "storm" : "rain", size, INK, SUN, "#9AD8FF", !day);
// The ASCII background: a portrait (head and shoulders) cut out of a photo the person gave, as a brightness grid of 0 to 9.
// A space is outside the figure. Brighter parts take denser glyphs, drawn as strokes at 11% white. a: width / height of the cut-out.
const FIGURES = [
  { a: 0.61, cols: 64, g: "                   443|                 466553|                556888633|               57888978843|              5678776888744|           5566677754568864|   7766556677666775432456752|45799877777777666645202346733|35887768788777766635101236873|687655657888777766562011357855|787432225689887778873100246787| 55531012478898879974100135677|  55311012458988788631000134667|  544210113577888887422100134588|  685321002345677778643100034588|   89742000245677679853100235668|    775320012446679987531134577|     8764311234667897654422468|     878533113666767654322234668988898|       676432134665542111122333457888898|                 43222111222112333567889|                322222111222222222346789|               31112332122211111222346788|              421112243343321111112234688|             63211124567666655321112233576|             42111146678888766665421213366|             321114777788998877776631012368|            5222125788788999988766652001258|            5221135678889999874355565100137|            62210366888898863234444564101248|            63101467888777633321125776321126|            621014655443467532323478874331146|            621114444332359855556898875441136|            621002543213358877899998875441135|             310015444346589876578877664432346|             422005777788689765445555565102335|             5211137999976443246654455661013447|             5310126888864443577752266661013446|              321114777767776533331156641122444|              3223115666655334556621566221121346|              3234313566622655556732664222024345|              41243100567526667888755433210121246|              41322110036653799988753334311233214|              423221210024536887654334432114422245|              5441211000133334443334444120144111456|            6444522152000344344434444411003341212556|         5322244443132100344444445555210024232221434|       31111113433134310146544555556521013133344242334|     311111111243311332134676555666752113123344233222124|    111111111113334321013446766667765212112244424312211113|   610111111111334554310154567777776532102223443351121111113|   44101111111123443222103567788888654211333245435212211111125|   455111111112234531112123578899986543122354335353132222211115|  5456621111112234532111323457899986654222323335453232222122112|  44567621111223345421113534567999876643333312335542222211222114|  44567772011223445532122444567898876554442332234542112111111115|  45667776201123333532233133456888877543444332324452111111110256|  45667777620123334444334232354335221334424422334442111011014655|  45567777651022224543444232322232111344432343344332110110377655| 545567777664111234653443332211111111445434245353433010127876655| 545567777665211234664553323112211112444434443342432001688876545| 555566777665411233653453332222001213454443643342332038988776544| 455566777665411234453464312211121123354532443233233378988765432| 455566777665421234533364210012212233455533443223233578887754331| 45666677766541123463335520122111223345554133322232257888765332| 46666778775430123553125421211122212445554211221113446777654322| 46666788775420123442125411111221113334354221111122467777654332|  6667777765411123541235311112211222333254233211013477776654331|  666777776541122253134420111112111123224403552102457777665432|  666777776541112153334411111111111223213421343112467876654431|  677777776542112144223211111111211222113321232212457776554331|  67777777654201234322111111111121111211211112311355676554332|  67777777654302233221101111111111111011111022102456776544331|  6766777765431232221100000001111111111100010000356776554433|  6776777765432233211000000000000000000000000001467765543332|  5766777765432232110000000000000000000000000003577765443331|  466777776544200000000000000000000000000000001567776544322|   66777776543200000000000000000000000000000004677765443334|   66677886543200000000000000000000000000000015677765667" }
].map(d => ({ a: d.a, rows: d.g.split("|"), cols: d.cols }));
const BLACK = P("#0B0B0C", "#000000"), q = v => Math.round(v * 1000) / 1000, RAMP = [null, ".", ".", ":", "-", "=", "+", "*", "#", "@"];
const GLYPHS = { ".": [[0.5, 0.7, 0.5, 0.72]], ":": [[0.5, 0.38, 0.5, 0.4], [0.5, 0.68, 0.5, 0.7]], "-": [[0.3, 0.5, 0.7, 0.5]], "=": [[0.3, 0.42, 0.7, 0.42], [0.3, 0.6, 0.7, 0.6]],
  "+": [[0.3, 0.5, 0.7, 0.5], [0.5, 0.3, 0.5, 0.7]], "*": [[0.3, 0.5, 0.7, 0.5], [0.36, 0.32, 0.64, 0.68], [0.36, 0.68, 0.64, 0.32]], "#": [[0.42, 0.26, 0.36, 0.74], [0.66, 0.26, 0.6, 0.74], [0.24, 0.42, 0.76, 0.42], [0.24, 0.6, 0.76, 0.6]] };
// The portrait stands at the bottom right, 3/5 of the width at most, so the words at the left stay clear.
// fit, if given, places the figure by shares of the widget (x, y of its top left, w its width): small sets the head in the empty room right of the temperature.
const texture = (W, H, fit) => { const cw = fit?.cell ?? Math.max(4.5, Math.sqrt(W * H / 1700 * 0.75)), ch = cw / 0.75, cols = Math.floor((W - 16) / cw), rows = Math.floor((H - 16) / ch), x0 = (W - cols * cw) / 2, y0 = (H - rows * ch) / 2, S = Math.min(W, H);
  const boxes = FIGURES.map(d => { if (fit) return { d, x: fit.x * W, y: fit.y * H, w: fit.w * W, h: fit.w * W / d.a }; const bw = (W - 16) * 0.6, bh = H - 16, dw = Math.min(bw, bh * d.a), dh = dw / d.a; return { d, x: W - 8 - dw, y: H - 8 - dh, w: dw, h: dh }; });
  const level = (px, py) => { for (const b of boxes) { const u = (px - b.x) / b.w, v = (py - b.y) / b.h; if (u < 0 || u >= 1 || v < 0 || v >= 1) continue;
      const ch = b.d.rows[Math.floor(v * b.d.rows.length)]?.[Math.floor(u * b.d.cols)]; return ch && ch !== " " ? +ch : -1; } return -1; };
  const groups = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const x = x0 + c * cw, y = y0 + r * ch, v = level(x + cw / 2, y + ch / 2), g = v >= 0 ? RAMP[Math.min(9, v + 1)] : null;
    if (!g) continue;
    groups.push(g === "@" ? [["M", q((x + cw * 0.78) / W), q((y + ch * 0.5) / H)], ["A", q((x + cw * 0.5) / W), q((y + ch * 0.5) / H), q(cw * 0.28 / S), 0, 360], ["M", q((x + cw * 0.5) / W), q((y + ch * 0.48) / H)], ["L", q((x + cw * 0.5) / W), q((y + ch * 0.52) / H)]]
      : GLYPHS[g].flatMap(([a, b, cc, d]) => [["M", q((x + a * cw) / W), q((y + b * ch) / H)], ["L", q((x + cc * cw) / W), q((y + d * ch) / H)]])); }
  const paths = []; let cur = [];
  for (const g of groups) { if (cur.length + g.length > 190) { paths.push(cur); cur = []; } cur.push(...g); }
  if (cur.length) paths.push(cur);
  return ZStack({ align: "topLeading", width: W, height: H, label: "Portré ASCII-rajza" }, paths.map(d => Path({ d, width: W, height: H, stroke: "#FFFFFF1C", lineWidth: 1.7, lineCap: "round" }))); };
// A plain one-color icon for the sky, as the iPhone's own weather widget shows it.
const plainSky = (c, day) => c <= 1 ? (day ? "sun" : "moon") : c === 2 ? (day ? "cloud-sun" : "cloud-moon") : c === 3 ? "cloud" : c <= 48 ? "cloud-fog" : white(c) ? "cloud-snow" : c >= 95 ? "cloud-lightning" : "cloud-rain";
const deg = v => (v == null || isNaN(v) ? "–" : String(Math.round(v)).replace("-", "−")) + "°";
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

// What render() and the Lock Screen share: the weather of this hour, today's span, the day and the date.
const now0 = ctx => {
  const w = ctx.state.w, today = dayOf(ctx.now, ctx.timeZone), wd = cap(sayDay(today, LOC, { weekday: "long" })), date = sayDay(today, LOC, { month: "long", day: "numeric" });
  if (!w) return { w, wd, date, code: 2, day: true };
  const at = w.hours.filter(h => h.at <= ctx.now).pop(), fresh = at && ctx.now - at.at < 3600000, d = w.days.find(x => dayOf(x.at + 43200000, ctx.timeZone) === today);
  const rise = d?.rise ?? w.rise, set = d?.set ?? w.set, day = ctx.now >= rise && ctx.now < set;
  return { w, wd, date, code: fresh ? at.code : w.code, temp: fresh ? at.temp : ctx.now - w.at < 7200000 ? w.temp : null, hi: d?.hi, lo: d?.lo, day };
};

widget = {
  layout: 2,
  initialState: { w: null, place: "" },
  refreshMinutes: 30,
  async load(ctx) {
    let here;
    try { here = await location.current({ maxAge: 600, place: true }); } catch (e) { if (!ctx.state.w) throw e; ctx.state.w = null; ctx.state.place = ""; return; }
    const r = await fetch("https://api.open-meteo.com/v1/forecast?latitude=" + here.latitude.toFixed(2) + "&longitude=" + here.longitude.toFixed(2)
      + "&current=temperature_2m,weather_code,is_day&hourly=temperature_2m,weather_code,is_day&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset"
      + "&forecast_days=7&forecast_hours=24&timezone=auto&timeformat=unixtime&temperature_unit=" + ctx.units.temperature);
    if (!r.ok) throw new Error("HTTP " + r.status + " for forecast: " + (await r.text()).slice(0, 200));
    const d = await r.json(), H = d.hourly ?? {}, D = d.daily ?? {};
    if (!d.current || typeof d.current.temperature_2m !== "number") throw new Error("forecast gave another shape");
    ctx.state.w = { at: ctx.now, temp: d.current.temperature_2m, code: d.current.weather_code ?? 2, rise: (D.sunrise?.[0] ?? 0) * 1000, set: (D.sunset?.[0] ?? 0) * 1000,
      hours: (H.time ?? []).map((t, i) => ({ at: t * 1000, temp: H.temperature_2m?.[i], code: H.weather_code?.[i] ?? 2, day: H.is_day?.[i] === 1 })),
      days: (D.time ?? []).map((t, i) => ({ at: t * 1000, hi: D.temperature_2m_max?.[i], lo: D.temperature_2m_min?.[i], code: D.weather_code?.[i] ?? 2, rise: (D.sunrise?.[i] ?? 0) * 1000, set: (D.sunset?.[i] ?? 0) * 1000 })) };
    ctx.state.place = here.place?.city ?? here.place?.name ?? "";
  },
  actions: { async refresh(ctx) { await widget.load(ctx); } },
  leftOut: { small: ["refresh"] },
  timeline(ctx) { const next = Math.ceil((ctx.now + 1000) / 3600000) * 3600000; return [...Array.from({ length: 2 }, (_, i) => ({ at: next + i * 3600000, state: {} })), { at: new Date(ctx.now).setHours(24, 0, 1), state: {} }].sort((a, b) => a.at - b.at).filter((x, i, a) => !i || x.at !== a[i - 1].at); },
  extraWide: ctx => widget.render(ctx),
  lockScreen: {
    circular: ctx => { const n = now0(ctx); return VStack({ spacing: 0 }, skyOf(n.code, n.day, 17), Text(deg(n.temp), { font: 17, weight: "semibold", lineLimit: 1, minScale: 0.6 })); },
    rectangular: ctx => { const n = now0(ctx); return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" },
      Text(n.wd + ", " + n.date, { font: 15, weight: "semibold", lineLimit: 1, minScale: 0.6 }), Text(deg(n.temp) + " · " + (n.w ? word(n.code) : "Betöltés"), { font: 15, lineLimit: 1, minScale: 0.6 }),
      Text("Max " + deg(n.hi) + "  Min " + deg(n.lo), { font: 15, lineLimit: 1, minScale: 0.6, color: "secondary" })); },
    inline: ctx => { const n = now0(ctx); return Text(deg(n.temp) + " " + (n.w ? word(n.code) : "")); },
  },
  render(ctx) {
    const W = ctx.width, f = ctx.family, n = now0(ctx), w = n.w, LEFT = { maxWidth: "infinity", frameAlign: "leading" }, digits = { monospacedDigit: true };
    const { t, second, round, root: base } = system({ ground: BLACK, well: TRACK, ink: INK, gray: SOFT, accent: SUN });
    const inner = { ...FULL, padding: 20 }, frame = node => ZStack({ containerBackground: base.containerBackground, tint: SUN, color: INK, lineGap: 3, fullBleed: true, padding: 0, ...FULL }, texture(ctx.width, ctx.height, f === "small" ? { x: 0.36, y: 0.02, w: 0.6, cell: 3 } : null), node);
    const again = round("arrow-clockwise", "Frissítés", "refresh", {}, { frameAlign: "topTrailing" });
    const span = "Max " + deg(n.hi) + " · Min " + deg(n.lo), where = (ctx.state.place ? ctx.state.place + " · " : "") + (w ? word(n.code) : "Helyre vár");
    const big = (font, glyph) => HStack({ spacing: 8, align: "center" }, skyOf(n.code, n.day, glyph), t(deg(n.temp), font, "bold", { contentTransition: "numericText", accentable: true, fixedSize: true }));
    // Small, laid out as the iPhone's own weather widget: the place with an arrow, the temperature large, then a plain white icon, the sky in words and the day's max and min.
    if (f === "small") return frame(VStack({ ...inner, align: "leading", spacing: 0 },
      HStack({ spacing: 4, ...LEFT }, t(ctx.state.place || "Itt", 15, "semibold", { lineLimit: 1, minScale: 0.8 }), Icon("navigation-arrow", { font: 13, style: "fill", color: INK, rotation: 90, label: "Jelenlegi hely" })),
      t(deg(n.temp), 42, "bold", { ...LEFT, contentTransition: "numericText", accentable: true, lineLimit: 1 }),
      Spacer({ minLength: 0 }),
      Icon(plainSky(n.code, n.day), { font: 17, color: INK, label: w ? word(n.code) : "Időjárás" }),
      t(w ? word(n.code) : "Helyre vár", 13, "semibold", { ...LEFT, lineLimit: 1, minScale: 0.8 }),
      second(w ? "Max: " + deg(n.hi) + " Min: " + deg(n.lo) : " ", 13, { ...LEFT, ...digits, lineLimit: 1, minScale: 0.8 })));
    // The top: the day at the left, the temperature at the right.
    const top = (h, font, refresh = true) => HStack({ align: "top", spacing: 8, height: h, maxWidth: "infinity" },
      VStack({ align: "leading", spacing: 2, maxHeight: "infinity", ...LEFT }, second(n.date, 15), t(n.wd, 28, "bold", { minScale: 0.8 }), Spacer({ minLength: 0 }), second(where, 15, { lineLimit: 2 })),
      VStack({ align: "trailing", spacing: 2, maxHeight: "infinity" }, refresh ? again : null, Spacer({ minLength: 0 }), big(font, 28), second(w ? span : " ", 15, { ...digits, fixedSize: true })));
    if (f === "medium") return frame(VStack({ ...inner, spacing: 0 }, top(122, 48)));
    // Large and up: the next hours, then the days, each with its span on the week's scale.
    const xl = f === "extraLarge", wide = f === "extraWide", next = w ? w.hours.filter(h => h.at > ctx.now).slice(0, 6) : [], size = 13, CW = wide ? (W - 40 - 32) / 2 : W - 40;
    const hour = ms => formatOf(ctx.units.hours === 12 ? "en-US" : LOC, { hour: "numeric", ...(ctx.units.hours === 12 ? { hour12: true } : { minute: "2-digit", hourCycle: "h23" }), timeZone: ctx.timeZone }).format(new Date(ms)).replace(" ", "");
    const strip = next.length ? HStack({ spacing: 0, maxWidth: "infinity", height: 72 }, next.map((h, i) => [i ? Spacer({ minLength: 0 }) : null, VStack({ spacing: 4, width: 40 },
      second(hour(h.at), size, { fixedSize: true }), ZStack({ height: 21 }, skyOf(h.code, h.day)), t(deg(h.temp), size, "semibold", { ...digits, fixedSize: true }))]))
      : HStack({ height: 72, ...LEFT }, second(w ? "Óránkénti előrejelzés frissítéskor" : "Óránkénti előrejelzés", 15));
    const today = dayOf(ctx.now, ctx.timeZone), days = w ? w.days.filter(d => dayOf(d.at + 43200000, ctx.timeZone) >= today) : [], count = Math.min(days.length, f === "large" ? 4 : 7);
    const low = Math.min(...days.map(d => d.lo)), high = Math.max(...days.map(d => d.hi)), bar = CW - 64 - 26 - 36 - 36 - 32, x = v => bar * (v - low) / Math.max(1, high - low), right = { ...digits, width: 36, frameAlign: "trailing" };
    const rowH = Math.max(32, Math.floor((ctx.height - 40 - (wide ? 32 : xl ? 150 + 25 + 72 + 25 : 122 + 25)) / Math.max(1, count)));
    const row = (d, i) => HStack({ spacing: 8, height: rowH, maxWidth: "infinity" }, t(i === 0 && dayOf(d.at + 43200000, ctx.timeZone) === today ? "Ma" : cap(sayDay(dayOf(d.at + 43200000, ctx.timeZone), LOC, { weekday: "short" })), 15, "semibold", { width: 64, frameAlign: "leading" }),
      ZStack({ width: 26 }, skyOf(d.code, true)), second(deg(d.lo), 15, right),
      ZStack({ align: "leading", width: bar, height: 8 }, Capsule({ fill: TRACK, width: bar, height: 8 }), Capsule({ fill: SUN, width: Math.max(8, x(d.hi) - x(d.lo)), height: 8, offset: { x: x(d.lo) } })), t(deg(d.hi), 15, "semibold", right));
    const list = count ? List({ id: "days", spacing: 0 }, wide ? Header({ height: 32, padding: { trailing: 32 } }, t("Heti előrejelzés", 17, "semibold", { minScale: 0.8, ...LEFT })) : null, days.slice(0, count).map(row)) : VStack({ ...FULL, align: "leading" }, second("A heti előrejelzés a frissítés után jön", 15));
    const rule = Rectangle({ fill: "#FFFFFF1A", height: 1, margin: { vertical: 12 } });
    if (wide) return frame(HStack({ ...inner, align: "top", spacing: 32 }, VStack({ spacing: 0, width: CW, maxHeight: "infinity" }, top(150, 48, false), rule, strip, Spacer({ minLength: 0 })), ZStack({ align: "topTrailing", width: CW, maxHeight: "infinity" }, list, again)));
    return frame(xl ? VStack({ ...inner, spacing: 0 }, top(150, 48), rule, strip, rule, list) : VStack({ ...inner, spacing: 0 }, top(122, 48), rule, list));
  },
};
