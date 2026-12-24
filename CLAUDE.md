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
- `tools/smoke-test.js`: kontrollerar köp, sparning, milstolpar, låsta hinder, nedslag, inställningar, vrakdelar, magneten i hög fart, alla farkoster, gamla sparfiler, slutet av resan och nollställning.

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
| `Ads` | Platshållare för reklam. |
| `dev()`, `DEV` | Utvecklarläget. |
| `SHIPS`, `ride()` | De 30 raketerna (namn, färger, mått och bild), en per nivå på Engine. |
| `wings()`, `tanks()`, `magnet()`, `nose()`, `sling()` | Delarnas utseende. Varje del har familjer, och detaljer inom familjen räknar nivåer. |
| `draw()`, `peaks()`, `clouds()`, `limb()` | Rendering och parallaxlager. |

`V` är halva skärmens bredd och `R` halva världens bredd, båda i u. `R` är `V*3`.

## Spelets regler

**Avfyrning:** dra ner och släpp. En nål far upp och ner i en mätare. Kraften ändras steglöst med avståndet till mitten (`aim()`, `power()`): ×0,8 längst ut, ×1,15 vid 90 % och ×1,3 vid 100 %, som bara är en pixel hög. Från 95 % räknas skottet som perfekt i bedrifterna (ägarens gräns). Mätaren är ritad som en trästolpe för att passa miljön, och färgskalan ska vara en mjuk gradient. Startläget är slumpat. Rubber band styr hur långt man kan dra (`maxPull()`): utan uppgraderingar går bandet knappt att töja och man kommer nästan ingenstans, cirka 0,4 m eller 1,1 m vid perfekt avfyrning. Det är ägarens önskemål, så gör inte starten snällare.

**Styrning:** farkosten flyger mot tummens läge i sidled. Utan vingar går det knappt att styra. Hålls fingret nere gasar motorn. En joystick provades och valdes bort, så gå inte tillbaka till den.

**Kamera:** i sidled är den låst till farkostens läge (`camAt()`): mitten av världen är mitten av skärmen och världens kant är skärmens kant. Då hamnar farkosten alltid under tummen och stannar där. Förut stod kameran still nära mitten och gled sedan efter, och då drog farkosten iväg till väggen fast tummen var stilla. Ägaren tyckte att det kändes konstigt. Världen är tre skärmbredder.

**Fall:** när man faller utan att gasa ökar farten hela vägen ner. Rundan slutar vid marken, aldrig i luften. Nosen följer rörelsen. Raketer exploderar, pappersbollen dunsar. I fallet hörs ett lätt vindsus, aldrig motorljudet.

**Smällen:** `run.hot` (hettan vid nedslaget) styr kraterns storlek, skakning och ljud. Hur illa det går för planeten styrs av höjden man föll från (`run.fell`). Från 20 km (`LOW`) klipper det till rymden, och jorden får ett allt större hål (`damage()`). Sedan går allt i bitar i tur och ordning (`TIERS`): jorden från Mars avstånd, månen från Jupiter, solsystemet från Uranus, galaxen från Pluto och universum från 12,2 miljarder km. Varje steg visar också de tidigare. Ett tryck hoppar över. Allt är helt igen vid nästa skott, och pappersbollen exploderar aldrig. Ägaren vill att de stora smällarna ska komma högt upp, så att det alltid finns något värre att flyga mot.

**Fallet:** ju fortare man faller, desto mer händer runt farkosten: vindstrimmor, eld, vitglödgat, blå plasma och en stjärntunnel vid ljusets hastighet, med "LIGHT SPEED!" (`blaze()`, `HEAT`, `P.heat` 0 till 1). Tanken är att det ska locka en att flyga högre. Effekten gäller bara fallet, inte vägen upp. Hettan smyger alltid igång från noll där fallet börjar (`run.fs`) och byggs upp hela vägen till marken, hur fort man än faller från början. Farten bestämmer bara hur het den är vid nedslaget.

**Nedslag:** ju högre fart, desto djupare borrar man sig ner genom jord, sten, magma och till sist jordens mitt. Det tar högst drygt två sekunder och går att trycka bort. Djupet ger inga mynt, bara ett eget rekord (`S.st.deep`). Explosionen slår upp en krater, större ju djupare man kommit. Pappersbollen exploderar inte och gör bara en liten buckla. **Träffen vid ytan** (`slam()`, `gravel()`, `bowl()`, ägarens idé) växer med farten (`run.slam`, 0 till 1): grus och sten sprutar upp, en krater med vallar och sprickor slås upp i gräset, slangbellan slungas iväg och kameran dröjer kvar upp till 0,6 sekunder innan den följer med ner. Allt är helt igen vid nästa skott.

**Hastighetsmätare:** rund med visare och stor siffra, nere till vänster. Visaren har växlar (`GEARS`): när den slår i toppen byter mätaren till nästa skala, som står längst ner till höger på den. Med en enda skala stod visaren nästan still, och ägaren tyckte att det kändes fel. Byter från km/h till ljusets hastighet. Farten som visas (`P.spd`) har tröghet: en dutt på gasen ska inte ge 100 000 km/h direkt, för ägaren tycker att det känns orealistiskt. `P.kmh` är den verkliga farten och styr hettan i fallet. I fallet behålls skalan från toppen så att farten stiger hela vägen ner.

**Före avfyrning:** fåglar, mynt och ballonger rör sig, men bara kring sin egen plats, så att väntan inte ändrar banan.

**Ram nose:** tre nivåer per hinder (`RAMSTEP`), från att bromsa lite mindre till att krossa. Det var sex till och med version 140, men ägaren ville ha färre och dyrare steg: ett helt hinder ska kosta lika mycket och krossas lika tidigt i spelet som förut. Tanken är att varje ny sorts hinder ska sätta stopp första gången man möter det, så priset hoppar kraftigt mellan sorterna. Krossade hinder ger mynt, inte bränsle. Nästa sort är låst och visas som "???" tills rekordet har nått höjden där den finns. En krock tar 5 % av bränslet och 70 % av farten uppåt. Man får inget för att flyga tätt förbi, det togs bort på ägarens begäran. Uppgraderingen Shell är också borttagen på ägarens begäran.

**Krockar:** fåglar piper, skriker eller vrålar beroende på Ram nose-nivån, och tappar fjädrar. Krossade hinder går sönder i bitar i samma färger som hindret. Varje hinder har egna ljud. Planet ska vara en mörk, kort smäll: ägaren tyckte att det gamla tjutet och klangerna var väldigt jobbiga. Krockar i rad staplas inte, nästa tonar ner den förra (`ut`, `förra`).

**Magnet:** ett mynt som magneten har fått tag i (`i.got`) följer med i farkostens fart och når alltid fram.

**Ljud och musik:** ställs in var för sig under kugghjulet uppe till höger (`S.mute` = effekter av, `S.nomus` = musik av). Musiken är egen och görs i kod: plock på bakgården, trummor och bas i luften, svävande toner och eko i rymden. Den dämpas i fallet och tystnar vid nedslaget.

**Mynt:** kommer från höjd, fångade mynt och krossade hinder. Milstolpar ger inga mynt.

**Milstolpar:** ger bara stjärnstoft, en enda gång, och det måste hämtas med Claim. `S.hit` = nådd, `S.paid` = hämtad.

**Botpanelen (`tools/bot-panel.js`):** åtta påhittade spelare med olika träffsäkerhet, speltid per dag, köpvanor och tålamod. `node tools/bot-panel.js 1 1 600` kör nummer 1 med frö 1 i 600 minuter och skriver JSON. `OM=99999` stänger av Rebirth. Kör flera frön, turen spelar stor roll. Mätning i december 2026: Vanliga spelaren når månen på cirka 270 minuter med Rebirth och 175 utan, men tar sig ut ur Solsystemet på cirka 490 minuter medan den som aldrig gör Rebirth inte kommer dit på 600. Tråkigast är det efter månen.

