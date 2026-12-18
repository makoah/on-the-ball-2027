# Aftrap 2027

Een Nederlandstalige voetbalmanager voor één speler. Kies een van 30 fictieve clubs in Nederland, België of Duitsland. Een seizoen telt 18 speelrondes. Je browser bewaart één carrière per locatie. Open het spel steeds in dezelfde browser op dezelfde plek.

![Stadion](public/arena.webp)

## Spelen

Gebruik Node.js 22.12+ en voer `npm ci` en `npm start` uit. Open de URL die Vite toont. Met `npm run build` maak je ook een zelfstandig bestand in `dist/Aftrap-2027.html`. Je kunt dat bestand offline in Chrome openen. De offline versie en de ontwikkelserver delen geen opslag.

## Loopbaan

- De sportieve route loopt van positietrainer via trainer, technisch directeur en directeur betaald voetbal naar algemeen directeur.
- De zakelijke route loopt van directeur horeca via zakelijk directeur en financieel directeur naar algemeen directeur.
- Je kunt direct beginnen in de eerste drie functies van beide routes. Als clubmanager heb je vanaf dag één alle bevoegdheden.
- Je verdient ervaring per speelronde en extra punten voor je functiedoel. Kies zelf wanneer je promoveert. Onder Carrière vind je aanbiedingen, je erelijst en de optie om opnieuw te beginnen.

## Eerste speelweek

Bekijk je taken onder Delegatie. Grijze knoppen vallen buiten je functie. Neem het weekbesluit of laat een collega dat doen. Controleer de basiself, de belasting en het budget. Tijdens een wedstrijd kun je het tempo verhogen, pauzeren of doorspelen tot het eindsignaal. Als trainer kun je ook wisselen en je tactiek bijstellen. In het Clubjournaal zie je na afloop hoeveel kansen je ploeg creëerde en wat de speelweek financieel opleverde.

![Training](public/training.webp)

## Reikwijdte

Dit is een eerste speelbare versie. Spelersnamen komen uit fictieve combinaties van landgebonden namenlijsten. De spelwaarden en kansen zijn ontworpen voor de simulatie. De tegenstanders gebruiken een vereenvoudigd model. Elke club speelt 4-3-3. De drie competities zijn zelfstandig, zonder bekers of divisiewissels. Interlands en benefietduels werken door in beschikbaarheid en fitheid. Je speelt die duels niet zelf. De twee gegenereerde foto's worden door de clubs gedeeld.

## Controle

- `npm test` controleert onder meer speelprogramma, loopbanen, ontslag, stafkosten en ontwikkeling.
- `npm run smoke` bouwt het spel en doorloopt de navigatie, wedstrijd en offline versie met een lokaal geïnstalleerde Google Chrome.

## Samen spelen op Vercel

Open [Aftrap 2027](https://on-the-ball-2027.vercel.app), kies **Samen spelen** en deel de eenmalige uitnodigingslink privé. De tweede speler kiest een andere club in dezelfde competitie. De toegangssleutel staat in de lokale browseropslag. Gebruik per persoon een eigen browserprofiel en wis de sitegegevens niet. Er is één actieve gedeelde competitie per browserprofiel, naast je solocarrière.

Bij **Klaar voor de ronde** ontvangt de server je beslissingen. Zodra beide spelers klaar zijn simuleert de server alle wedstrijden en kunnen jullie je duel terugkijken. Tactische ingrepen tijdens de herhaling zijn uitgeschakeld. In deze modus blijven jullie bij dezelfde club. De server bewaart de competitie in een private Vercel Blob-store. Een eigen deployment vereist de gekoppelde variabele `BLOB_READ_WRITE_TOKEN`. De losse HTML-versie ondersteunt solo.

## Horeca en seizoensdoelen

Bespreek in de eerste ronde een doel met de voorzitter. Het bestuur beoordeelt dat na de laatste wedstrijd. Als directeur horeca zie je de bezetting, het gesimuleerde weer, verkoop per productgroep en omzet per bezoeker. De ontvangsten gaan naar de thuisclub. In solo kun je de assistent de uitduels laten afhandelen tot de volgende thuiswedstrijd of seizoenswissel. In een gedeelde competitie sla je per ronde je eigen herhaling over.

## Mijn bureau

Via de telefoon handel je het weekbesluit af. De televisie opent teletekst met de stand, speelronde en clubnieuws. Klik op het veld voor de stadiongegevens, op je papieren voor dossiers en op de laptop voor de kiosken. De meters onder de portretten geven bestuursvertrouwen, fansteun, een inschatting van het spelersmoreel op basis van fitheid en vorm, en een stafscore op basis van begeleiding, vertrouwen en financiën.

De horecadirecteur bepaalt per product de bestelhoeveelheid en verkoopprijs. Klik op de inkoopprijs om per product drie leveranciers te vergelijken. Kies een kwaliteitsklasse, doe een bod per stuk en accepteer of weiger het tegenbod. De afspraak blijft gelden tot je wisselt. Onder de afgesproken afnamegrens geldt de oorspronkelijke vraagprijs. Kwaliteit beïnvloedt vraag en tevredenheid. De raming houdt ook rekening met voorraad en personeelscapaciteit. Bestellingen en personeelsdiensten worden per thuiswedstrijd afgerekend. De planning blijft staan tot je haar wijzigt. De scenario's tonen schattingen bij verschillende temperaturen. Werkelijke opkomst, weer en personeelscapaciteit bepalen hoeveel er wordt verkocht.
