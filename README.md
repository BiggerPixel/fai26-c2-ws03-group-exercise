# Räkna fram frakten

Vi arbetar i grupper med att göra klart beräkningarna i en webbutik.
När vi är klara ska kassan visa värdet på ordern, den totala vikten, fraktkostnaden, varför frakten kostar som den gör och rätt belopp att betala.

Vi tränar på små arrow functions, arrayer med objekt, callback-funktioner och `forEach`.
Vi använder också variabler som sparar summorna medan loopen körs. Gränssnittet och DOM-koden är redan klara.

# Starta och kontrollera startläget

1. Öppna `index.html` i webbläsaren.

2. Öppna `script.js` i editorn.

3. Öppna DevTools Console.

I startläget syns tre produkter.
Produktpriserna och sammanfattningen visar `0`, och fraktförklaringen säger att reglerna inte är färdiga.
Console ska inte visa något fel.

Ändra inte `index.html` eller koden under kommentaren `Färdig hjälpkod för gränssnittet` i `script.js`.

# Steg 1: förstå datan och reglerna

Arbeta i `script.js`.

1. Leta upp `cart.items` och följ egenskaperna till pris, vikt och antal för den första produkten.

2. Leta upp `shippingRules` och beskriv reglerna med egna ord i gruppen.

3. Kontrollera `cart.items.length` och `cart.items[0].product.name` tillfälligt i Console.

**Klart när:** Vi kan förutsäga att arrayen innehåller tre objekt och att det första produktnamnet är `Trådlösa hörlurar`.

# Steg 2: räkna på en produkt

Gör klart `calculateLineValue` och `calculateLineWeight` i `script.js`.

- `calculateLineValue` ska returnera priset på produkten multiplicerat med antalet.

- `calculateLineWeight` ska returnera vikten på produkten multiplicerad med antalet.

Kontrollera funktionerna tillfälligt med `cart.items[0]` som argument.

**Klart när:** Den första produkten ger ett totalt pris på `598` och en total vikt på `1158`. Produktkorten visar `598 kr`, `849 kr` och `399 kr`.

# Steg 3: räkna ut frakten från vikten

Gör klart `calculateWeightBasedShipping` i `script.js`. Funktionen ska använda gränserna och priserna från `shippingRules`.

Reglerna ska ge:

- Lätt paket upp till och med `1000` gram: `49 kr`.

- Mellantungt paket upp till och med `3000` gram: `89 kr`.

- Tyngre paket: `149 kr`.

Kontrollera funktionen tillfälligt med vikterna `900`, `2258` och `3200`.

**Klart när:** Testerna ger `49`, `89` och `149` i Console.

# Steg 4: räkna ut värdet på ordern och den totala vikten

Gör klart den markerade delen i `calculateCartSummary`.

1. Anropa `forEach` på `cartData.items`.

2. Låt callback-parametern ta emot ett `item` i taget.

3. Anropa båda funktionerna som räknar på en produkt inuti callbacken.

4. Lägg produktens totala pris till `orderValue`.

5. Lägg produktens totala vikt till `totalWeight`.

6. Logga gärna variablerna som sparar summorna inuti callbacken och följ hur de växer.

**Klart när:** `Ordersammanfattning` i Console innehåller `orderValue: 1846` och `totalWeight: 2258`.

# Steg 5: lägg till frakt och fri frakt

Gör klart `calculateShipping` i `script.js`.

Funktionen ska:

1. Hämta den viktbaserade kostnaden från `calculateWeightBasedShipping`.

2. Ge fri frakt när `membershipLevel` är samma värde som `shippingRules.freeShippingMembershipLevel`.

3. Ge fri frakt när värdet på ordern, `orderValue`, är minst `shippingRules.freeShippingOrderValue`.

4. Annars använda den viktbaserade fraktkostnaden.

5. Returnera ett objekt med egenskaperna `cost` och `explanation`.

Förklaringen ska tydligt säga om frakten bygger på vikt, medlemsnivå eller värdet på ordern.

**Klart när:** Startdatan ger `89 kr` i frakt, en förklaring om viktbaserad frakt och `1 935 kr` att betala.

# Steg 6: testa reglerna med ändrad data

Ändra en sak i taget i `cart` och ladda om sidan efter varje ändring.

1. Ändra `membershipLevel` till `"PREMIUM"`.

   **Förväntat resultat:** Frakten blir gratis, förklaringen nämner medlemsnivån och att betala blir `1 846 kr`.

2. Återställ `membershipLevel` till `"BASIC"` och ändra hörlurarnas `quantity` från `2` till `3`.

   **Förväntat resultat:** Värdet på ordern blir `2 145 kr`, den totala vikten blir `2 837 g` och frakten blir gratis på grund av värdet på ordern.

3. Återställ `quantity` till `2` när kontrollen är klar.

**Klart när:** Alla tre lägen visar rätt värden och Console är fri från fel.

# Slutkontroll

- [ ] Varukorgen innehåller flera nästlade produktobjekt.

- [ ] Små arrow functions returnerar produktens totala pris, produktens totala vikt och den viktbaserade frakten.

- [ ] En `forEach`-callback anropar funktionerna och bygger upp två summor.

- [ ] Fri frakt fungerar för både värdet på ordern och medlemsnivån.

- [ ] Kassan visar värdet på ordern, total vikt, frakt, fraktförklaring och belopp att betala.

- [ ] Ändrat antal eller ändrad medlemsnivå ger förväntat resultat utan fel i Console.

# Om vi fastnar

Om ett resultat blir `NaN`, kontrollera att funktionerna läser rätt värden från `item.product` och att varje funktion har `return`.

Om totalsumman bara verkar innehålla en produkt, kontrollera att variablerna som sparar summorna skapas före `forEach` och att varje produkts värde läggs till med `+=`.

Om fri frakt inte aktiveras, logga `membershipLevel`, `orderValue` och motsvarande värden i `shippingRules` precis före villkoren.

Om gränssnittet slutar fungera efter en ändring under hjälpkodens kommentar, återställ den delen och fortsätt endast i funktionerna ovanför kommentaren.