**Ingen gratis myntbonus per Rebirth:** ägaren tog bort de 20 % mynt man fick för varje Rebirth, för de saknade tak och gick att samla hur mycket som helst. Mer mynt köper man med Coin printer (max 20 nivåer). Lägg inte tillbaka den.

**Stjärnstoftet är knutet till höjden:** varje höjd betalas en enda gång (`dustFor()` är allt upp till en höjd, `S.rebU` den högsta som är betald, `rebGain()` skillnaden). Alla har fått lika mycket på samma höjd oavsett väg. Första Rebirth kräver 300 m. Nästa måste ge minst 25 % mer än allt som redan är betalt (`REBMORE`), och minst 20 stoft (`REBMIN`, räcker till en ny sak), så efter 350 m är det runt 930 m. Förut räckte ett enda nytt stoft, och då kändes Rebirth meningslös. Ägarens idé, som ersatte ett krav som ökade för varje Rebirth. Den som redan har nått kanten får ett fast belopp för varje nytt varv (`EDGEDUST`), annars går de sista sakerna inte att låsa upp.

**Vägen fram till första Rebirth är färdigbalanserad** enligt ägaren. Ändra den inte utan att bli ombedd.

**Tama skatan** flyger runt farkosten i en egen bana med tröghet (`petFly()`, `petDraw()`), framför och bakom. Den ska aldrig sitta fast på ett ställe bredvid skeppet.

**Nya saker låses upp på höjder:** varje sak i `PERKS` har en höjd i meter (`at`), en sak per höjd och ungefär dubbelt så högt för varje sak, från 300 m till Neptunus (ägarens idé, metrarna tickar på fort högt upp). Bara 300 m har flera, och Garden gnome ska ligga på 10 km. Wrecking crew ligger på 70 km (förut vid månen), för mellan 40 och 100 km fick bottarna vänta nästan en och en halv timme utan något nytt. Flyttas en höjd uppåt ska det som redan var öppnat i en sparning ligga kvar (`S.had`, `OLDAT`). När rekordet (`S.best`) når dit blir den klar (`waits()`), men den **öppnas först vid nästa Rebirth** (`opened()`, som räknar på `S.openU` = rekordet vid senaste Rebirth). Ägarens idé, så att varje Rebirth ger något nytt. Det som väntar visas med namn och "Unlocks at your next rebirth" i butiken, på resultatskärmen (`news()`) och i Rebirth-rutan. Resten är hemligt, bara en rad med ??? som säger nästa höjd. Sparningar från före version 114 behåller allt de hade. Samma regel gäller uppgraderingarna i `UPS` som har `at`. Förut låstes saker upp per Rebirth, men då kunde man göra många små Rebirth på nästan samma höjd för att få allt. Ägarens önskemål. Höjderna ska vara jämnt fördelade över resan, så kontrollera med boten om du flyttar dem.

**Rekord:** "Best" gäller livet man är i (`S.life`) och börjar om efter en Rebirth. "Highest ever" (`S.best`) visas som en liten parentes under tills man har slagit det. Det som är upplåst, till exempel hinder och bedrifter, följer alltid det högsta någonsin.

**Quests:** tre uppdrag om dagen och tre i veckan (nya vid midnatt och på måndagar, telefonens klocka), från andra Rebirth. `questPool()` är listan med mallar. Bara de som passar slumpas fram, och målen räknas ut från hur flygningarna brukar gå just nu (`S.avg`) och livets höjd. Ägaren vill att man ska få nöta: ett dagsuppdrag siktar på cirka 35 flygningar och ett veckouppdrag på cirka 200 (`F`). Höj `QV` när svårigheten ändras, så byts gamla uppdrag ut. De ger en **fast summa** stjärnstoft, 5 för ett dagsuppdrag och 15 för ett veckouppdrag, oavsett hur långt man har kommit (`questPay()`, ägarens beslut i version 144). Förut följde de höjden och hur mycket stoft man hade handlat för, och då var alla sex värda nästan två Rebirths. Klara uppdrag som inte har hämtats betalas ut vid bytet. Efter en Rebirth byts uppdrag ut som man har blivit för svag för. Nya mallar läggs till som en rad i listan och lyssnar på en räknare i `inc()` eller `hi()`. Testa med `QUEST=30 node tools/balance-bot.js .5 900`, där en dag är 30 minuters spel.

**Gömt tills man har varit där:** uppgraderingar, permanenta köp och bedrifter om något man inte har flugit upp till än visas inte (`seen()`, `awardAt()`). Under listan står hur högt man ska för att upptäcka mer. Gör likadant med allt nytt som hör till en viss höjd.

**Haggler** ger högst 50 % lägre priser, med alla tolv nivåer (`DEAL=.944`, 6 % på första). Den kostar från 30 stoft och 1,6 gånger mer per nivå, 14 000 för alla, så att man inte ska nå dit (ägarens beslut). Förut var det 30 % för 8 stoft, och då kunde ägaren köpa sig till -83 % på en gång. Den starka rabatten bar upp hela resan efter Everest, så i stället betalar höjder över 1 km bättre (`PAYE=2.8`, förut 1,6). Ändrar man den ena måste man köra bottarna och justera den andra. Första livet påverkas inte, för det slutar under 1 km.

**Väggen:** ägaren vill att det ska ta stopp ungefär vid Eiffeltornet, så att man nästan måste göra Rebirth. Det ska komma av att priserna är rätt balanserade. En nivå har samma pris i alla liv (`brake()`: 1,38 gånger extra per nivå till nivå 12, sedan 1,12), och inget i butiken ska be om ursäkt för priset. Ägaren ogillade en tidigare version med texten "Much cheaper after a rebirth" och priser som sjönk av antalet Rebirth. Vägen förbi väggen är det man köper för stjärnstoft, främst Haggler (30 % billigare per nivå, `DEAL`). Haggler ska stiga brant i pris, annars rusar man till månen redan i tredje livet. Den vanliga boten når Eiffeltornet på ungefär 22 minuter, månen på cirka 170 efter 5 Rebirth, och inte ens Everest på 450 minuter utan.

**Stjärnstoftsbutiken är stängd till första Rebirth** (`shut()`). Milstolpar, uppdrag och bedrifter ger stoft innan dess, men det går inte att handla för det. Ägarens önskemål.

**Rebirth:** möjlig från 300 meter. Nollar mynt och uppgraderingar och ger stjärnstoft efter livets bästa höjd. Stjärnstoft, milstolpar och bedrifter behålls. Köpen för stjärnstoft nollas och stoftet kommer tillbaka (se **Nya val vid varje Rebirth**).

**Stjärnstoft:** kommer också från milstolpar och bedrifter som hämtas med Claim. En Rebirth ska kännas värd det (`dustFor()`). Permanenta köp ska vara dyra och ge lite. Varje kort visar vad den valda nivån ger nu och vad nästa köp ger (`perkTxt()`). Nivån kan sänkas till Off och höjas igen gratis. Booster rocket når aldrig längre än 70 % av rekordet i u, och kortet visar höjden man faktiskt får. Köp för hinder man inte har nått är dolda.

**Butiken:** en uppgradering per rad i en enda kolumn, med priset till höger (ägarens önskemål). Håll texterna korta så att raderna blir låga. Grön prisknapp betyder att man har råd. Farkosten ligger kvar överst när man scrollar bland uppgraderingarna.

**Resultatskärm:** intjänade mynt ska synas stort överst och Launch-knappen ska ligga direkt under, utan att man behöver scrolla.

**Utseende:** varje sorts uppgradering ska synas på farkosten eller slangbellan, och varje nivå på Engine är en egen raket med eget namn och egen form. Lägg inte till nivåer utan att ge dem ett utseende.

