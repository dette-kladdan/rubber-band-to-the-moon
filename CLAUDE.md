# Rubber band to the Moon

Mobilspel för webben i genren "skjut iväg, tjäna mynt, uppgradera, kom längre" (jämför Hill Climb Racing och Learn to Fly). Man börjar med en pappersboll och en slangbella på en svensk bakgård och slutar med en raket vid solsystemets kant.

- **Språk:** all text i spelet är på engelska. Kodkommentarer och samtal med ägaren är på svenska. Ägaren gillar avslappnad ton och lite svordomar.
- **Spelbar version:** https://dette-kladdan.github.io/rubber-band-to-the-moon/ (uppdateras vid varje push till `main`)
- **Äldre testlänk:** https://claude.ai/artifact/2vNwK51DiCnCWKJdvCCfaq (privat artifact, uppdateras för hand och kan ligga efter)
- **Status:** prototyp. Ingen server, inget byggsteg.
- **Repo:** https://github.com/dette-kladdan/rubber-band-to-the-moon (publikt, standardgren `main`)

## Filer

- `app/`: allt som läggs ut på webben. Lägg inget privat här.
- `app/index.html`: hela spelet, med HTML, CSS och JavaScript i en fil. Inga bibliotek, bara Google Fonts (Lilita One och Nunito). All grafik ritas i kod på canvas och allt ljud görs med WebAudio.
- `app/manifest.webmanifest`, `app/sw.js`, `app/icons/`: gör att spelet kan läggas på hemskärmen som en egen app och starta utan nät.
- `.github/workflows/pages.yml`: lägger ut `app/` på GitHub Pages vid varje push till `main`. Hoppas över om repot görs privat.
- `tools/make-icons.js`: ritar om appikonerna med spelets grafik.
- `tools/app-test.js`: kontrollerar att appen går att installera, startar utan nät och behåller sparfilen.
- `tools/balance-bot.js`: bot som spelar spelet snabbspolat och skriver ut när den når olika mål.
- `tools/smoke-test.js`: kontrollerar köp, sparning, slutet av resan och nollställning.

## Köra och testa

- Öppna `app/index.html` i en webbläsare.
- `npm install` och `npx playwright install chromium` behövs en gång för testerna.
- `npm test` kör röktestet och apptestet.
- `node tools/balance-bot.js <skicklighet> <max speltid i minuter>`: skicklighet 0 siktar inte alls, 0.5 väjer hyfsat, 0.9 väjer oftast. En körning stannar efter högst cirka 52 sekunder verklig tid.
- Kör boten med minst två skicklighetsnivåer efter varje ändring av priser, bränsle, fart eller vad som dyker upp. Slumpen gör att siffrorna varierar en del.
- `window.FAST=1` stänger av den vanliga spelloopen så att skript kan anropa `step()` själva.

## Jobba från både dator och telefon

Ägaren vill kunna ändra i spelet även när hen inte är hemma, från telefonen. Ägaren har ett GitHub-konto. Lägg upp arbetet så här:

- **GitHub är originalet.** Repot ovan gäller, inte en lokal kopia på datorn.
- **Hemma:** Claude Code på datorn, i en klon av repot.
- **På telefonen:** en molnsession i Claude-appen eller på claude.ai/code med samma repo valt. Den fungerar även när datorn är avstängd. GitHub kopplas på https://claude.ai/connect-github.
- **Alternativ:** Remote Control styr en session på hemdatorn från telefonen, men då måste datorn vara igång.
- **Hämta först, skicka upp sist.** Börja varje pass med `git pull`. När ägaren har godkänt en ändring: commit och push, så att nästa enhet får med den. Säg till om något ligger kvar som inte är pushat.
- **Allt viktigt ska stå i repot.** En molnsession ser bara det som är pushat. Skriv in nya beslut och idéer i den här filen, inte bara i chatten.
- **Spelet måste gå att provspela på telefonen** efter en ändring. Varje push till `main` läggs ut på GitHub Pages: https://dette-kladdan.github.io/rubber-band-to-the-moon/. Ägaren valde bort Netlify.
- **Repot är publikt.** Skriv aldrig in nycklar, lösenord, e-postadresser eller annat privat i filer eller commits.
- **Hemskärmsappen** har en egen sparfil. Framsteg i webbläsaren eller artifacten följer inte med. På iPhone läggs appen till via Safari: Dela, Lägg till på hemskärmen.

## Hur koden hänger ihop

