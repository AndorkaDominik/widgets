const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const system = ({ ground = { light: "#FFFFFF", dark: "#1F1F1F" }, well = { light: "#F4F4F4", dark: "#2C2C2C" }, ink = { light: "#1A1A1A", dark: "#EFEFEF" }, gray = { light: "#1A1A1AB3", dark: "#EFEFEFB3" }, accent = ink, muted = { light: "#1A1A1A9E", dark: "#EFEFEF8C" } } = {}) => {
  const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: ink, lineLimit: 1, ...o });
  return { ground, well, ink, gray, accent, muted, t, second: (s, font = 15, o = {}) => t(s, font, "regular", { color: gray, ...o }),
    round: (icon, label, action, args, o = {}) => Button({ action, args }, Icon(icon, { label, font: 17, color: gray, width: 32, height: 32, ...o })),
    tile: (name, o = {}) => Icon(name, { font: 20, color: accent, width: 36, height: 36, background: well, cornerRadius: 12, ...o }),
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
const partsOf = day => { const d = new Date(day * DAY); return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, n: d.getUTCDate(), weekday: d.getUTCDay() }; };
const sayDay = (day, locale, options = { weekday: "short", month: "short", day: "numeric" }) => formatOf(locale, { ...options, timeZone: "UTC" }).format(new Date(day * DAY));
const daysFrom = (first, n) => Array.from({ length: n }, (_, i) => first + i);
const weekOf = (day, firstWeekday = 0) => daysFrom(day - (partsOf(day).weekday - firstWeekday + 7) % 7, 7);
const monthGrid = (year, month, firstWeekday = 0) => { const first = weekOf(dayAt(year, month, 1), firstWeekday)[0], weeks = Math.ceil((dayAt(year, month + 1, 1) - first) / 7); return Array.from({ length: weeks }, (_, w) => daysFrom(first + w * 7, 7).map(day => ({ day, n: partsOf(day).n, inMonth: partsOf(day).month === (month + 11) % 12 + 1 }))); };
const weekdayLabels = (locale, firstWeekday = 0, width = "narrow") => daysFrom(3 + firstWeekday, 7).map(day => sayDay(day, locale, { weekday: width }));

const P = (light, dark) => ({ light, dark });
// Lines that n letters need in w pt at size s (a letter is about 0.6 of its size).
const need = (n, w, s) => Math.max(1, Math.ceil(n * s * 0.6 / (w * 0.95)));
// Motivating quotes in English, with who said them: one a day.
const QUOTES = [["Well done is better than well said.", "Benjamin Franklin"], ["Energy and persistence conquer all things.", "Benjamin Franklin"],
  ["The journey of a thousand miles begins with one step.", "Lao Tzu"], ["The best way out is always through.", "Robert Frost"], ["Stay hungry. Stay foolish.", "Steve Jobs"],
  ["The only way to do great work is to love what you do.", "Steve Jobs"], ["Talk is cheap. Show me the code.", "Linus Torvalds"], ["Make it work, make it right, make it fast.", "Kent Beck"],
  ["Do what you can, with what you have, where you are.", "Theodore Roosevelt"], ["Fall seven times, stand up eight.", "Japanese proverb"], ["You miss 100% of the shots you don't take.", "Wayne Gretzky"],
  ["Hard work beats talent when talent doesn't work hard.", "Tim Notke"], ["After all, tomorrow is another day.", "Margaret Mitchell"], ["We are what we repeatedly do.", "Will Durant"],
  ["Simplicity is prerequisite for reliability.", "Edsger W. Dijkstra"], ["Rome wasn't built in a day.", "Proverb"]];