**Bränsle:** en dunk ger två sekunder (`CANFUEL`), hur stor tanken än är, men högst 30 % av tanken (`CANPART`). Utan det taket var en dunk mer än en full tank i början, och man kom nästan dubbelt så långt på en enda. Ägaren valde det, för med procent av tanken kunde man flyga nästan hur länge som helst. Räckvidden ska komma från Fuel tank, så de högsta nivåerna rymmer extra mycket. Bensinmätaren (`fuelGauge()`) är rund i samma stil som hastighetsmätaren, nere till höger, och siffran är sekunder kvar. Extraraketens knapp ligger i mitten längst ner, mellan mätarna.

**Pilar mot dunkar** (`canTips()`, ägarens idé): i full fart hann man inte styra mot dunkarna. En liten dunk med pil i skärmkanten visar var nästa är, drygt en sekund (`TIPS`) innan den syns. Bara dunkar man hinner nå, högst två, och bara i hög fart uppåt. Dunkar utanför skärmen åt sidan, i samma höjd, visas av `hudmap()` med samma märke.

**Gasen:** motorn varvar upp medan man håller in gasen (`P.thr`, `spool()`, `thrustAt()`) och tappar varv när man släpper. Med bränsle kvar tappar man dessutom fart utan gas (`COAST`), men med tom tank glider man som vanligt. Det finns för att duttande annars gav över 500 gånger längre flygningar än att hålla in gasen. Kontrollera det om thrust, tyngdkraft eller bränsle ändras: att hålla in ska alltid vara bäst.

**Kameran:** på väg upp ligger skeppet ungefär en tredjedel upp på skärmen, även i hög fart, så att man hinner se och reagera på det som kommer. I fallet ligger det högre, så att man ser nedåt.

**Gummibandet:** skottet kastar upp farkosten en egen sträcka (`slingU()`, `P.fling`) som varken luften eller motorns toppfart bromsar. Tidigare åts skottet upp direkt, och ett maxat band gav bara några procent mer höjd med en bra motor. Ägaren vill att varje nivå ska kännas rejält. Bränslet sparas under kastet, hinder kan inte träffa, men mynten går att ta. Kortet visar hur högt ett perfekt skott når. Priset stiger lika fort som motorns, annars går resan för fort. Ägaren vill behålla kraften men tyckte att bandet var för bra för tidigt, därför påslaget nedan.

**Startskärmen (`#intro`):** först loggan för ägarens studio **Dettzon Games** (två T) i knappt två sekunder, sedan titeln ovanpå bakgården tills man trycker. Ett tryck hoppar vidare, och trycket gör att musiken får starta. Testerna sätter `NOINTRO`.

**Spelets namn är Snap to the Moon**, med undertiteln "and Beyond" (ägarens beslut i december 2026). Under ikonen på hemskärmen står "Snap to Moon", för längre namn klipps av. Studion heter Dettzon Games. Förut hette spelet Rubber band to the Moon, och repot och adressen heter så fortfarande. Byt inte namn på repot utan att fråga: då slutar adressen som ligger på ägarens hemskärm att fungera. Nyckeln `snodden-v1` till sparfilen ska aldrig ändras.

**Achievements öppnas vid första Rebirth och Quests vid andra** (ägarens idé), så att första livet är enkelt och varje Rebirth öppnar något nytt. I menyn visas en ruta med ??? så länge. Inget räknas i förväg: `S.st` nollas vid första Rebirth, så Achievements börjar på noll då (ägarens beslut, en hög att hämta provades först). Milestones syns från början.

**Pilen i menyerna** (`below()`, `#down`): syns så länge det finns mer nedanför, och säger vad man missar: nya saker, sådant man har råd med eller belöningar att hämta. Nyss upplåsta saker har märket NEW tills de har synts på skärmen (`S.seen`).

**Tomten** (`gnome` i `PERKS`, "Garden gnome", ägarens idé) låses upp vid 10 km och samlar mynt hela tiden, både medan man spelar och när spelet är stängt. Varje timme ger **en halv flygning** till livets bästa höjd på första nivån och **tre** på högsta (`gnomeHour()`). Det fortsätter samlas i upp till 24 timmar (`SACKMAX`). Man kan hämta redan efter **fem minuter** (`SACKMIN`). Allt detta är ägarens val, eftersom man hinner flera Rebirth på en dag. Han knatar runt på gården (`gn`, `gnomeWalk()`), stannar och tittar sig omkring, för ägaren tyckte att han såg ut som en staty. Har han samlat något springer han till en fri plats bredvid slangbellan och hoppar med ett utropstecken tills man trycker på honom (`#gnome`, en osynlig knapp över honom, och `collect()`), och då flyger mynten till myntmätaren. Ingen ruta, det ville ägaren inte ha. Varje stund räknas på livets bästa höjd och tomtens nivå **just då** och läggs i säcken som mynt (`S.sack`, timmarna i `S.sackH`). Ägarens krav: det ska inte löna sig att vänta med att hämta tills man flyger högre. Säcken töms vid Rebirth och Restart this life, precis som mynten.

**Mynten uppe till höger** räknas alltid ut i `moneyNow()`. Siffran får aldrig sjunka mellan luften och resultatet: i luften och i marken räknas det plockade med, och resten av summan (`moneyGap`) räknas upp medan mynten flyger dit från summan (`pay()`). Tomtens mynt räknas upp på samma sätt när de landar (`sackGap`, `drawLoot()`).

**Antalet Rebirths** (`S.reb`) syns under rekordet vid slangbellan, överst i Rebirth-menyn och i inställningarna. Det visas först efter den första, utom i inställningarna.

**Nya val vid varje Rebirth** (ägarens idé, ersätter Undo all purchases): vid Rebirth kommer allt stjärnstoft tillbaka och köpen nollas, så att man placerar ut allt på nytt. Mitt i ett liv ligger köpen fast. Vill man ändra dem får man börja om livet med "Restart this life" (`restart()`), längst ner i Rebirth-menyn: en reklamfilm (gratis med Remove ads), sedan nollas mynt, uppgraderingar och livets höjd, och allt stoft kommer tillbaka. Det räknas inte som en Rebirth och ger inget nytt stoft. Knappen syns bara när man inte kan göra en Rebirth, för den är alltid bättre. Ägaren vill inte straffa spelaren med avgifter i stoft. Efter Rebirth öppnas Rebirth-menyn direkt. Knappen "Buy the same as last life" (`same()`, `S.last`) köper samma som i förra livet. Piggy bank och Old blueprints ger allt direkt när man köper dem (`perkNow()`), eftersom man inte har dem kvar vid nästa Rebirth. Fuskmenyns knapp återställer när som helst.

**Månen är målet** (`GOAL`, version 147, ägarens beslut). Man når månen, får landa själv i ett litet minispel, och sedan gör man Rebirth. Delarna:
- `moonAhead()` ritar månen som växer på himlen från u=2900. Vid `GOAL` tar `moonStart()` över: läget blir `mode=='moon'`, och hela vyn vrids ett halvt varv så att månen hamnar under skeppet. `run.moon` håller allt om landningen.
- `moonStep()` är landningen: samma kontroller som vanligt (håll = bromsa, tummen styr), svag dragningskraft, mynt och månstenar på vägen ner, full tank från början. `P.y` och `cam` räknas från månens yta.
- Upp till `SOFT` nedåt är mjukt, till `BUMPY` studsar man, över det blir det krasch. Mjukt ger mest mynt och plattan ger extra (`MOONPAY`, `PADPAY`). **En krasch räknas inte** (ägarens beslut): då stannar rekordet på `NEAR`, strax under månen. En studs räknas. Månens milstolpe ger 500 stjärnstoft en gång.
- Månen har ingen atmosfär, så ingen glöd eller luftbroms där.
- Med `window.FAST` hoppar bottarna över landningen. Tester som vill landa sätter `window.MOONTEST=1`.
- **Solsystemet bortom månen är avstängt, inte borttaget.** Skalan (`FAR`), kometer, isblock och de stora smällarna (`TIERS`) ligger kvar i koden, och sista versionen med allt är version 146, commit `4936d16f7241c7f44724790cf092063de1490b47` på `main` (hämta med `git show 4936d16:app/index.html`). Taggen `solsystemet` som nämns i koden gick inte att skicka till GitHub från molnmiljön. Milstolpar och köp längre bort filtreras bort (`OFF`), och `load()` betalade tillbaka stoftet (sparfil version 8). More coins flyttades till månen.

