// Developer jobs from 8 free sources (Jobicy, Himalayas, We Work Remotely, Working Nomads, Hacker News "Who is hiring?", RemoteOK, Get on Board, and Indeed, LinkedIn, Google Jobs, Arbeitnow and Remotive through the JobSpy feed of github.com/AndorkaDominik/just) that can be done from Hungary. Colors as in the Tech hírek widget.
// "Állások" with the count, then calm rows: the title, a colored dot with the tech and the company, then a work-mode pill (Távmunka, Hibrid, Irodai) with the salary or age and the source.
// The sliders button opens the filters: grids of colored badges for tech, role, language, level, place, work mode, source and extras. The bookmark keeps a job under "Mentett".
const JOBICY = "https://jobicy.com/api/v2/remote-jobs?industry=dev&count=30&geo=";
const HIMA = q => "https://himalayas.app/jobs/api/search?q=" + q + "&seniority=Entry-level,Mid-level&ai_training=hide&sort=recent&limit=20";
// Jobs located in Hungary (Budapest offices, Hungarian remote roles), worldwide ones left out.
const HIMA_HU = q => "https://himalayas.app/jobs/api/search?country=HU&exclude_worldwide&q=" + q + "&ai_training=hide&sort=recent&limit=20";
const WWR = "https://weworkremotely.com/categories/remote-programming-jobs.rss";
const NOMADS = "https://www.workingnomads.com/api/exposed_jobs/";
// Hacker News "Who is hiring?": the newest monthly thread, then its top-level posts ("Company | Role | Place | Remote | Pay").
const HN_THREADS = "https://hn.algolia.com/api/v1/search_by_date?tags=story,author_whoishiring&hitsPerPage=3&attributesToRetrieve=title,objectID";
const HN_POSTS = id => "https://hn.algolia.com/api/v1/search_by_date?tags=comment,story_" + id + "&hitsPerPage=100&attributesToRetrieve=comment_text,created_at_i,parent_id";
const REMOTEOK = tag => "https://remoteok.com/api?tag=" + tag;
// Indeed HU and LinkedIn jobs around Budapest, gathered by JobSpy in a GitHub Action every 6 hours.
const JOBSPY = "https://raw.githubusercontent.com/AndorkaDominik/just/main/jobs.json";
const GETONBRD = 'https://www.getonbrd.com/api/v0/search/jobs?query=developer&per_page=20&expand=["company"]';
// Filters: the badge, its color, what it finds in the job's text, and whether it starts on.
const TECH = [
  { k: "C#/.NET", c: "#8FE3B0", re: /c#|\.net\b|asp\.net|dotnet/i }, { k: "Java", c: "#F5A97F", re: /\bjava\b(?!script)/i }, { k: "Spring", c: "#9EE06B", re: /spring boot|\bspring\b/i },
  { k: "TypeScript", c: "#7AA2FF", re: /typescript/i }, { k: "Angular", c: "#FF7A8A", re: /angular/i }, { k: "React", c: "#61F0F0", re: /\breact\b/i },
  { k: "Next.js", c: "#C8D0E0", re: /next\.?js/i }, { k: "Vue", c: "#A8F0D8", re: /\bvue/i }, { k: "Python", c: "#B8E986", re: /python/i },
  { k: "Node.js", c: "#FFC9A8", re: /node\.?js/i }, { k: "Kotlin", c: "#C3B5FF", re: /kotlin/i }, { k: "SQL", c: "#FFE08A", re: /\bsql\b|postgres|mysql/i },
  { k: "Go", c: "#7EE0F0", re: /golang|\bgo (developer|engineer|backend)|\(go\)/i }, { k: "PHP", c: "#B9A6FF", re: /\bphp\b|laravel|symfony/i }, { k: "Ruby", c: "#FF8FA3", re: /\bruby\b|\brails\b/i },
  { k: "Rust", c: "#F5A97F", re: /\brust\b/i }, { k: "C++", c: "#7AA2FF", re: /c\+\+/i }, { k: "Swift/iOS", c: "#FFB07A", re: /\bswift\b|\bios\b/i },
  { k: "Flutter", c: "#5EC8FF", re: /flutter|\bdart\b/i }, { k: "Docker/K8s", c: "#8FB8FF", re: /docker|kubernetes|\bk8s\b/i }, { k: "Cloud", c: "#C8D0E0", re: /\baws\b|azure|\bgcp\b|google cloud/i },
  { k: "Django", c: "#9EE06B", re: /django|fastapi|flask/i }].map(x => ({ ...x, on: true }));
// Roles, from the job title. A title that names none of them counts as "Más".
const ROLES = [{ k: "Frontend", re: /front.?end|\bui\b/i }, { k: "Backend", re: /back.?end|\bapi\b|server/i }, { k: "Full-stack", re: /full.?stack/i },
  { k: "Mobil", re: /mobile|\bios\b|android|flutter|react native/i }, { k: "DevOps", re: /devops|\bsre\b|platform|infrastructure|cloud/i }, { k: "Data/ML", re: /\bdata\b|machine learning|\bml\b|\bai\b/i },
  { k: "QA/Teszt", re: /\bqa\b|\btest|quality/i }, { k: "Más", re: /$^/ }].map(x => ({ ...x, c: "#FF9EC8", on: true }));
const LANGS = [{ k: "Angol", c: "#5EC8FF", on: true }, { k: "Magyar", c: "#5EC8FF", on: true }, { k: "Német", c: "#5EC8FF", on: true }];
const LEVELS = [{ k: "Junior", c: "#FFD15C", on: true }, { k: "Medior", c: "#FFD15C", on: true }, { k: "Senior", c: "#FFD15C", on: false }];
const PLACES = [{ k: "Magyarország", label: "Itthon", c: "#FF9E6B", on: true }, { k: "Európa", c: "#FF9E6B", on: true }, { k: "Bárhonnan", c: "#FF9E6B", on: true }];
const SOURCES = ["Jobicy", "Himalayas", "WWR", "Nomads", "HN", "RemoteOK", "GetOnBrd", "Indeed", "LinkedIn", "Google", "Arbeitnow", "Remotive"].map(k => ({ k, c: "#C3B5FF", on: true }));
const MODES = [{ k: "Távmunka", c: "#6EE7A8", on: true }, { k: "Hibrid", c: "#6EE7A8", on: true }, { k: "Irodai", c: "#6EE7A8", on: true }];
const MODE_COLOR = { "Távmunka": "#6EE7A8", Hibrid: "#5EC8FF", Irodai: "#FF9E6B" };
const EXTRAS = [{ k: "Software dev", c: "#6EE7A8", on: false }, { k: "Van fizetés", c: "#6EE7A8", on: false }, { k: "Csak új", c: "#6EE7A8", on: false }, { k: "Mai", c: "#6EE7A8", on: false }];
// "Software dev": only titles of software developers and engineers.
const SWDEV = /software|develop|engineer|programm|fejleszt|full.?stack|front.?end|back.?end/i;
const GROUPS = [["Technológia", TECH.slice(0, 12)], ["Munkanyelv", LANGS], ["Szint", LEVELS], ["Hely", PLACES], ["Forrás", SOURCES], ["Egyéb", EXTRAS], ["Munkavégzés", MODES],
  ["További technológia", TECH.slice(12)], ["Pozíció", ROLES]];
// The filter pages, each at most 4 rows of badges: technologies, more technologies, roles, language with level and place, sources, then work mode with the extras.
const PAGES = [[0], [7], [8], [1, 2, 3], [4], [6, 5]];
const ALL = Object.fromEntries(GROUPS.flatMap(([, list]) => list).map(x => [x.k, x]));
const SENIOR = /senior|\bsr\.?\b|staff|lead|principal|head of|director|manager|architect|chief|\bvp\b|expert/i, JUNIOR = /junior|\bjr\.?\b|entry|graduate|intern|trainee/i;
const FULL = { maxWidth: "infinity", maxHeight: "infinity" };
const BLACK = { light: "#0B0B0C", dark: "#000000" }, INK = "#FFFFFF", SOFT = "#FFFFFFD0", MUTED = "#FFFFFF99", SUN = "#FFD15C", DARK = "#0B0B0C", REMOTE = "#6EE7A8";
const t = (s, font, weight, o = {}) => Text(String(s), { font, weight, color: INK, lineLimit: 1, ...o });
const second = (s, font = 13, o = {}) => t(s, font, "regular", { color: SOFT, ...o });
const icon = (name, label, action, args, o = {}) => Button({ action, args }, Icon(name, { label, font: 17, color: INK, width: 32, height: 32, ...o }));
const root = { containerBackground: { linear: [BLACK, BLACK] }, tint: SUN, color: INK, lineGap: 3, padding: 4, ...FULL };
const LEFT = { textAlign: "leading", maxWidth: "infinity", frameAlign: "leading" };
const need = (n, w, s) => Math.max(1, Math.ceil(n * s * 0.6 / (w * 0.95)));
const ENT = { amp: "&", quot: "\"", apos: "'", lt: "<", gt: ">", nbsp: " ", ndash: "–", mdash: "—" };
const plain = s => String(s || "").replace(/&(#x?[0-9a-f]+|\w+);/gi, (m, e) => e[0] === "#" ? String.fromCodePoint(e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : +e.slice(1)) : ENT[e] ?? m);
const ago = (at, now) => { const m = Math.max(0, Math.round((now - at) / 60000)); return m < 60 ? m + " perce" : m < 1440 ? Math.round(m / 60) + " órája" : Math.round(m / 1440) + " napja"; };
// Where the job can be done from, in a few words. "hu" is true when someone in Hungary may apply.
const placeOf = geo => { const g = String(geo || ""), hu = /hungary|budapest|europe|emea|anywhere|worldwide|global|\beu\b|\bcet\b/i.test(g);
  return { hu, name: /hungary|budapest/i.test(g) ? "Magyarország" : /europe|emea|\beu\b|\bcet\b/i.test(g) ? "Európa" : "Bárhonnan" }; };
const isOn = (s, k) => s.on[k] ?? ALL[k]?.on ?? false;
const DAY = 86400000, isNew = (j, now) => now - (j.seenAt || 0) < DAY && now - (j.at || 0) < 7 * DAY;
// Only software jobs: the title must name a developer kind of role, and not another trade.
const DEVJOB = /develop|engineer|programm|fejleszt|programoz|software|front.?end|back.?end|full.?stack|devops|\bsre\b|\bqa\b|tester|test autom|data scien|machine learning|\bml\b|\bios\b|android|mobile|web dev|coder|architect/i;
const NOTDEV = /lawyer|legal|sales|marketing|recruit|assistant|account|customer|writer|tutor|annotat|trainer|e-?commerce|support specialist|\bhr\b|finance/i;
// The calendar day of a moment in the iPhone's zone, to count today's jobs.
const dayKey = (ms, zone) => new Intl.DateTimeFormat("en-CA", { timeZone: zone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(ms));
// A job shows when 1 of its techs and 1 of its languages are on, and its level, place and source are on; the extras narrow it further. A job with no known tech shows while any tech is on.
const shownOf = ctx => { const s = ctx.state, today = dayKey(ctx.now, ctx.timeZone);
  return s.jobs.filter(j => (j.techs.length ? j.techs.some(k => isOn(s, k)) : TECH.some(x => isOn(s, x.k))) && j.langs.some(k => isOn(s, k)) && isOn(s, j.lvl || "Medior")
    && isOn(s, j.name || "Bárhonnan") && isOn(s, j.src || "Jobicy") && isOn(s, j.mode || "Távmunka") && (j.roles || ["Más"]).some(k => isOn(s, k)) && (!isOn(s, "Software dev") || SWDEV.test(j.title)) && (!isOn(s, "Van fizetés") || j.pay) && (!isOn(s, "Csak új") || isNew(j, ctx.now)) && (!isOn(s, "Mai") || dayKey(j.at, ctx.timeZone) === today)); };
const todayCount = ctx => shownOf(ctx).filter(j => dayKey(j.at, ctx.timeZone) === dayKey(ctx.now, ctx.timeZone)).length;
// The salary band as the ad gives it: "€3–4k/hó". Nothing when the ad has none.
const CUR = { EUR: "€", USD: "$", GBP: "£", HUF: "Ft " }, PER = { yearly: "/év", year: "/év", annual: "/év", monthly: "/hó", month: "/hó", hourly: "/óra", hour: "/óra", weekly: "/hét", daily: "/nap" };
const kOf = n => n >= 1000 ? (Math.round(n / 100) / 10) + "k" : String(Math.round(n));
const salaryOf = (min, max, cur, per) => { const lo = +min || 0, hi = +max || 0; if (!lo && !hi) return "";
  const c = CUR[String(cur || "").toUpperCase()] ?? (String(cur || "") + " "), p = PER[String(per || "").toLowerCase()] || "";
  return c + (lo && hi && hi !== lo ? kOf(lo).replace(/k$/, kOf(hi).endsWith("k") ? "" : "k") + "–" + kOf(hi) : kOf(lo || hi) + (lo && !hi ? "+" : "")) + p; };
const LANG_CODE = { Angol: "EN", Magyar: "HU", "Német": "DE" };
// Each source's reply, read into 1 shape: id, title, company, url, geo, level, text, at, pay, src.
const got = async (url, name) => { const r = await fetch(url); if (!r.ok) throw new Error("HTTP " + r.status + " for " + name + ": " + (await r.text()).slice(0, 200)); return r; };
const fromJobicy = d => (Array.isArray(d?.jobs) ? d.jobs : []).map(j => ({ id: "jc" + j.id, title: plain(j.jobTitle), company: plain(j.companyName), url: j.url, geo: j.jobGeo, level: j.jobLevel,
  text: plain(j.jobExcerpt) + " " + String(j.jobDescription || "").slice(0, 20000), at: Date.parse(j.pubDate) || 0, pay: salaryOf(j.salaryMin, j.salaryMax, j.salaryCurrency, j.salaryPeriod), src: "Jobicy" }));
const fromHima = d => (Array.isArray(d?.jobs) ? d.jobs : []).map(j => ({ id: "hm" + (j.guid || j.title), title: plain(j.title), company: plain(j.companyName), url: j.guid || j.applicationLink,
  geo: (j.locationRestrictions || []).join(", ") || "Anywhere", level: (j.seniority || []).join(" ").replace(/entry-level/i, "junior"),
  text: plain(j.excerpt) + " " + String(j.description || "").slice(0, 20000), at: (+j.pubDate || 0) * 1000, pay: salaryOf(j.minSalary, j.maxSalary, j.currency, j.salaryPeriod || "yearly"), src: "Himalayas" }));
const tag = (x, name) => { const m = new RegExp("<" + name + ">([\\s\\S]*?)</" + name + ">").exec(x); return m ? m[1].replace(/^<!\[CDATA\[|\]\]>$/g, "").trim() : ""; };
const fromWwr = xml => [...String(xml).matchAll(/<item>([\s\S]*?)<\/item>/g)].slice(0, 40).map(([, x]) => { const full = plain(tag(x, "title")), i = full.indexOf(": ");
  return { id: "wr" + tag(x, "guid"), title: i > 0 ? full.slice(i + 2) : full, company: i > 0 ? full.slice(0, i) : "", url: tag(x, "link"), geo: tag(x, "region") || "Anywhere", level: "",
    text: plain(plain(tag(x, "description"))).slice(0, 20000), at: Date.parse(tag(x, "pubDate")) || 0, pay: "", src: "WWR" }; });
const fromNomads = d => (Array.isArray(d) ? d : []).filter(j => /develop|engineer|programm/i.test((j.category_name || "") + " " + (j.title || ""))).slice(0, 60).map(j => ({ id: "wn" + j.url, title: plain(j.title),
  company: plain(j.company_name), url: j.url, geo: j.location || "Anywhere", level: "", text: String(j.tags || "") + " " + String(j.description || "").slice(0, 20000), at: Date.parse(j.pub_date) || 0, pay: "", src: "Nomads" }));
// A HN post: its first line holds "Company | Role | Place | REMOTE | Pay". It is remote, hybrid or on site; hybrid and on-site posts count only in Hungary.
const fromRemoteOk = d => (Array.isArray(d) ? d : []).filter(j => j && j.position && j.id).map(j => ({ id: "ro" + j.id, title: plain(j.position), company: plain(j.company), url: j.url,
  geo: j.location || "Anywhere", level: (j.tags || []).join(" "), text: (j.tags || []).join(" ") + " " + String(j.description || "").slice(0, 20000), at: Date.parse(j.date) || 0,
  pay: salaryOf(j.salary_min, j.salary_max, "USD", "yearly"), src: "RemoteOK" }));
// JobSpy feed: Budapest jobs from Indeed, LinkedIn and Google, remote ones from Arbeitnow and Remotive.
const FEED_SRC = { indeed: "Indeed", linkedin: "LinkedIn", google: "Google", arbeitnow: "Arbeitnow", remotive: "Remotive" }; // Remote, hybrid (by its text) or on-site.
const fromJobSpy = d => (Array.isArray(d?.jobs) ? d.jobs : []).map(j => {
  const text = String(j.text || ""), mode = j.remote ? "Távmunka" : /hybrid|hibrid/i.test(j.title + " " + text) ? "Hibrid" : "Irodai";
  return { id: "js" + j.id, title: plain(j.title), company: plain(j.company), url: j.url, geo: j.location || "Hungary",
    level: String(j.level || "").replace(/mid-senior level/i, "").replace(/entry level|internship/i, "junior"), text: String(j.type || "") + " " + text,
    at: Date.parse(j.posted) || 0, pay: salaryOf(j.min, j.max, j.currency, j.interval), src: FEED_SRC[String(j.site || "").toLowerCase()] || "Indeed", mode }; });
// Get on Board: fully remote jobs, and those whose countries include Hungary.
const fromGob = d => (Array.isArray(d?.data) ? d.data : []).map(j => { const a = j.attributes || {}, m = String(a.remote_modality || ""), countries = (a.countries || []).join(", ");
  const mode = m === "fully_remote" || (a.remote && m !== "remote_local") ? "Távmunka" : m.includes("hybrid") ? "Hibrid" : "Irodai";
  return { id: "gb" + j.id, title: plain(a.title), company: plain(a.company?.data?.attributes?.name), url: j.links?.public_url, level: "",
    geo: mode === "Távmunka" ? "Anywhere" : (/hungary/i.test(countries) ? "Hungary" : ""), text: plain(a.title) + " " + String(a.description || "").slice(0, 20000),
    at: (+a.published_at || 0) * 1000, pay: salaryOf(a.min_salary, a.max_salary, "USD", "monthly"), src: "GetOnBrd", mode }; });
const fromHn = (d, story) => (Array.isArray(d?.hits) ? d.hits : []).filter(h => String(h.parent_id) === String(story) && h.comment_text).slice(0, 100).map(h => {
  const html = String(h.comment_text), head = plain(html.split(/<p>/i)[0].replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim(), parts = head.split("|").map(x => x.trim()).filter(Boolean);
  const role = parts.find((x, i) => i > 0 && /develop|engineer|programm|frontend|backend|full.?stack|software/i.test(x)), money = /[$€£]\s?\d{2,3}(?:[.,]\d)?k?\s?[-–]\s?[$€£]?\s?\d{2,3}(?:[.,]\d)?k/i.exec(head);
  const mode = /remote/i.test(head) ? "Távmunka" : /hybrid/i.test(head) ? "Hibrid" : "Irodai";
  return role ? { id: "hn" + h.objectID, title: role.slice(0, 60), company: (parts[0] || "").slice(0, 40), url: "https://news.ycombinator.com/item?id=" + h.objectID,
    geo: mode === "Távmunka" ? head : (/hungary|budapest/i.test(head) ? head : ""), level: "", text: plain(html.replace(/<[^>]+>/g, " ")).slice(0, 8000), at: (+h.created_at_i || 0) * 1000,
    pay: money ? money[0].replace(/\s/g, "").replace("-", "–") : "", src: "HN", mode } : null; }).filter(Boolean);

widget = {
  layout: 2,
  initialState: { jobs: [], on: {}, saved: [], view: "jobs" }, refreshMinutes: 60,
  async load(ctx) {
    // Each source on its own: one that fails or answers in another shape gives no jobs this time; only when all fail does the load fail.
    const safe = p => p.catch(e => { failed.push(String(e.message || e)); return []; }), failed = [];
    const lists = await Promise.all([
      ...["hungary", "europe"].map(async g => fromJobicy(await (await got(JOBICY + g, "Jobicy")).json())),
      ...["developer", "software%20engineer", "junior%20developer"].map(async q => fromHima(await (await got(HIMA(q), "Himalayas")).json())),
      ...["developer", "engineer"].map(async q => fromHima(await (await got(HIMA_HU(q), "Himalayas")).json())),
      (async () => fromWwr(await (await got(WWR, "We Work Remotely")).text()))(),
      (async () => fromNomads(await (await got(NOMADS, "Working Nomads")).json()))(),
      (async () => { const th = await (await got(HN_THREADS, "HN threads")).json(), story = (th?.hits || []).find(h => /who is hiring/i.test(h.title || ""));
        return story ? fromHn(await (await got(HN_POSTS(story.objectID), "HN posts")).json(), story.objectID) : []; })(),
      ...["java", "typescript", "junior"].map(async t2 => fromRemoteOk(await (await got(REMOTEOK(t2), "RemoteOK")).json())),
      (async () => fromJobSpy(await (await got(JOBSPY, "JobSpy")).json()))(),
      (async () => fromGob(await (await got(GETONBRD, "Get on Board")).json()))()].map(safe));
    if (lists.every(l => !l.length) && failed.length) throw new Error(failed[0]);
    // "Új": a job keeps the time it was first seen. After the first load a job is new for a day from when it came in.
    const prev = new Map((ctx.state.jobs || []).map(j => [j.id, j.seenAt])), had = prev.size > 0;
    const by = new Map(), seenTitle = new Set();
    for (const j of lists.flat()) { if (!j.title || by.has(j.id)) continue;
      // Not a software job, or posted over 60 days ago: left out.
      if (!DEVJOB.test(j.title) || NOTDEV.test(j.title) || (j.at && ctx.now - j.at > 60 * DAY)) continue;
      // The same job on 2 sites counts once.
      const same = (j.title + "|" + j.company).toLowerCase(); if (seenTitle.has(same)) continue;
      // Only jobs that someone in Hungary may apply for.
      const place = placeOf(j.geo); if (!place.hu) continue;
      const text = j.title + " " + j.text, level = String(j.level || "");
      const lvl = SENIOR.test(j.title) || /senior|director|manager/i.test(level) ? "Senior" : /junior/i.test(level) || JUNIOR.test(j.title) ? "Junior" : "Medior";
      // Senior jobs are kept only while the Senior badge is on: then every kept job can show.
      if (lvl === "Senior" && !isOn(ctx.state, "Senior")) continue;
      seenTitle.add(same);
      const langs = ["Angol", ...(/hungarian|magyar/i.test(text) ? ["Magyar"] : []), ...(/\bgerman\b|deutsch/i.test(text) ? ["Német"] : [])];
      by.set(j.id, { id: j.id, title: j.title, company: j.company || "Ismeretlen cég", url: /^https:\/\/[^\s]+$/.test(j.url || "") ? j.url : "https://jobicy.com/jobs",
        at: j.at, ...place, lvl, pay: j.pay, src: j.src, mode: j.mode || "Távmunka", seenAt: prev.get(j.id) ?? (had ? ctx.now : j.at), techs: TECH.filter(x => x.re.test(text)).map(x => x.k), langs,
        roles: (r => r.length ? r : ["Más"])(ROLES.filter(x => x.re.test(j.title)).map(x => x.k)) }); }
    ctx.state.total = by.size;
    // Keep a large pool, so the filters choose from all of it; only the drawing is capped (see "rows" in render).
    ctx.state.jobs = [...by.values()].sort((a, b) => b.at - a.at).slice(0, 100);
  },
  leftOut: { small: ["refresh", "toggle", "save", "view"] },
  actions: {
    async refresh(ctx) { await widget.load(ctx); },
    async toggle(ctx, args) { const k = args?.k; if (!ALL[k]) return; ctx.state.on[k] = !isOn(ctx.state, k); if (k === "Senior") await widget.load(ctx); },
    save(ctx, args) { const s = ctx.state, i = s.saved.findIndex(x => x.id === args?.id);
      if (i >= 0) s.saved.splice(i, 1); else { const n = s.jobs.find(x => x.id === args?.id); if (n) s.saved.unshift({ ...n }); s.saved = s.saved.slice(0, 14); } },
    view(ctx, args) { if (["jobs", "saved", "filters"].includes(args?.to)) ctx.state.view = args.to; },
  },
  extraWide: ctx => widget.render(ctx),
  // The Lock Screen: how many jobs that match the filters came in today.
  lockScreen: {
    circular: ctx => VStack({ spacing: 0 }, Icon("briefcase", { font: 14, label: "Állások" }), Text(String(todayCount(ctx)), { font: 20, weight: "bold", lineLimit: 1, minScale: 0.6 })),
    rectangular: ctx => { const n = todayCount(ctx), top = shownOf(ctx)[0];
      return VStack({ align: "leading", spacing: 0, maxWidth: "infinity", frameAlign: "leading" },
        HStack({ spacing: 4 }, Icon("briefcase", { font: 14 }), Text("Állások", { font: 15, weight: "semibold" })),
        Text(n + " új ma", { font: 15, lineLimit: 1, minScale: 0.6 }),
        Text(top ? top.title : "Nincs még állás", { font: 15, color: "secondary", lineLimit: 1, minScale: 0.6 })); },
    inline: ctx => Text(todayCount(ctx) + " új állás ma"),
  },
  render(ctx) {
    const W = ctx.width, H = ctx.height, f = ctx.family, s = ctx.state, wide = f === "extraWide", w = W - 40, compact = f === "medium", titleH = 36;
    const view = s.view || "jobs", isSaved = id => s.saved.some(x => x.id === id);
    // All jobs that match the filters, for the counts; the newest 18 of them are drawn, as the iPhone draws no more rows.
    const shown = shownOf(ctx), rows = shown.slice(0, wide && view === "filters" ? 14 : 18);
    const fresh = t("Új", 13, "bold", { color: SUN, background: "#FFD15C2E", cornerRadius: 9, height: 18, padding: { horizontal: 8 }, fixedSize: true });
    const base = { ...root, spacing: 0, align: "leading" };
    const techOf = j => j.techs.find(k => isOn(s, k)) || j.techs[0];
    const dot = k => Circle({ fill: ALL[k]?.c || SUN, width: 9, height: 9 });
    // The work mode pill: Távmunka in green, Hibrid in blue, Irodai in orange, each a soft tint of its color.
    const pill = j => { const m = j.mode || "Távmunka", c = MODE_COLOR[m] || REMOTE; return t(m, 13, "bold", { color: c, background: c + "2E", cornerRadius: 9, height: 18, padding: { horizontal: 10 }, fixedSize: true }); };
    const again = icon("arrow-clockwise", "Frissítés", "refresh", {}, { frameAlign: "trailing" });
    // The filters: grids of badges of equal width, 3 to a row. Full color is on, an outline is off.
    const bh = 32;
    const badge = (x, bw) => Button({ action: "toggle", args: { k: x.k } }, isOn(s, x.k)
      ? t(x.label || x.k, 13, "bold", { color: DARK, lineLimit: 1, minScale: 0.8, padding: { horizontal: 10 }, height: bh, width: bw, textAlign: "center", background: x.c, cornerRadius: 8, label: (x.label || x.k) + ", be" })
      : t(x.label || x.k, 13, "semibold", { color: x.c, lineLimit: 1, minScale: 0.8, padding: { horizontal: 10 }, height: bh, width: bw, textAlign: "center", border: { color: x.c, width: 1.5 }, cornerRadius: 8, label: (x.label || x.k) + ", ki" }));
    const grid = (list, cw) => { const bw = Math.floor((cw - 16) / 3), rows = [];
      for (let i = 0; i < list.length; i += 3) rows.push(HStack({ spacing: 8, height: 36, maxWidth: "infinity", frameAlign: "leading" }, list.slice(i, i + 3).map(x => badge(x, bw))));
      return rows; };
    const label = s2 => t(s2, 13, "semibold", { color: MUTED, height: 18, frameAlign: "bottomLeading", ...LEFT, padding: { bottom: 2 } });
    // Large and up: a page of the List holds whole groups, each with its name over its badges, so a name never stands alone.
    // As many pages as fit share the List's height, so whole pages fill it.
    const fAvail = H - 40 - titleH - 20 - 30, pageH = Math.floor(fAvail / Math.max(1, Math.floor(fAvail / 162)));
    const page = (gs, cw) => VStack({ align: "leading", spacing: 0, height: pageH, maxWidth: "infinity", frameAlign: "topLeading" }, gs.flatMap(i => [label(GROUPS[i][0]), ...grid(GROUPS[i][1], cw)]));
    const done = Button({ action: "view", args: { to: "jobs" } }, HStack({ spacing: 4, height: 32, padding: { horizontal: 10 }, background: INK, cornerRadius: 16 }, Icon("check", { font: 15, weight: "bold", color: DARK }), t("Kész", 13, "bold", { color: DARK })));
    const filters = (cw, small) => small
      ? List({ id: "filters", spacing: 0 }, Header({ height: 32, spacing: 8 }, t("Szűrők", 17, "semibold", { minScale: 0.8, ...LEFT }), done), GROUPS.flatMap(([, list]) => grid(list, cw)))
      : VStack({ align: "leading", spacing: 0, width: cw, maxHeight: "infinity" },
          HStack({ height: titleH, maxWidth: "infinity", spacing: 4 }, t("Szűrők", 28, "bold", LEFT), wide ? HStack({ spacing: 8 }, icon("check", "Kész", "view", { to: "jobs" }), again) : done),
          second(shown.length + " találat", 15, { height: 20, ...LEFT }),
          List({ id: "filters", spacing: 0 }, PAGES.map(gs => page(gs, cw))));
    // The corner beside the title: filters, saved or jobs, refresh. The same 3 slots in each view.
    const corner = savedView => HStack({ spacing: 8 }, icon("sliders-horizontal", "Szűrők", "view", { to: "filters" }),
      wide ? null : savedView ? icon("briefcase", "Állások", "view", { to: "jobs" }) : icon("bookmark-simple", "Mentett állások", "view", { to: "saved" }),
      savedView && !wide ? icon("arrow-clockwise", "Frissítés", "refresh", {}, { hidden: true, frameAlign: "trailing" }) : again);
    const quiet = (name, a, b) => VStack({ align: "leading", spacing: 8, ...FULL, padding: { top: 8 } }, compact ? null : Icon(name, { font: 28, style: "duotone", color: INK, fill: SUN }), Spacer({ minLength: 0 }), t(a, 17, "semibold", { lineLimit: 2 }), second(b, 15, { lineLimit: 2 }));
    const empty = savedView => savedView ? quiet("bookmarks-simple", "Nincs mentett állás", "A könyvjelzővel menthetsz")
      : quiet("briefcase", !s.jobs.length ? (ctx.loadError ? "Most nincs adat" : "Betöltés") : "Nincs találat", !s.jobs.length ? (ctx.loadError ? "Hamarosan újra" : "Egy pillanat") : "Kapcsolj be több szűrőt");
    // A job: its title, then 2 lines. Rows stand close, as in Tech hírek.
    // The row height never depends on the data: a title always has room for 2 lines, so a long title from a new source does not push rows off the page.
    // 15 pt when the longest title fits 2 lines, else 13 pt; a title longer than that shrinks a little in its 2 lines.
    const rowsOf = (items, cw, avail, lean) => { const tw = cw - 40, longest = Math.max(1, ...items.map(j => j.title.length)), size = need(longest, tw, 15) <= 2 ? 15 : 13,
        bl = 2, min = Math.ceil(bl * 15 * 1.2) + (lean ? 1 : 2) * 21 + 6, k = Math.max(1, Math.floor(avail / min)), rh = Math.floor(avail / k);
      return items.map(j => { const on = isSaved(j.id), kw = techOf(j);
        // A hairline under each job, as in Tech hírek, so the jobs stand apart.
        return VStack({ align: "leading", spacing: 0, height: rh, maxWidth: "infinity" }, HStack({ spacing: 8, maxWidth: "infinity", maxHeight: "infinity", align: "center" },
            Link(j.url, VStack({ align: "leading", spacing: 3, maxWidth: "infinity", frameAlign: "leading" }, t(j.title, size, "semibold", { lineLimit: bl, lineGap: 0, minScale: 0.8, ...LEFT }),
              // Line 1: the yellow "Új" pill for a new job, the tech and the company that posted it.
              HStack({ spacing: 6, height: 18, maxWidth: "infinity", frameAlign: "leading" }, isNew(j, ctx.now) ? fresh : null, kw ? dot(kw) : null,
                second((kw ? kw + " · " : "") + j.company + (j.langs.length > 1 ? " · " + j.langs.map(l => LANG_CODE[l] || l).join("/") : ""), 13, { minScale: 0.7, ...LEFT })),
              // Line 2: the remote pill, the salary when the ad has one (else the age), and the site it came from. Languages other than English stand on line 1.
              lean ? null : HStack({ spacing: 6, height: 18, maxWidth: "infinity", frameAlign: "leading" }, pill(j),
                j.pay ? t(j.pay, 13, "semibold", { color: SUN, fixedSize: true }) : t(ago(j.at, ctx.now), 13, "regular", { color: MUTED, fixedSize: true }),
                t("· " + (j.src || "Jobicy"), 13, "regular", { color: MUTED, fixedSize: true })))),
            Button({ action: "save", args: { id: j.id }, layoutPriority: 1 }, Icon("bookmark-simple", { label: (on ? "Mentve, " : "Mentés, ") + j.title + ", " + j.company, font: 17, width: 32, height: 32, style: on ? "fill" : undefined, color: on ? SUN : INK }))), Divider({ color: "#FFFFFF24" })); }); };
    const listBlock = (items, cw, title, count, savedView, id, withCorner) => compact
      ? ZStack({ align: "topTrailing", width: cw, maxHeight: "infinity" },
          items.length ? List({ id, spacing: 0 }, Header({ height: 32, padding: { trailing: 120 } }, t(savedView ? items.length + " mentett" : shown.length + " állás", 17, "semibold", { minScale: 0.8, ...LEFT })), rowsOf(items, cw, H - 72, true))
            : VStack({ ...FULL }, HStack({ height: 32, maxWidth: "infinity" }, t(title, 17, "semibold", LEFT)), empty(savedView)),
          corner(savedView))
      : VStack({ align: "leading", spacing: 0, width: cw, maxHeight: "infinity" },
          HStack({ height: titleH, maxWidth: "infinity", spacing: 4 }, t(title, 28, "bold", LEFT), withCorner ? corner(savedView) : null),
          second(count, 15, { height: 20, minScale: 0.8, ...LEFT }),
          items.length ? List({ id, spacing: 0 }, rowsOf(items, cw, H - 40 - titleH - 20 - 38)) : empty(savedView));
    const countLine = shown.length + " állás · " + (s.total || s.jobs.length) + " összesen · " + SOURCES.length + " forrás";
    // small: 1 job a page: its title and the remote pill.
    if (f === "small") { const h = H - 64;
      if (!shown.length) return VStack(base, quiet("briefcase", "Állások", s.jobs.length ? "Nincs találat" : ctx.loadError ? "Hamarosan újra" : "Egy pillanat"));
      return VStack({ ...base, padding: { horizontal: 4, bottom: 4 } }, List({ id: "jobs", spacing: 0 }, shown.slice(0, 40).map(j => VStack({ align: "leading", spacing: 0, height: h, maxWidth: "infinity" },
        t(j.title, need(j.title.length, w, 15) <= 4 ? 15 : 13, "bold", { lineLimit: 5, lineGap: 0, minScale: 0.8, ...LEFT, maxHeight: "infinity", frameAlign: "topLeading" }),
        Link(j.url, HStack({ height: 32, maxWidth: "infinity", frameAlign: "leading", opacity: 0.7 }, pill(j))))))); }
    // iPad: the jobs at the left; the saved jobs, or the filters, at the right.
    if (wide) { const cw = (W - 72) / 2;
      return HStack({ ...base, spacing: 32, align: "top" }, listBlock(rows, cw, "Állások", countLine, false, "jobs", false),
        view === "filters" ? filters(cw, false) : listBlock(s.saved.slice(0, 2), cw, "Mentett", s.saved.length + " mentett állás", true, "saved", true)); }
    if (view === "filters") return VStack({ ...base, padding: compact ? { horizontal: 4, top: 4 } : 4 }, filters(w, compact));
    const saving = view === "saved";
    return VStack({ ...base, padding: { horizontal: 4, top: 4, bottom: compact ? 4 : 0 } },
      listBlock(saving ? s.saved : rows, w, saving ? "Mentett" : "Állások", saving ? s.saved.length + " mentett állás" : countLine, saving, saving ? "saved" : "jobs", true));
  },
};