const INK = "#FFFFFF", LATER = "#C3B5FF", WEEKEND = "#FFFFFFA6", SOFT = "#FFFFFFD0", FADED = "#FFFFFF80", SUN = "#FFD15C", TODAY = "#FFFFFF", LOC = "hu-HU";
// Google Calendar's own event colors, by colorId, lightened so that titles in them read on black. With none the event takes the calendar's usual blue.
// Basil (10) is left out: such events are not shown.
// Exactly Google's hex values (Lavender, Sage, Grape, Flamingo, Banana, Tangerine, Peacock, Graphite, Blueberry, Tomato). The calendar's own color is not in the data: CALENDAR is the main calendar's (Cherry blossom), DEFAULT the others'.
const COLORS = { 1: "#7986CB", 2: "#33B679", 3: "#8E24AA", 4: "#E67C73", 5: "#F6BF26", 6: "#F4511E", 7: "#039BE5", 8: "#616161", 9: "#3F51B5", 11: "#D50000" }, CALENDAR = "#039BE5", DEFAULT = "#039BE5", HIDDEN = "10";
// The other calendars of the account: the shared one, Trading and BME IA09.
const CALENDARS = ["shared-calendar@example.com", "TRADING_CALENDAR_ID@group.calendar.google.com", "CLASSROOM_CALENDAR_ID@group.calendar.google.com"];
// An event with no color of its own takes its calendar's: the main one blue, the shared one purple (Grape).
const OWN = { "shared-calendar@example.com": "#8E24AA" };
// A letter at the end of the time line says whose calendar it is: D the person's own, E the shared one.
const TAGS = { "shared-calendar@example.com": "E" }, TAGINK = { D: "#039BE5", E: "#B36BD1" };
const EVERY = 30, TEN = 600000, LEFT = { maxWidth: "infinity", frameAlign: "leading" }, PRIV = { privacy: true };
const EVENT = /^https:\/\/www\.google\.com\/calendar\/event\?/, safe = u => (typeof u === "string" && EVENT.test(u) && !/[\\\s]/.test(u) ? u : "");
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
// The start of a calendar day in the iPhone's own zone.
const startOf = (ms, plus = 0) => { const d = new Date(ms); return new Date(d.getFullYear(), d.getMonth(), d.getDate() + plus).getTime(); };
const allDayAt = s => new Date(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)).getTime();
// With no event Google leaves the list out. Another shape is a failure. A declined event is no event.
const rowsOf = ({ data: d }, base = DEFAULT, tag = "") => { if (d && d.timeZone && d.events === undefined && !d.nextPageToken) return [];
  if (!d || !Array.isArray(d.events)) throw new Error("list_events gave another shape");
  return d.events.filter(e => e && e.status !== "cancelled" && String(e.colorId ?? "") !== HIDDEN && /^(default|birthday)$/i.test(e.eventType || "default") && !e.attendees?.some?.(p => p?.self && p.responseStatus === "declined"))
    .map(e => { const all = !e.start?.dateTime && typeof e.start?.date === "string";
      return { title: String(e.summary || "Foglalt").slice(0, 120), all, a: all ? allDayAt(e.start.date) : Date.parse(e.start?.dateTime), b: all ? allDayAt(e.end?.date || e.start.date) : Date.parse(e.end?.dateTime), open: safe(e.htmlLink), color: COLORS[e.colorId] || base, cal: tag, bday: /^birthday$/i.test(e.eventType || "") }; })
    .filter(e => e.b > e.a).sort((x, y) => x.a - y.a); };
// Today's events: what is on now or still to come first, then those that have ended.
const todayOf = (s, now) => { const a = startOf(now), b = startOf(now, 1), list = s.events.filter(e => e.a < b && e.b > a);
  return [...list.filter(e => e.b > now), ...list.filter(e => e.b <= now)]; };
