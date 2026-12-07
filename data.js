/* Årslabyrinten – innhold
   Her redigerer du hallene, rommene, lysbildene og ressursene.
   Z   = hallene (soner) med rom: [navn, oppdrag, kilde]. k = bokstav i EKSAMEN, id = portnummer
   SL  = kjernepunkter på lysbildet for hvert rom (nøkkel = romnavn)
   RES = filmer og ressurser per hall (nøkkel = portnummer 1–7). Tom lenke = bare tekst
   FORMS_SONE = dørkodeskjema per hall. FORMS = dørkode per rom (valgfritt). Tom = ingen knapp
*/

const VERSJON = "2.1";

/* Lenke til malen for kompetansepasset (Google Docs, OneNote eller Word på nett).
   Lim inn lenken mellom anførselstegnene. Tom = ingen knapp. */
const KOMPETANSEPASS = "";

const Z=[
{k:"E",id:"1",n:"Inngangsporten",w:"Uke 34–35",i:"Klassen møter verket og får adgangskort.",port:"HMS-quiz med verneutstyr, piktogram og nødprosedyrer. Må kunnes før lab.",r:[
["Resepsjonen","Velkommen som nyansatt. Elevene ser kartet, blir delt i skiftlag og fyller ut forsiden i kompetansepasset","Kompetansepasset, Loops: introduksjon"],
["Garderoben","Verneutstyr, farepiktogram, 5S på egen labplass og Ta-to","Loops 1.4"],
["Personalkontoret","Avtale om arbeidspraksis for YFF og forventninger til en arbeidsplass","YFF"]]},
{k:"K",id:"2",n:"Råvaremottaket",w:"Sone 1 · uke 35–39",i:"Råstoffet kommer inn. FSE og LEAN tas først, før høstferien og første utplassering.",port:"Uke 39: FSE-test, prøve i bearbeiding og transport (KT) og i syrer og baser (ADK). FSE må være bestått før YFF 1.",r:[
["Koblingsrommet","FSE og sikring av energikilder: frakobling, lås og merk, førstehjelp ved strømulykke","FSE, oppgavesett 05"],
["LEAN-verkstedet","5S, ett-punktsleksjon og jakt på sløsing på verkstedet eller laben","Loops 1.4"],
["Råvarelageret","Mineralske, organiske og fornybare råstoff","Loops 2.1"],
["Knuseriet","Huskeregelen: hverdagsapparat, så kjeftknuser","Loops 2.2"],
["Tegnekontoret","Blokkskjema, flytskjema og P&ID. Første møte med K-Spice","Oppgavesett 01"],
["Vekta","Inn = ut: masse- og energibalanse","Oppgavesett 02"],
["Labben","Mol, støkiometri og titrering med lab-rapport","Loops 4.1, 4.3, 4.4"],
["Måleverkstedet","Måling på nivåmodellen og tempmodellen. ESD og sikkerhetssystemer","Loops 3.1, 3.2"]]},
{k:"S",id:"3",n:"Separasjonshallen",w:"Sone 2 · uke 40–43",i:"Stoffene skilles. Meieriet i Brumunddal og kaffebrenneren er eksemplene. Høstferie i uke 41.",port:"Uke 43: Lab-rapport fra separasjon og innlevering om et av meieriets flytskjemaer.",r:[
["Destillasjonstårnet","Mekanisk og termisk separasjon","Loops 2.3"],
["Renseanlegget","Drikkevann, avløp og biogass. Arbeidstillatelse og gassfare","Oppgavesett 03"],
["Meieriet","Separator, pasteurisering og HACCP med de ekte flytskjemaene","Oppgavesett 04"],
["Kaffebrenneriet","Risting, kjøling, syklon for sølvhinne, maling og massebalanse for vekttapet","Kaffebrenneren"],
["Møterommet","Bedriftsorganisering, skiftarbeid og innovasjon","Loops 1.2, 1.3"],
["Tillitsvalgtkontoret","Arbeidslivets plikter og rettigheter, likeverdig yrkesfellesskap","ADK-arket, Loops 4.8"]]},
{k:"A",id:"4",n:"Energisentralen",w:"Sone 3 · uke 46–51",i:"Damp, varme, vedlikehold og juleølet. Ingen KT-fredag i uke 51.",port:"Uke 50: Prøve i separasjon og energi (KT) og i redoks og elektrokjemi (ADK).",r:[
["Vedlikeholdsverkstedet","Forebyggende vedlikehold, LEAN-forbedringsforslag og sikker frakobling","Loops 3.3"],
["Kvalitetskontoret","Internkontroll, loggføring og ISO-standarder","Loops 4.2"],
["Dampsentralen","Varmeveksling og Q = m·c·ΔT. Flytskjema for damp 3201","Oppgavesett 05"],
["Kontrollrommet 1","On/off- og PID-regulering på nivå- og tempmodellen, og simuleringer","Loops 3.6, 3.7"],
["Bryggeriet 1","Juleølet: mesking, koking, nedkjøling og energiberegning. Gjærer i juleferien","Oppgavesett 02, 04, 05"],
["Elektrolaben","Redoks, galvanisk celle og elektrolyse","Loops 4.7"],
["Julerommet","Julelabyrinten og julekalenderen (bonus)","Julelabyrinten"]]},
{k:"M",id:"5",n:"Reaktorhallen",w:"Sone 4 · uke 1–5",i:"Stoffene reagerer. Halvtårsprøven i uke 3 er midtveisslusa.",port:"Uke 5: Lab-rapport fra elektrokjemi (KT) og driftsrapport (P&T). Rett før YFF 2.",r:[
["Reaktoren","Satsvis reaktor, CSTR, rørreaktor og løpsk reaksjon","Loops 2.6, sett 11"],
["Bryggeriet 2","Gjæringstanken som bioreaktor: densitet, alkohol, CO₂, gjær i mikroskop, CIP og HACCP","Sett 04 og 08"],
["Raffineriet","Fra brønn til produkt. Olje- og gassanlegget i K-Spice","Oppgavesett 06"],
["Elektrolysehallen","Faradays lov, aluminium og edelmetall","Sett 07 og 12"],
["Vannlaben","Vannanalyse som tverrfaglig prosjekt","ADK uke 2"],
["Skiftlederkontoret","Driftslogg og avviksrapport","P&T uke 5"],
["HR-kontoret","CV og søknad om læreplass","YFF uke 4"]]},
{k:"E",id:"6",n:"Kontrollrommet",w:"Sone 5 · uke 8 og 10 til YFF 3",i:"Anlegget kjøres sikkert, testes og skal belaste miljøet minst mulig. Vinterferie i uke 9.",port:"Prosjektrapport og presentasjon.",r:[
["Pipa","Gassrensing: syklon, posefilter og elektrofilter","Loops"],
["Miljøavdelingen","Avfallshierarki, CCS og sirkulær økonomi","Oppgavesett 09"],
["Revisjonsstansen","Trykktest, lekkasjetest og pigging i K-Spice","Oppgavesett 13"],
["Kontrollrommet 2","Alarmer, nedstengning og forriglingsmatrise i K-Spice","Oppgavesett 01"],
["Prosjektrommet","Tverrfaglig prosjekt fra råstoff til produkt","Alle fag"],
["Prøvekjøringen","Øvingseksamen","Alle fag"]]},
{k:"N",id:"7",n:"Utskipningskaia",w:"Sone 6 · etter YFF 3 til uke 20",i:"Lagene går tilbake gjennom labyrinten og tar igjen svake rom.",port:"Vurderingssamtalen. Sju bokstaver gir EKSAMEN, og dere er klare for den tverrfaglige praktiske eksamenen i juni.",r:[
["Kvalitetskontrollen","Velg rom å ta på nytt ut fra kompetansepasset","Kompetansepasset"],
["Simulatorskiftet","Et helt skift i K-Spice med oppstart, feil og nedstengning","K-Spice"],
["Eksamensrommet","Tidligere eksamensoppgaver i grupper","Eksamen vår 2026"],
["Kaia","Forklar anlegget for et nytt skiftlag","Huskeregelen"]]}];
const L="https://loops.education",PID="https://svein-tore.github.io/PID-simulator/Builds/WebApp_Default%20Web%20Server/",SAFT="https://svein-tore.github.io/saftblanding/Builds/WebApp_Default%20Web%20Server/",PHET="https://phet.colorado.edu/en/simulations/filter?locale=nb&subjects=chemistry&type=html";
const SL={
"Resepsjonen":["Tre programfag henger sammen: kjemisk teknologi, produksjon og tjenester, og analyse, dokumentasjon og kvalitet","Klassen jobber i skiftlag, som i bedrift. Lagene byttes ved hver YFF-periode","Forsiden i kompetansepasset: hvorfor jeg valgte faget, hva jeg vil kunne i mai, og hvilken bedrift jeg drømmer om"],
"Garderoben":["HMS: helse, miljø og sikkerhet. Svikter én bokstav, svikter alle tre","Du har plikt til å bruke påbudt verneutstyr og si fra når andre ikke gjør det","Ta-to: Hva kan gå galt? Hvordan unngår jeg det? Hva gjør jeg da?","5S: sortere, systematisere, skinne, standardisere, sikre"],
"Personalkontoret":["YFF: tre perioder ute i bedrift gjennom året","Daglig logg og rapport etter rapportmalen","Spør heller én gang for mye enn én gang for lite"],
"Koblingsrommet":["Strøm gjennom kroppen kan gi hjertestans og indre brannskader, selv uten synlige sår","Før arbeid: frakoble, lås og merk, og kontroller at anlegget er spenningsløst","Ved strømulykke: bryt strømmen før du rører den skadde, ring 113 og start HLR"],
"LEAN-verkstedet":["Lean: mer verdi for kunden med mindre sløsing av tid, ressurser og innsats","Typisk sløsing: venting, unødig transport, feil og omarbeid, overproduksjon","Ett-punktsleksjon: bilde, piler og lite tekst, hengt opp der jobben gjøres"],
"Råvarelageret":["Mineralske råstoff: malm og mineraler (Elkem, Boliden)","Organiske råstoff: olje, gass, kull og biomasse","Fornybare råstoff og gjenvinning gir en sirkulær økonomi"],
"Knuseriet":["Huskeregelen: navn, tegning, beskrivelse, virkemåte, hensikt, HMS og vedlikehold","Knusing og maling gjør partiklene mindre: kjeftknuser, konusknuser, kulemølle","Agglomerering gjør dem større igjen: pelletering, granulering, brikettering"],
"Tegnekontoret":["Blokkskjema: utstyret som blokker, bare hovedtrekkene","Prosessflytskjema: stoffstrømmer og hovedutstyr","P&ID: rør, ventiler, instrumenter og sikkerhetsutstyr. TIC = temperatur, indikering, regulering"],
"Vekta":["Massebalanse: masse inn = masse ut + det som hoper seg opp","Energibalanse: Q = m·c·ΔT","Tegn alltid en boks med alle strømmer før du regner"],
"Labben":["Stoffmengde: n = m / M","Konsentrasjon: c = n / V","Titrering: tilsett løsning med kjent konsentrasjon til omslag, les av forbruket og regn ut. Vernebriller!"],
"Måleverkstedet":["Temperatur: termoelement og motstandstermometer (PT100)","Trykk, nivå og strømning måles med transmittere som sender signal til styresystemet","ESD: nødavstenging stopper anlegget trygt når en grense overskrides"],
"Destillasjonstårnet":["Mekanisk separasjon: filtrering, sedimentering, sentrifugering og syklon","Termisk separasjon: destillasjon skiller stoffer etter kokepunkt","I kolonnen går de lettflyktige stoffene opp og de tunge ned"],
"Renseanlegget":["Avløp renses mekanisk, kjemisk og biologisk","Fellingskjemikalier som jernklorid fjerner fosfor","Gassfare: H₂S og metan. Arbeidstillatelse og gassmåling før arbeid i kummer og tanker"],
"Meieriet":["Mottak, separering, standardisering, pasteurisering, homogenisering og tapping","Holderøret sikrer at melka holder riktig temperatur lenge nok","HACCP: kritiske kontrollpunkter (CCP) overvåkes og dokumenteres"],
"Kaffebrenneriet":["Risting er en termisk prosess: vann fordamper, og smak og farge utvikles","Sølvhinnen skilles ut i en syklon","Vei bønnene før og etter: vekttapet er en massebalanse"],
"Møterommet":["Organisasjonskartet viser hvem som rapporterer til hvem","Overleveringen mellom skift er et kritisk øyeblikk","Innovasjon: nye produkter, nye prosesser eller nye markeder"],
"Tillitsvalgtkontoret":["Plikt = «jeg må». Rett = «jeg har krav på»","Verneombudet ivaretar arbeidsmiljøet. Den tillitsvalgte hjelper med lønn og arbeidstid","Arbeidsmiljøloven gjelder alle arbeidsplasser, og Arbeidstilsynet fører tilsyn"],
"Vedlikeholdsverkstedet":["Forebyggende vedlikehold planlegges før noe går i stykker","Korrigerende vedlikehold er reparasjon etter feil","SJA og sikker frakobling før arbeidet starter"],
"Kvalitetskontoret":["ISO 9001 kvalitet, ISO 14001 miljø, ISO 50001 energi","Internkontroll: HMS-arbeidet planlegges, utføres, kontrolleres og forbedres","Avvik registreres og følges opp"],
"Dampsentralen":["Q = m·c·ΔT: energien som trengs for å varme et stoff","I en varmeveksler overfører motstrøm mer varme enn medstrøm","Damp og varme flater gir fare for brannskader"],
"Kontrollrommet 1":["On/off: på eller av ved grenseverdier. Enkelt, men verdien svinger","PID: P reagerer på avviket, I fjerner varig avvik, D demper raske endringer","Prøv selv på nivåmodellen, tempmodellen og simulatoren"],
"Bryggeriet 1":["Mesking: enzymer bryter ned stivelse til sukker ved bestemte temperaturer","Vørteren kokes og kjøles raskt ned i en varmeveksler","Logg temperatur og tid. Brygging er en satsvis prosess"],
"Elektrolaben":["Oksidasjon er tap av elektroner, reduksjon er opptak","Galvanisk celle: kjemisk energi blir elektrisk energi","Elektrolyse: elektrisk energi driver en reaksjon"],
"Julerommet":["Julelabyrinten: finn bokstavene og passordet","Julekalenderen: én faglig gåte per økt"],
"Reaktoren":["Satsvis reaktor: én batch av gangen","CSTR er en kontinuerlig omrørt tank. I en rørreaktor skjer reaksjonen langs røret","Løpsk reaksjon: varmen øker raskere enn kjølingen klarer å fjerne den"],
"Bryggeriet 2":["Gjæring: C₆H₁₂O₆ → 2 C₂H₅OH + 2 CO₂","Densiteten synker når sukker blir til alkohol","CIP er rengjøring uten demontering. SJA fordi lut og syre brukes"],
"Raffineriet":["Brønn → separator (olje, gass, vann) → behandling → produkt","Destillasjon deler råolje i fraksjoner, og krakking deler store molekyler","Barrierer kan være forebyggende eller konsekvensreduserende"],
"Elektrolysehallen":["Faradays lov: m = M·I·t / (z·F)","Aluminium lages med Hall–Héroult-prosessen","Edelmetall raffineres og gjenvinnes"],
"Vannlaben":["pH, turbiditet og hardhet forteller om vannkvaliteten","Representativ prøvetaking er like viktig som selve analysen","Rapporten viser resultat, usikkerhet og avvik"],
"Skiftlederkontoret":["Driftslogg: hva skjedde, når, og hva ble gjort","Avviksrapport: beskrivelse, årsak, tiltak og oppfølging","Skriv slik at neste skift forstår uten å spørre"],
"HR-kontoret":["CV: utdanning, praksis og ferdigheter","Søknad: hvorfor denne bedriften og dette faget","Bruk erfaringene fra YFF"],
"Pipa":["Syklon: støvet slynges ut mot veggen og faller ned","Posefilter: støvet fanges i stoffposer","Elektrofilter: ladde partikler samles på plater"],
"Miljøavdelingen":["Avfallshierarkiet: reduksjon, ombruk, materialgjenvinning, energigjenvinning, deponi","CCS: CO₂ fanges og lagres under havbunnen","Sirkulær økonomi: avfall blir nytt råstoff"],
"Revisjonsstansen":["Trykktest: viser at anlegget tåler trykket","Lekkasjetest: viser at det er tett, ofte med nitrogen","Pigging: en «pig» sendes gjennom røret for å rense eller inspisere"],
"Kontrollrommet 2":["Ved alarm handler operatøren. Ved nedstengning handler systemet selv","Forriglingsmatrisen viser hvilke hendelser som stopper hvilket utstyr","Øv på alarmhåndtering i K-Spice"],
"Prosjektrommet":["Velg en prosess fra råstoff til produkt","Ta med blokkskjema, balanser, HMS og bærekraft","Presenter for klassen"],
"Prøvekjøringen":["Øvingseksamen i alle fag","Bruk forberedelsestiden godt","Gå gjennom tilbakemeldingen etterpå"],
"Kvalitetskontrollen":["Se på kompetansepasset: hvilke rom er svakt stemplet?","Velg to rom å ta på nytt"],
"Simulatorskiftet":["Start opp etter prosedyren","Én feil legges inn. Finn den og rett den","Steng ned og skriv driftslogg"],
"Eksamensrommet":["Løs tidligere eksamensoppgaver i grupper","Forklar med fagord og skisser"],
"Kaia":["Forklar et anlegg etter huskeregelen","Bruk nivåmodellen, tempmodellen eller kaffebrenneren"]};
const RES={
"1":[["Loops 1.4 Helse, miljø og sikkerhet",L],["Arbeidstilsynet","https://www.arbeidstilsynet.no"]],
"2":[["Loops 1.4 Ta-to, 5S og Lean",L],["Loops 2.1 og 2.2 Råstoff, bearbeiding og transport",L],["Loops 3.1 og 3.2 Måleutstyr og sikkerhetssystemer",L],["Loops 4: Titrering 1–3 (filmer)",L],["Loops 4: Kalibrering av fullpipette og automatpipette (film)",L],["PhET-simuleringer i kjemi på norsk",PHET],["Oppgavesett 01 og 02, FSE og oppgavesett 05",""]],
"3":[["Loops 2.3 Separasjonsteknikk",L],["Loops 4.8 Arbeidslivets plikter og rettigheter",L],["Oppgavesett 03 og 04",""],["Flytskjemaene fra meieriet og HACCP-planen",""],["ADK-arket «Arbeidslivets rettigheter og plikter»",""]],
"4":[["Simulering av nivået i en tank (PID)",PID],["Simulering av saftblandeanlegg",SAFT],["Loops 3.3 Vedlikehold",L],["Loops 3.6 og 3.7 Regulering",L],["Loops 4.7 Redoks og elektrokjemi",L],["Oppgavesett 05 og flytskjema for damp 3201",""]],
"5":[["Loops 2.6 Prosesser",L],["Oppgavesett 06, 07, 11 og 12",""],["PhET-simuleringer i kjemi på norsk",PHET],["K-Spice: olje- og gassanlegget",""]],
"6":[["Loops: Gassrenseanlegg",L],["Oppgavesett 09 og 13",""],["K-Spice: alarmer, nedstengning og PIG-mottaker",""]],
"7":[["2KPL eksamen vår 2026, oppgave 1–6",""],["Kompetansepasset",""],["K-Spice",""]]};

const YFF=[{after:2,t:"YFF 1",w:"uke 44–45"},{after:4,t:"YFF 2",w:"uke 6–7"},{after:5,t:"YFF 3",w:"rundt påske"}];

/* Dørkodeskjema per hall (portnummer 1–7). Lages av code.gs: Årslabyrint → Lag dørkodeskjemaer.
   Kopier linjen fra fanen «Skjemaer» i regnearket og lim den inn her. */
const FORMS_SONE = {
  // "1": "https://docs.google.com/forms/d/e/.../viewform",
};

/* Dørkode per rom (valgfritt). Brukes hvis du heller vil ha egne skjemaer for enkeltrom. */
const FORMS={
  // "Resepsjonen":"https://forms.office.com/...",
};
