# Snap to the Moon

Mobilspel för webben i genren "skjut iväg, tjäna mynt, uppgradera, kom längre" (jämför Hill Climb Racing och Learn to Fly). Man börjar med en pappersboll och en slangbella på en svensk bakgård och slutar med en raket vid solsystemets kant.

- **Språk:** all text i spelet är på engelska. Kodkommentarer och samtal med ägaren är på svenska. Ägaren gillar avslappnad ton och lite svordomar.
- **Spelbar version:** https://dette-kladdan.github.io/rubber-band-to-the-moon/ (uppdateras vid varje push till `main`)
- **Äldre testlänk:** https://claude.ai/artifact/2vNwK51DiCnCWKJdvCCfaq (privat artifact, uppdateras för hand och kan ligga efter)
- **Status:** prototyp. Ingen server, inget byggsteg.
- **Repo:** https://github.com/dette-kladdan/rubber-band-to-the-moon (publikt, standardgren `main`)

## Filer

- `app/`: allt som läggs ut på webben. Lägg inget privat här.
- `app/index.html`: hela spelet, med HTML, CSS och JavaScript i en fil. Inga bibliotek, bara Google Fonts (Lilita One och Nunito). All grafik ritas i kod på canvas och allt ljud görs med WebAudio.
- **Versionsnummer:** kör `node tools/version.js` före varje push som ändrar något i `app/`. Numret och tiden visas i inställningarna, så att ägaren ser att telefonen har fått rätt version. Finns en nyare ute visas en uppdateringsknapp (`checkVersion()`).
- `app/manifest.webmanifest`, `app/sw.js`, `app/icons/`: gör att spelet kan läggas på hemskärmen som en egen app och starta utan nät.
- `.github/workflows/pages.yml`: lägger ut `app/` på GitHub Pages vid varje push till `main`. Hoppas över om repot görs privat.
- `tools/make-icons.js`: ritar om appikonerna med spelets grafik.
- `tools/app-test.js`: kontrollerar att appen går att installera, startar utan nät och behåller sparfilen.
- `tools/balance-bot.js`: bot som spelar spelet snabbspolat och skriver ut när den når olika mål.
- `docs/jorden.md`, `docs/manen.md`: alla regler och beslut i detalj. Läses vid behov.
- `tools/test.sh`: syntaxkoll, röktest och apptest samtidigt (drygt en minut), skriver bara ut fel. `tools/live.sh`: skickar upp `main` och väntar tills sidan är identisk, startar om GitHubs utläggning om den fallerar.
- `tools/vagg-bot.js`: spelar hela Mars (frö, skicklighet, sekunder, bilder per sekund, kod som ändrar balansen) och mäter tiden i varje zon. `2 .5 100 24` tar cirka 15 sekunder.
- `tools/earth-check.js`: jämför jordens balans med senaste commit.
- `tools/bilder/`: skript som tar skärmbilder av svåråtkomliga lägen (tomtens hem och hyss, framkomsten, smällen på månen, milstolpar). `ark.py` lägger ihop bilderna till en.
- `tools/smoke-test.js`: kontrollerar köp, sparning, milstolpar, låsta hinder, nedslag, inställningar, vrakdelar, magneten i hög fart, alla farkoster, gamla sparfiler, slutet av resan och nollställning.

## Köra och testa