**Zonerna till månen** (`ZONES`, `zoneSpawn()`, `zoneBg()`): sträckan från rymden till månen är uppdelad i sex zoner, med en skylt, egen bakgrund och egna saker i varje. Den här världen ska vara realistisk, det påhittade sparas till månvärlden.

| Zon | Vad som händer |
|---|---|
| Low orbit | Norrsken, satelliter, raketsteg och astronauter. Rymdstationen (`station()`) kommer en gång per flygning, lite vid sidan av så att man hinner runt |
| Junk belt | Svärmar av skrot. En krock med en skrotbit bromsar bara hälften så mycket |
| Solar storm | Få hinder, men vindbyar (`gust()`) trycker i sidled. Strimmorna (`storm()`) visar åt vilket håll |
| Satellite ring | Rader av stora tv-satelliter över hela världen, med mynt i luckorna |
| Meteor shower | Meteorer på snedden, alla åt samma håll en bit i taget, och gamla Apollosteg |
| Almost at the Moon | Måndamm, månstenar och månlandare |

Sakerna är varianter (`v`, `BITS`) av satelliter och asteroider, så att Ram nose, uppdrag och bedrifter fungerar som vanligt. Skrot räknas inte som satelliter och ger mindre mynt. Skrotet finns i sex sorter som ska gå att känna igen (solpanel, parabol, raketmotor, skiftnyckel, tank, satellitkropp), för ägaren frågade vad de gamla fyrkanterna var. Asteroider finns först från Meteor shower. **Astronauter** (`astro`) är inga hinder: man räddar dem och får mynt.

Sidoväggarna är beslutade: de finns alltid. Ett prov utan väggar (version 142–185) gav cirka 19 % längre tid till månen och togs bort i version 186.

**What unlocks when** i fuskmenyn (`whenHTML()`) visar allt som låses upp, i ordning efter höjd. Listan läses ur `UPS`, `PERKS` och `FOE`, men raderna om Rebirth är skrivna för hand.

**Atmosfären** (`airAt()`, `airX()`, `haze()`, ägarens idé): mellan 60 och 100 km ligger ett tjockt band av glödande dis som är olika tätt, med mjuka övergångar. En slingrande gång med tunn luft går igenom det, ny vid varje skott och alltid med början rakt ovanför farkosten. Mynten följer gången och hindren hålls utanför den. Utanför bromsas man mycket, men man kryper fram i stället för att fastna. Bromsen (`airPow()`) sjunker fort med motorn: motor 17 måste hålla sig i gången, 19 till 21 klarar misstag men tappar mycket, och från 24 plöjer man rakt igenom nästan gratis. Slangbellans kast och extraraketen påverkas inte. Bottarna följer gången, och resan till månen blev ungefär en halvtimme längre för dem. Ägaren sa nej till lager med öppningar som man studsar mot.

**Betygsskylten:** efter första Rebirth ber spelet en enda gång om ett betyg på Google Play (`askRate()`, `S.asked`). Den har en knapp och ett litet kryss i hörnet. Den kan visas igen från fuskmenyn. Spelet finns inte på Google Play än: fyll i `PLAY` med adressen till spelets sida när det gör det. Ge aldrig belöning för betyg och fråga inte först om spelaren gillar spelet, det är emot Googles regler.

**Menyerna är egna skärmar:** efter en flygning visas resultatet, Launch again och en stor knapp per meny (`#tabs`). Varje meny öppnas i helskärm (`openPage()`, klassen `full`) med rubrik och pengar överst, listan i mitten, och tillbakaknapp (till vänster) och Launch fast längst ner. Ägaren spelar med en hand, så det man trycker på ofta ska gå att nå med tummen längst ner. Telefonens bakåtknapp stänger menyn. Ägaren tyckte att listan förut var för liten, man såg bara 2,5 uppgraderingar.

**Högsta nivån är hemlig:** korten i Upgrades och Rebirth visar bara den nivå man har, aldrig hur många som finns, och ingen stapel. Skriv inte ut taket någon annanstans heller. Först när allt är köpt står det Max. Ägarens önskemål: man ska inte veta hur långt man kan komma.

**Sparplatser i fuskmenyn:** en plats per Rebirth (Rebirth 1, Rebirth 2 och så vidare, First life före den första). Save as lägger en kopia av hela sparfilen under `snodden-v1-point`, och ett tryck på en plats går tillbaka dit hur många gånger som helst. Ägaren använder dem för att testa balansen från en viss Rebirth utan att spela om allt. Under dem ligger **Bot saves** (`BOTS`, `loadBot()`): två bottars spel efter varje Rebirth, med stoftet inte utplacerat, och ett precis före månen. Average player är den vanliga spelaren, Fast rebirther är samma spelare som gör Rebirth så fort det går. Den snabba behövde 11 till 13 Rebirths och 7,7 till 8,9 timmar till månen, den vanliga 4 till 5 och 4,8 till 5,9 timmar (version 138), så det lönar sig att vänta. Ägarens spel sparas först på platsen Your own game (`OWN`), och ett botspel (`S.bot`) sparas på egna platser så att det aldrig skriver över ägarens. Kör `node tools/bot-saves.js` när balansen har ändrats, annars visar de fel. Undo rebirth purchases tar bort alla köp för stjärnstoft och ger tillbaka stoftet enligt dagens priser. Fuskmenyn är spärrad tills fingret som öppnade den har lyfts, annars trycker man på något av misstag.

**Speltid:** inställningarna visar total speltid (`S.played`) och tiden i det här livet (`S.lifeT`, nollas vid Rebirth). Bra att fråga ägaren om när starten ska balanseras.

**Nya uppgraderingar efter Rebirth** (ägarens idé): `at` i `UPS`, på samma sätt som i `PERKS`. Efter första Rebirth dyker Feather weight (mindre gravitation, `airy()`) upp längst ner i Upgrades. Den ska märkas direkt. Sedan kommer Turbocharger, Afterburner, Coin polish och sist Aerodynamics, en i taget på allt högre höjd. Tills dess syns bara en rad med ???. Aerodynamics bromsar mindre när gasen är släppt eller tanken är tom (`slip()`, mest på de första nivåerna så att det märks direkt). Turbocharger bygger tryck så länge man gasar (`P.tb`, `turbo()`, fullt efter 4 sekunder) och ger då upp till 5 % mer kraft per nivå. En krock eller släppt gas tömmer trycket, så det lönar sig att väja. En egen mätare ovanför hastighetsmätaren (`turboGauge()`) visar trycket och hur många procent kraft man får just nu. Kontrollera att det inte lönar sig att dutta på gasen om du ändrar den eller `spool()`.

**Starten:** ägaren har sagt flera gånger att man kommer för högt för snabbt. Dra inte ner priserna i början. Riktvärde för den vanliga boten: cirka 15 m efter 3 minuter, 70 m efter 5 och 200 m efter 12.

**Dunkarna ska handla om skicklighet, inte tur** (ägarens krav): varje dunk läggs så långt i sidled som man hinner från förra dunken med sin fart och sina vingar, men sällan rakt fram (`canX()`, `reach()`). Ibland ligger en till på andra sidan (`CANTWO`). Den som styr rätt tar runt 80 till 90 %, den som flyger rakt fram nästan inga. För att man inte ska kunna flyga hur länge som helst ger varje dunk i samma flygning 5 % mindre än den förra (`CANLESS`), och med tom tank kommer inga nya dunkar (ägarens idé). Ändra inte avståndet mellan dunkarna utan att köra bottarna: glesare gjorde vägen till månen 100 minuter längre.

