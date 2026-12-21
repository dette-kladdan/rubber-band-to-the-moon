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
- `tools/smoke-test.js`: kontrollerar köp, sparning, milstolpar, låsta hinder, nedslag, inställningar, vrakdelar, gamla sparfiler, slutet av resan och nollställning.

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
| `metres()`, `units()` | Världen är komprimerad. Spelets enheter (u) blir fler meter ju högre man kommer: månen ligger på u=4000, slutet på `END`=10400. `FAR` är fasta punkter från rymdgränsen och utåt, valda så att milstolparna kommer jämnt. `metresV3` är den gamla skalan och behövs för gamla sparfiler. |
| `FOE`, `RAMCOST` | Åtta hinder i den ordning man möter dem, och priserna för Ram nose. |
| `UPS` | Uppgraderingar för mynt. Nollas vid Rebirth. |
| `PERKS` | Permanenta köp för stjärnstoft. |
| `pk()`, `S.use` | Vald nivå på ett permanent köp. Spelets formler läser `pk()`, butiken läser `S.pk`. |
| `seen()`, `lockTxt()` | Vilka hinder spelaren har nått, och varför ett köp är låst. |
| `heightPay()` | Mynt för höjden. Den viktigaste ratten för hur lång tid spelet tar. |
| `STAT` | Formler för fart, styrning, bränsle, magnet och myntfaktor. |
| `MARKS`, `ICON` | Milstolpar och deras bilder. En ny milstolpe behöver en rad i `MARKS` och en bild i `ICON` med samma id. |
| `AWARDS` | Bedrifter. De läser statistik ur `S.st`, som ökas med `inc()` och `hi()`. |
| `S`, `load()`, `save()` | Sparfilen. |
| `spawn()`, `fill()`, `foe()` | Vad som dyker upp, i tre spår i sidled. |
| `step()` | Fysik och krockar, ett tidssteg. |
| `launch()`, `end()` | Avfyrning och resultat. |
| `PIT`, `LAYERS`, `dig()`, `under()` | Hålet i jorden vid nedslaget: djup, lager, rörelse och bild. |
| `meter()`, `METER` | Siktmätaren vid avfyrning. |
| `gauge()`, `kmhTxt()` | Hastighetsmätaren. |
| `crater()` | Kratern vid explosionen, i hålet eller på marken. |
| `roar()`, `wind()` | Motorljud och vindsus. |
| `cry()`, `CRY` | Djurläten efter hur ont det gör. Ett nytt djur behöver en rad i `CRY` och en i `WRECK`. |
| `wreck()`, `WRECK`, `PART` | Fjädrar och vrakdelar: vad som lossnar och hur bitarna ritas. |
| `music()`, `tick()`, `MEL`, `CHORDS` | Musiken, en sextondel i taget. |
| `settings()`, `paused()` | Inställningsrutan. Spelet står still när den är öppen. |
| `Ads` | Platshållare för reklam. |
| `dev()`, `DEV` | Utvecklarläget. |
| `ride()`, `HULL` | Farkostens utseende per uppgradering. |
| `draw()`, `peaks()`, `clouds()`, `limb()` | Rendering och parallaxlager. |

`V` är halva skärmens bredd och `R` halva världens bredd, båda i u. `R` är `V*3`.

## Spelets regler

**Avfyrning:** dra ner och släpp. En nål far upp och ner i en mätare. Kraften ändras steglöst med avståndet till mitten (`aim()`, `power()`): ×0,8 längst ut, ×1,15 vid 90 % och ×1,3 vid 100 %, som bara är en pixel hög. Från 95 % räknas skottet som perfekt i bedrifterna (ägarens gräns). Mätaren är ritad som en trästolpe för att passa miljön, och färgskalan ska vara en mjuk gradient. Startläget är slumpat. Rubber band styr hur långt man kan dra (`maxPull()`): utan uppgraderingar går bandet knappt att töja och man kommer nästan ingenstans, cirka 0,4 m eller 1,1 m vid perfekt avfyrning. Det är ägarens önskemål, så gör inte starten snällare.

**Styrning:** farkosten flyger mot tummens läge i sidled. Utan vingar går det knappt att styra. Hålls fingret nere gasar motorn. En joystick provades och valdes bort, så gå inte tillbaka till den.

**Kamera:** står still i sidled så länge farkosten är nära mitten och följer sedan med. Världen är tre skärmbredder.

**Fall:** när man faller utan att gasa ökar farten hela vägen ner. Rundan slutar vid marken, aldrig i luften. Nosen följer rörelsen. Raketer exploderar, pappersbollen dunsar. I fallet hörs ett lätt vindsus, aldrig motorljudet.