- Öppna `app/index.html` i en webbläsare.
- `npm install` och `npx playwright install chromium` behövs en gång för testerna.
- `bash tools/test.sh` kör röktestet och apptestet samtidigt, `npm test` kör dem efter varandra.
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
| `FOE`, `RAMCOST` | Åtta hinder i den ordning man möter dem, och priserna för Ram nose. Ordningen i `FOE` styr även Ram nose och `m_*` i `PERKS`. Väderballonger kommer före flygplan (ägarens önskemål). |
| `UPS`, `steps()` | Uppgraderingar för mynt. Nollas vid Rebirth. `steps()` ger priset: start, ökning per nivå och en extra broms för mellannivåerna. |
| `PERKS` | Permanenta köp för stjärnstoft. |
| `pk()`, `S.use` | Vald nivå på ett permanent köp. Spelets formler läser `pk()`, butiken läser `S.pk`. |
| `seen()`, `lockTxt()` | Vilka hinder spelaren har nått, och varför ett köp är låst. |
| `heightPay()` | Mynt för höjden. Den viktigaste ratten för hur lång tid spelet tar. |
| `STAT` | Formler för fart, styrning, bränsle, magnet och myntfaktor. |
| `MARKS`, `ICON` | Milstolpar och deras bilder. En ny milstolpe behöver en rad i `MARKS` och en bild i `ICON` med samma id. |
| `questPool()`, `quests()` | Dagliga och veckovisa uppdrag: mallar, slumpning och byte. |
| `AWARDS` | Bedrifter. De läser statistik ur `S.st`, som ökas med `inc()` och `hi()`. |
| `S`, `load()`, `save()` | Sparfilen. |
| `spawn()`, `fill()`, `foe()` | Vad som dyker upp, i tre spår i sidled. |
| `step()` | Fysik och krockar, ett tidssteg. |
| `launch()`, `end()` | Avfyrning och resultat. |
| `PIT`, `LAYERS`, `dig()`, `under()` | Hålet i jorden vid nedslaget: djup, lager, rörelse och bild. |
| `meter()`, `METER` | Siktmätaren vid avfyrning: en halvmåne över slangbellan (ägarens idé), mitten är rakt upp. Pilen saktar in ute på sidorna och far genom mitten (`METER.zip`), så att en halvbra start är lätt och en perfekt är riktigt svår (ägarens idé). En jämnt snabb pil blev för svår. `hand` (Steady hand) för stjärnstoft saktar ner den, och `sweet` (Wider sweet spot) breddar den perfekta zonen lite grann (`SWEET`, ägaren vill att den bara ska vara marginellt bättre), men 100 % är fortfarande bara mitten. |
| `gauge()`, `kmhTxt()` | Hastighetsmätaren. |
| `crater()` | Kratern vid explosionen, i hålet eller på marken. |
| `roar()`, `wind()` | Motorljud och vindsus. |
| `smack()`, `CRASH` | Krockljud för allt som inte är djur: en stöt och en krasch per hinder. |
| `cry()`, `CRY` | Djurläten efter hur ont det gör. Ett nytt djur behöver en rad i `CRY` och en i `WRECK`. |
| `wreck()`, `WRECK`, `PART` | Fjädrar och vrakdelar: vad som lossnar och hur bitarna ritas. |
| `music()`, `tick()`, `MEL`, `CHORDS` | Musiken, en sextondel i taget. |
| `settings()`, `paused()` | Inställningsrutan. Spelet står still när den är öppen. |
| `Ads`, `slGap()`, `slGubbe()` | Platshållare för reklam, som alltid är frivillig. Slangbellan går sönder ibland och tomten lagar den, se version 207 i `docs/jorden.md`. |
| `dev()`, `DEV` | Utvecklarläget. |
| `SHIPS`, `ride()` | De 30 raketerna (namn, färger, mått och bild), en per nivå på Engine. |
| `wings()`, `tanks()`, `magnet()`, `nose()`, `sling()` | Delarnas utseende. Varje del har familjer, och detaljer inom familjen räknar nivåer. |
| `draw()`, `peaks()`, `clouds()`, `limb()` | Rendering och parallaxlager. |

`V` är halva skärmens bredd och `R` halva världens bredd, båda i u. `R` är `V*3`.

## Så vill ägaren jobba

- **Språk:** ordentlig svenska, avslappnad ton, gärna lite svordomar. Korta svar. Svara snabbt på enkla frågor.
- **Fråga varje gång** om en ny sak ska på bygglistan eller byggas direkt, om ägaren inte redan har sagt vilket. Bygg aldrig utan att ägaren vet om det.
- **Diskutera först** (ägaren tyckte att assistenten var för snabb på att bygga): prata igenom idén och vänta på ett tydligt "bygg" eller "kör". Att ägaren gillar en idé eller funderar högt räcker inte.
- **Varna innan något kan påverka jorden**: säg vad som kan hända och vänta på svar.
- **Spara på användningen:** inga stora provspelningar, långa botkörningar eller onödiga bilder. Kör jordkollen bara när jorden eller delad kod berörs.
- **Läs hur spelet funkar innan du föreslår något**, och föreslå inte det som är bortvalt.
- **Känslan och mekaniken först, balansen sedan.**
- Så går ett bygge till: ändra, testa, `node tools/version.js` (en gång per version), skriv in beslutet i `docs/`, commit direkt på `main` utan pull request, `bash tools/live.sh`, och berätta sedan versionsnumret. Ett förslag som inte är godkänt får ligga på en egen gren.
- Säg ärligt vad som inte är provat: ljuden har aldrig avlyssnats och inget är kört på en riktig telefon av assistenten. Ägaren provar på sin.
- När ägaren ska få en ny version: stäng och öppna spelet.

## Spelets regler i korthet

Detaljerna och skälen står i **`docs/jorden.md`** (jorden, menyerna, stjärnstoft, quests, balans) och **`docs/manen.md`** (gruvan, tomtens hem och hyss, Galaxy Jewels, versionerna från 150). **Slå alltid upp stycket där innan du ändrar något i ett område.** Skriv nya beslut där, inte här.