const tomorrowOf = (s, now) => { const a = startOf(now, 1), b = startOf(now, 2); return s.events.filter(e => e.a < b && e.b > a && !(e.a < a && !e.all)); };
const isNow = (e, now) => !e.all && e.a <= now && e.b > now;
const clockOf = ctx => { const is12 = ctx.units.hours === 12, fmt = formatOf(is12 ? "en-US" : LOC, is12 ? { hour: "numeric", minute: "2-digit", hour12: true, timeZone: ctx.timeZone } : { hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: ctx.timeZone }); return x => fmt.format(new Date(x)).replace(/\s/g, ""); };
// The ASCII background: the person's two dogs (a shiba and a beagle, cut out of their own photos), as brightness grids of 0 to 9.
// A space is outside the dog. Brighter fur takes denser glyphs, drawn as strokes at 11% white. a: width / height of the cut-out.
const DOGS = [
  { a: 0.531, cols: 64, g: "                  3775|                  645785                                  554|                 44466798                              4765466|                 645567888                            56677658|                 6555566788                          667666756|                 564566666773                      365766665554|                55644566554674                    4546776665555|                55544556642347678888875346776545363346665545666|                65422234543467788777878888777777731136666545556|                56421123435754678888888777888863342124543233556|                56521012233445888887787667888863224323332123566|                57631001224446888877777556778543222442221124565|                46533111244466777666676555665444332343111235684|                34321112444445665664555555555554443345210124583|                24321234444555566676454364566655544323411125673|                2433224433345666567754346466565554343333212357|                 443444544566766566554345556676565433433455455|                2644445555678777665544244456677787765444688773|                4445465545641015776543123246775323666677788894|               45554565545500210366543222234520000167898667898|               455545655334001001454332222332001000456987567895|              3555556654368511112455433223332000002335765446898|              4555556566677864433554443455542222246644444335789|             154455567786667765434456788888843454555554333346795|             245456667886655554345479888888986444444656444235795|             255566667877665443455688878988889844434666555234686|             245556667887675544555466567799889985544666565333686|             345556557888776646751110013568989998765667654333586|             344566657888777647721112111125899999766676555434684|            1345666667778888757611002100114789998766776455434684|        1  2544556667678777876772000221001677998565566655543577|        2568633555667777787866574211212112566898554356655544674|       1588743344466678887876666532221222345578854444565544674|       788755333433566787878866642222222223456865345555445682|      688655543333236667786877774223333332245675544444334684|    28876467654333323566777788774322111122356554543322345872|   27876546765532332235666778887665433333334555543222335797|  2675564367665443332355666676778877644555667654442323469972|  276776436776554323323566666666789888777775665433332458986|  256875356776544433333566556666788988776655566433234569886| 1357764355776534443333445554565678887677664345444434579886| 2345555355677545443332344455565667777667654335344334579884| 3346764344577655553333234456655557777656554345445333697772| 444444324655665555423323332465545676766653545545323577688|1345532124643576455322333333366544665567764666544324686797|1435653324763466555543333434455665555445575676543235866784|1446776543754356655534344433334555555554565566653248766882|134776654376432345565434544443344555545645555553336656796|145777533477633366566654665554444555556555655543346545795|145776433366543356767645565555555566666666665543356345795| 33566553354543434676566666556665667776666666555544346895| 23566532243543433556776676566667777777777666654544568994| 2356764323244444335765666755656677878877766655434456789| 2346776531234344334546667745664677767777766654423346788| 2267876531222345544345677656663566666777655666653247686| 325788753112234665543455546664355665665566666665345657|5634788864122223676655445566653345665433345555544555562|56436788873112246767756554444444445544333234455665556|4664478886421223577886765543323333445433333356776656|2667558887643222467878866665554445555444433467777666| 456756898763322346878867666656766666555545666676584|  3467568887532222466787776666667766666656655666458|   235755788763332235567776666765675678666545664448|    23565557865112224667877767777664677665556754457|    2333456556621123446788876778766456764676665447|    233223565453333334568887777887565563 366765444|    35542236765544544467876677777666774  26776435|    5544322577765456455675667888777533   2777645|    644322247887555665667444566543   3    777545|   2653322225778654455566           333   67654|   3653222346757775345566           1342  76645|   26421366641 1576554665            144 255657|   2431  65311  266545664              33366558|    21   554211  56545653                366548|          554211026656653                365438|          244422213666654                3665477|           54643331567765                 5654696|          365564431445677                 35437998|          27447454 456666                  44468997|           5367553 556656                  35435888|              433  5555575                  3434678|                   5555576                    12345|                   4655578|                   5655569|                   54347988|                  354798978|                  3547878553|                   3566553|                   155454|                     333" },
  { a: 0.844, cols: 64, g: "             37642001466654311355544332|             3543101577654222456777777643|             354211688642212234567887877642|             35412688652111245667889887877654|             3641587633101357787899988888787653|             563387443223467899999988888887887552|            37636644333467899999999888888889987753|            675563345445789988888988888888888887752|           7986543123544566665567898888788777878864|         3899855321233344433434568888777777677789864|       2577886542211344333313456798777666776667888875| 356677776676433222145333332467899887777777676778898752|78778666656644333122455543323568998887887776766778877752|666664466443455322223454333444689988889888777766778887652|555533553214554321134565444446767788889987777766678987653|4333343211466653211366655544444344555678888887666787777752|   1111  1468864212465555443333333222223588888765566677775|          5888742134665555555445533332221345677655677678872|          5788631134455666655544533334445541123445678877663|          4566531234456777766543334455676653211124566787663|          34555422345688777766444444567654443322344555544432|          3445642345788777655443222245544444433345665545444331|          1433553456787665432233211245433345554335665545554322|          25335666667765443224432345653344555566555665434565211|          26688776677655543334434788742344566665677665445554411|          16777887776665544434678998753334554445556677777655431|          2665677777666656553368998765334445544444447656787643|         465434566666666665432489987544444444444543333223578751|        5753322356666776665431279976543455544445443111100135884|       5654332246665677775542127997643234444444444311100   1476|      675444312466656776654322379976444566665335543322110  02763|     66545441124555677777544434799854346788887556544331001135776|    665554212235554799987445665789853556665677755555422233567786|   6555431002234456876777654665688743444122234665555233445543574|  5544432361124544653321232245457764322100010145555554222333235| 3644332135311345452001001123445776541101001114555556654333332| 55433211232224555421000011255457655310012111255554466632443| 55432211012235766641011110356567764310000011445533566651| 36642110001347886763111110454578874220112224443335666641|  477531000025899755532222144468888644123445533334566763|    4677666555898776653334354578899866334444556545677773|         33445888888875557566677899887535566776456788885|             3899989888886577787799987544667863478888998|             58999997999866888777778987545455347999998984|             89898888799977887777678887655544578998889986|            488877878799988886545678877655668887486639886|            487657857788988775433446546865678865376537665|            366656656688898654333345556656777875366425454|            265456656678887543223334446657756983366432333|              245675657888643222222223666974367347544231|                445553589852222232211255886412434432311|                   4443887522232222223578763 122430|                       688621111110124678753|                        7875211111125678865|                        267663111124667775|                          367654345566664|                            24543234443" }
].map(d => ({ a: d.a, rows: d.g.split("|"), cols: d.cols }));
const BLACK = P("#0B0B0C", "#000000"), q = v => Math.round(v * 1000) / 1000, RAMP = [null, ".", ".", ":", "-", "=", "+", "*", "#", "@"];
const GLYPHS = { ".": [[0.5, 0.7, 0.5, 0.72]], ":": [[0.5, 0.38, 0.5, 0.4], [0.5, 0.68, 0.5, 0.7]], "-": [[0.3, 0.5, 0.7, 0.5]], "=": [[0.3, 0.42, 0.7, 0.42], [0.3, 0.6, 0.7, 0.6]],
  "+": [[0.3, 0.5, 0.7, 0.5], [0.5, 0.3, 0.5, 0.7]], "*": [[0.3, 0.5, 0.7, 0.5], [0.36, 0.32, 0.64, 0.68], [0.36, 0.68, 0.64, 0.32]], "#": [[0.42, 0.26, 0.36, 0.74], [0.66, 0.26, 0.6, 0.74], [0.24, 0.5, 0.76, 0.5]] };
