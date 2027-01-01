# Snap to the Moon

Mobilspel för webben i genren "skjut iväg, tjäna mynt, uppgradera, kom längre" (jämför Hill Climb Racing och Learn to Fly). Man börjar med en pappersboll och en slangbella på en svensk bakgård och slutar med en raket vid solsystemets kant.

- **Språk:** spelet finns på engelska och svenska (version 302, byts i inställningarna). Texterna skrivs på engelska i koden och översätts i `SV` högst upp i skriptet. **En ny eller ändrad text behöver en rad i `SV`**, kolla med `node tools/svenska.js`. Kodkommentarer och samtal med ägaren är på svenska. Ägaren gillar avslappnad ton och lite svordomar.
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
- `tools/balance-bot.js`: bot som spelar jorden snabbspolat och skriver en rad per varv (cirka 5 sekunder). `SUB`, `MAT`, `START` och `LOGG` står i filen. `tools/bot-saves.js` lägger in bottarnas sparfiler i fuskmenyn.
- `docs/jorden.md`, `docs/manen.md`: alla regler och beslut i detalj. Läses vid behov.
- `tools/test.sh`: syntaxkoll, röktest och apptest samtidigt (drygt en minut), skriver bara ut fel. `tools/live.sh`: skickar upp `main` och väntar tills sidan är identisk, startar om GitHubs utläggning om den fallerar.
- `tools/mars-bot.js`: spelar hela Mars (frö, skicklighet, sekunder, bilder per sekund, kod som ändrar balansen) och skriver minuter per varv och zon. `2 .5 50 30` tar 10 till 35 sekunder.
- `tools/mars-niva.js`: visar hur många meter varje nivå på Mars ger. `node tools/bot-saves.js mars` gör om bottarnas sparfiler på Mars.
- `tools/bot-flyg.js`: det bottarna gör i luften (vindar, kometer, raketsteget, atmosfären).
- `tools/svenska.js`: går igenom menyerna på svenska på en liten skärm och skriver ut texter som saknar översättning eller inte får plats (cirka 20 sekunder).
- `tools/earth-check.js`: jämför jordens balans med senaste commit.
- `tools/bilder/`: skript som tar skärmbilder av svåråtkomliga lägen (tomtens hem och hyss, framkomsten, smällen på månen, milstolpar). `ark.py` lägger ihop bilderna till en.
- `tools/smoke-test.js`: kontrollerar köp, sparning, milstolpar, låsta hinder, nedslag, inställningar, vrakdelar, magneten i hög fart, alla farkoster, gamla sparfiler, slutet av resan och nollställning.

## Köra och testa