**Får inte ändras utan att ägaren ber om det**
- Vägen till första Rebirth på jorden är färdigbalanserad. Starten ska vara trög, man når nästan ingenstans på första skottet.
- Stilen på grafiken. Varje uppgradering ska synas på farkosten.
- Högsta nivån på en uppgradering är hemlig och skrivs aldrig ut.
- Det man inte har nått än visas inte, bara ??? (`seen()`, `waits()`). Nya saker blir klara på en höjd eller ett djup och öppnas vid nästa Rebirth.
- Varje höjd och djup betalar stjärnstoft eller kristaller en enda gång. Quests betalar i Galaxy Jewels, som är gemensamma för alla världar och aldrig nollas.
- Sidoväggarna finns alltid. Smällen på månen går inte att hoppa över.
- Milstolpar ger inga mynt. Belöningar hämtas med Claim.
- Tummen är det enda reglaget i luften. Det man trycker på ofta ligger längst ner, tillbaka nere till vänster.
- **Menyerna ser likadana ut på alla planeter** (ägarens krav): samma ruta, knappar och sidor, och tomten har sitt hus överallt.
- **Slangbellan är det som hela spelet kretsar runt och ska alltid vara med**, på varje planet (ägarens beslut).
- **Samma upplägg på varje planet** (ägarens beslut): korta, snabba rundor. Man kör en runda, köper uppgraderingar och kommer lite längre varje gång. Bara mekaniken i rundan är ny.
- **Alla planeter ska vara ungefär lika långa, 6 till 10 timmar** (ägarens mål, ersätter "runt 8 timmar"). Det gäller även jorden och månen, men de görs om först när ägaren säger till. Se **Målen för balansen** nedanför.
- Slangbellan som skjuter uppåt på månen gör ingen nytta och ska vara så, den är bara en kul grej (ägarens beslut).
- Spelets namn, repots namn och nyckeln `snodden-v1`.

**Målen för balansen** (ägarens beslut, gäller varje planet: nya Mars från början, jorden och månen när de görs om)
- Hela planeten tar 6 till 10 timmar, ungefär lika länge på alla planeter.
- Man är ungefär lika länge i varje zon, både i en enskild runda och i hur lång tid zonen tar att klara. På jorden swishar man i dag genom rymden, så ska det inte vara.
- Rebirth och upplåsningar ska också komma jämnt fördelade över resan.
- **Räkna baklänges:** bestäm först vilka uppgraderingar som finns, sedan tiderna, och låt bottar räkna fram priserna. Ägaren provspelar och avgör känslan. Mars är gjord så (`WBAL`, `WKÖP`, `tools/vagg-bot.js`).
- På jorden räcker det inte med priser, för swishandet beror på fart och avstånd. Fråga ägaren om starten på jorden ska låsas. Sparfilen behöver räknas om.

**Bortvalt, föreslå det inte igen**
- Slangbellor som hänger i himlen och skjuter en vidare.
- Joystick, Shell, belöning för att flyga nära hinder, bränsle från krossade hinder, lager med öppningar som man studsar mot.
- Mynt i procent per Rebirth, belöning per Rebirth för quests, avgifter i stoft som straff, texter som ursäktar priser ("cheaper after a rebirth").
- Riktiga ostformer (osten är kantiga block), den röda stugan vid starten, "Fuel +2.0 s"-texten, höjdmätare vid smällen på månen, Netlify.

**Läget nu**
- Jorden är klar, målet är månen. Månen är en gruva ner till kärnan, som slungar en till Mars. Framkomsten till Mars är ett eget minispel (Space Invaders). Mars är en hel planet sedan version 235 (rakt uppför Olympus Mons, från planka till toppen, med Rebirth och rubiner). Ägaren ska prova balansen. Fler världar är inte byggda.
- **Varje planet får ett eget minispel när man kommer dit** (ägarens beslut), sedan firandet, tomtens entré och valet var man vill fortsätta. Se **Firandet** i `docs/jorden.md` och **Mars** i `docs/manen.md`.
- En ny värld får en rad i `WORLDS`, egna `HYSS` och milstolpar, ett eget avsnitt i `docs/` och helst egna mekaniker.
- `window.FAST=1` (bottarna) ska aldrig använda extra slump, annars larmar jordkollen.