// Each dog takes half of the widget, as large as fits, standing on the bottom: the shiba at the left, the beagle at the right.
// Finer cells than before (about 2,000 on the dogs), each glyph of at most 3 strokes so the widget stays light,
// and 2 tones: the bright fur (face, chest, ears) a step brighter than the dark, so the features read.
// About 3,100 cells over the widget (a little fewer than before), so that all pictures of the day stay under the iPhone's memory limit.
const texture = (W, H) => { const cw = Math.max(3.2, Math.sqrt(W * H / 3100 * 0.75)), ch = cw / 0.75, cols = Math.floor((W - 16) / cw), rows = Math.floor((H - 16) / ch), x0 = (W - cols * cw) / 2, y0 = (H - rows * ch) / 2, S = Math.min(W, H);
  const boxes = DOGS.map((d, i) => { const bw = (W - 16) / 2, bh = H - 16, dw = Math.min(bw, bh * d.a), dh = dw / d.a; return { d, x: 8 + i * bw + (bw - dw) / 2, y: H - 8 - dh, w: dw, h: dh }; });
  const level = (px, py) => { for (const b of boxes) { const u = (px - b.x) / b.w, v = (py - b.y) / b.h; if (u < 0 || u >= 1 || v < 0 || v >= 1) continue;
      const ch = b.d.rows[Math.floor(v * b.d.rows.length)]?.[Math.floor(u * b.d.cols)]; return ch && ch !== " " ? +ch : -1; } return -1; };
  const dim = [], lit = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const x = x0 + c * cw, y = y0 + r * ch, v = level(x + cw / 2, y + ch / 2), g = v >= 0 ? RAMP[Math.min(9, v + 1)] : null;   // one step denser than the photo, so the dogs read a little brighter
    if (!g) continue;
    (v >= 6 ? lit : dim).push(g === "@" ? [["M", q((x + cw * 0.78) / W), q((y + ch * 0.5) / H)], ["A", q((x + cw * 0.5) / W), q((y + ch * 0.5) / H), q(cw * 0.28 / S), 0, 360]]
      : GLYPHS[g].flatMap(([a, b, cc, d]) => [["M", q((x + a * cw) / W), q((y + b * ch) / H)], ["L", q((x + cc * cw) / W), q((y + d * ch) / H)]])); }
  const pack = groups => { const paths = []; let cur = []; for (const g of groups) { if (cur.length + g.length > 196) { paths.push(cur); cur = []; } cur.push(...g); } if (cur.length) paths.push(cur); return paths; };
  const draw = (groups, stroke) => pack(groups).map(d => Path({ d, width: W, height: H, stroke, lineWidth: 1.3, lineCap: "round" }));
  return ZStack({ align: "topLeading", width: W, height: H, label: "Két kutya ASCII-rajza" }, draw(dim, "#FFFFFF12"), draw(lit, "#FFFFFF1C")); };