Avsnitten i `app/index.html` är märkta med kommentarer. De viktigaste delarna:

| Del | Innehåll |
|---|---|
| `metres()`, `units()` | Världen är komprimerad. Spelets enheter (u) blir fler meter ju högre man kommer: månen ligger på u=4000, slutet på `END`=10400. `FAR` styr sträckan bortom månen. |
| `FOE`, `RAMCOST` | Åtta hinder i den ordning man möter dem, och priserna för Ram nose. |
| `UPS` | Uppgraderingar för mynt. Nollas vid Rebirth. |
| `PERKS` | Permanenta köp för stjärnstoft. |
| `STAT` | Formler för fart, styrning, bränsle, magnet och myntfaktor. |
| `MARKS`, `ICON` | Milstolpar och deras bilder. En ny milstolpe behöver en rad i `MARKS` och en bild i `ICON` med samma id. |
| `AWARDS` | Bedrifter. De läser statistik ur `S.st`, som ökas med `inc()` och `hi()`. |
| `S`, `load()`, `save()` | Sparfilen. |
| `spawn()`, `fill()`, `foe()` | Vad som dyker upp, i tre spår i sidled. |
| `step()` | Fysik och krockar, ett tidssteg. |
| `launch()`, `end()` | Avfyrning och resultat. |
| `Ads` | Platshållare för reklam. |
| `dev()`, `DEV` | Utvecklarläget. |
| `ride()`, `HULL` | Farkostens utseende per uppgradering. |
| `draw()`, `peaks()`, `clouds()`, `limb()` | Rendering och parallaxlager. |

`V` är halva skärmens bredd och `R` halva världens bredd, båda i u. `R` är `V*3`.

## Spelets regler

**Avfyrning:** dra ner och släpp. En nål far upp och ner i en mätare. Mitten (grönt) är perfekt och ger 25 % extra fart. Startläget är slumpat.

**Styrning:** farkosten flyger mot tummens läge i sidled. Utan vingar går det knappt att styra. Hålls fingret nere gasar motorn. En joystick provades och valdes bort, så gå inte tillbaka till den.

**Kamera:** står still i sidled så länge farkosten är nära mitten och följer sedan med. Världen är tre skärmbredder.

**Fall:** när man faller utan att gasa ökar farten hela vägen ner. Rundan slutar vid marken, aldrig i luften. Nosen följer rörelsen. Raketer exploderar, pappersbollen dunsar.

**Ram nose:** tre nivåer per hinder: bromsar mindre, bromsar knappt, krossar. Tanken är att varje ny sorts hinder ska sätta stopp första gången man möter det, så priset hoppar kraftigt mellan sorterna. Krossade hinder ger mynt, inte bränsle.

**Mynt:** kommer från höjd, fångade mynt och bonus. Milstolparnas myntbonus ges en gång per liv.

**Rebirth:** valfri från 1 000 meter. Nollar mynt och uppgraderingar och ger stjärnstoft efter livets bästa höjd. Stjärnstoft, permanenta köp, milstolpar och bedrifter behålls.

**Stjärnstoft:** kommer också från varje ny milstolpe (en enda gång) och från bedrifter som hämtas med Claim.

**Resultatskärm:** intjänade mynt ska synas stort överst och Launch-knappen ska ligga direkt under, utan att man behöver scrolla.

**Utseende:** varje sorts uppgradering ska synas på farkosten eller slangbellan.

## Balans

Målet är att spelet ska räcka i flera dagar. Ägaren vill hellre ha dyrt än billigt.

Senaste botmätningen, i speltid:

| Mål | Skicklighet 0.5 | Skicklighet 0 |
|---|---|---|
| Burj Khalifa (828 m) | 18 min | 25 min |
| Mount Everest | 39 min | 270 min |
| Rymdgränsen (100 km) | 104 min | inte nådd på 400 min |
| Månen | 176 min | inte nådd |
| Solsystemets kant | 230 min | inte nådd |

Boten köper alltid billigast först, tittar aldrig på reklam och gör Rebirth när den kört fast. Människor lär behöva längre tid.

## Sparfilen: gör inte sönder den

- Ligger i `localStorage` under `snodden-v1`, med version i `S.v` (nu 3). Byt inte nyckel.
- Ändras id:n, nivåer eller betydelse måste `load()` räkna om gamla sparfiler och helst betala tillbaka det spelaren lagt ut.
- Version 1 och 2 sparas orörda under `snodden-v1-backup` vid omräkningen.
- Sparfilen hör till webbadressen. Flyttar spelet till en ny adress följer framstegen inte med av sig själva.