**Lösa trådar, väntar på ägaren**
- Månen blir för lätt en bit ner: ägaren tycker att pengarna rasslar in och att man har råd med allt. Början känns bra och ska inte röras. Ägaren lutar åt svagare men fler uppgraderingar längre ner, men har inte bestämt sig. Taket för fallfarten (version 204) var ett första steg, och ägaren tycker fortfarande att månen är lite för lätt (ungefär 17 km ner, 4 Rebirth på månen). Ägarens tanke vid 18 km: metrarna tickar för fort, djupet fördubblas på ungefär en skärmhöjd. Gruvan gjordes därför 15 % längre från 1 km i version 205 (ägaren ville ha det bara lite längre). Ägaren ska känna efter. `SUB` i `tools/moon-bot.js` kan prova siffror utan att ändra spelet.
- **Månen från 100 km: avvakta, ändra inget** (ägaren tyckte först att det rusade, 200 till 549 km på en runda, men sedan att det nog är rimligt och börjar stanna upp). Vill ägaren ändra: upplåsningarna ska komma med ungefär lika lång tid emellan. Uppmätt med botten: 25 % längre gruva från 100 km ger bara cirka 10 till 30 minuter till kärnan, 50 % ger cirka 30 till 60. Förslag vid 50 %: Alien chests vid 350 km och Moon worm vid 600 km i stället för 420 och 950, då kommer de cirka en timme isär.
- Bossen före kärnan (version 212) är en första version. Ägaren ska prova den.
- Skrotfältet före månen på jorden (version 214) är en första version. Ägaren ska prova det.
- Landningen på månen gjordes tydligare i version 198. Ägaren ska känna efter om den är rolig nu, annars behöver själva spelet något nytt.
- **Nytt Mars, rakt uppför vulkanens vägg** (version 231, hel planet sedan 235, se `docs/manen.md`): ägarens val. Mars **ska vara samma typ av spel som på jorden** (ägarens krav), med samma styrning, men mycket saktare och med mer skicklighet. Ägaren har godkänt upplägget. Version 233 gjorde om körkänslan, slangbellan och miljön, ägaren ska känna efter. Uppgraderingarna och priserna justeras när ägaren har kört längre. Bortvalt: stora vågor att köra på rytmen (som Tiny Wings).
- **Gamla Mars är borttaget** (version 232, ägarens beslut). Nya Mars tog över i version 235.
- Ska smällen på månen låta tyngre? Avvaktar.
- Shock absorber och Overdrive kan behöva bli bättre.
- Priserna i tomtens hem är ett första försök.
- Går det segt efter att quests slutade ge stoft: höj Rebirth lite. Blir månen för seg från nivå 15: sänk påslaget (`mdyr`) från 15 till ungefär 10 %. Ägaren fick 135 900 och 251 000 ost per grävning med nivå 19, 18 och 20.

## Sparfilen: gör inte sönder den

- **Undantag för ombyggnaden av jorden** (ägarens beslut): ägarens sparade spel får skrivas över helt, inget behöver räknas om eller anpassas. Reglerna nedan gäller igen när ombyggnaden är klar.
- Mars har en egen sparfil, `snodden-mars` (`N`, version `N.v` = 2).
- Ligger i `localStorage` under `snodden-v1`, med version i `S.v` (nu 16). Byt inte nyckel.
- Gamla Mars låg i `S.ma`. `load()` tar bort den sedan version 232, och filen som den såg ut innan ligger under `snodden-v1-mars-slut`. Läget före gamla Mars finns under `snodden-v1-mars`.
- Ändras id:n, nivåer eller betydelse måste `load()` räkna om gamla sparfiler och helst betala tillbaka det spelaren lagt ut.
- `S.best` och `S.life` sparas i u. Ändras höjdskalan måste `load()` räkna om dem via den gamla skalan.
- Version 1 och 2 sparas orörda under `snodden-v1-backup` vid omräkningen, version 3 under `snodden-v1-backup3` och version 4 under `snodden-v1-backup4`. Version 5 dubblade antalet nivåer med samma styrka och sparas under `snodden-v1-backup5`. Version 6 gjorde dunkar och ballonger till upplåsningar, och den som redan hade köpt fler av dem behåller sina.
- Sparfilen hör till webbadressen. Flyttar spelet till en ny adress följer framstegen inte med av sig själva.

## Måste göras före släpp

- Sätt `DEV` till `false` eller ta bort utvecklarläget. Det öppnas med tre snabba tryck högst upp till vänster på skärmen när inställningarna är öppna.
- Ta bort `noindex` i `app/index.html`.
- Reklamen är en platshållare, och `Remove ads` är ett testköp utan betalning.
- Ljud, musik och prestanda är inte testade på riktiga telefoner.

## Listan: att bygga i ett svep

Ägaren vill inte att småsaker byggs en och en. Skriv upp dem här direkt, bekräfta kort och vänta. Bygg allt på en gång när ägaren säger till, ge ut det som en version och töm listan. Bygg direkt bara om ägaren ber om det eller om något är trasigt och hindrar spelandet.

**Varna innan något rör jorden** (ägarens önskemål). Balansen på jorden är klar och får inte pajas av misstag, till exempel när månen ändras. Kan en ändring påverka jorden (priser, belöningar, upplåsningar, flygkänsla, eller kod som båda världarna delar): säg det tydligt **innan** den byggs, vad som kan hända, och vänta på svar. Kör `node tools/earth-check.js` **bara när en ändring kan röra jorden** (jordens siffror eller kod som båda världarna delar), inte för varje uppdatering. **Spara på användningen** (ägarens önskemål): inga stora provspelningar eller långa botkörningar i onödan, och korta svar. Den jämför med senaste commit (eller en angiven) och larmar vid minsta skillnad i priser, belöningar eller spelets början. Den spelar bara de första hundratals u, så ändringar som rör rymden behöver kollas för sig. Berätta vad den visade.