- Öppna `app/index.html` i en webbläsare.
- `npm install` och `npx playwright install chromium` behövs en gång för testerna.
- `bash tools/test.sh` kör röktestet och apptestet samtidigt, `npm test` kör dem efter varandra.
- `node tools/balance-bot.js <skicklighet> <max speltid i minuter>`: 0.2 är slarvig, 0.5 vanlig, 0.9 skicklig. 900 minuter räcker till månen.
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
| `REBP`, `RP()`, `rebNeed()` | Fasta Rebirth-punkter på jorden (version 261). Rebirth går bara att göra där, en Rebirth tar alla punkter man har passerat (`rebTill()`, version 299), nästa punkt visas alltid (`rebNästa()`), och varje punkt måste låsa upp något som gör en bättre. |
| `STAT` | Formler för fart, styrning, bränsle, magnet och myntfaktor. |
| `MARKS`, `ICON` | Milstolpar och deras bilder. En ny milstolpe behöver en rad i `MARKS` och en bild i `ICON` med samma id. |
| `questPool()`, `quests()` | Dagliga och veckovisa uppdrag: mallar, slumpning och byte. |
| `AWARDS` | Bedrifter. De läser statistik ur `S.st`, som ökas med `inc()` och `hi()`. |
| `S`, `load()`, `save()` | Sparfilen. |
| `spawn()`, `fill()`, `foe()` | Vad som dyker upp, i tre spår i sidled. |
| `step()` | Fysik och krockar, ett tidssteg. |
| `launch()`, `end()` | Avfyrning och resultat. |
| `PIT`, `LAYERS`, `dig()`, `under()` | Hålet i jorden vid nedslaget: djup, lager, rörelse och bild. |
| `meter()`, `METER` | Siktmätaren vid avfyrning: en halvmåne över slangbellan (ägarens idé), mitten är rakt upp. Pilen saktar in ute på sidorna och far genom mitten (`METER.zip`), så att en halvbra start är lätt och en perfekt är riktigt svår (ägarens idé). En jämnt snabb pil blev för svår. `sweet` (Wider sweet spot) för stjärnstoft breddar den perfekta zonen lite grann (`SWEET`, ägaren vill att den bara ska vara marginellt bättre), men 100 % är fortfarande bara mitten. |
| `mätare()`, `fartMätare()`, `tankMätare()`, `bränsleRam()` | Mätaren längst ner i mitten (fart utan siffror, bränsle under) och den röda ramen när bränslet börjar ta slut. |
| `crater()` | Kratern vid explosionen, i hålet eller på marken. |
| `roar()`, `wind()` | Motorljud och vindsus. |
| `smack()`, `CRASH` | Krockljud för allt som inte är djur: en stöt och en krasch per hinder. |
| `cry()`, `CRY` | Djurläten efter hur ont det gör. Ett nytt djur behöver en rad i `CRY` och en i `WRECK`. |
| `wreck()`, `WRECK`, `PART` | Fjädrar och vrakdelar: vad som lossnar och hur bitarna ritas. |
| `music()`, `tick()`, `MEL`, `CHORDS` | Musiken, en sextondel i taget. |
| `settings()`, `paused()` | Inställningsrutan. Spelet står still när den är öppen. |
| `Ads`, `slGap()`, `slGubbe()` | Platshållare för reklam, som alltid är frivillig. Slangbellan slits, snärtar av ibland och lagas av tomten, se version 207 och 238 i `docs/jorden.md`. |
| `dev()`, `DEV` | Utvecklarläget. Låst med kod sedan version 302, i koden finns bara ett saltat hashvärde. |
| `SV`, `SAMMA`, `T()`, `språk()` | Svenskan: ordlistan, namnen som är lika, översättaren och bytet. Sidan och canvas går genom `T()` av sig själva. `engTxt()` läser den engelska texten i ett element. |
| `jStep()`, `run.f`, `fÖka()` | Jordens flygning sedan version 277: motorn går själv, farten 0 till 1 stiger hela tiden tills man krockar (version 278). Utan Wings går det inte att styra. Boostar är alltid tillfälliga: `run.bo` klingar av, `fart()` är summan (version 288). Den gamla koden i `step()` är bara kvar för månens uppskjutning. |
| `STYCKE`, `välj()`, `jFill()`, `vägX()` | Banan läggs i stycken (mynt, luckor, passager, vindtunnlar), alltid med en väg som går att flyga. |
| `timStart()`, `timTryck()`, `timKlar()` | Slow motion och tajmning. Sex sorter med var sitt sätt (version 293). |
| `SAML`, `skattTag()`, `skattHTML()` | Skatterna och bonusarna de ger. |
| `takt()`, `zooma()` | Milstolparnas tempo och kamerans zoom i hög fart. |
| `SHIPS`, `ride()`, `skepp()` | De 30 raketerna (namn, färger, mått och bild). Engine har 14 stora nivåer (`NIV`), delade i tre små var (`DEL`). `S.lv` räknar små, formlerna läser `EL` (stora). `skepp()` väljer raketen. |
| `wings()`, `tanks()`, `magnet()`, `nose()`, `sling()` | Delarnas utseende. Varje del har familjer, och detaljer inom familjen räknar nivåer. |
| `draw()`, `peaks()`, `clouds()`, `limb()` | Rendering och parallaxlager. |
| `TQ`, `S.tq`, `tqPrata()` | Tomtens historia: delarna, var man är och utropstecknet (version 299). |
| `filmStart()`, `kärnStart()` | Filmerna till månen och ner i kärnan (version 299). |
| `MX`, `mE()` | Månens små uppgraderingar över den gamla maxnivån (version 299). |
| `NY()`, `kontur()`, `spegel()`, `ink`, `lys` | Jordens stil från slingshot-game (version 276): mörkblå kontur, toningar och ljus från höger. Gäller jorden och månen (version 297). Mars har samma stil men egna ritverktyg i `MR`. |
| `NR`, `nyStep()`, `MBAL`, `MZ`, `MREB`, `MR` | Mars (version 300): rundan, fysiken, balansen, zonerna, Rebirth-punkterna och all grafik. |
| `MREBP`, `mTim()`, `mRush()`, `mUnder()`, `MJORD` | Månens fasta Rebirth-punkter, tajmningar, Cheese turbo och bergets lager (version 297). |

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
- Första Rebirth på jorden ska ta ungefär 20 minuter. Starten ska vara trög, man når nästan ingenstans på första skottet.
- Jorden är full gas av sig själv, krockar kostar bara fart, och hastighetsmätaren har inga siffror (ägarens beslut, version 277). Det ska vara kämpigt att nå maxfart.
- Stilen på grafiken. Varje uppgradering ska synas på farkosten.
- Högsta nivån på en uppgradering är hemlig och skrivs aldrig ut.
- Det man inte har nått än visas inte, bara ??? (`seen()`, `waits()`). Nya saker blir klara på en höjd eller ett djup och öppnas vid nästa Rebirth.
- Varje höjd och djup betalar stjärnstoft eller kristaller en enda gång. Quests betalar i Galaxy Jewels, som är gemensamma för alla världar och aldrig nollas.
- Sidoväggarna finns alltid. Smällen på månen går inte att hoppa över.
- Milstolpar ger inga mynt. Belöningar hämtas med Claim.
- Tummen styr, och högst två knappar används i luften (Turbo och Booster rocket). Det man trycker på ofta ligger längst ner, tillbaka nere till vänster.
- **Menyerna ser likadana ut på alla planeter** (ägarens krav): samma ruta, knappar och sidor, och tomten har sitt hus överallt.
- **Slangbellan är det som hela spelet kretsar runt och ska alltid vara med**, på varje planet (ägarens beslut).
- **Samma upplägg på varje planet** (ägarens beslut): korta, snabba rundor. Man kör en runda, köper uppgraderingar och kommer lite längre varje gång. Bara mekaniken i rundan är ny.
- **Alla planeter ska vara ungefär lika långa, 6 till 10 timmar** (ägarens mål, ersätter "runt 8 timmar"). Det gäller även jorden och månen, men de görs om först när ägaren säger till. Se **Målen för balansen** nedanför.
- Slangbellan som skjuter uppåt på månen gör ingen nytta och ska vara så, den är bara en kul grej (ägarens beslut).
- Spelets namn, repots namn och nyckeln `snodden-v1`.