**Dunkar och ballonger** finns inte från början. De låses upp med stjärnstoft, `mCan` och `mBalloon`: första nivån lägger ut dem i himlen, resten ger fler. Ägarens idé, så att första Rebirth ger något man verkligen märker. Tillsammans med Wider sweet spot är det de tre första sakerna. Rebirth vid 300 m och milstolparna dit ger 57, och bedriften för första Rebirth ger 5 till. Därför kostar de 20 var, så att nästan alla har råd med en av varje. Uppdrag om dem dyker bara upp när de är upplåsta.

**Extraraketen (Booster rocket, id `boost`, hette förut Head start):** man skjuts först iväg med slangbellan. Sedan trycker man på den röda knappen, en gång per flygning och när som helst i luften, och skjuts iväg en gång till (`fire()`). Höjden läggs ovanpå den man redan har, så gummibandet gör alltid nytta. Den syns under farkosten tills den är använd. Skjutsen är 5 % av motorstyrkan per nivå (`BOOST`, `engineU()`, ägarens idé), så den växer när man köper Engine. Motorstyrkan är ungefär hur långt motorn orkar med en lika bra tank, minst 200 u så att raketen aldrig är helt död i början av ett liv. Kortet visar procenten och vad skjutsen blir uppe vid livets bästa höjd.

**Många små steg:** ägaren vill ha många nivåer med små prishopp hellre än få och dyra.

**Månen som startplats** (version 149, gruvan i version 150, ägarens beslut). Har man landat på månen (`S.st.end`) visar Rebirth-sidan två knappar, jorden eller månen. Målet från månen är **Mars**.
- **`WO`** är världen man är i (0 jorden, 1 månen) och `S.w` är den sparade. `setWorld(w)` byter innehållet i `MARKS`, `BIG`, `FOE`, `ZONES`, `LAYERS` och fågelns läte **på plats**, så att resten av koden inte behöver veta något. Allt som är eget för en värld ligger i `WORLDS`. En ny planet är en ny rad där, en skala i `metres`, en palett i `PAL` och en gård.
- **Samma `u`-höjder som på jorden**: hindren är jordens sorter med egen bild, eget namn och egen statistik (`MK`: fågel → rymdko, drönare → ufo, väderballong → månmanet, plan → ostlastbil, satellit → moderskepp, och `sk()` ger nyckeln, till exempel `k_cow`).
- **Rekordet är eget för varje värld.** `goTo(w)` lägger undan den andra världens `best` och `rebU` i `S.alt`. `S.openU` är alltid jordens, och på månen är allt som öppnats på jorden öppet. "Restart this life" kan också byta värld, så att man aldrig fastnar.
- **Månen är en gruva** (version 150 till 157, ägarens beslut: helt nya mekaniker och helt egna Rebirth-köp, men exakt samma stil som resten av spelet). Ställningen man gräver från (`rig()`, `RIG`) står **mitt på skärmen** och slangbellan bredvid (`SX`). **Inga knappar**: drar man **uppåt** (`dpull`) skjuts verktyget ner i marken (`mineLaunch`), med samma mätare och tajming.
- **Målet är månens kärna** (version 153, ägarens idé). Når man ner dit (`run.mine.core`) blir smällen så stor att man slungas ända till **Mars**, och landar där med samma landning som förut. Man flyger aldrig själv från månen, så där finns inga flyguppgraderingar.
- **Slangbellan på månen är en leksak** (`toy`, `toyShot`, `toyStep`, ägarens beslut): drar man neråt skjuts bollen iväg ungefär en skärmhöjd, **en gång**, och ligger sedan kvar. Det är ingen ny omgång (`mode` är `'ready'` hela tiden), den ger ingenting, och man kan gräva medan bollen flyger. Nästa omgång sitter den där igen.
- **Känslan i grävandet** (`mineDig`, ägarens beskrivning): skottet ger startfarten (`shotV`), och man bär med sig den farten medan det går trögare och trögare. När skottets fart är slut tar batteriet vid och håller en låg marschfart. Fingret styr bara.
- **Blocken har liv** (`BERG`, `bergArt`, `hpBar`): de är stopp. Hög fart krossar små block direkt, annars står man still och tuggar (`run.mine.tug`) medan det skakar, sprutar flisor, spricker och vibrerar i telefonen (`buzz`). Större block har mer liv, skakar mer och ger mer. Bättre verktyg tuggar fortare, och styrningen gör att man kan väja.
- **Slutet ska gå fort** (ägarens beslut): när batteri och fart är slut blinkar maskinen kort (`BLINK`) och sprängs där nere, och pappersbollen slungas **rakt upp genom berget** (`mineUp`), inte genom gången man grävt, och ut i himlen (`blast`). **Ju djupare man kom, desto högre** (`blastU`). Det är **en enda rörelse** från platsen där det smäller till toppen, utan hopp vid ytan (ägarens beslut, version 155): jämn fart genom marken, sedan planar den ut i himlen, och kameran följer med hela vägen. Fallet tar högst två sekunder. Sedan ramlar man ner i sitt eget schakt (version 162, se nedan). Flygningen är vanliga `'fly'` med `run.blast` satt: ingen styrning, inga hinder, och jordens rekord och bedrifter räknas inte. `end()` lämnar över till `mineEnd()`. `run.mine.f`: lift, dig, blink, boom, up, klar.
- **Djupet är på riktigt** (ägarens beslut, version 157): kärnan ligger i månens mitt, 1 737 km ner. Internt är gruvan fortfarande 1 000 u djup, och `digM(u)`/`digU(m)`/`digTxt(u)` räknar om, med fasta punkter i `DJUP`. Nära ytan är 1 u = 1 m, sedan tickar metrarna fortare. `S.ml`, `S.st.mdeep`, `S.rebD`, `S.openD` och `MTOP` är u. `dep`, `moonNeed()`, `S.st.mdm` och det som visas är meter.
- **Verktygets spets gräver, inte bollen** (ägarens beslut, version 155): `P` är spetsen. Pappersbollen hänger efter i gången (`mineBody`, `släpa`), och skräpet sprutar från spetsen (`spets`).
- **Man börjar svag, som på jorden** (ägarens beslut, version 154): första grävningen når bara några meter. Första Rebirth på månen är vid `REBM` = 250 m (som 300 m på jorden), och nästa kräver ett nytt djup (`moonNeed`).
- **Upplåsning exakt som på jorden** (ägarens beslut): `dep` är djupet som gör en sak klar (`waits`), och den öppnas vid nästa Rebirth (`S.openD` = djupast vid senaste Rebirth). Från början finns Slingshot, Digging tool, Battery och Steering. Headlamp öppnas efter första Rebirth (ägarens beslut: inte så många saker i början), så mörkret kommer mellan 50 och 250 m.
- **Två valutor på månen** (ägarens beslut, Moon Dust togs bort i version 153): **ost** (`S.money`) från djupet, löpande, och från blocken, köper allt i verkstaden. **Moon Crystals** (`S.dust`) får man av Rebirth, milstolpar, uppdrag och bedrifter, **precis som stjärnstoftet på jorden** (ägarens beslut, version 160, ersätter att de betalade i ost). Beloppen följer jordens: 1 till 30 för milstolpar, 150 för kärnan, 500 för Mars, 5 och 15 för uppdrag. De hämtas på månen (`give`, `tag`). Inga mynt eller kristaller i marken. Den andra världens stoft ligger i `S.alt.dust`.
- **Kristaller vid Rebirth** (`moonGain`): bara nya djup (`crysD`, `S.rebD` = djupast som är betalt), varje sträcka en gång. Höjden följer av djupet och ger inget eget.
- **Sju verktyg** (`TOOLS`, `TOOLART`, `toolSound`): sked, spade, hacka, tryckluftsborr, borr, laserborr och rymdborr, med egen rörelse och eget ljud. De följer nivån på `bit`.
- **Styrningen köps** (`steer`, `tiltMax`): i början kan man knappt luta, på högsta nivån nästan rakt åt sidan.
- **Åtta lager** ner till 1 000 m (`MTOP`, `MNAME`, `MHARD`, färgerna i månens `LAYERS`), med den glödande kärnan och en ko längst ner. `hard(djup)` binder ihop lagren, så att det blir trögare hela vägen. Djupmilstolparna är `DEEP`.
- **Egna köp:** `MUPS` (verkstaden, Slingshot först) och `MPERKS` (Rebirth: Rich veins, Pet mole, Dynamite, Cow kick, Caves, Backup battery, Cheese fuel, Mine lift, Cheese map, Gravity boots, Cave chargers). I verkstaden låses Headlamp, Shock absorber, Cheese grater och Overdrive upp på djupet. `setWorld` byter innehållet i `UPS` och `PERKS`. `S.lv` och `S.pk` har plats för båda världarnas id (`ALLU`, `ALLP`). Byter man värld lämnas stoftet tillbaka (`goTo`). Tomten har inget köp på månen. Sparfiler från version 150 får stoftet tillbaka till jorden, och månens milstolpar går att hämta igen i kristaller.
- **Egna uppdrag** (`moonQuests`) och **egna bedrifter** (id på `x` eller `y`). Varje värld visar, räknar och betalar bara sina egna (`here()`). Månen räknar egna saker (`mperf`, `mstreak`, `mreb`), så att de inte blandas med jordens.
- **Version 162, tolv saker från listan** (alla ägarens önskemål):
  - Milstolparna i luften är borta, bara **Mars** är kvar i `MMARKS`. Inget svävar i luften på månen (`fill()` gör inget där).
  - **Hålen är kvar.** `M.holes` är hålrum med stenens egen form (`hål()`, `bergP()`), bara för syns skull. Explosionshål är taggiga och nya varje gång (`tagg()`). Block långt ovanför sparas i `M.gamla` och kommer tillbaka på färden upp.
  - **Man landar i sitt eget schakt**, i botten på hålet efter smällen (`M.golv`, `mineLand()`), från alla höjder. Det gamla nedslaget (`run.pit`) används bara på jorden.
  - **Vändningen på toppen:** fart och broms är noll där, och dragningen i fallet växer från noll (`run.bg` * tiden).
  - **Vid stenar** glider man mjukt åt sidan, aldrig uppåt och aldrig allt på en bild. Röktestet mäter största hoppet.
  - **Caves** är ett köp (`cave`, från 2 500 m). Cave chargers kräver det.
  - **Pet mole är osthämtaren** (`moleStep()`): egna gångar, tar den minst värdefulla osten i närheten (från version 173, förut den finaste). Nivå 1 tog en tredjedel av osten i ett prov, nivå 6 runt 70 %.
  - **Rich veins** ger +6 % per nivå i stället för +50 %. Det gör allt efter första Rebirth mycket långsammare: månboten var 874 u ner efter 500 minuter före ändringen och runt 270 u efter. Billigare pris hjälper inte. Första Rebirth är kvar på ungefär 40 minuter.
  - **Egen musik** (`moonTick()`): långa stämmor, glesa klockor, djup bas, mörkare och märkligare på djupet.