**Fråga varje gång** om en ny sak ska på listan eller byggas direkt, om ägaren inte redan har sagt vilket (ägarens önskemål). Börja inte bygga utan att ägaren vet om det.

(tom just nu)

## Idélistan: kanske senare

Lösa idéer, skilda från bygglistan. Skriv upp nya här direkt. Bygg inget härifrån förrän ägaren säger till, och stäm av hur det ska fungera först. "Bygg listan" gäller bara bygglistan ovanför.

**Den stora ombyggnaden: spika allt först, bygg sedan allt på en gång** (ägarens beslut). Bygg inget av det här förrän ägaren säger till. Detaljerna står i styckena nedanför.
- **Ägaren har sagt ja till:** jorden först, enkla saker som tar en längre, rymden på ungefär tre Rebirth, månens kärna som bränsle till raketen, gamla sparfiler behöver inte anpassas, och bottarna balanserar allt innan ägaren provar. **Stryks på jorden:** Lucky coins, More coins, Coin polish, Wrecking crew, Piggy bank, Fuel saver och Shield bubble (ägaren: "värdelös").
- **Regel för Rebirth-köpen** (ägarens beslut): de ska ge mer boost i själva spelet, med nya mekaniker, inte mest pengar. Mekanikerna ska vara enkla, utan nya knappar. Den gamla regeln i `docs/jorden.md` att permanenta köp ska "vara dyra och ge lite" behöver ses över i ombyggnaden. Assistentens förslag, inte beslutat: färre nivåer som var och en märks direkt.
- **På rätt väg:** uppvindar, raketsteg, solpaneler.
- **Jorden är spikad på pappret.** Starten fram till första Rebirth rörs inte, ägaren tycker att det är kul att den går sakta. Bara `vändTid()` ändras där: sedan version 218 vänder man för snabbt även lågt ner (ägaren tyckte att det kändes dumt). Ingen snabbspolning under 10 km, mjukt till full från 100 km. Kvar att välja under bygget: var Old blueprints hamnar, antal nivåer och priser.
- **Inte spikat, resten:** resan från månen till Mars, vad raketen får behålla vid Rebirth, bränslet på Mars och vad som lockar en tillbaka till gamla planeter.

**Rymdskeppet är den röda tråden genom alla planeter** (ägarens idé, diskuteras, inget är godkänt att bygga). Skälet: det känns meningslöst att bli klar med en planet och sedan börja om från noll, det blir ingen progress.
- Raketen man byggde på jorden tar en till månen och står parkerad där. **Man stannar till på månen för att gräva sig ner och hämta något i kärnan, som blir bränsle till raketen och gör den mycket bättre** (ägarens idé). Sedan flyger man vidare med samma raket.
- Ägaren vill spåna och planera i lugn och ro först, det är en stor ombyggnad. Ägaren funderar också på återspel och på om hela spelet ska tänkas om från början.
- Assistentens förslag, inte beslutat: varje planet har sitt eget bränsle (Mars: på vulkanens topp), raketen nollas aldrig efter månlandningen, och jordens balans rörs inte.
- Att bestämma: hur resan mellan planeterna spelas, vad som lockar en tillbaka till gamla planeter, och vad som händer med gamla sparfiler.

