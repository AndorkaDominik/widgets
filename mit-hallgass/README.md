# Mit hallgass

<img src="preview.png" width="200" alt="Mit hallgass előnézet">

*Small méret, Edzés kazetta, mintaadatokkal.*

Zeneajánló widget két „kazettával”: edzős techno/electronic számok, vagy az, ami most a legtrendibb Magyarországon.

## Funkciók

- **Edzés kazetta:** a dance, electronic, house és techno számok a magyar, német, brit, holland és amerikai toplistákról, mindegyik egyszer, a legjobb helyezése szerint.
- **Trendi kazetta:** a magyar toplista első 30 száma.
- **A nap száma:** felül egy kiemelt ajánlás, ami naponta változik.
- **Egy koppintás:** minden szám a YouTube Music keresésében nyílik meg.
- **Kazettacímke:** a sárga címke mutatja az aktuális lista nevét és a számok számát, és koppintásra átvált a másik kazettára.

## Hogyan működik

- Az ingyenes Apple Music toplista RSS-t használja (`rss.marketingtools.apple.com`), ehhez nem kell API-kulcs. Az öt országos listát egyszerre tölti le.
- A címből leveszi a „(feat. …)” részt, és a vendégelőadót áttolja az előadó sorába. Ahol csak egy sor fér el, ott csak az első előadót írja ki.
- 3 óránként frissít, a nap száma pedig naponta vált.
- A többi widgettel közös a fekete dizájn: fekete alap, fehér szöveg, sárga kiemelés.

## Méretek

- **Small:** oldalanként egy szám, Play gombbal.
- **Medium:** a címke, alatta oldalanként 2 szám.
- **Large, Extra large, iPad:** felül a nap száma, alatta a lista lapozva.
- **Lock Screen:** az aktuális kazetta.

## Fájlok

- `widget.js`: a widget kódja
- `widget.json`: név, eredeti prompt, kinézet, frissítési gyakoriság