## Måste göras före släpp

- Sätt `DEV` till `false` eller ta bort utvecklarläget. Det öppnas med tre snabba tryck högst upp till höger i Awards.
- Ta bort `noindex` i `app/index.html`.
- Reklamen är en platshållare, och `Remove ads` är ett testköp utan betalning.
- Ljud och prestanda är inte testade på riktiga telefoner. Helskärm är osäkert på iPhone.

## Idéer och öppna frågor

Det här har kommit upp i samtal men är inte byggt. Stäm av med ägaren innan något av det börjar byggas.

- **Liv i väntan på avfyrning:** ägarens önskemål. Medan "Drag down anywhere, then let go" visas ska det röra sig: fåglar flyger runt, mynt snurrar och liknande. I dag avbryts `step()` direkt när `mode` inte är `fly`, så föremålen står still. Rörelsen får inte flytta mynt och hinder så att starten blir orättvis, och den får inte störa siktet.
- **Hämta milstolpar med Claim:** ägarens önskemål. I dag betalas belöningen ut direkt och utropstecknet på fliken Milestones betyder bara att det finns nya, vilket förvirrar. Belöningen ska i stället vänta tills spelaren trycker Claim på milstolpen, som för bedrifterna i Awards, och utropstecknet ska synas så länge något finns att hämta. Beslutat av ägaren: milstolpar ska inte ge några mynt alls, bara stjärnstoft. Ta bort myntbonusen (`m.b`) även ur notisen och fliken, uppdatera avsnittet "Spelets regler" och mät om balansen med boten, eftersom tidiga rundor ger mindre mynt. Milstolpar som redan är utbetalda i gamla sparfiler (`S.paid`) får inte gå att hämta en gång till.
- **Alla permanenta köp ska bli dyrare och svagare:** beslutat av ägaren, som tyckte att det var för lätt att ha råd redan med 13 stjärnstoft. Gäller hela `PERKS`. Head start ska inte gå att köpa på en gång. Coin printers +5 % är ägarens siffra, resten i tabellen är förslag som ska trimmas med boten:

  | Köp | Effekt i dag | Ny effekt | Pris i dag | Nytt pris |
  |---|---|---|---|---|
  | Coin printer, 20 nivåer | +25 % mynt per nivå | +5 % | `3*1.32**l` | `15*1.25**l` |
  | Piggy bank, 8 nivåer | `60*3**l` mynt | `30*2.5**l` | `3*1.8**l` | `20*1.7**l` |
  | Head start, 10 nivåer | `70*1.6**(l-1)` u, sista förbi månen | `50*1.5**(l-1)` u, sista cirka 50 km | `6*1.65**l` | `40*1.6**l` |
  | Fuel saver, 8 nivåer | 6 % mindre bränsle per nivå | 3 % | `6*1.65**l` | `25*1.6**l` |
  | Ion drive, 8 nivåer | +2.5 toppfart per nivå | +1.5 | `10*1.7**l` | `35*1.6**l` |
  | More balloons, 5 nivåer | se koden | ungefär hälften | `4*1.8**l` | `15*1.8**l` |
  | More coins, 5 nivåer | se koden | ungefär hälften | `5*1.9**l` | `20*1.8**l` |
  | More fuel cans, 5 nivåer | se koden | ungefär hälften | `7*1.9**l` | `25*1.8**l` |
  | More (hinder), 5 nivåer | se koden | ungefär hälften | `(4+i*3)*1.8**l` | cirka tre gånger dyrare |

  Som jämförelse ger milstolparna upp till 1 000 m totalt 15 stjärnstoft och första Rebirth där 3, plus bedrifter. Mät med boten före och efter, eftersom slutet av spelet blir mycket långsammare. Bestäm också om redan köpta nivåer i gamla sparfiler ska betalas tillbaka.