- **Version 163, från listan** (ägarens önskemål):
  - **Helt tomt de första 20 metrarna**, varken sten eller ost. Första Rebirth tar 36 till 40 minuter för boten.
  - **Resultatsidan visar var pengarna kom ifrån** (`payRows`, `run.mine.tj`): Depth, Cheese, Rocks, Pet mole, kärnkon och landningen. Raderna går alltid ihop med summan.
  - **Ruffiga gångar** (`ruff`, `smul` i `mineDraw`), knöligast med Spoon och Shovel och jämnast med borrarna. Formen kommer från punktens nummer. Mine lift är med flit rak.
  - **Slangbellan man gräver med** har rakt band i vila och dras uppåt, längre ju mer Slingshot är uppgraderad (`digPull`). Skottets fart vid ytan är densamma som förut (`RIG0`, `M.g0`).
  - **Deepest ever** visar djuprekordet, och det heter "dynamite" i stället för "sticks" i texterna.
  - **Månens bottar i fuskmenyn:** Moon player och Fast Moon rebirther (`MBOTS`), ett spel efter varje Rebirth. Månens bottar syns på månen och jordens på jorden. Gör om dem med `node tools/bot-saves.js månen` när månens balans har ändrats. Tiderna står i den senaste versionen nedan som ändrade dem.
- **Version 164, fler milstolpar på månen** (ägarens önskemål): 13 nya i `DEEP` (`e1` till `e13`, från 10 m till 40 km), utplacerade efter när bottarna når varje djup för första gången. Ungefär var sjätte minut i första livet, sedan oftast var halvtimme till timme. 62 extra kristaller, 11 av dem före första Rebirth. Den som redan har varit djupare får hämta dem direkt (`load()`). Ändras månens fart mycket behöver avstånden mätas om.
- **Version 165** (ägarens önskemål): siffran uppe till vänster står kvar på grävdjupet när man slungas upp och när man har landat, för höjden gick att förväxla med djupet. Bara Mars-landningen har höjdmätare. På resultatsidan kommer djupet först, sedan vad som väntar längre ner, och sist på egen rad "Blasted … up!".
- **Version 166** (ägarens önskemål):
  - **Slangbellan:** skottets fart ska aldrig vara bortkastad. Håller ett block sparas halva farten (`M.spar`) och kommer tillbaka när det spricker. Farten över marschfarten slår 10 % hårdare per nivå på Slingshot (`smash()`), och ett krossat block tar högst 40 % av farten (förut 70). Med Slingshot 12 och verktyg 3 når man 66 m i stället för 57, med 20 och 10 når man 269 i stället för 195. Första Rebirth tar 33 till 36 minuter för boten.
  - **Ostsorterna** fick egna former här, men det tog ägaren tillbaka i version 167.
  - "Something else waits at" pekar på nästa milstolpe man inte har nått, samma som Next stop.
- **Version 167** (ägarens önskemål):
  - **Mörkret** (`dark`, `ljus`, `lampR` i `mineDraw`): fullt ljust ner till 50 m, smyger på jämnt till 250 m (`MÖRK`, räknat i u och inte i meter, annars kommer det för tvärt, version 169) och är sedan kolsvart utanför ljuset. Där öppnas Headlamp vid första Rebirth, så att lampan är värd något. Utan lampa är cirkeln drygt hälften så stor som förut, den tonar mjukt hela vägen, och högsta nivån visar nästan hela skärmen. Ostens glimtar och mullvadens ljus syns i svärtan. Vid kärnan ljusnar det. Från version 168 kostar första nivån 500 ost (förut 40) och priset stiger ×1,8 per nivå, så att man får råd ungefär när mörkret kommer och inte långt innan (ägarens önskemål).
  - **Ostarna är kantiga block** som stenen och skiljs åt med färg och mönster (`OSTART`): Cheddar gul med hål, Gouda orange med mörk kant, Blue cheese vit med blå ådror, Edam röd med mörk kant och gul fläck, Golden cheese guld med glans. Ägaren tyckte att riktiga ostformer var fula, så föreslå dem inte igen.