**Målen för balansen** (ägarens beslut, gäller varje planet: nya Mars från början, jorden och månen när de görs om)
- Hela planeten tar 6 till 10 timmar, ungefär lika länge på alla planeter.
- Man är ungefär lika länge i varje zon, både i en enskild runda och i hur lång tid zonen tar att klara. På jorden swishar man i dag genom rymden, så ska det inte vara.
- Rebirth och upplåsningar ska också komma jämnt fördelade över resan. **Ett varv tar 20 till 40 minuter innan man känner att man måste göra Rebirth** (ägarens mål).
- **Det ska alltid löna sig att göra Rebirth** (ägarens mål, 1 januari 2027). Man ska kunna pressa sig till nästa Rebirth-punkt och lite förbi den, men sedan ska det bli så trögt att man känner att man nästan måste göra Rebirth. Det ska inte gå att hoppa över flera punkter genom att bara samla pengar och köpa uppgraderingar.
- **Räkna baklänges:** bestäm först vilka uppgraderingar som finns, sedan tiderna, och låt bottar räkna fram priserna. Ägaren provspelar och avgör känslan. Mars är gjord så (`MBAL`, `WKÖP`, `tools/mars-bot.js`).
- På jorden räcker det inte med priser, för swishandet beror på fart och avstånd. Fråga ägaren om starten på jorden ska låsas. Sparfilen behöver räknas om.