**Jorden, vad den vanliga boten visar** (underlag för samtalet om roligare Rebirth, inget är godkänt att bygga)
- Rebirth efter 36, 90, 139, 236, 327 och 366 minuter, månen efter 399. Höjd: 484 m, 6,9 km, 16 km, 84 km, 63 000 km, 156 000 km.
- Mellan första Rebirth (dunkar och ballonger) och den fjärde (extraraketen) låses det mest upp procent. Femte öppnar sju saker på en gång, och sedan är det cirka 70 rundor kvar.
- Rymden rusar förbi: från 84 km till 63 000 km i ett enda liv.
- **Riktningen** (ägaren): ganska enkla saker som gör att man kommer längre, inte nya moment att lära sig. Jorden ska kännas bra hela vägen innan man går vidare till nästa planet.
- **På rätt väg enligt ägaren, inte godkänt att bygga:** uppvindar (vindpelare som lyfter en utan bränsle, tänkt till Rebirth 2), raketsteg (extra steg med egen tank som brinner först och ramlar av, Rebirth 3) och solpaneler (laddar tanken sakta i rymden).
- **Rymden ska ta ungefär tre Rebirth-omgångar i stället för en** (ägaren håller med), med zonerna som redan finns. Då blir jorden cirka 8 timmar.
- **Ordning och höjder** (ägaren tycker att det känns ganska bra, bottarna får finjustera). Höjden styr, inte vilken Rebirth i ordningen man är på: första är låst till 300 m, sedan får man göra en så fort man slagit sitt bästa. Vägen till första Rebirth rörs inte.
  - **Stora saker:** 300 m dunkar och ballonger, 1,5 km uppvindar, 9 km raketsteg, 40 km Booster rocket, 1 000 km solpaneler, 20 000 km kometer (en komet far uppåt, man hakar fast och dras en bit, ägaren gillar den), 60 000 km Second wind, 130 000 km Junk plow.
  - **Små saker, utkast:** 300 m Wider sweet spot och Feather weight, 2,5 km Turbocharger, 3,5 km Steady hand, 5 km Haggler, 7 km Coin printer, 8,8 km Afterburner, 10 km Garden gnome, 200 km Old blueprints, 400 km Tame magpie, 3 000 km Ion drive, 8 000 km Aerodynamics, 30 000 km Flame colours, 200 000 km Spare booster.
  - **Efterbrännaren görs om så att den verkligen märks** (ägarens beslut): när tanken är nästan tom tänds den med en smäll, lång blå låga och en rejäl rusch de sista sekunderna. Färre nivåer, varje nivå ger längre rusch. Förut: 6 % mer kraft per nivå på sista fjärdedelen av tanken, tio nivåer.
  - **Turbocharger** (ägarens ja): när mätaren är full smäller den till och ger en tydlig knuff. En krock tömmer trycket som förut.
  - **Ion drive** (ägarens ja): en egen motor som tar över i rymden, med lila låga och klart högre fart där.
  - **Aerodynamics** är kvar som den är. Vingar som fälls in är bortvalt, ägaren tyckte att det var onödigt.
  - **Bort från dunkjakten** (ägaren: det var tjatigt att det enda som tog en högt på jorden var att sikta på bensindunkar). Dunkarna är kvar men blir färre och ger mer var. Långt ner är det dunkar och vindar, i mitten raketsteget och atmosfären, i rymden paneler och kometer med nästan inga dunkar. Högt upp är en dunk en bonus, inget man är beroende av. Glesare dunkar gav förut 100 minuter längre resa, så bottarna måste räkna om allt.
  - **Uppvindar** (ägaren gillar det): slingrande pelare av vind med vita strimmor och löv som virvlar uppåt. Man lyfts så länge man håller sig kvar, så man får följa med med tummen.
  - **Raketsteg med tajming** (ägaren: "jättebra"): steget brinner först. När det nästan är tomt krymper en ring in mot raketen, som på en siktmätare. Släpper man gasen när ringen är framme smäller steget av och ger en rejäl knuff, närmare mitten ger mer. Missar man eller gör ingenting ramlar det av själv, utan straff. Släppet får inte kosta fart eller turbotryck. En gång per flygning.
  - **Solpaneler** (ägaren: "jättebra"): två stora paneler fälls ut när man har brutit sig ut genom atmosfären och laddar tanken sakta i rymden, helt av sig själva. De måste alltid ladda klart långsammare än motorn drar, annars kan man flyga hur länge som helst. Bottarna ska kontrollera det.
  - **Kometen styrs med tummen** (ägarens ja): när man har hakat fast plöjer man genom allt i vägen och får mynt för det man krossar. En kort, galen rusch, sedan släpper den.
  - **Second wind blir en comeback** (ägaren gillar det): tanken är tom, motorn dör, det blir tyst och man börjar falla. Sedan hostar motorn till, tänder med ett vrål och skjuter en uppåt en gång till. Förut: 8 % av tanken per nivå.
  - **Bryta sig ut genom atmosfären** (ägarens idé, ägaren: "skitbra"), ersätter diset med gången mellan 60 och 100 km. Några sekunder mitt i flygningen, inget minispel som avbryter: det tar emot mer och mer, raketen skakar, nosen glöder, det dånar, och raketen dras åt sidorna medan man håller emot med tummen så att den pekar rakt upp. Sedan PANG: tryckvåg, man skjuts ut i rymden, och det blir tyst och svart med stjärnor. Klarar man det bra blir smällen stor och man kommer långt, slarvar man kommer man igenom ändå med mindre fart. Starkare raket går fortare igenom, till slut spränger man sig rakt ut.
  - Assistentens förslag, inte beslutat: Old blueprints flyttas ner till 70 km.
  - **Rymden i tre omgångar:** Low orbit och Junk belt, sedan Solar storm och Satellite ring, sedan Meteor shower. Sist skrotfältet.