- **Missvisande Head start:** rapporterat av ägaren, som såg 12,9 km i butiken men bara kom 2 500 m. Två orsaker. 1) Texten i `PERKS` visar nästa nivå (`l+1`), inte den man har. Visa båda, till exempel "Now 3,595 m, next 12.9 km". Piggy bank har samma fel. 2) `launch()` begränsar skjutsen till 70 % av rekordet (`S.best*.7`, räknat i u) utan att det står någonstans. Beslutat av ägaren: behåll gränsen, men skriv ut den på kortet. Gränsen räknas i u, så 70 % stämmer inte i meter. Visa därför höjden spelaren faktiskt får, till exempel "Now 2,500 m (limited by your best)".
- **Mjukt vindsus i fallet:** ägarens önskemål. I dag spelar `roar()` samma motorljud i full volym när farkosten faller snabbare än 30 u/s (`P.vy<-30` i `frame()`), och det är jobbigt att lyssna på. Fallet ska i stället ha ett lätt vindsus, tydligt svagare och ljusare än motorn, som tonas in och ökar lite med farten. Motorljudet ska bara höras vid gas och Head start. Kraschen (`crash()`) behålls.
- **Hastighetsmätare:** ägarens önskemål. Visa farten under flygningen. Beslutat av ägaren: en rund mätare med visare, inte bara text. Farten ska också stå som en stor, tydlig digital siffra med enhet i mitten av mätaren, lätt att läsa i farten på en telefon. Farten räknas som förändringen i `metres()` per sekund så att den stämmer med höjden. Visaren behöver en logaritmisk skala, eftersom farten spänner från noll till tusentals gånger ljusets. Förslag, inte avstämt: placera den nere i ena hörnet, ovanför säkerhetsmarginalen (`safeB`), utan att täcka kartan i `hudmap()`, och rita den på canvas så att den inte fångar tryck. Det ger ungefär 70 km/h på bakgården, 1 100 km/h vid 2 km, 17 000 km/h vid 60 km och en fjärdedel av ljusets hastighet vid månen. Bortom månen går det fortare än ljuset, så byt enhet till till exempel "56x light speed". Avrunda och uppdatera några gånger i sekunden så att siffrorna går att läsa.
- **Ta bort "Close!":** beslutat av ägaren, som tycker att det känns konstigt. Ta bort texten, ljudet och myntbonusen för att flyga tätt förbi ett hinder (i `step()`, `i.seen` och `inc('near')`). Bedriften "Personal space invader" (`n1`, missa 250 hinder med liten marginal, 8 stjärnstoft) går då inte att klara, så byt ut den mot en fartbedrift, "Terminal velocity" (beslutat av ägaren): nå en viss fart på hastighetsmätaren. Ge den ett nytt id så att den som redan har hämtat `n1` också kan klara den nya. Fartgräns och belöning är inte bestämda. Den som redan har hämtat den behåller sitt stjärnstoft, och räkningen i Awards måste fortfarande stämma med gamla sparfiler.
- **Skeppet alltid synligt i Upgrades:** ägarens önskemål. I dag scrollar bilden på farkosten bort när man går ner till till exempel Ram nose, så man ser inte vad köpet ändrar. Kortet med farkosten ska ligga kvar överst när man scrollar bland uppgraderingarna. Förslag, inte avstämt: gör det lägre men farkosten större, och låt den studsa till vid köp så att ändringen märks. Resultatrutan och Launch-knappen ska fortfarande synas utan att man scrollar, och det måste finnas plats för minst två rader uppgraderingar på en liten telefon (360x640).
- **Mindre bränsleförlust vid krock:** ägarens önskemål. I dag försvinner 20 % av det bränsle som är kvar vid en krock utan Ram nose (`P.fuel*=1-.2*k` i `step()`), och farten uppåt sjunker till 30 %, vilket också kostar bränsle att gasa tillbaka. Beslutat av ägaren: sänk förlusten till 5 % och behåll fartförlusten, eftersom varje ny sorts hinder ska sätta stopp första gången. Mät med boten.
- **Borra sig ner i jorden vid nedslag:** ägarens önskemål. Ju högre fart vid nedslaget, desto djupare ner i marken hamnar man. Farten ökar redan hela vägen ner, så djupet kan räknas direkt ur `-P.vy` i nedslaget i `step()`: ungefär 80 u/s från toppen u=100, 370 från u=1000, 1 100 från månen och 2 900 från solsystemets kant. Explosionen slår i dag i taket redan vid 60 u/s, så alla höga fall ser likadana ut. Förslag, inte avstämt: kameran följer med ner genom jord, sten och magma mot jordens kärna från de högsta fallen, en kort sekvens på högst ett par sekunder som går att trycka bort, djupet visas på resultatskärmen, och ett rekord för djupaste hålet. Låga fall ger bara en liten grop. Beslutat av ägaren: djupet ger inga mynt än så länge, det är bara en kul grej med eget rekord.
- **Välj nivå på permanenta köp:** ägarens önskemål. Man ska kunna sänka en upplåst nivå i Rebirth, ända ner till av, och höja den igen gratis. Exempel: Head start på nivå 6 gör att man hoppar över fåglarna, så bedrifter med fåglar går inte att klara. Förslag, inte avstämt: minus och plus på varje kort i `PERKS`, med text som "Using 2 of 6". Spara vald nivå i ett eget fält bredvid `S.pk`, så att köpt nivå och nästa pris aldrig påverkas. Saknas fältet i en gammal sparfil gäller köpt nivå. Ett nytt köp ska höja den valda nivån bara om den redan stod på max. Spelets formler (`STAT`, `boostU`, `spawn()`) ska läsa vald nivå och butiken köpt nivå. Piggy bank behöver ingen väljare, eftersom den bara ger mynt vid Rebirth.
- **Dölj okända hinder i Rebirth:** ägarens önskemål. Köpen under "In the sky" för ett visst hinder (`PERKS` med `kind`, till exempel More satellites och More asteroids) ska vara dolda tills spelaren har nått höjden där hindret finns, alltså `S.best >= FOE[kind][1]`. Räkna på rekordet, så att de inte försvinner igen vid Rebirth, och visa alltid sådant som redan är köpt. Förslag, inte avstämt: en rad i stil med "Fly higher to discover more" så länge något är dolt. Beslutat av ägaren: Ram nose ska också dölja namnet, med "???" i texten och nivålistan, tills hindret har mötts enligt samma regel. Uppgraderingen ska också vara låst tills dess ("det kanske till och med ska vara låst", ägaren). Visa på kortet vad som krävs, till exempel "??? Fly to 1,109 m to unlock". Nivåer som redan är köpta i gamla sparfiler behålls. Boten måste klara att nästa nivå är låst.
- **Jämnare milstolpar:** ägarens önskemål. I dag är det tomt länge och sedan kommer sju, åtta stycken på en gång. Värst är avståndet mellan Baumgartner (39 km, u=1727) och Night-shining clouds (82 km, u=2226), följt av åtta milstolpar mellan 100 km och 1 408 km på bara 112 u, alltså ungefär två sekunders flygning. Andra stora hål: 35 786 till 192 200 km (644 u) och 550 till 900 u mellan planeterna, där månar och sonder ligger hopklumpade vid Jupiter och Saturnus. Förslag, inte avstämt:
  - Sträck ut höjdskalan i `metres()`/`units()` mellan 100 km och cirka 6 000 km och ta utrymmet från det tomma hålet före månen. Månen ska ligga kvar på u=4000.
  - Fyll hålen med nya verkliga milstolpar, till exempel Alan Eustaces hopp (41 km), höjdrekordet för ballong (53 km), Venus, solen och Merkurius. Kontrollera alla siffror innan de läggs in.
  - Gallra eller sprid klumparna vid Mars, Jupiter, Saturnus och Pluto.
  - Mål: sällan mer än cirka 250 u mellan två milstolpar och sällan mindre än 40 u över 100 km. Kontrollera med ett skript.
  - `S.best` och `S.life` sparas i u. Ändras skalan måste `load()` räkna om dem via den gamla skalan, så att rekordet i meter blir detsamma. Kontrollera också var hindren i `FOE` hamnar.
- **Reklam:** ägaren lutar åt att släppa spelet helt utan reklam för att få bra omdömen, och eventuellt lägga till den senare. Platshållaren finns fortfarande kvar i spelet.
- **Dagliga uppdrag:** till exempel "smash ten birds", gärna med en större belöning för en hel vecka.
- **Topplista:** global, bland vänner eller per vecka. Kräver en server och något skydd mot fusk.
- **Fler bottar med diagram:** olika skicklighet, olika köpstrategier, och med eller utan reklam.
- **Bortom solsystemet:** Proxima Centauri, Vintergatan och andra galaxer. Verkliga platser så långt det går, sedan påhittat.
- **Appbutik:** ägaren siktar på Google Play. Kräver paketering (till exempel Capacitor eller en Trusted Web Activity) och ett utvecklarkonto hos Google.

## Förslag på första steg efter flytten

1. Klona repot på datorn och prova även att öppna det från telefonen.
2. Dela upp `app/index.html` i filer för balans, spellogik, grafik och gränssnitt, utan att ändra beteendet. Jämför med röktestet och boten före och efter.
3. Bygg ut boten med fler spelartyper och diagram.
