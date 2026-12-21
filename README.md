# Claude iPhone widgetek

Saját Home Screen widgetjeim, amiket a Claude iOS appban készítettem. Minden mappában két fájl van:

- `widget.js` – a widget kódja (megjelenítés, adatlekérés, interakciók)
- `widget.json` – a widget leírása (név, eredeti prompt, kinézet, használt API-k, frissítési gyakoriság)

| Widget | Mit csinál | Adatforrás |
|---|---|---|
| [Szókártyák](szokartyak) | Napi szó, koppintásra a jelentése | beépített szólista |
| [Mai naptár](mai-naptar) | Mai és holnapi események + havi naptár | Google Calendar |
| [Napi LeetCode](napi-leetcode) | Napi LeetCode-feladat, koppintásra a megoldás | raw.githubusercontent.com |
| [Mit hallgass](mit-hallgass) | Napi zeneajánló (edzős techno / trendi számok) | Apple Music RSS |
| [AI hírek](ai-hirek) | Friss tech és AI hírek kulcsszavakkal | Hacker News (Algolia) |
| [Junior állások](junior-allasok) | Junior remote fejlesztői állások, szűrhető | Jobicy, Himalayas, RemoteOK, WWR stb. |
| [Ma és időjárás](ma-es-idojaras) | Mai nap + aktuális időjárás, min/max | Open-Meteo |

> A widgetek a Claude app widget-futtatókörnyezetében futnak, önállóan (böngészőben vagy Node-ban) nem indíthatók el.
