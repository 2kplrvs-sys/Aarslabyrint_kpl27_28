# Årslabyrinten gjennom Mjøsverket

Versjon 2.0. Endringer står i `VERSJONSLOGG.md`.

Vg2 kjemiprosess- og laboratoriefag 2027/2028. Et kart over skoleåret som sju haller med rom, porter og tre YFF-utestasjoner. Hver port gir en bokstav, og de sju bokstavene blir EKSAMEN: klar for den tverrfaglige praktiske eksamenen i juni. Hver hall har en skiftbrief (presentasjon) med ett lysbilde per rom og en liste over filmer og ressurser.

Siden lagrer ingenting om elevene. Den viser bare innhold og hvor skiftlagene står.

## Filer

| Fil | Hva den er | Når du endrer den |
| --- | --- | --- |
| `index.html` | Selve siden | Sjelden |
| `app.js` | Logikken: kart, rom og presentasjoner | Sjelden |
| `data.js` | Alt innhold: haller, rom, lysbilder, ressurser og lenker til dørkoder | Når du vil endre et rom eller legge til en lenke |
| `config.js` | Adressen til nettappen i Google Sheets som gir lagstatus | Én gang, når nettappen er publisert |
| `status.json` | Reserve: lagstatus hvis nettappen ikke svarer | Bare hvis du ikke bruker nettappen |
| `VERSJONSLOGG.md` | Hva som er endret i hver versjon | Aldri |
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

## Lagstatus fra regnearket (anbefalt)

Spillet henter lagnavn og porter fra fanen «Lagstatus» i Google-regnearket. Du krysser bare av der, så oppdateres spillet.

1. Lim inn den nye `code.gs` i Apps Script og lagre. Har du bygget arket før: Årslabyrint → Lag fanen Lagstatus.
2. Implementer → Ny implementering → Nettapp. Kjør som: Meg. Tilgang: Alle. Kopier adressen som slutter på `/exec`.
   Har du implementert før, velger du Implementer → Administrer implementeringer → blyanten → Versjon: Ny versjon → Implementer. Da beholder du samme adresse.
3. Lim adressen inn i `config.js`.

Nettappen sender bare lagnavn og hvilke porter lagene har passert. Den sender aldri elevnavn, e-post eller vurderinger. Bruk lagnavn, ikke elevnavn, i fanen Lagstatus.

Hvis skolens Google-konto ikke tillater tilgang for «Alle», kan ikke spillet hente fra regnearket. Da bruker det `status.json` i stedet. Linjen øverst på siden viser hvor lagstatusen kommer fra.

## Lærermodus i spillet

Når `config.js` har adressen til nettappen, får siden en knapp som heter «Lærer».

1. Sett passordet i regnearket: Årslabyrint → Sett lærerpassord (minst 8 tegn).
2. Publiser en ny versjon av nettappen etter at du har limt inn den nye `code.gs`.
3. Trykk «Lærer» i spillet og skriv passordet.

I lærermodus kan du:
- trykke på bokstavene ved et lag for å krysse av porter
- trykke på knappen ved porten i hallen du har åpen
- endre navn på lagene, og legge til eller fjerne lag (opptil 8)

Hver endring lagres med en gang i fanen Lagstatus. Du kan like gjerne krysse av direkte i regnearket.

Passordet ligger ikke i spillet eller på GitHub. Nettappen sjekker det hos Google, og passordet er lagret som en hash i skriptets innstillinger. Etter 10 feil passord på 10 minutter stenges lærermodus i 10 minutter. Lærermodus kan bare endre lagnavn og porter, aldri elevdata.

Logg ut med knappen «Logg ut av lærermodus» eller ved å laste siden på nytt. Passordet lagres ikke i nettleseren.

## Oppdatere lagene i status.json (reserve)

Åpne `status.json` på GitHub, trykk blyanten og legg bokstaven til i listen for laget:

```json
{ "navn": "Skiftlag 1", "porter": ["1", "2"] }
```

Portene har nummer 1–7: 1 Inngangsporten (E), 2 Sone 1 (K), 3 Sone 2 (S), 4 Sone 3 (A), 5 Sone 4 (M), 6 Sone 5 (E), 7 Sone 6 (N). Laget står i den første hallen der porten ikke er passert. Endre også `oppdatert` til dagens dato. Trykk «Commit changes», så er siden oppdatert etter kort tid.

Når lagene byttes ved YFF, kan du endre navnene og listene. Elevenes egen fremdrift føres i regnearket, ikke her.

## Legge til lenke til kompetansepasset

Øverst i `data.js` står denne linjen:

```js
const KOMPETANSEPASS = "";
```

Lim inn lenken til kopien av malen mellom anførselstegnene, for eksempel lenken til en Google Docs-mal (Del → Kopier lenke) eller en OneNote-side. Da dukker knappen «Åpne kompetansepasset» opp øverst på siden. Bare lenker som starter med `https://` vises.

Tips: En Google Docs-lenke der `/edit` i slutten byttes ut med `/copy`, gir hver elev en egen kopi når de trykker på knappen.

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
- Filmer og ressurser per hall står i `RES`, med portnummeret (1–7) som nøkkel.

Hvis du endrer navnet på et rom, endrer du det både i `Z`, `SL` og eventuelt `FORMS`.

## Direkte lenke til en hall

Legg til `#hall-` og portnummeret i adressen, for eksempel `…/aarslabyrint/#hall-4` for Energisentralen.