**Bortvalt, föreslå det inte igen**
- Bensindunkar på jorden (version 251, ersatta av fynd och myntkedjor).
- Guldtackor och ädelstenar som fynd, pilar mot fynd, och linjer för milstolpar man redan har klarat (version 254).
- Steady hand och Haggler (version 253, märktes inte i flygningen).
- Från version 237 borttaget på jorden: Lucky coins, More coins, Coin polish, Wrecking crew, Piggy bank, Fuel saver och Shield bubble. Vingar som fälls in.
- Slangbellor som hänger i himlen och skjuter en vidare.
- Små månar i rymden som slungar en vidare, och astronauter på rep bakom raketen (version 268).
- Joystick, Shell, belöning för att flyga nära hinder, bränsle från krossade hinder, lager med öppningar som man studsar mot.
- Mynt i procent per Rebirth, belöning per Rebirth för quests, avgifter i stoft som straff, texter som ursäktar priser ("cheaper after a rebirth").
- Riktiga ostformer (osten är kantiga block), den röda stugan vid starten, "Fuel +2.0 s"-texten, höjdmätare vid smällen på månen, Netlify.

**Läget nu**
- **Mars gjordes om från grunden i version 300** (öppet fält sett bakifrån, sex zoner, elva Rebirth-punkter), se **Nya Mars** överst i `docs/manen.md`. Ägaren ska prova.
- **Månen gjordes om efter jordens mall i version 297** (grafik, fasta Rebirth-punkter, egna power-ups, ny balans), se överst i `docs/manen.md`. Det gäller före allt äldre om månen nedan. Ägaren ska prova.
- **Jordens flygning gjordes om från grunden i version 277**, se **Total makeover av flygningen** överst i `docs/jorden.md`. Det gäller före allt äldre nedan. **Version 278** byggde ägarens lista efter första provspelet. Ägaren ska prova.
- Fart, uppgraderingar och priser på jorden räknades om från grunden i version 252 och 253 (varje varv tar stopp efter 20 till 40 minuter), se `docs/jorden.md`. Ägaren ska prova.
- Jorden gjordes om i version 237 (uppvindar, raketsteg, utbrytning genom atmosfären, solpaneler, kometer) och ägaren ska prova den. Målet är månen. Månen är en gruva ner till kärnan, som slungar en till Mars. Framkomsten till Mars är ett eget minispel (Space Invaders). Fler världar är inte byggda.
- **Varje planet får ett eget minispel när man kommer dit** (ägarens beslut), sedan firandet, tomtens entré och valet var man vill fortsätta. Se **Firandet** i `docs/jorden.md` och **Mars** i `docs/manen.md`.
- En ny värld får en rad i `WORLDS`, egna `HYSS` och milstolpar, ett eget avsnitt i `docs/` och helst egna mekaniker.
- `window.FAST=1` (bottarna) ska aldrig använda extra slump, annars larmar jordkollen.