**Nytt upplägg: månen är målet, sedan börjar man om på månen** (ägarens plan). Första delen är byggd i version 147 och en första version av månvärlden i version 149, se **Månen är målet** i `docs/jorden.md` och **Månen som startplats** i `docs/manen.md`. Ägaren vill ändra i den efter hand. Resten av planen (vapen, fiender, fler planeter) byggs när ägaren säger till

Så här vill ägaren ha det:
- **Första världen: jorden till månen.** Månen är målet och slutet på varvet. Allt efter månen (planeterna, solsystemets kant) ska bort.
- **Sedan börjar spelet om på månen**, med samma spel men ny grafik och nya hinder. Man behåller stjärnstoft och det man har gjort med sina Rebirth.
- **Välj startplats vid Rebirth:** har man nått månen får man välja om nästa liv ska starta på jorden eller på månen. Kommer man längre kan man välja de andra planeterna också. Det svarar på hur man byter värld och att man kan gå tillbaka till jorden.
- **Varje planet blir en egen bana**, och man behåller allt stjärnstoft och det man har låst upp.
- **Stjärnstoftet fortsätter där förra banan slutade.** Månens bana ger mer från början än jordens gör på slutet, och nästa planet ännu mer. `dustFor()` får alltså inte börja om från noll på en ny bana.
- **Det nya som låses upp på månen kostar mycket mer stjärnstoft**, eftersom man tjänar så mycket mer där. Att tänka på: de gamla köpen från jorden blir då nästan gratis. Antingen får de vara det (man känner sig stark), eller så får de fler och dyrare nivåer. Och startar man om på jorden efteråt får det inte ge så lite att valet blir meningslöst.
- **Realistiskt upp till månen, skojigt och påhittat efter.** På månen kommer ufon, utomjordingar och hittepådjur i stället för fåglar.
- **Längre väg till månen än i dag**, för att den är slutet. Ägaren har inte sagt hur lång. Bottarna behöver nu ungefär 3,5 till 4,5 timmar. Assistentens gissning är det dubbla.
- **Mer händelserikt på vägen, särskilt i rymden**: flera miljöombyten och fler sorters hinder. Ägaren tycker att det går väldigt fort från rymden till månen och att det mest är satelliter.

Zonerna från rymden till månen och månlandningen är byggda.

Månvärlden, ägarens idéer. Den ska kännas som en ny bana med nya mekaniker, och vara mer lekfull än den första:
- **Flygande kossor** som svävar förbi i stället för fåglar, och **ufon**.
- **Vapen** som man börjar köpa när man har kommit till månen, och **fiender** att möta, till exempel i ufona.

Förslag kring det, inget är bestämt:
- Vapnen måste skjuta av sig själva, för tummen är upptagen med att gasa och styra. Man siktar genom att flyga: vapnet skjuter rakt fram eller på närmaste fiende.
- Vapen att köpa och uppgradera: ärtrör, såpbubblor, laser och målsökande raketer. De syns på farkosten, som allt annat man köper.
- Fienderna gör något, till skillnad från hindren på vägen till månen: ufon som skjuter tillbaka, drar i farkosten med en stråle eller snor kossor och släpper dem i ens väg. Träffar kostar fart eller bränsle, som en krock.
- En boss i slutet, till exempel ett moderskepp. Passar ihop med bossidén längre ner.
- Ramnosen finns redan för att krossa hinder. Bestäm om vapnen ersätter den på månen, annars gör de samma sak.
- Lägre gravitation på månen, så att man svävar längre.

Att bestämma innan bygget:
- Får man något eget för att nå månen?
- Räknas rekordet för sig på varje plats, och ger samma höjd stjärnstoft en gång per plats?
- Vad börjar om på månen: mynt och uppgraderingar som vid en Rebirth, och räknas höjden från noll? Vad är målet där, och hur många världar ska det bli?
- Hur blir vägen längre utan att bli seg: dyrare uppgraderingar, fler Rebirth eller fler steg? **Vägen till första Rebirth rörs inte.**
- Vart tar de saker som i dag låses upp efter månen vägen, och ska de stora smällarna flyttas ner så att de syns före månen eller sparas till månvärlden? Ägaren vill att de ska locka uppåt.
- Undertiteln "and Beyond" passar bra: det är månvärlden.

Bygg i steg: zonerna (klart), sedan målet och balansen, sist månvärlden. Ägaren har spelat på riktigt till ungefär 5 000 m, resten är mest sett med fusk. Känn in mellanbitarna på riktigt innan balansen ändras.

**Månen, fler upplåsningar djupt ner** (Ice slides, Alien chests och Moon worm byggdes i version 209, ägaren ville bara ha 2 till 3). Kvar om det behövs mer:
- **Red hot**: krossar man många block i snabb följd glöder verktyget och skär genom allt en kort stund.
- **Portals**: hål som skickar en längre ner, svåra att träffa.
- **Fler kristaller från 67 km** (ungefär dubbelt vid botten): avvaktar, ägaren har inte kommit dit än och vill känna efter.

