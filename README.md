# Årslabyrinten gjennom Mjøsverket

Vg2 kjemiprosess- og laboratoriefag 2027/2028. Et kart over skoleåret som sju haller med rom, porter og tre YFF-utestasjoner. Hver hall har en skiftbrief (presentasjon) med ett lysbilde per rom og en liste over filmer og ressurser.

Siden lagrer ingenting om elevene. Den viser bare innhold og hvor skiftlagene står.

## Filer

| Fil | Hva den er | Når du endrer den |
| --- | --- | --- |
| `index.html` | Selve siden | Sjelden |
| `app.js` | Logikken: kart, rom og presentasjoner | Sjelden |
| `data.js` | Alt innhold: haller, rom, lysbilder, ressurser og lenker til dørkoder | Når du vil endre et rom eller legge til en lenke |
| `status.json` | Navn på skiftlagene og hvilke porter de har passert | Etter hver port, og når lagene byttes |
| `.nojekyll` | Sørger for at GitHub Pages viser filene som de er | Aldri |

## Legge siden ut på GitHub Pages

1. Lag et nytt repository på github.com, for eksempel `aarslabyrint`.
2. Last opp alle filene fra zip-filen (Add file → Upload files). Ta med `.nojekyll`.
3. Gå til Settings → Pages. Velg «Deploy from a branch», branch `main` og mappen `/ (root)`. Lagre.
4. Etter et minutt eller to ligger siden på `https://BRUKERNAVN.github.io/aarslabyrint/`.

En gratis GitHub-konto gir en offentlig side. Bruk derfor lagnavn som «Skiftlag 1», ikke elevnavn, i `status.json`.

## Legge siden inn i Teams

1. Gå til kanalen i klasse-teamet og trykk **+** øverst (Legg til en fane).
2. Velg **Nettsted** og lim inn adressen fra GitHub Pages.
3. Gi fanen navnet «Årslabyrinten».

## Oppdatere lagene etter en port

Åpne `status.json` på GitHub, trykk blyanten og legg bokstaven til i listen for laget:

```json
{ "navn": "Skiftlag 1", "porter": ["F", "A"] }
```

Rekkefølgen på portene er F, A, G, B, R, E, V. Laget står i den første hallen der porten ikke er passert. Endre også `oppdatert` til dagens dato. Trykk «Commit changes», så er siden oppdatert etter kort tid.

Når lagene byttes ved YFF, kan du endre navnene og listene. Elevenes egen fremdrift føres i regnearket, ikke her.

## Legge til lenke til dørkoden

Lag en quiz i Microsoft Forms eller Google Forms for rommet. Åpne `data.js`, finn `FORMS` nederst og legg inn lenken med romnavnet nøyaktig som det står i listen:

```js
const FORMS={
  "Resepsjonen":"https://forms.office.com/r/xxxxxxxx",
  "Koblingsrommet":"https://forms.gle/xxxxxxxx",
};
```

Rommet får da en gul knapp, «Ta dørkoden». Bare lenker som starter med `https://` vises.

## Endre et rom eller et lysbilde

- Rommene står i `Z` i `data.js` som `[navn, oppdrag, kilde]`.
- Kjernepunktene på lysbildet står i `SL`, med romnavnet som nøkkel.
- Filmer og ressurser per hall står i `RES`, med hallens bokstav som nøkkel.

Hvis du endrer navnet på et rom, endrer du det både i `Z`, `SL` og eventuelt `FORMS`.

## Direkte lenke til en hall

Legg til `#` og hallens bokstav i adressen, for eksempel `…/aarslabyrint/#B` for Energisentralen.