**Lösa trådar, väntar på ägaren**
- Version 299: ägaren ska prova filmerna, Cheese turbo och tomtens historia. Jorden går ungefär 20 % snabbare för botarna när en Rebirth tar flera punkter. Ägaren låter priserna vara så länge, kolla igen senare.
- Bossen före kärnan (version 212) är en första version. Ägaren ska prova den.
- Skrotfältet före månen på jorden (version 214) är en första version. Ägaren ska prova det.
- Landningen på månen gjordes tydligare i version 198. Ägaren ska känna efter om den är rolig nu, annars behöver själva spelet något nytt.
- Version 300 och 301: ägaren har bara provat början av nya Mars. De fyra sista varven tar oftast 40 till 55 minuter för botarna, längre än målet på 40. Bortvalt: stora vågor att köra på rytmen (som Tiny Wings), väg och racerbana.
- Ska smällen på månen låta tyngre? Avvaktar.
- Shock absorber och Overdrive kan behöva bli bättre.
- Priserna i tomtens hem är ett första försök.
- Går det segt efter att quests slutade ge stoft: höj Rebirth lite. Blir månen för seg från nivå 15: sänk påslaget (`mdyr`) från 15 till ungefär 10 %. Ägaren fick 135 900 och 251 000 ost per grävning med nivå 19, 18 och 20.

## Sparfilen: gör inte sönder den

- Ägarens sparade spel behövde inte anpassas vid ombyggnaden av jorden (version 237), men köpen betalas tillbaka. Reglerna nedan gäller igen.
- Mars har en egen sparfil, `snodden-mars` (`N`, version `N.v` = 4). Läget före version 300 ligger under `snodden-mars-fore-300`, före 301 under `snodden-mars-fore-301`.
- Ligger i `localStorage` under `snodden-v1`, med version i `S.v` (nu 26, månen räknas om i `nyMåne()`, läget före ligger under `snodden-v1-fore-297`. Jorden började om i version 25, `nyJord()`). Läget före version 278 finns under `snodden-v1-fore-278`, och de gamla sparplatserna under `snodden-v1-point-fore-278`. Läget före omgörningen finns under `snodden-v1-fore-277`. Läget före den nya jorden finns under `snodden-v1-fore-237`, och före bytet från dunkar till fynd under `snodden-v1-fore-251`, och före de nya nivåerna under `snodden-v1-fore-252`, och före version 253 under `snodden-v1-fore-253`, och före version 255 under `snodden-v1-fore-255`, och före version 259 under `snodden-v1-fore-259`, och före version 261 under `snodden-v1-fore-261`. Byt inte nyckel.
- Gamla Mars låg i `S.ma`. `load()` tar bort den sedan version 232, och filen som den såg ut innan ligger under `snodden-v1-mars-slut`. Läget före gamla Mars finns under `snodden-v1-mars`.
- Ändras id:n, nivåer eller betydelse måste `load()` räkna om gamla sparfiler och helst betala tillbaka det spelaren lagt ut.
- `S.best` och `S.life` sparas i u. Ändras höjdskalan måste `load()` räkna om dem via den gamla skalan.
- Version 1 och 2 sparas orörda under `snodden-v1-backup` vid omräkningen, version 3 under `snodden-v1-backup3` och version 4 under `snodden-v1-backup4`. Version 5 dubblade antalet nivåer med samma styrka och sparas under `snodden-v1-backup5`. Version 6 gjorde dunkar och ballonger till upplåsningar, och den som redan hade köpt fler av dem behåller sina.
- Sparfilen hör till webbadressen. Flyttar spelet till en ny adress följer framstegen inte med av sig själva.

## Måste göras före släpp

- Sätt `DEV` till `false` eller ta bort utvecklarläget. Det är låst med en kod som bara ägaren har. Skriv aldrig in koden eller vägen dit här.
- Ta bort 5x coins (`x5()`) så att en gammal bock inte ligger kvar.
- Ta bort `noindex` i `app/index.html`.
- Reklamen är en platshållare, och `Remove ads` är ett testköp utan betalning.
- Ljud, musik och prestanda är inte testade på riktiga telefoner.

## Listan: att bygga i ett svep

Ägaren vill inte att småsaker byggs en och en. Skriv upp dem här direkt, bekräfta kort och vänta. Bygg allt på en gång när ägaren säger till, ge ut det som en version och töm listan. Bygg direkt bara om ägaren ber om det eller om något är trasigt och hindrar spelandet.