**Nedslag:** ju högre fart, desto djupare borrar man sig ner genom jord, sten, magma och till sist jordens mitt. Det tar högst drygt två sekunder och går att trycka bort. Djupet ger inga mynt, bara ett eget rekord (`S.st.deep`). Explosionen slår upp en krater, större ju djupare man kommit. Pappersbollen exploderar inte och gör bara en liten buckla.

**Hastighetsmätare:** rund med visare och stor siffra, nere till vänster. Byter från km/h till ljusets hastighet. I fallet behålls skalan från toppen så att farten stiger hela vägen ner.

**Före avfyrning:** fåglar, mynt och ballonger rör sig, men bara kring sin egen plats, så att väntan inte ändrar banan.

**Ram nose:** tre nivåer per hinder: bromsar mindre, bromsar knappt, krossar. Tanken är att varje ny sorts hinder ska sätta stopp första gången man möter det, så priset hoppar kraftigt mellan sorterna. Krossade hinder ger mynt, inte bränsle. Nästa sort är låst och visas som "???" tills rekordet har nått höjden där den finns. En krock tar 5 % av bränslet och 70 % av farten uppåt. Man får inget för att flyga tätt förbi, det togs bort på ägarens begäran. Uppgraderingen Shell är också borttagen på ägarens begäran.

**Krockar:** fåglar piper, skriker eller vrålar beroende på Ram nose-nivån, och tappar fjädrar. Krossade hinder går sönder i bitar i samma färger som hindret.

**Ljud och musik:** ställs in var för sig under kugghjulet uppe till höger (`S.mute` = effekter av, `S.nomus` = musik av). Musiken är egen och görs i kod: plock på bakgården, trummor och bas i luften, svävande toner och eko i rymden. Den dämpas i fallet och tystnar vid nedslaget.

**Mynt:** kommer från höjd, fångade mynt och krossade hinder. Milstolpar ger inga mynt.

**Milstolpar:** ger bara stjärnstoft, en enda gång, och det måste hämtas med Claim. `S.hit` = nådd, `S.paid` = hämtad.

**Rebirth:** valfri från 1 000 meter. Nollar mynt och uppgraderingar och ger stjärnstoft efter livets bästa höjd. Stjärnstoft, permanenta köp, milstolpar och bedrifter behålls.

**Stjärnstoft:** kommer också från milstolpar och bedrifter som hämtas med Claim. Permanenta köp ska vara dyra och ge lite. Nivån kan sänkas till Off och höjas igen gratis. Head start når aldrig längre än 70 % av rekordet i u, och kortet visar höjden man faktiskt får. Köp för hinder man inte har nått är dolda.

**Butiken:** farkosten ligger kvar överst när man scrollar bland uppgraderingarna.

**Resultatskärm:** intjänade mynt ska synas stort överst och Launch-knappen ska ligga direkt under, utan att man behöver scrolla.

**Utseende:** varje sorts uppgradering ska synas på farkosten eller slangbellan.

## Balans

Målet är att spelet ska räcka i flera dagar. Ägaren vill hellre ha dyrt än billigt.

Senaste botmätningen, i speltid:

| Mål | Skicklighet 0.5 | Skicklighet 0 |
|---|---|---|
| Burj Khalifa (828 m) | 16 till 17 min | 25 min |
| Mount Everest | 35 till 94 min | 52 min |
| Rymdgränsen (100 km) | 59 till 136 min | 145 min |
| Månen | 77 till 144 min | inte nådd på 500 min |
| Jupiter | 106 till 279 min | inte nådd |
| Solsystemets kant | inte nådd på 700 min | inte nådd |

När Shell togs bort gick det fortare, eftersom mynten går till annat. Månen tog 180 till 300 min innan.

Boten fastnar ibland strax under Everest, där flygplanen och priset på Ram nose sätter stopp. Blir det tråkigt för människor är `heightPay()` rätt ställe att börja.

Boten köper alltid billigast först, tittar aldrig på reklam och gör Rebirth när den kört fast. Människor lär behöva längre tid.

## Sparfilen: gör inte sönder den

- Ligger i `localStorage` under `snodden-v1`, med version i `S.v` (nu 4). Byt inte nyckel.
- Ändras id:n, nivåer eller betydelse måste `load()` räkna om gamla sparfiler och helst betala tillbaka det spelaren lagt ut.
- `S.best` och `S.life` sparas i u. Ändras höjdskalan måste `load()` räkna om dem via den gamla skalan.
- Version 1 och 2 sparas orörda under `snodden-v1-backup` vid omräkningen, version 3 under `snodden-v1-backup3`.
- Sparfilen hör till webbadressen. Flyttar spelet till en ny adress följer framstegen inte med av sig själva.