- **Version 170, mullvaden äter klart** (ägarens önskemål): har han börjat på en ost (`i.mun`) släpper han den inte när man åker ifrån honom. Han springer ikapp efteråt, texten med pengarna visas vid skärmkanten, och tar grävningen slut under tiden får man osten ändå (`molnad`).
- **Version 171, något nytt vid varje Rebirth** (ägarens önskemål: hans andra Rebirth vid 609 m gav inget). `dep` ligger på det minsta djup som varje Rebirth kan kräva: 250 m fem saker som förut, 460 Cow kick och Cheese grater, 760 Caves, 1 300 Cheese fuel, 2 400 Backup battery, 4 600 Overdrive, 8 900 Gravity boots, 17 000 Mine lift, 34 000 Cheese map, 67 000 Cave chargers. Ändras `moonNeed` måste de flyttas med, röktestet vaktar. Den snabba boten gör nu 10 Rebirths på 9,4 timmar (förut 11,4) och är nere på 1 118 km efter 13 på 11,6 timmar.
- **Version 172, Cow kick** (ägarens önskemål: den var värdelös längre ner, tog tvärstopp mot stenar och syntes knappt). Sparken tar en lika många procent djupare var man än är (`kickP`: 25 % på nivå 1, 85 % på nivå 8), rakt igenom allt i vägen (`M.rush`), och man får betalt för det. Sträckan tar slut vid `M.rmål`, annars gav grottor ny fart och man plöjde hur långt som helst. Kon dimper ner, råmar, tar sats och sparkar (`koStart`, `koStep`, `koArt`, knappt en sekund). Den snabba boten gör 10 Rebirths på 8,7 timmar och 13 på 10,7.
- **Version 173, mullvaden tar den billigaste osten** (ägarens önskemål, ett prov: han vill känna på det). Han stod för 38 % av pengarna på nivå 1 och 69 % på max, nu 15 och 8 %. Ättiden är densamma, kortet säger tydligare vad den är. Den snabba boten gör 10 Rebirths på 10,4 timmar (förut 8,7), så månen blev långsammare.
- **Version 174, lampan** (ägarens önskemål: ljuscirkeln var för koncentrerad, nästan utan toning, och första nivån gav för lite): skenet ebbar ut mjukt långt bort (`exp` i `mineDraw`), även utan lampa. Första nivån når nästan dubbelt så långt. Skenet krymper med djupet, till en tredjedel från ungefär 700 u, så att man vill ha bättre och bättre lampa.
- **Version 175, osten flyger till plånboken efter rundan** som mynten på jorden (ägarens önskemål). Osten man gräver fram räknas direkt uppe till höger, djupets pengar (`djupPay()`) hålls inne tills resultatsidan och flyger upp då (`moneyGap`, `pay()`).
- **Version 176, Caves** (ägaren såg en grotta på 20 grävningar): grottorna läggs nära den som gräver och är tätare (`mineRow`), glesare långt ner så att slutet inte rusar. En bot ramlar i en grotta i 55 till 90 % av grävningarna på nivå 1 (förut 4 %) och når kärnan på 11,5 till 12 timmar (förut 12,5 till 13).
- **Version 177, tak för grottorna** (`grottTak()`, ägarens beslut): inga nya grottor förbi 90 % av det djupaste sedan senaste Rebirth (inte Deepest ever), så att nya rekord inte är tur. De första 500 metrarna är alltid fria.
- **Version 178, tak för bränsledunkarna på jorden** (`dunkTak()`, ägarens beslut): inga nya dunkar ovanför det högsta sedan senaste Rebirth (100 %, inte 90 som grottorna), de första 500 metrarna är alltid fria. Vägen till första Rebirth berörs inte, dunkarna låses upp efter den.
- **Version 180, Mine lift**: hissen lämnar en riktig gång (`M.trail`), förut täcktes schaktet igen när han började gräva.
- **Version 181, avstånd mellan grottorna** (ägarens beslut): alltid minst en hel skärm berg (`GROTTMELLAN`) mellan två grottor, annars fick man för mycket fart av två i rad. I gengäld kommer nästa snabbare när avståndet är nått. Bottarna når kärnan på 11 till 12 timmar.
- **Version 182, dyrare från nivå 15** (`mdyr`, ägarens önskemål på Rebirth 7, som hade råd med en av varje varje runda): Slingshot, Digging tool och Battery blir 15 % dyrare per nivå utöver det vanliga. Bottarna når kärnan på drygt 15 timmar (förut 11 till 12). Ägaren tjänar klart mer per runda än bottarna, så lita på den känslan före deras tider långt fram.
- **Version 191, tomten pratar självmant** (ägarens idé, `tomtPrat()`): på hemskärmen efter 1,3 s stillhet, ungefär var fjärde till femte runda (`S.tyst`). **Viktigast är att tjata om Rebirth** (`S.tjat` = rundor med en redo): tyst i 5 rundor, vänlig, från 10 otåligare och var tredje runda, från 20 dramatisk och varannan. Annars påminner han om saker att hämta och hussteg man har råd med, kommenterar det som nyss hände (`hände`) eller skämtar. Aldrig medan man siktar, och inte de första sex rundorna. Bottarna (`FAST`) hör honom inte.
- **Version 190, jättesmällen på månen** (ägarens beskrivning, bygger vidare på 189): (1) batteriet slut: skeppet blinkar och ryker tätare och tätare (`BLINK` 1,25 s), (2) jättesmäll med blixt, tryckvåg (`chock()`) och tungt ljud (`dån()`), (3) nästan direkt uppe (`tg` i `mineUp`, runt 0,3 s, fartstreck i `swisch()`), (4) de sista enheterna saktar man in och hänger kvar, (5) accelererar ner, (6) en **stor krater** med sprickor och glöd där man landar (`M.krater`), större ju hårdare nedslag (`run.hit`).
  - **Höjden** (`blastU`) växer i riktiga meter från 300 m vid 250 m djup till Mars vid kärnan: 3,1 km ner ger 67 km, 104 km ger 128 000 km. Taket är strax under Mars, bara kärnan når fram. Ger inga pengar. Bedriften y17 kräver nu 1 miljon km, och uppdraget om höjd räknas från djupet.
- **Version 189, uppskjutningen på månen är som på jorden** (ägarens beskrivning, ersätter att fallet tar högst två sekunder): en riktig smäll upp genom ytan (`slam(k)`, större ju djupare), lika fort upp som förut men längre inbromsning (`ts` i `mineUp`), sedan accelererar man neråt fortare och fortare (`ned` i `blast`, 1,5 till 5 s) med eld (`P.heat`, blir blå från de högsta höjderna men stannar före LIGHT SPEED). Smällen när man landar (`mineLand`, `run.hit` 0,1 till 1) följer nedslagsfarten, spräcker upp hålet och lyser upp mörkret. **Den går inte att hoppa över** (ägarens beslut). Höjd, djup och pengar är oförändrade, och färden till Mars tar lika lång tid.
- **Version 188:** milstolpsmenyn visar bara den egna världens milstolpar (`myMarks()`), som bedrifterna. Förut låg jordens kvar på månen. Ohämtade ligger kvar i sin värld.
- **Version 187, mynt och kross följer höjden på jorden** (ägarens önskemål): `myntVal`, `krossVal` och `astroVal` är en andel av `heightPay` på höjden där saken finns, men aldrig mindre än de gamla värdena. Mynt och kross blir cirka 20 % av höjdens pengar i stället för 2 %. Skatan (`pet`) plockar bara mynt, aldrig dunkar, och är dubbelt så snabb (`petGap`). Den vanliga boten når månen efter knappt 6 h i stället för 7, första Rebirth är oförändrad. Månen rörs inte.
- **Version 186, tomtens hem** (ägarens idé): det Galaxy Jewels går till. Gemensamt för alla planeter, rörs aldrig av Rebirth och påverkar inte balansen. Koden ligger samlad under "Tomtens hem" i `app/index.html`.
  - Tomten finns på gården från första starten och sitter i ett pinntält. Pengar samlar han först när Rebirth-uppgraderingen Garden gnome är köpt, då går han runt som förut. Den gamla röda stugan och staketet framför är borta.
  - `HEM` = sex steg: pinntält (gratis), tält 50, koja 100, stuga 200, stort hus 350, tomteslott 600 (`S.hus`). På månen står samma hem i en kupol till höger, som växer med huset. Flaggan där är flyttad till vänster.
  - `UTE` och `INNE` = alla saker, 10–45 juveler styck. `S.dek` = det man äger, `S.val` = det som används. En sak provas på huset innan man köper den, och det man äger byter man gratis. Vissa saker kräver ett visst steg (`min`). Priserna är första försöket, ägaren vill justera.
  - Menyn "The gnome's home" (`tab` = `ho`) öppnas från verkstaden, från andra Rebirth som quests, eller genom att trycka på huset på startplatsen. `hemVy()` ritar bilden på en egen duk (`#hv`).
  - Inne (från kojan) kan man trycka på allt (`TRYCK`): sova, äta, släcka lampan, spela musik, elda, klappa djuret.
  - Ett kort tryck på tomten på startplatsen ger en replik (`REPLIK`, `knacka()`). Har han pengar hämtas de först. Nya repliker är bara att lägga till, på engelska.
  - Fuskmenyn har +500 Galaxy Jewels.