**Varna innan något rör jorden** (ägarens önskemål). Balansen på jorden är klar och får inte pajas av misstag, till exempel när månen ändras. Kan en ändring påverka jorden (priser, belöningar, upplåsningar, flygkänsla, eller kod som båda världarna delar): säg det tydligt **innan** den byggs, vad som kan hända, och vänta på svar. Kör `node tools/earth-check.js` **bara när en ändring kan röra jorden** (jordens siffror eller kod som båda världarna delar), inte för varje uppdatering. **Spara på användningen** (ägarens önskemål): inga stora provspelningar eller långa botkörningar i onödan, och korta svar. Den jämför med senaste commit (eller en angiven) och larmar vid minsta skillnad i priser, belöningar eller spelets början. Den spelar bara de första hundratals u, så ändringar som rör rymden behöver kollas för sig. Berätta vad den visade.

**Fråga varje gång** om en ny sak ska på listan eller byggas direkt, om ägaren inte redan har sagt vilket (ägarens önskemål). Börja inte bygga utan att ägaren vet om det.

Allt som stod här före den 27 december 2026 byggdes i version 278, se överst i `docs/jorden.md`.

Ägaren läste upp listan natten till den 29 december 2026 och har sagt till att hela ska byggas. Punkt 1 till 7 byggdes i version 299, se överst i `docs/jorden.md` och `docs/manen.md`. Nya Mars byggdes i version 300.

Ägarens lista efter första provspelet av Mars byggdes i version 301, se överst i `docs/manen.md`.

Den gömda fuskmenyn och svenskan byggdes i version 302, se överst i `docs/jorden.md`.

1. **Gör om hoppen på Mars** (ramper och megaramper) så att de känns bättre. Ägaren har provat: man åker upp på ett hopp och bara svävar framåt utan motstånd, fysiken känns helt tokig, och hoppet ger kanske för mycket. Ägaren funderade först på att ta bort dem. Att tänka på: samma fysik i luften gäller även dyner, tromber och gejsrar, och hoppen påverkar balansen på Mars (kör `tools/mars-bot.js` efteråt).
2. **Man kommer för långt på Mars när bränslet är slut** (ägaren: slut efter 500 m, ändå fram till 8 000 m på rull och power-ups, känns konstigt). Mätt med botten i version 303: ungefär 40 % av sträckan och mer än halva tiden körs med tom tank. I början är det nästan bara rull, sent är hälften hopp och 10 till 15 % boostar. Meterskalan förstorar det: 500 till 8 000 m ser ut som 16 gånger så långt men är ungefär 3,4 gånger på banan. Förslag, inte godkänt: bilen bromsar tydligt när tanken är tom, power-ups och turbo ger mindre då, och bränslet räcker längre så att man kommer ungefär lika långt totalt. Bygg ihop med punkt 1 och balansera en gång.
3. **Rubinerna på Mars ska komma tillbaka vid Rebirth**, precis som stjärnstoft och kristaller på jorden och månen (ägarens krav: likadant på alla planeter). I dag behåller `wRebirth()` köpen. Gör som `rebirth()` och `undoPerks()`: alla rubiner man har lagt ut kommer tillbaka och köpen nollas, man väljer på nytt, och knappen "Buy the same as last life" ska finnas med. Texten på Rebirth-sidan på Mars måste ändras, även på svenska. Botten måste köpa om efter varje Rebirth.
4. **Total ombalansering av alla planeter** (ägarens beslut, görs för sig efter punkt 1 till 3, en planet i taget med Mars först). Följ **Målen för balansen**. Skälet: i dag är det för lätt att hoppa över Rebirths, ägaren kan hoppa över tre stycken, för det går snabbare att bara samla pengar. Ägaren tror också att man får för mycket pengar på Mars.
   - Mät med bottarna hur många punkter man kan hoppa över och om det lönar sig, före och efter: en bot som gör Rebirth direkt, en som väntar en punkt och en som hoppar över tre.
   - **Ha koll på ekonomin** (ägarens önskemål): låt bottarna visa för varje varv hur mycket pengar man tjänar per runda, var de kommer ifrån (sträcka, plockade mynt, hopp, bonusar), vad nästa köp kostar och hur många rundor man sparar till det. Ägaren ska få se det i en enkel tabell, före och efter.
   - **Bottarna ska ta ungefär 30 minuter per Rebirth** (ägarens önskemål). Ägaren klarar de första på jorden på ungefär 10 minuter styck och är alltså bättre än bottarna. Mätt i version 303, varv 2 och 3 på jorden: slarvig 21 och 53 minuter, vanlig 27 och 20, skicklig 13 och 14. Ägaren ligger närmast den skickliga men är lite snabbare. Assistentens förslag: räkna halvtimmen på den skickliga boten (0.9), då hamnar ägaren på drygt 20 minuter. Med den vanliga boten blir det bara 10 till 15 för ägaren.
   - Att tänka på: en Rebirth tar alla punkter man har passerat (version 299), så det kostar inget att vänta. Nästa punkt ska vara nåbar med varvets köp, och punkten efter den bara med det nya man får vid Rebirth.
   - **Jorden ska också balanseras om** (ägaren har sagt ja, 1 januari 2027), så fråga inte om det igen. Första Rebirth på jorden ska fortfarande ta ungefär 20 minuter, om ägaren inte säger något annat. Sparfilerna får inte gå sönder.

