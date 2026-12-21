# Mai naptár

<img src="preview.png" width="420" alt="Mai naptár előnézet">

*Medium méret, mintaadatokkal.*

Google Calendar widget a mai és holnapi eseményekkel, mellette a havi naptárral.

## Funkciók

- **Ma és holnap:** előbb a még hátralévő mai események, utána a holnapiak. Minden sor elején félkövér „Ma” (fehér) vagy „Holnap” (lila) jelzi a napot.
- **Folyamatban lévő esemény:** vékony sárga sáv tölt fel a kezdésétől a végéig. Ezt az iOS az óra alapján mozgatja, nem kell hozzá új adat.
- **Eseményszínek:** a cím a Google Calendarban beállított színt kapja (Lavender, Sage, Grape stb.), feketén olvasható árnyalatban.
- **Kinek a naptára:** kis kerek jelvény a név előtt, D (saját, kék) vagy E (megosztott, lila). Születésnapnál egy torta ikon is megjelenik.
- **Havi naptár:** hétfővel kezdődik, a mai nap halványkék korongon, a hétvége kicsit halványabb.
- **Napi idézet:** ha mára és holnapra nincs több esemény, egy angol motivációs idézet kerül a lista helyére, minden nap másik.
- **Lock Screen:** a mai hátralévő események száma és a következő esemény.

## Hogyan működik

- A Google Calendar connector `list_events` hívásával olvassa a fiók összes saját naptárát (az ünnepnapokat nem). A főnaptárnak kötelező válaszolnia, ha egy másik naptár hibát ad, azt az adott frissítésnél kihagyja.
- Az elutasított eseményeket nem mutatja, és a Basil (10-es) színű eseményeket szándékosan elrejti.
- A naptár-azonosítók a repóban placeholderek (`CALENDARS`, `OWN`, `TAGS`), saját használathoz ezeket a saját naptárad azonosítóira kell cserélni.
- 30 percenként frissít, a sárga folyamatsávot és a napváltást pedig óra alapú frissítés kezeli.
- Háttér: a két kutyám (egy shiba és egy beagle) fotójából készült ASCII-rajz, kétféle tónussal, hogy a pofájuk kirajzolódjon. A cellák száma úgy van belőve, hogy a widget az iPhone memóriakorlátja alatt maradjon.

## Méretek

Small, Medium, Large, Extra large (iOS 27+), iPad extra large és Lock Screen.

## Fájlok

- `widget.js`: a widget kódja
- `widget.json`: név, eredeti prompt, kinézet, connector és frissítési beállítások
