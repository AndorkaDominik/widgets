# Ma és időjárás

<img src="preview.png" width="200" alt="Ma és időjárás előnézet">

*Small méret, mintaadatokkal.*

Bal oldalon az, hogy milyen nap van, jobb oldalon a mostani hőmérséklet időjárás-ikonnal és a mai minimummal és maximummal.

## Funkciók

- **Felső sáv:** balra a nap és a dátum, jobbra a jelenlegi hőfok egy kis ikonnal.
- **Small:** az iPhone saját időjárás widgetjének elrendezését követi: a hely egy nyíllal, nagy hőfok, ikon, az idő szavakban, és a napi max/min.
- **Large és nagyobb:** a következő órák, alatta a napok, mindegyiknél egy sáv, ami a hét skáláján mutatja a napi hőmérséklet-tartományt.
- **iPad:** heti előrejelzés.
- **Lock Screen:** a mostani hőfok.

## Hogyan működik

- Az [Open-Meteo](https://open-meteo.com) ingyenes API-ját használja (`api.open-meteo.com`), ehhez nem kell kulcs. A helyet a telefon helymeghatározásából veszi.
- Az égbolt ikonja egyszerű, egyszínű, az iPhone saját időjárás-appjának stílusában.
- 30 percenként frissít az időjárás, a dátum pedig óra alapú frissítéssel vált.
- Háttér: egy fotóból kivágott portré (fej és váll) ASCII-rajzként, 0–9 közötti fényerő-rácsból. A jobb alsó sarokban áll, legfeljebb a szélesség 3/5-éig, hogy a bal oldali szöveg tiszta maradjon.

## Méretek

Small, Medium, Large, Extra large (iOS 27+), iPad extra large és Lock Screen.

## Fájlok

- `widget.js`: a widget kódja
- `widget.json`: név, eredeti prompt, kinézet, frissítési gyakoriság
