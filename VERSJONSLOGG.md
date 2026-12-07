# Versjonslogg – Årslabyrinten

Nyeste versjon står øverst. Versjonsnummeret står også nederst på siden og øverst i `code.gs`.
Spillet og `code.gs` med samme hovednummer hører sammen (2.x med 2.x).

## 2.1 – 07.12.2026

Dørkoder i Google Forms.

- Ny knapp «Ta dørkoden for …» i hver hall, med lenke fra `FORMS_SONE` i `data.js`.
- `code.gs` 2.1: menyvalget «Lag dørkodeskjemaer (ett per sone)» lager sju quiz-skjemaer med tre flervalgsspørsmål per rom, fasit, poeng og e-postinnsamling, koblet til regnearket. Lenkene og en ferdig linje til `data.js` havner i fanen Skjemaer.
- `code.gs` 2.1: «Hent dørkoder fra skjema» leser nå svar fra alle skjemaene, ikke bare ett.
- `code.gs` 2.1: «Oppdater bokstavene til EKSAMEN» retter også sonenavnene i fanen Rom.

Last opp: `index.html`, `app.js`, `data.js` og `VERSJONSLOGG.md`. Lim inn ny `code.gs`, kjør «Lag dørkodeskjemaer», og lim linjen fra fanen Skjemaer inn i `data.js`.

## 2.0 – 07.12.2026

Passordet er endret fra FAGBREV til EKSAMEN, fordi Vg2 ender med tverrfaglig praktisk eksamen og ikke fagbrev.

- Siste port heter Eksamensporten. Bokstavene er E, K, S, A, M, E, N.
- Portene har fått nummer 1–7 i bakgrunnen, fordi E kommer to ganger. Lagstatus bruker nå portnummer.
- Eldre lagstatus med bokstavene F, A, G, B, R, E, V blir oversatt automatisk.
- Direkte lenke til en hall er nå `#hall-1` til `#hall-7`.
- Versjonsnummer nederst på siden.
- `code.gs` 2.0: nye overskrifter og nøkkelformel. Menyvalget «Oppdater bokstavene til EKSAMEN» oppdaterer et ark som er bygget før, uten å slette data. Menyvalget «Om skriptet» viser versjonen.

Last opp: alle filene. Lim inn ny `code.gs`, kjør «Oppdater bokstavene til EKSAMEN» og publiser ny versjon av nettappen.

## 1.3 – 07.12.2026

- Lærermodus: knappen «Lærer» og innlogging med passord. Lærer kan krysse av porter, endre lagnavn og legge til eller fjerne lag.
- Passordet sjekkes av nettappen hos Google og ligger ikke i spillet.
- `code.gs`: menyvalget «Sett lærerpassord» og lagring fra spillet (doPost). Stenger lærermodus i 10 minutter etter 10 feil passord.
- Teksten under laglisten er rettet. Lagstatus oppdateres ikke lenger i `status.json`.

## 1.2 – 07.12.2026

- Ny fil `config.js` med adressen til nettappen.
- Spillet henter lagstatus fra fanen Lagstatus i regnearket, og bruker `status.json` hvis nettappen ikke svarer.
- Linjen øverst viser hvor lagstatusen kommer fra.
- `code.gs`: fanen Lagstatus, nettapp (doGet) og menyvalgene «Lag fanen Lagstatus» og «Vis hva spillet får fra nettappen».

## 1.1 – 07.12.2026

- Knappen «Åpne kompetansepasset», med lenken øverst i `data.js`.

## 1.0 – 07.12.2026

Første versjon for GitHub Pages og Teams.

- Kart over sju haller med rom, porter og tre YFF-utestasjoner.
- Skiftbrief med ett lysbilde per rom og ressurser per hall.
- Knapp til dørkoden per rom (`FORMS` i `data.js`).
- Lagstatus i `status.json`.
- `code.gs` 1.0: bygger regnearket med fanene Oversikt, Rom, Porter, YFF og Blindveier, og henter dørkoder fra Google Forms.
