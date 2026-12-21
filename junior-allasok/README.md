# Junior állások

<img src="preview.png" width="300" alt="Junior állások előnézet">

*Large méret, a JobSpy feed valódi, nyilvános hirdetéseivel.*

Junior szoftverfejlesztői állások több ingyenes forrásból összegyűjtve, olyanok, amikre Magyarországról is lehet jelentkezni. A dizájn a Tech hírek widgetét követi.

## Funkciók

- **Állás lista:** „Állások” cím a darabszámokkal. Soronként a pozíció, a technológia és a cég, alatta a munkavégzés módja (Távmunka zöld, Hibrid kék, Irodai narancs), a fizetés (ha a hirdetésben szerepel) vagy a hirdetés kora, és a forrás.
- **Új jelvény:** egy állás attól számítva egy napig „Új”, hogy a widget először látta.
- **Szűrők:** a csúszkák gombbal nyílnak a színes jelvényrácsok. Lehet szűrni technológiára, szerepkörre, nyelvre és szintre, helyre, munkavégzési módra, forrásra, és van néhány extra szűrő is.
- **Mentett állások:** a könyvjelzővel félre lehet tenni egy állást.
- **Lock Screen:** hány, a szűrőknek megfelelő állás jött ma.

## Hogyan működik

- **Források:** Jobicy, Himalayas, We Work Remotely, Working Nomads, a Hacker News havi „Who is hiring?” szála, RemoteOK, Get on Board, valamint egy saját JobSpy feed. Ez utóbbi egy GitHub Actionben fut 6 óránként, és a budapesti Indeed, LinkedIn és Google Jobs állásokat, illetve az Arbeitnow és a Remotive remote állásait gyűjti egy `jobs.json` fájlba.
- Minden forrás válaszát egy közös formára alakítja: id, cím, cég, url, hely, szint, szöveg, időpont, fizetés, forrás. Ha egy forrás hibát ad, azt kihagyja, és a betöltés csak akkor hiúsul meg, ha mindegyik elbukik.
- **Szűrési szabályok:**
  - csak szoftveres pozíciók maradnak (a címnek fejlesztői szerepet kell megneveznie),
  - a 60 napnál régebbi hirdetések kiesnek,
  - ugyanaz az állás két oldalról csak egyszer számít,
  - csak olyan állások maradnak, amikre Magyarországról is lehet jelentkezni,
  - a senior állások csak akkor látszanak, ha a Senior jelvény be van kapcsolva.
- A HN-posztok első sorát („Cég | Pozíció | Hely | REMOTE | Fizetés”) bontja szét. Hibrid és irodai posztot csak magyarországi helyszínnel tart meg.
- A sorok magassága nem függ az adattól: a címnek mindig 2 sornyi helye van, így egy hosszú cím nem tolja le a többi állást.
- Óránként frissít.

## Méretek

Small (oldalanként egy állás), Medium, Large, Extra large (iOS 27+), iPad (bal oldalon az állások, jobb oldalon a mentettek vagy a szűrők) és Lock Screen.

## Fájlok

- `widget.js`: a widget kódja
- `widget.json`: név, eredeti prompt, kinézet, források, frissítési gyakoriság