## Idélistan: kanske senare

Lösa idéer, skilda från bygglistan. Skriv upp nya här direkt. Bygg inget härifrån förrän ägaren säger till, och stäm av hur det ska fungera först. "Bygg listan" gäller bara bygglistan ovanför.

**Den stora ombyggnaden: en planet i taget** (ägarens beslut): spika en planet, bygg hela, balansera med bottarna, låt ägaren prova. **Jorden är byggd i version 237**, se **Den nya jorden** i `docs/jorden.md`. Ägaren ska prova den. Gå tillbaka till det gamla: version 236 är commit `5722d61`.
- **Regel för Rebirth-köpen** (ägarens beslut): de ska ge mer boost i själva spelet, med nya enkla mekaniker utan nya knappar, inte mest pengar.
- Röktestet hoppar över det mesta på månen, `ALLA=1 bash tools/test.sh` kör allt. Kör det när månen ändras.
- **Inte spikat, bygg inget där:** resan från månen till Mars, vad raketen får behålla vid Rebirth, bränslet på Mars och vad som lockar en tillbaka till gamla planeter.
- Ägaren har sagt ja till: månens kärna som bränsle till raketen, och att gamla sparfiler inte behöver anpassas.

**Rymdskeppet är den röda tråden genom alla planeter** (ägarens idé, diskuteras, inget är godkänt att bygga). Skälet: det känns meningslöst att bli klar med en planet och sedan börja om från noll, det blir ingen progress.
- Raketen man byggde på jorden tar en till månen och står parkerad där. **Man stannar till på månen för att gräva sig ner och hämta något i kärnan, som blir bränsle till raketen och gör den mycket bättre** (ägarens idé). Sedan flyger man vidare med samma raket.
- Ägaren vill spåna och planera i lugn och ro först, det är en stor ombyggnad. Ägaren funderar också på återspel och på om hela spelet ska tänkas om från början.
- Assistentens förslag, inte beslutat: varje planet har sitt eget bränsle (Mars: på vulkanens topp), raketen nollas aldrig efter månlandningen, och jordens balans rörs inte.
- Att bestämma: hur resan mellan planeterna spelas, vad som lockar en tillbaka till gamla planeter, och vad som händer med gamla sparfiler.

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

**Mars, nästa steg** (när ägaren har provat version 300)
- **Jupiter** med eget minispel vid framkomsten.

