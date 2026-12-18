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
