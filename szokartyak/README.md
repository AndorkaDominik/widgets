# Szókártyák

<img src="preview.png" width="200" alt="Szókártyák előnézet">

*Small méret, mintaadatokkal.*

Napi szókártya-widget nyelvtanuláshoz. Minden nap új szavakat dob fel a kiválasztott nyelven, koppintásra megmutatja a magyar jelentést, egy újabb koppintással pedig jön a következő kártya.

## Funkciók

- **Három nyelv:** angol (haladó), német (B2–C1) és spanyol (kezdő–haladó), a menüből váltható.
- **Szókártya:** a szó talpas betűvel, a szófaja (fn., ige, mn., hsz., kif.), az IPA-kiejtése és egy példamondat.
- **Magyarul gomb:** megfordítja a kártyát, és megmutatja a jelentést.
- **Kiejtés:** a hangszóró gomb a Google Fordítóban nyitja meg a szót, ott egy koppintással felolvassa. Egy widget magától nem tud hangot lejátszani.
- **Korábbi szavak:** a menüből elérhető lista az elmúlt (legfeljebb 30) nap szavaival, a legújabbal kezdve.

## Hogyan működik

- A szólista a kódba van építve (`LANGS`): minden szó egy `[szó, szófaj, magyar jelentés, példamondat]` négyes, mellette külön tömbben a kiejtés.
- Hálózatot nem használ, a `load()` csak az első nap dátumát jegyzi meg, hogy a korábbi szavakat vissza lehessen listázni.
- A nap szavait a dátumból számolja: egy napfüggő kezdőpontból 7-es lépésekkel halad végig a listán, így addig nem ismétel szót, amíg az összes sorra nem került.
- A háttérben egy fotóból készült ASCII-rajz van: 0–9 közötti fényerő-rács, amit 1–2 vonásos apró karakterekkel rajzol ki három árnyalatban.
- A naptár widgettel közös a dizájn: fekete alap, sárga kiemelés.

## Méretek

Small, Medium, Large, Extra large (iOS 27+) és iPad extra large. Kis méretben egy oldalon egy szó fér el, a nagyobb méretekben a kártya mellett a gombok is látszanak, extra large-ban és iPaden pedig a korábbi szavak listája is.

## Fájlok

- `widget.js`: a widget kódja
- `widget.json`: név, eredeti prompt, kinézet, frissítési gyakoriság (naponta)