## Måste göras före släpp

- Sätt `DEV` till `false` eller ta bort utvecklarläget. Det öppnas med tre snabba tryck högst upp till höger i Awards.
- Ta bort `noindex` i `app/index.html`.
- Reklamen är en platshållare, och `Remove ads` är ett testköp utan betalning.
- Ljud, musik och prestanda är inte testade på riktiga telefoner.

## Idéer och öppna frågor

Det här har kommit upp i samtal men är inte byggt. Stäm av med ägaren innan något av det börjar byggas.

- **Reklam:** ägaren lutar åt att släppa spelet helt utan reklam för att få bra omdömen, och eventuellt lägga till den senare. Platshållaren finns fortfarande kvar i spelet.
- **Ny önskelista (samlas in, bygg när ägaren säger till):**
  - **Magneten ska hinna med i hög fart.** I dag dras mynten mot farkosten med en fast takt (`dt*14` i `step()`), så i hög fart flyger man ifrån dem. Ett mynt som magneten har fått tag i ska alltid komma fram, till exempel genom att det följer med i farkostens fart och sugs in därifrån.
  - **Dubbelt så många nivåer på uppgraderingarna, med tätare priser.** Varje nivå ger ungefär hälften så mycket och prishoppen blir mindre (Engine till exempel 30 nivåer och cirka ×1,55 per nivå i stället för 15 och ×2,4). Gamla sparfiler: nivåerna räknas om till samma styrka (dubbla antalet), så att ingen förlorar något. Ny version av sparfilen. Farkostens utseende och Ram nose (tre steg per hinder) måste följa med.
  - **Segare väg till månen:** ägaren tycker att det går för snabbt nu. Boten når månen på 77 minuter utan en enda Rebirth. Förslag, inte bekräftat: de högre nivåerna kostar mer totalt, så att månen kräver två till tre Rebirth och cirka 4 till 5 timmar för boten. Början ska vara som nu. Ägaren har provspelat och tycker att höjden drar iväg alldeles för fort efter 3 000 till 4 000 meter, så bromsen ska börja där och inte först vid Everest. Tre saker samverkar: `metres()` ger allt fler meter per u (cirka 12 m vid 3 km, 23 m vid 8 km, 50 m vid 26 km), `heightPay()` växer med höjden i kvadrat och `STAT.fuel` växer med ×1,42 per nivå. Skruva på mynt, bränsle och priser. Ändra helst inte höjdskalan, för då måste rekorden räknas om. Mät med boten hur många försök och minuter varje fördubbling av höjden tar från 1 km och uppåt, och håll det jämnt.
  - **Fler och tydligare utseenden på farkosten.** Hör ihop med fler nivåer: varje nivå av Engine ska ge en egen raket (30 utseenden plus pappersbollen, med egna namn), med olika form och inte bara ny färg. Samma sak för vingar, tank, magnet, Ram nose och gummibandet: varje köp ska synas tydligt på farkosten eller slangbellan. Kontrollera alla nivåer på bild bredvid varandra, även i liten storlek under flygning och ihop med varandra.
  - **Egna krockljud för alla hinder**, inte bara fåglarna. Ägaren tycker att de andra fortfarande låter tråkigt. Samma upplägg som `cry()`: ett ljud när man bara stöter till och ett större när det går sönder, tydligt olika för drönare, flygplan, väderballong, satellit, asteroid, komet och isblock. Gärna lite roliga.
- **Dagliga uppdrag:** till exempel "smash ten birds", gärna med en större belöning för en hel vecka.
- **Topplista:** global, bland vänner eller per vecka. Kräver en server och något skydd mot fusk.
- **Fler bottar med diagram:** olika skicklighet, olika köpstrategier, och med eller utan reklam.
- **Bortom solsystemet:** Proxima Centauri, Vintergatan och andra galaxer. Verkliga platser så långt det går, sedan påhittat.
- **Appbutik:** ägaren siktar på Google Play. Kräver paketering (till exempel Capacitor eller en Trusted Web Activity) och ett utvecklarkonto hos Google.

## Förslag på första steg efter flytten

1. Klona repot på datorn och prova även att öppna det från telefonen.
2. Dela upp `app/index.html` i filer för balans, spellogik, grafik och gränssnitt, utan att ändra beteendet. Jämför med röktestet och boten före och efter.
3. Bygg ut boten med fler spelartyper och diagram.