**Endless mode efter Mars** (ägarens idé, spånad den 29 december 2026)
- När Mars är klar och man ska flyga vidare blir man avbruten av en stor utomjording, som skickar tillbaka en till jorden. Där börjar spelet om, men nu har man alla tre sätten att spela på samma plats: flyga som på jorden, gräva som på månen fast i jorden, och köra bil som på Mars fast på jorden.
- **De hänger ihop i en loop:** man flyger för att bli bättre på att gräva, gräver för att bli bättre på att köra bil, och kör bil för att bli bättre på att flyga.
- **Ändlöst:** når man månen hittar man power-ups där. Nästa gång börjar man ändå om från jorden, men kan ta sig till Mars och hitta bättre power-ups, och sedan vidare till de andra planeterna och hitta saker som gör allt bättre hela tiden.
- **Så ska jorden se ut när man kommer tillbaka** (ägarens idé): samma vy och stil som nya Mars, som ägaren tycker blev löjligt snygg. På startplatsen står alla tre sakerna framme direkt: bilen, slangbellan och en grävmaskin. Man väljer genom att dra i en av dem, utan meny. Skärmen vinklas då om så att vyn blir rätt för det man valde (uppåt för slangbellan, neråt för grävmaskinen, framåt för bilen).
- Att bestämma: vad varje del ger till nästa, vad som nollas när man börjar om, och hur det passar med Rebirth.

**Så att det inte blir tjatigt långt ut** (ägaren undrar om det blir det, och vill nog lägga till saker i rymden). Punkterna om planeter och det bortom solsystemet faller om det nya upplägget ovan byggs

- **Bossar:** man kommer fram till en boss på vägen (ägarens idé). Förslag att välja bland: en arg satellit, en jättelik rymdmask, en vid varje planet. Man studsar på den, åker förbi den eller skjuter sig igenom den.
- **Asteroidfält** att väja igenom (förslag).
- **Egen miljö vid varje planet**, med egna prylar och hinder (förslag).
- **Bortom solsystemet:** Proxima Centauri, Vintergatan och andra galaxer. Verkliga platser så långt det går, sedan påhittat.

**Alltid något nytt att låsa upp inom räckhåll** (ägarens önskan: saker som ändrar hur man spelar, inte bara procent)

Läs hur spelet funkar innan du föreslår något (ägaren har fått säga till två gånger). I luften går motorn själv, farkosten flyger mot tummen i sidled, plus knapparna för turbo och raket, och tryck när ringen sluter sig i slow motion. Gummibandet sitter på slangbellan på marken.
Bortvalt av ägaren, så föreslå det inte: belöning för att flyga tätt förbi hinder, bränsle från krossade hinder, joystick och Shell.
Finns redan, så föreslå inte igen: uppvindar, solvindar i rymden, bubblor som fyller tanken, raketsteg, solpaneler, kometer, magnet, extraraket och reservraketer, efterbrännare, Second wind, tam skata, tomte, ballonger, fynd, myntkedjor, ramnos, mindre luftmotstånd och gravitation.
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
- **Balansera om jorden och månen från grunden:** flyttad till punkt 4 på bygglistan.
- **Topplista:** global, bland vänner eller per vecka. Kräver en server och något skydd mot fusk.
- **Fler bottar med diagram:** olika skicklighet, olika köpstrategier, och med eller utan reklam.

## Öppna frågor inför släpp

- **Reklam:** ägaren lutar åt att släppa spelet helt utan reklam för att få bra omdömen, och eventuellt lägga till den senare. Platshållaren finns fortfarande kvar i spelet.
- **Appbutik:** ägaren siktar på Google Play. Kräver paketering (till exempel Capacitor eller en Trusted Web Activity) och ett utvecklarkonto hos Google.

## Förslag på första steg efter flytten

1. Klona repot på datorn och prova även att öppna det från telefonen.
2. Dela upp `app/index.html` i filer för balans, spellogik, grafik och gränssnitt, utan att ändra beteendet. Jämför med röktestet och boten före och efter.
3. Bygg ut boten med fler spelartyper och diagram.