widget = {
  layout: 2,
  initialState: { events: [], at: 0 }, refreshMinutes: EVERY,
  leftOut: { small: ["refresh"] },
  async load(ctx) {
    const from = startOf(ctx.now);
    // All of the person's own calendars, as in Google Calendar (not the holidays). The main one must answer; another that fails is left out this time.
    const ask = id => connector.call("list_events", { calendarId: id, startTime: new Date(from).toISOString(), endTime: new Date(startOf(ctx.now, 2)).toISOString(), timeZone: ctx.timeZone, orderBy: "startTime", pageSize: 30, eventType: ["DEFAULT", "BIRTHDAY"] });
    const [main, ...more] = await Promise.all([ask("primary"), ...CALENDARS.map(id => ask(id).then(r => rowsOf(r, OWN[id] || DEFAULT, TAGS[id] || "")).catch(() => []))]);
    const seen = new Set(), all = [...rowsOf(main, CALENDAR, "D"), ...more.flat()].filter(e => { const k = e.title + "|" + e.a + "|" + e.b; return seen.has(k) ? false : (seen.add(k), true); });
    ctx.state.events = all.sort((x, y) => x.a - y.a).slice(0, 30); ctx.state.at = ctx.now;
  },
  timeline(ctx) { const at = todayOf(ctx.state, ctx.now).filter(e => !e.all).flatMap(e => [e.a, e.b]);
    return [...new Set([...at.filter(x => x > ctx.now).sort((x, y) => x - y).slice(0, 1), startOf(ctx.now, 1) + 1000])].sort((x, y) => x - y).map(at => ({ at, state: {} })); },
  relevantNow(ctx) { return ctx.state.events.some(e => !e.all && ctx.now >= e.a - TEN && ctx.now < e.a + TEN); },
  actions: { async refresh(ctx) { await widget.load(ctx); } },
  extraWide: ctx => widget.render(ctx),
  // Lock Screen: below the time a round count of today's events left, the wide one with the next event, and the line above the time.
  lockScreen: {
    circular: ctx => { const n = todayOf(ctx.state, ctx.now).filter(e => e.b > ctx.now).length;
      return VStack({ spacing: 0 }, Icon("calendar", { font: 17, label: "Naptár" }), Text(String(n), { font: 17, weight: "semibold", lineLimit: 1, minScale: 0.6 })); },
    rectangular: ctx => { const list = todayOf(ctx.state, ctx.now).filter(e => e.b > ctx.now), e = list[0];
      if (!e) return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" }, Text("Ma", { font: 15, weight: "semibold", lineLimit: 1 }), Text(ctx.state.at ? "Nincs több esemény" : "Betöltés", { font: 15, lineLimit: 1, minScale: 0.6, color: "secondary" }));
      return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" },
        Text(e.all ? "Egész nap" : isNow(e, ctx.now) ? "Most" : clockOf(ctx)(e.a), { font: 15, weight: "semibold", lineLimit: 1 }),
        Text(e.title, { font: 15, lineLimit: 1, minScale: 0.6, ...PRIV }),
        list.length > 1 ? Text("Még " + (list.length - 1) + " ma", { font: 15, lineLimit: 1, color: "secondary" }) : null); },
    inline: ctx => { const e = todayOf(ctx.state, ctx.now).find(x => x.b > ctx.now);
      return e ? HStack(Text(e.all ? "Ma" : isNow(e, ctx.now) ? "Most" : clockOf(ctx)(e.a)), Text(" " + e.title, PRIV)) : Text("Ma nincs több esemény"); },
  },
  render(ctx) {
    const f = ctx.family, s = ctx.state, now = ctx.now, small = f === "small", medium = f === "medium", wide = f === "extraWide", xl = f === "extraLarge";
    const { t, second, round, tile, root: base } = system({ ground: BLACK, well: "#FFFFFF2E", ink: INK, gray: SOFT, accent: SUN });
    const PAD = { padding: { horizontal: 20, bottom: 20, top: 16 } }, frame = node => ZStack({ containerBackground: base.containerBackground, tint: SUN, color: INK, lineGap: 3, fullBleed: true, padding: 0, ...FULL }, texture(ctx.width, ctx.height), node);
    const at = clockOf(ctx), span = e => { if (e.all) return "egész nap"; const a = at(e.a), b = at(e.b), m = /[AP]M$/.exec(a);   // 12:00–2:00PM: one AM or PM is enough when both share it
      return (m && b.endsWith(m[0]) ? a.slice(0, -2) : a) + "–" + b; };
    const today = todayOf(s, now), next = tomorrowOf(s, now), left = today.filter(e => e.b > now).length, again = round("arrow-clockwise", "Frissítés", "refresh", {}, { frameAlign: "trailing" });
    // What is still to come today, then tomorrow. Each row says "Ma" or "Holnap" in its time line.
    const rows = [...today.filter(e => e.b > now), ...next.map(e => ({ ...e, later: true }))], big = xl || wide, size = big ? 15 : 13, sub = big ? 13 : 11;
    const when = e => (isNow(e, now) ? "Most · " + at(e.b) + "-ig" : (e.later ? "Holnap " : "Ma ") + span(e));
    // The title takes the event's own color from Google Calendar, made light enough to read on black.
    // The event that is on gets a thin yellow bar that fills from its start to its end. iOS moves it by the clock: no new data is needed.
    // The day stands out at a glance: a bold "Ma" in white, or a bold "Holnap" in lilac with a fainter title, before the time.
    const badge = big ? 18 : 16;
    const row = (e, h) => { const on = isNow(e, now), words = VStack({ align: "leading", spacing: medium ? 0 : 2, height: h, ...LEFT },
      // Whose calendar: a small round badge before the name, D (own, blue) or E (shared, purple), dark letter on the calendar's color. A birthday adds a white cake.
      HStack({ spacing: 5, ...LEFT }, ZStack({ width: badge, height: badge, hidden: !e.cal, label: e.cal === "E" ? "Eszter naptára" : "Saját naptár" },
          Circle({ fill: TAGINK[e.cal] || DEFAULT }), t(e.cal || "D", 11, "heavy", { color: "#0B0B0C" })),
        e.bday ? Icon("cake", { font: size, weight: "semibold", color: INK, label: "Születésnap" }) : null,
        t(e.title, size, "semibold", { ...PRIV, color: e.color || DEFAULT, lineLimit: 1, maxWidth: "infinity", frameAlign: "leading" })),
      on ? HStack({ spacing: 6, ...LEFT }, second(when(e), sub, { ...PRIV, color: SUN, fixedSize: true }), Progress({ timerInterval: [e.a, e.b], tint: SUN, maxWidth: "infinity", label: "Eltelt idő" }))
        : HStack({ spacing: 4, ...LEFT }, t(e.later ? "Holnap" : "Ma", sub, "semibold", { color: e.later ? SOFT : SUN, fixedSize: true }), second(span(e), sub, { ...PRIV, color: SOFT, lineLimit: 1, minScale: 0.8 })));
      return e.open ? Link(e.open, words) : words; };
    // With nothing left today (and nothing tomorrow), a motivating quote of the day in English takes the place of the list. A new one each day.
    const quote = (aw, ah, head) => { const n = QUOTES.length, d = dayOf(now, ctx.timeZone), [q, by] = QUOTES[((d % n) + n) % n], avail = ah - (head ? 40 : 0) - 22;
      const size = [20, 17, 15, 13].find(z => need(q.length, aw, z) <= Math.floor((avail + 3) / (z * 1.2 + 3))) || 13;
      return VStack({ align: "leading", spacing: 0, ...FULL }, head ? t("Mára ennyi", 17, "semibold", { height: 32, ...LEFT }) : null, Spacer({ minLength: 0 }),
        t(q, size, "semibold", { lineLimit: need(q.length, aw, size), ...LEFT }), second("— " + by, 13, { color: SUN, padding: { top: 6 }, ...LEFT })); };
    const empty = (aw, ah, head) => s.at ? quote(aw, ah, head) : VStack({ align: "leading", spacing: medium ? 4 : 12, ...FULL }, medium ? null : tile("calendar"), Spacer({ minLength: 0 }),
      t(ctx.loadError ? "Nem elérhető" : "Betöltés", small || medium ? 17 : 20, "semibold", { lineLimit: 2 }), second("Egy pillanat", 15));
    if (small) return frame(!rows.length ? VStack({ ...FULL, padding: 20, align: "leading" }, empty(ctx.width - 40, ctx.height - 40, false))
      : List({ ...FULL, ...PAD, id: "today", spacing: 0 }, Header({ height: 32 }, t(left ? left + " ma" : "Naptár", 17, "semibold", { minScale: 0.8, ...LEFT })),
        rows.map(e => VStack({ align: "leading", spacing: 4, height: ctx.height - 68, ...LEFT },
          t(e.title, 15, "semibold", { ...PRIV, lineLimit: 3, color: e.color || DEFAULT }), Spacer({ minLength: 0 }),
          isNow(e, now) ? t("Most", 13, "semibold", { color: SUN }) : second((e.later ? "Holnap " : "Ma ") + (e.all ? "egész nap" : at(e.a)), 13, { color: SOFT })))));
    // The month, Monday first, with today on a pale blue disc. A 6-week month drops its name in medium and large to fit.
    const day = dayOf(now, ctx.timeZone), p = partsOf(day), weeks = monthGrid(p.year, p.month, 1);
    // Medium: the name line also holds Refresh (32 tall), and the weekday letters give way to it; the faint weekend columns still show the week.
    // Large: a 6-week month drops its name, so the weeks keep their room.
    const named = medium || !(f === "large" && weeks.length > 5), nameH = medium ? 32 : named ? 24 : 0, labelsH = medium ? 0 : 18;
    const month = (w, h, rowMax) => { const rowH = Math.min(rowMax, Math.floor((h - nameH - labelsH) / weeks.length)), cw = w / 7, d = Math.min(cw, rowH + 2, 30);
      // Saturday and Sunday (the last 2 columns) are a step fainter, so the working week stands out.
      const cell = (c, i) => (c.day === day ? ZStack({ width: cw, height: rowH }, rowH >= 18 ? Circle({ fill: TODAY, width: d, height: d }) : Capsule({ fill: TODAY, width: cw - 1, height: rowH }), t(c.n, 11, "bold", { color: "#000000", monospacedDigit: true }))
        : t(c.n, 11, "regular", { width: cw, height: rowH, textAlign: "center", monospacedDigit: true, color: !c.inMonth ? (i >= 5 ? "#FFFFFF5C" : FADED) : i >= 5 ? WEEKEND : INK }));
      return VStack({ align: "leading", spacing: 0, width: w }, named ? (medium ? HStack({ height: nameH, maxWidth: "infinity" }, t(cap(sayDay(day, LOC, { month: "long" })), 13, "semibold", LEFT), round("arrow-clockwise", "Frissítés", "refresh", {}, { frameAlign: "trailing" }))
          : t(cap(sayDay(day, LOC, { month: "long" })), 13, "semibold", { height: nameH, maxWidth: "infinity", frameAlign: "topLeading" })) : null,
        labelsH === 0 ? null : HStack({ spacing: 0 }, weekdayLabels(LOC, 1, "narrow").map((l, i) => second(l, 11, { width: cw, height: 18, textAlign: "center", color: i >= 5 ? "#FFFFFF80" : SOFT }))), weeks.map(wk => HStack({ spacing: 0 }, wk.map(cell)))); };
    // The title line holds the page arrows and Refresh at the right; in medium it says only "Ma", so 3 events still fit under it.
    const list = (w, n, avail) => { const h = Math.floor((avail - (medium ? (rows.length > n ? 26 : 2) : 34)) / n);
      return ZStack({ align: "topTrailing", width: w, maxHeight: "infinity" }, rows.length ? List({ id: "today", spacing: 0 }, medium ? null : Header({ height: 32, padding: { trailing: 32 } }, t("Ma és holnap", 17, "semibold", { ...LEFT })), rows.map(e => row(e, h)))
        : VStack({ ...FULL, padding: { top: 0 } }, empty(w, avail, !medium)), medium ? null : again); };
    const room = ctx.height - 36, W = ctx.width - 40;
    if (medium) return frame(HStack({ ...FULL, ...PAD, align: "top", spacing: 14 }, VStack({ padding: { top: 4 } }, month(150, room - 4, 18)), VStack({ padding: { top: 4 }, maxHeight: "infinity" }, list(W - 164, 3, room - 4))));
    if (wide) { const CW = (W - 32) / 2; return frame(HStack({ ...FULL, ...PAD, align: "top", spacing: 32 }, VStack({ padding: { top: 6 } }, month(CW, room - 6, 40)), list(CW, 6, room))); }
    // Large and extra large: the month on top, the events under it.
    const rowH = xl ? 28 : 18, gridH = nameH + 18 + weeks.length * rowH;
    return frame(VStack({ ...FULL, ...PAD, spacing: 12, align: "leading" }, VStack({ padding: { top: 4 } }, month(W, gridH, rowH)), list(W, xl ? 6 : 4, room - 4 - gridH - 12)));
  },
};
