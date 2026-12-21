# Claude iPhone widgetek

Saját iPhone Home Screen widgetjeim, amiket a Claude iOS appban készítettem. Egységes fekete dizájnt kaptak sárga kiemelésekkel, néhányuk hátterében pedig egy saját fotóból készült ASCII-rajz van. Mindegyik a saját mappájában található, külön README-vel, ami részletesen leírja, hogyan működik.

> Az előnézeti képek mintaadatokkal készültek (kitalált események, hírek és időjárás). A Junior állások képén a saját JobSpy feedem nyilvános hirdetései látszanak.

---

## 📇 [Szókártyák](szokartyak)

<img src="szokartyak/preview.png" width="200" align="right" alt="Szókártyák">

Minden nap új szavak angolul, németül vagy spanyolul. A kártyán ott van a szó IPA-kiejtéssel, a szófaja és egy példamondat, a **Magyarul** gombra koppintva pedig megfordul, és megmutatja a jelentést. A hangszóró gomb felolvastatja a szót, a menüből visszanézhetők a korábbi napok szavai.

**Adat:** beépített szólista, nincs hálózati hívás.

<br clear="right">

---

## 📅 [Mai naptár](mai-naptar)

<img src="mai-naptar/preview.png" width="420" alt="Mai naptár">

A Google Calendar mai és holnapi eseményei a havi naptár mellett. Az események a Google-ben beállított színüket kapják, a folyamatban lévő eseménynél egy sárga sáv mutatja, hol tart. Ha már nincs több program, egy napi motivációs idézet kerül a lista helyére. A háttérben a két kutyám ASCII-rajza látható.

**Adat:** Google Calendar connector.

<br clear="right">

---

## 💻 [Napi LeetCode](napi-leetcode)

Minden nap egy LeetCode-feladat a kiválasztott témákból (adatszerkezetek, algoritmusok, frontend, backend). Mutatja a feladat leírását és egy példát tesztesetként, a megoldás pedig koppintásra nyílik ki egy kódszerkesztő-szerű panelen. A korábbi feladatok előzményként visszanézhetők.

**Adat:** [doocs/leetcode](https://github.com/doocs/leetcode) (CC BY-SA 4.0).

<p>
  <img src="napi-leetcode/preview-feladat.png" width="300" alt="Napi LeetCode – feladat">
  <img src="napi-leetcode/preview-megoldas.png" width="300" alt="Napi LeetCode – megoldás">
</p>

---

## 🎧 [Mit hallgass](mit-hallgass)

<img src="mit-hallgass/preview.png" width="200" align="right" alt="Mit hallgass">

Zeneajánló két „kazettával”. Az **Edzés** öt ország toplistáiról gyűjti össze a techno, house és electronic számokat, a **Trendi** a magyar top 30-at mutatja. Felül a nap száma áll, és bármelyik szám egy koppintással megnyílik a YouTube Musicban.

**Adat:** Apple Music toplista RSS.

<br clear="right">

---

## 📰 [Tech hírek](ai-hirek)

<img src="ai-hirek/preview.png" width="300" align="right" alt="Tech hírek">

AI-, programozási és szoftverfejlesztési hírek a Hacker Newsról, színes kulcsszó-jelvényekkel szűrve. A legfrissebb hír kiemelt kártyát kap, a gyártók saját oldalairól jövő hírek sárga pecsétet, és bármelyik hír elmenthető későbbre.

**Adat:** Hacker News (Algolia API).

<br clear="right">

---

## 💼 [Junior állások](junior-allasok)

<img src="junior-allasok/preview.png" width="300" align="right" alt="Junior állások">

Junior fejlesztői állások több mint 8 forrásból (Jobicy, Himalayas, RemoteOK, HN „Who is hiring?”, LinkedIn, Indeed és mások), csak olyanok, amikre Magyarországról is lehet jelentkezni. Szűrni lehet technológiára, szerepkörre, nyelvre, szintre és munkavégzési módra, az új állások pedig „Új” jelvényt kapnak.

**Adat:** ingyenes állás API-k és egy saját JobSpy feed (GitHub Action).

<br clear="right">

---

## 🌤️ [Ma és időjárás](ma-es-idojaras)

<img src="ma-es-idojaras/preview.png" width="200" align="right" alt="Ma és időjárás">

Egy pillantásra megmutatja, milyen nap van és milyen most az idő: a jelenlegi hőfokot ikonnal, a napi minimumot és maximumot, a nagyobb méretekben pedig óránkénti és heti előrejelzést is.

**Adat:** Open-Meteo.

<br clear="right">

---

## Felépítés

Minden widget mappájában a következő fájlok vannak:

- `widget.js`: a widget kódja (megjelenítés, adatlekérés, interakciók)
- `widget.json`: a widget leírása (név, eredeti prompt, kinézet, használt API-k, frissítési gyakoriság)
- `preview.png`: előnézeti kép (a Napi LeetCode-nál kettő: `preview-feladat.png` és `preview-megoldas.png`)
- `README.md`: részletes leírás a működésről

A widgetek a Claude app widget-futtatókörnyezetében futnak, önállóan (böngészőben vagy Node-ban) nem indíthatók el. A legtöbb widget Small, Medium, Large, Extra large (iOS 27+) és iPad méretben is működik, több közülük Lock Screenen is.