**Mars, nästa steg** (när ägaren har provat version 235)
- Ta bort Cheat och Reset på Mars.
- **Jupiter** med eget minispel vid framkomsten.

**Så att det inte blir tjatigt långt ut** (ägaren undrar om det blir det, och vill nog lägga till saker i rymden). Punkterna om planeter och det bortom solsystemet faller om det nya upplägget ovan byggs

- **Bossar:** man kommer fram till en boss på vägen (ägarens idé). Förslag att välja bland: en arg satellit, en jättelik rymdmask, en vid varje planet. Man studsar på den, åker förbi den eller skjuter sig igenom den.
- **Asteroidfält** att väja igenom (förslag).
- **Egen miljö vid varje planet**, med egna prylar och hinder (förslag).
- **Bortom solsystemet:** Proxima Centauri, Vintergatan och andra galaxer. Verkliga platser så långt det går, sedan påhittat.

**Alltid något nytt att låsa upp inom räckhåll** (ägarens önskan: saker som ändrar hur man spelar, inte bara procent)

Läs hur spelet funkar innan du föreslår något (ägaren har fått säga till två gånger). I luften finns bara tummen: håll för att gasa, farkosten flyger mot tummen i sidled, plus raketknappen om man har köpt den. Gummibandet sitter på slangbellan på marken.
Bortvalt av ägaren, så föreslå det inte: belöning för att flyga tätt förbi hinder, bränsle från krossade hinder, joystick och Shell.
Finns redan, så föreslå inte igen: magnet, sköld, extraraket och reservraketer, efterbrännare, Second wind, tam skata, tomte, ballonger, dunkar, ramnos, mindre luftmotstånd och gravitation.
Luckorna i dag: mellan 10 och 30 km, mellan 1 000 och 20 000 km, och framför allt bortom månen. Där låses det bara upp "More ..." (fler hinder), fast det är mer än halva resan. Förslag, inget är bestämt:

- **Hook band** (cirka 20 km): slungas förbi ett hinder med ett band. Måste gå av sig själv när man flyger nära, för tummen är upptagen med att gasa och styra.
- **Gravity sling** (månen): sväng nära en måne eller planet och bli slungad vidare.
- **Solar sail** (Mars): lite gratis fart när tanken är tom, så länge man flyger i ljusstråken.
- **Comet rider** (kometerna): haka på en komet och åk med en bit.
- **Wormholes** (Saturnus): sällsynta hål som hoppar en framåt, men är svåra att träffa.
- **Overheat** (Neptunus): kör motorn över max, men släpp innan den kokar.

**Annat**

- **Fler achievements** (ägarens idé): många, men med små belöningar, för att det är kul att samla. De ska inte rubba balansen. Exempel från samtalet: knäck skalet runt kärnan utan att batteriet tar slut, gör tio Rebirth.
- **Tomten ger buffar** (ägarens idé): Galaxy Jewels ska räcka till mer än kosmetiska saker. Man får juveler som belöning när man klarar en planet (landar på månen, landar på Mars och så vidare). Sakerna man köper till tomtens hem gör att han mår bättre, och ju bättre han mår desto bättre buffar ger han. Vilka buffar och hur starka är inte bestämt.
- **Något gemensamt för alla planeter, med tomten** (ägarens idé, inte färdigspånad): man går in i hans hus, och där finns ett eget litet spel som man blir bättre på när man lyckas på planeterna. Det ska ge en anledning att besöka gamla planeter igen, till exempel genom att samla tusen fåglar på jorden. Hänger ihop med tomtens buffar ovanför.
- **Balansera om jorden och månen från grunden** (ägaren tror att det behövs, men **senare. Gör det inte utan ett tydligt ja**). Se **Målen för balansen**.
- **Topplista:** global, bland vänner eller per vecka. Kräver en server och något skydd mot fusk.
- **Fler bottar med diagram:** olika skicklighet, olika köpstrategier, och med eller utan reklam.

## Öppna frågor inför släpp

- **Reklam:** ägaren lutar åt att släppa spelet helt utan reklam för att få bra omdömen, och eventuellt lägga till den senare. Platshållaren finns fortfarande kvar i spelet.
- **Appbutik:** ägaren siktar på Google Play. Kräver paketering (till exempel Capacitor eller en Trusted Web Activity) och ett utvecklarkonto hos Google.

## Förslag på första steg efter flytten

1. Klona repot på datorn och prova även att öppna det från telefonen.
2. Dela upp `app/index.html` i filer för balans, spellogik, grafik och gränssnitt, utan att ändra beteendet. Jämför med röktestet och boten före och efter.
3. Bygg ut boten med fler spelartyper och diagram.
