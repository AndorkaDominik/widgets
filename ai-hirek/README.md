# Tech hírek (AI hírek)

<img src="preview.png" width="300" alt="Tech hírek előnézet">

*Large méret, mintaadatokkal.*

Tech- és AI-hírek a világ minden tájáról: a Hacker Newson sokat szavazott cikkek, kulcsszavak szerint szűrve.

## Funkciók

- **Hírlista:** nagy „Tech hírek” cím a darabszámmal, alatta soronként a cím, a kulcsszó színes pöttyel, az oldal neve és a cikk kora.
- **FRISS kártya:** a legújabb hír egy kékes kártyán áll, amíg 6 óránál fiatalabb.
- **Kulcsszavak:** a csúszkák gombbal nyílik a kulcsszóoldal. Minden kulcsszó egy színes jelvény, ami koppintásra ki-be kapcsol (teli szín: be, csak körvonal: ki).
- **Mentett hírek:** a könyvjelzővel félre lehet tenni egy hírt a „Mentett” listába.
- **Gyártói oldalak:** ha a hír magától a gyártótól jön (például a saját blogjáról), sárga pecsétet kap.

## Hogyan működik

- A Hacker News Algolia keresőjét használja (`hn.algolia.com`). Minden kulcsszóhoz tartozik egy keresőszó, egy szín, egy minimális szavazatszám, és az, hogy alapból be van-e kapcsolva. Az MCP például a teljes névre („Model Context Protocol”) keres.
- Az oldalak nevét rövidíti, így a `devblogs.microsoft.com` például `microsoft.com`-ként jelenik meg.
- A cím alatti szám megmutatja, hány hírt adnak a bekapcsolt kulcsszavak, és hány jött össze összesen.
- A címek 15 pt-sek, ha a leghosszabb is kifér 2 sorban, különben 13 pt-sek, így Large méretben 4 hír fér el.
- 30 percenként frissít.

## Méretek

Small (oldalanként egy hír), Medium, Large, Extra large (iOS 27+). iPaden bal oldalon a hírek, jobb oldalon a mentettek vagy a kulcsszavak.

## Fájlok

- `widget.js`: a widget kódja
- `widget.json`: név, eredeti prompt, kinézet, frissítési gyakoriság