- **Version 186, även:** texten "Fuel +2.0 s" vid bränsledunkar är borta, och provet utan sidoväggar är borttaget. Väggarna finns alltid.
- **Version 185, papperskorg på sparplatserna** i fuskmenyn (`dropSlot()`, två tryck). Bottarnas sparfiler går inte att ta bort.
- **Version 184, världen lever medan man är i verkstaden** (ägarens önskemål, jorden och månen): `step()` och `draw()` körs som på startplatsen när man kom därifrån (`run.verk`), och himlen är likadan när man kommer ut (`utVerk()`). Den byggs bara om när man har köpt något som ändrar den (`himmel()`), efter en flygning och efter Rebirth.
- **Version 183, Galaxy Jewels** (ägarens beslut): quests betalar i Galaxy Jewels (`S.jewels`, 5 om dagen och 15 i veckan styck) i stället för stardust och crystals. De är gemensamma för alla planeter och Rebirth rör dem aldrig. Så är stoftet nästan en fast summa per planet (jorden 2 228 och månen 3 035 från Rebirths och milestones, plus achievements) och går att balansera. Rebirth höjdes inte (ägarens beslut, prova först): jorden tar bottarna 15 till 24 % längre, månen 31 %. Känns det segt: höj Rebirth lite, mindre än vad alla quests gav.
  - **Bot saves har två filer per varv** (ägarens önskemål): när varvet börjar, och precis innan nästa Rebirth (`e`). Sist en före månen eller kärnan. Månens bottar gräver rakt ner (`RAK=1`) som en duktig spelare, den som jagar ost åt sidorna får hälften så mycket. Kärnan: tålmodig 8 h 4 min och 8 Rebirths, snabb 9 h 30 min och 13.
- **Balans: grov, och ska vara det tills vidare** (ägaren: lägg inte mycket tid på den nu, mycket kommer att ändras). `tools/moon-bot.js` börjar helt från noll på månen, gör sin första Rebirth efter 35 till 41 minuter vid cirka 300 m (version 161, ägaren tyckte att uppgraderingarna kom för fort i början). Hur lång tid kärnan tar är inte mätt sedan version 154. Rattarna är `MINEX` (hur fort osten blir värd mer på djupet) och `MHARD`.
- **Skillnader mot jorden:** ingen atmosfär (`inAir`), egna zoner (`moonZone`), månbas med tomtens stuga under en kupol, jorden på himlen, färre hinder. Mars har samma landning som månen men röd palett och lite starkare dragning.
- **Fuskmenyn:** "Move to the Moon / Earth" byter värld direkt. På månen följer menyn månen: ost och kristaller i knapparna, hopplistan väljer vilket djup man börjar gräva på, What unlocks when visar djupen (`whenMoon`), och det som bara gäller jorden är dolt. **Reset and start on the Moon** rensar allt, även jorden, och börjar det allra första livet på månen.

## Balans

Målet är att spelet ska räcka i flera dagar. Ägaren vill hellre ha dyrt än billigt.

Senaste botmätningen, i speltid:

| Mål | Skicklighet 0.5 | Skicklighet 0 |
|---|---|---|
| Burj Khalifa (828 m) | 14 till 16 min | 23 min |
| Mount Everest | 71 till 155 min | 324 till 528 min |
| Rymdgränsen (100 km) | 182 till 310 min | inte nådd på 900 min |
| Månen | 271 till 372 min, efter cirka 5 Rebirth | inte nådd |
| Jupiter | 572 till 763 min | inte nådd |
| Solsystemets kant | inte nådd på 900 min | inte nådd |

Ägaren tyckte att höjden drog iväg för fort efter 3 till 4 km, så första livet ska ta stopp före det (se Väggen) och Rebirth är vägen vidare. Botens rad `FÖRDUBBLING` visar när varje fördubbling av höjden nås och efter hur många Rebirth. Den ska vara någorlunda jämn. Rattarna är `steps()`, `RAMCOST`, `heightPay()` och `dustFor()`.

Boten köper alltid billigast först, tittar aldrig på reklam och gör Rebirth när den kört fast. Människor lär behöva längre tid.

## Sparfilen: gör inte sönder den

- Ligger i `localStorage` under `snodden-v1`, med version i `S.v` (nu 6). Byt inte nyckel.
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

- **Tomten knatar runt och har hyss för sig på alla planeter** (ägarens idé): på hemskärmen, på jorden, månen och kommande världar. I dag knatar han bara på jorden, och bara med uppgraderingen som samlar mynt (`gn`), annars sitter han vid tältet. Nu ska han alltid gå omkring, sätta sig hemma ibland och göra ett hyss då och då. På månen har han rymdhjälm utanför kupolen och hoppar högt i den svaga dragningskraften.
  - Förslag på hyss överallt: gungar i slangbellan och ramlar ur, tar en tupplur, dansar, jagar en fjäril (jorden) eller en liten ufo (månen).
  - Förslag på månen: kör en liten månbil i cirklar, äter ost ur marken, hoppar för högt och svävar ner långsamt, ritar en gubbe i måndammet, tittar ner i hålet och ropar.
  - Förslag på jorden: vattnar gräsmattan och sig själv, klättrar i flaggstången, bråkar med skatan om en smörgås.
  - Bygg hyssen som en lista (`HYSS`), där varje hyss säger vilka världar det gäller, så att nya planeter bara behöver nya rader. Bara utseende: inga pengar, ingen balans. Han får aldrig vara i vägen när man siktar: börjar man dra springer han undan.

## Idélistan: kanske senare

Lösa idéer, skilda från bygglistan. Skriv upp nya här direkt. Bygg inget härifrån förrän ägaren säger till, och stäm av hur det ska fungera först. "Bygg listan" gäller bara bygglistan ovanför.

**Nytt upplägg: månen är målet, sedan börjar man om på månen** (ägarens plan). Första delen är byggd i version 147 och en första version av månvärlden i version 149, se **Månen är målet** och **Månen som startplats** ovan. Ägaren vill ändra i den efter hand. Resten av planen (vapen, fiender, fler planeter) byggs när ägaren säger till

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

- **Topplista:** global, bland vänner eller per vecka. Kräver en server och något skydd mot fusk.
- **Fler bottar med diagram:** olika skicklighet, olika köpstrategier, och med eller utan reklam.

## Öppna frågor inför släpp

- **Reklam:** ägaren lutar åt att släppa spelet helt utan reklam för att få bra omdömen, och eventuellt lägga till den senare. Platshållaren finns fortfarande kvar i spelet.
- **Appbutik:** ägaren siktar på Google Play. Kräver paketering (till exempel Capacitor eller en Trusted Web Activity) och ett utvecklarkonto hos Google.

## Förslag på första steg efter flytten

1. Klona repot på datorn och prova även att öppna det från telefonen.
2. Dela upp `app/index.html` i filer för balans, spellogik, grafik och gränssnitt, utan att ändra beteendet. Jämför med röktestet och boten före och efter.
3. Bygg ut boten med fler spelartyper och diagram.
