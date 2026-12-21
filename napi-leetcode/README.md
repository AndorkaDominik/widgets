# Napi LeetCode

<p>
  <img src="preview-feladat.png" width="300" alt="Napi LeetCode – feladat és bemenetek">
  <img src="preview-megoldas.png" width="300" alt="Napi LeetCode – megoldás">
</p>

*Large méret, mintaadatokkal: balra a feladat a példa bemenetével és kimenetével, jobbra a kinyitott Java megoldás.*

Minden nap egy LeetCode-feladat a kiválasztott témákból, koppintásra a megoldással.

## Funkciók

- **A nap feladata:** sorszám, cím, nehézség (Könnyű / Közepes / Nehéz), a teljes feladatleírás és egy példa tesztesetként (bemenet és kimenet monospace betűvel, sötét háttéren).
- **Megoldás:** egy sötét „szerkesztő” panel, ami koppintásra nyílik ki, kiemelt kulcsszavakkal, a kiválasztott nyelven.
- **Következő:** egy gombnyomással jön a következő feladat.
- **Témák három csoportban:** adatszerkezetek, algoritmusok, valamint frontend (JavaScript) és backend (SQL, szálkezelés). Témánként ki-be kapcsolható, de egy mindig bekapcsolva marad.
- **Előzmények:** a korábban mutatott feladatok listája, mindegyik a saját oldalára linkel.

## Hogyan működik

- A feladatokat és a megoldásokat a [doocs/leetcode](https://github.com/doocs/leetcode) nyílt gyűjteményből olvassa (CC BY-SA 4.0) a `raw.githubusercontent.com` címről.
- A kódban egy tömör feladatlista van: `[LeetCode-szám, cím, nehézség, témák base-36 indexként]`. Mindegyikről ellenőrizve van, hogy létezik az oldala a gyűjteményben.
- A nap feladatát a dátumból választja a bekapcsolt témák közül, a Következő gomb innen lép tovább egyet.
- Egy oldal beolvasásakor kiszedi a címet, a nehézséget, a címkéket, a feladatot, az első példát és az első megoldás kódját. A kódot keskeny panelre formázza: kiveszi a keret kommentjeit és a körülötte lévő osztályt, 2 szóközös behúzást használ, a hosszú sorokat pedig szóköznél töri és `↵` jellel jelöli.
- SQL-feladatoknál a táblák leírását átugorja, a szöveg a „Write a solution” résznél kezdődik.

## Méretek

Small és Medium méretben a feladat és a megoldás között lehet váltani. Large és Extra large (iOS 27+) méretben három fül van (Feladat, Példa, Megoldás). iPaden bal oldalon a feladat, jobb oldalon a megoldás.

## Fájlok

- `widget.js`: a widget kódja
- `widget.json`: név, eredeti prompt, kinézet, frissítési gyakoriság
