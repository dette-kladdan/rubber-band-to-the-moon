# Jordens regler och det som är gemensamt

Alla beslut med skälen bakom, ordagrant flyttade från `CLAUDE.md`. Sök efter det som ska ändras (`grep -n`) och läs det stycket innan du ändrar. Nya beslut skrivs in här, inte i `CLAUDE.md`.

## Version 305: jorden balanserad om, det lönar sig alltid att göra Rebirth

Ägarens beslut den 1 januari 2027 (**Målen för balansen** i `CLAUDE.md`). Samma tänk som på Mars i version 304. **Gäller före äldre siffror nedan.**
- **Höjden betalar fullt bara upp till nästa Rebirth-punkt** (`heightPay()`, `jPunkt()`), sedan nästan inget mer. Gäller allt som räknas på `heightPay()`: höjden, mynten, kedjorna och tomten.
- **Väggen** (`jNIVÅ`, `jVÄGG`, `jMur()`, `JBAS`): de fem grundköpen blir snabbt svindyra över det antal nivåer som behövs till nästa punkt. Väggen flyttas vid Rebirth. Inget skrivs ut i spelet.
- **Hur mycket höjden betalar** (`jK`, ett tal per punkt) är framräknat med bottarna. Priserna under väggen är som förut.
- **Rymden tar längre tid** (`RYMD` = 0,45, `rymdK()`): efter atmosfären ger samma fart färre meter. Förut nådde den som klarade atmosfären hela vägen till månen på samma nivåer. Farten ser likadan ut, och månen som startplats är orörd.
- **Mätt med bottarna:** den skickliga tar 4 till 5 timmar till månen, den vanliga 9 till 10, den slarviga knappt 18. Första Rebirth efter 16 till 26 minuter. Den skickliga tar 12 till 49 minuter per varv, oftast 20 till 35. Förut tog varv 2 och 3 ungefär 13 minuter, nu 19 till 28.
- **Att hoppa över punkter:** med en i taget överhoppad tar det 6,3 och 7,7 timmar i stället för 4,5 och 5,2 (samma slump). Hoppar man över två når boten inte fram på 25 timmar.
- `tools/balance-bot.js`: `VANTA=1` hoppar över en punkt i taget, `FRO=1` ger samma slump varje gång.
- **Att tänka på:** den vanliga boten har varv på 60 till 90 minuter mitt i och sent. Känns det segt för ägaren: höj `jK` för den punkten eller sänk `jVÄGG`.
- Sparfilen är orörd. Mynt och köp man har ligger kvar.

## Version 303: tomtens historia följer med när man fuskar

- Ägarens önskemål: hoppar man till Mars i fuskmenyn stod tomten kvar på "Fly to 100 m" och hela jordens historia. Nu börjar historien på den planet man hoppar till (`TQW`, `tqHoppa()`), och delar som sparfilen redan har klarat hoppas över. Det gäller hopp mellan planeter, bottarnas sparfiler, "Fly straight to" och skott som börjar långt bort.
- Överhoppade delar ger inga juveler.
- Den som har spelat dit på riktigt får höra allt, precis som förut.
- Den som redan har fastnat på Mars rättas av sig själv när spelet öppnas.

## Version 302: svenska och en låst fuskmeny

**Svenska** (ägarens önskemål)
- Knapp i inställningarna: English eller Svenska. Bytet syns direkt och inget försvinner. Valet sparas för sig i `snodden-lang`, så det påverkas inte av sparfilen eller nollställning.
- En ny spelare får svenska om telefonen är på svenska, annars engelska.
- Uppgraderingar, platser, uppdrag och bedrifter har svenska namn. Spelet heter fortfarande Snap to the Moon, och Rebirth heter Rebirth.
- Tomtens skämt är omskrivna för att funka på svenska, inte översatta ord för ord.
- Tal skrivs på svenskt sätt: 1 234, 2,5 och 15 %.
- Koden är kvar på engelska. `T()` byter ut texterna på vägen till skärmen. `SV` är ordlistan, `{}` är det som varierar. Spelets logik får aldrig läsa en översatt text, använd `engTxt()`.
- Utvecklarläget är bara på engelska.
- Inställningarna går att rulla på små skärmar.

**Fuskmenyn** (ägarens önskemål: ingen annan ska hitta den)
- De tre trycken är borta. Menyn är gömd och låst med en kod, och telefonen minns när den är upplåst (`snodden-lucka`).
- Koden finns inte i repot, bara ett saltat hashvärde (`LÅS`). Repot är publikt, så den som verkligen gräver i koden kan ta sig in. Därför gäller fortfarande att utvecklarläget ska bort före släpp.
- Cheat och Reset är borta från butiken på Mars, även de gratis rubinerna. Samma saker finns i fuskmenyn.

## Flera Rebirth-punkter, filmen till månen och tomtens historia (version 299)

Ägarens lista från natten till den 29 december 2026.
- **En Rebirth tar alla punkter man har passerat** (`rebTill()`), med allt stjärnstoft och alla upplåsningar. **Ersätter en punkt i taget från version 264.** Nästa punkt man inte har passerat (`rebNästa()`) visas hela tiden, både som rosa band i luften och i menyn, även när det redan går att göra Rebirth. Passerar man ett band under flygningen dyker nästa upp direkt (`run.rebU`, det passerade ligger i `run.rebF`). Summan stoft är densamma hur man än gör. Månen fungerar likadant (`moonTill()`, `moonNästa()`).
- **Balansen på jorden:** botarna blev ungefär 20 % snabbare till månen, från 659 till 510 minuter (vanlig, .5) och från 287 till 231 (skicklig, .9), en körning var. Priserna är inte ändrade. Ägaren ska känna efter om det behöver bli dyrare.
- **Filmen från skrotmuren till månen** (`filmStart()`, `filmLäge()`, `filmDraw()`, `FILMT` = 5,8 sekunder): kameran backar så att hela månen syns, raketen svänger i en båge runt den medan farten sjunker, månen lägger sig under en och ljusportarna börjar. Går inte att trycka förbi (ägarens beslut). Förut klipptes farten på en gång och vyn snurrade ett halvt varv. Samma film används när man har vunnit över ufona vid Mars. Botarna och den som har valt mindre rörelse i telefonen hoppar över den.
- **Tomtens historia** (`TQ`, `tqPrata()`, `S.tq`): ägarens idé, storyn är assistentens. Brodern Bertil sköt iväg sig med samma slangbella för fyrtio år sedan. Gult utropstecken över tomten = han vill något, grönt = uppdraget är klart. Tryck på honom, och sedan var som helst för nästa ruta. 17 delar: tio på jorden, sju på månen. Målen är höjder och djup man ändå är på väg mot, och belöningen är Galaxy Jewels, 221 sammanlagt. Före andra Rebirth sparas juvelerna (`skuld`), annars hade tomtens hem öppnats för tidigt. Uppdraget står överst på Quests-sidan. Slutet är öppet: Bertil är fast hos den stora utomjordingen på Mars.

## Turbon syns, tom inbromsning och ny månlandning (version 298)

Ägarens önskemål efter provspel.
- **Turbochargern** skakar skärmen och har en guldorange glödande ram så länge den är på (`turboK()`, `turboRam()`). Båda tonar ut sista halvsekunden. När ramen är borta är man inte skyddad längre, men skyddet sitter kvar 0,4 sekunder (`SKYDD`). Inget blinkar. Fart och höjd är oförändrade. Ljusblå ram provades först men försvann mot himlen.
- **Atmosfären börjar med en tom inbromsning** på `GOBR` = 2,2 sekunder, utan bubblor, mynt och meteorer. I hög fart gick de första bubblorna inte att träffa. Hela sträckan är 12 sekunder (`GOT`, förut 11), och `goIn()` flyttar allt så att bubblorna alltid ligger i den jämna farten. Alla 12 går att ta i alla farter.
- **Månlandningen** (ägaren ville ha den snyggare och roligare, assistenten fick välja hur). Samma kontroller som förut, håll för att bromsa och styr med tummen:
  - Sex **ljusportar** (`M.port`, `ljusVäg()`, `portSteg()`) visar en slingrande väg till plattan, med mynt emellan och månstenar bredvid. Varje port ger 2 % av `moonPay()` och lite bränsle, alla sex ger 10 % till.
  - **LANDING BURN** (`bromsEld()`): precis ovanför marken går tiden i slow motion och man trycker när pilarna möts. Den gör landningen mjukare men aldrig hårdare. Missar man gäller ens egen fart, så man kan fortfarande krascha.
  - Bilden är i jordens stil (`landGround()`, `ballJ()`): berg, kratrar, Vintergatan, konturer, platta med ljus och en ko som vinkar in en och hoppar när man har landat. Mars har kvar sitt eget.
- Bottar, två par före och efter: vanlig 569 och 482 minuter mot 623 och 523, skicklig 310 och 272 mot 319 och 299. Alltså som förut eller några procent långsammare, skillnaden ryms i slumpen. Bottarna hoppar över landningen.

## Atmosfären är en riktig sträcka (version 296)

Ägarens beslut. Förut tog den 2,5 till 3,5 sekunder. Gäller före det som står om sörjan längre ner.
- **Alltid lika lång tid** (`GOT`, 11 sekunder här, 12 sedan version 298), hur fort man än kommer in. Det ska inte kännas som att köra in i en vägg eller tappa fart: man behåller farten man kom med, bromsas mjukt (`GOTAU`) och ligger sedan på en jämn fart (`GOV`). Egna farten `run.f` står still, så man är tillbaka i den när man kommer ut.
- **Man kan inte misslyckas.** Bränslet, turbon, raketen och kometen pausas, och man pressas igenom även med tom tank. Missar ger bara mindre belöning.
- **12 bubblor** (`ELDN`) i en slingrande väg med mynt. Varje ger 2,5 % av tanken (`ELDF`), 30 % för alla, ungefär som de gamla fyra på 7 %. Raketen lyser starkare för varje i rad. Alla 12 ger en extra stor smäll och mynt.
- **Glödande meteorer** (`run.met`, fem stycken) faller genom sörjan. En krock kostar lite fart och bryter raden.
- **Guldbubblan** (`run.guld`) ligger bredvid vägen halvvägs och ger 8 % av höjdens mynt, och lika mycket för alla 12 bubblor. Mynten i sörjan är värda 35 % av vanliga, annars blev spelet ungefär 10 % lättare. Turbo- och raketknappen tonas ner där inne.
- **Färgen** går från orange via rött till mörklila med stjärnor (`segCol()`), så man ser hur långt det är kvar.

I höjd är sörjan fortfarande bara 92,5 till 100 km. På skärmen är den mycket längre, så allt i den flyttas med `flytta()`, och kanterna kommer från `gBott()` och `gTopp()`, inte `AIR0` och `AIR1`.

## Sex olika tajmningar (version 293)

Ägarens beslut: alla ska inte ha samma ring. Allt sker fortfarande i slow motion, man trycker var som helst eller lyfter tummen, och en miss kostar ingen fart. `timTryck()`, `timSteg()` och `timRit()` har en gren per sort.

| Sak | Så gör man |
|---|---|
| Vindtunneln | Ringen krymper, tryck när den är framme (som förut) |
| Raketsteget | Steget glöder och skakar medan en mätare stiger. Mätaren är ett trafikljus (ägarens önskemål, version 294): gult = vänta (sämre bonus ju tidigare man släpper), grönt = perfekt, rött = för sent, det smäller och bonusen ryker (`stegSmäll()`). Steget glöder i samma färg. Tiden till rött varierar mellan 1,5 och 2,3 s så att man inte kan lära sig den utantill |
| Ut ur atmosfären | Tryck så fort man kan, `LUFTN` gånger på `LUFTT` sekunder. Både tryck och släpp räknas |
| Second wind | Stanna pilen i det gröna |
| Kometen | Kometen snurrar runt raketen, tryck varje gång den är i det gröna fältet överst och själv blir grön (3 gånger). Ägaren fattade inte vad man skulle göra i version 293, så i 295 blev den hälften så snabb (`KOMV`), fick grönt fält och svar efter varje tryck |
| Skrotmuren | Siktet sveper över muren, tryck på varje spricka (3 stycken) |

Quick reflexes gör det lättare för alla utom utbrytningen. Bottarna svarar som förut genom `TIMQ()`, så balansen är orörd.

**Efterbrännaren känns mer** (ägarens önskemål): en kraftig skakning, tryckvåg, blå smäll och muller när den tänds (`abSmäll()`), och skärmen skakar lätt så länge den brinner.

## Skydd när en boost tar slut (version 292)

Ägaren tyckte att det var taskigt att smälla direkt om turbon tog slut mitt i ett moln. När turbon, raketen eller kometen tar slut är man skyddad i 0,4 sekunder (`SKYDD`, `skydda()`), och är man inne i en röd fara då är man skyddad tills man har kommit ut ur just den (`i.fri`, för väggar `i.id.fri`). Man krossar inget under tiden. **Raketen ska inte blinka av skyddet** (ägarens beslut). Den blinkar bara efter en krock, som förut.

## Maxfart ska vara kämpigt (version 291)

Ägaren kom upp i maxfart direkt när hen flög in i något, och låg sedan kvar där. Båda gick att mäta: en vind eller en perfekt vindtunnel räknades som riktig fart, och den skickliga boten låg på MAX 30 till 60 % av tiden från tredje Rebirth.

Ägarens beslut:
- **En skjuts ger aldrig MAX.** Vindar, vindtunnlar och liknande knuffar upp nålen en bit (`nålF()`, högst 85 %) och den faller sakta tillbaka till farten man hade, plus det lilla man har ökat under tiden. Bara turbon, raketen och kometen slår nålen i botten medan de varar. MAX (`run.max`) räknas bara på den egna farten `run.f`.
- **Stort spann.** Halva farten kommer på 2 till 4 sekunder, 80 % på ungefär 25 till 35, och MAX kräver ungefär 45 till 55 sekunder utan krockar (`ACC` .13, `ACCB` 2.9, `ACCM` .0045). Mynten ger mindre fart ju fortare man redan flyger. Boten ligger nu på MAX 0 till 3 % av tiden.

Krockar kostar .15 och röda faror .22. En skjuts ger lite mer höjd än i version 288 (`BOH` .5). Priserna sänktes för att väga upp den lägre farten (`PRISA` 1.05, `PRISG` [1.55, 2.85, 2.65]). Till månen: 427 till 433 minuter i de sista körningarna för skicklig bot, 823 till 877 för vanlig. Den vanliga ligger fortfarande över målet på 10 timmar. Siffrorna under version 288 nedan gäller inte längre.

## Turboknappen när den är redo (version 289)

Ägaren tyckte att det inte syntes tydligt nog. Blått betyder att den laddar. När den är full blir hela knappen orange och gul, gör ett litet hopp med en vit blixt, och pulserar sedan som ett hjärtslag med ringar utåt. Bara CSS (`#turbo.full`). Med minskad rörelse på telefonen byter den bara färg. I version 289 och tidigare tändes den nästan aldrig: `turboKnapp()` avrundade laddningen till full innan den var det, och uppdaterade sedan inte igen. Rättat i version 290.

## Alla boostar är tillfälliga (version 288)

Ägarens beslut: turbon, raketen, vindarna, vindtunnlarna, kometen, passagerna, fyrverkerierna och ballongerna ger bara en skjuts. Sedan är man tillbaka i farten man hade. `run.f` är farten på riktigt. Den stiger av sig själv så länge man inte krockar, och lite av mynten. Allt annat hamnar i `run.bo`, som klingar av på ett par sekunder (`BOT`). Raketsteget ger fortfarande snabbare klättring resten av flygningen, men ingen fart.

**I gengäld känns varje boost mycket mer** (ägarens beslut). De får gå över maxfart (`fartB()`), annars märks de inte när man redan flyger fort. Uppmätt toppfart på skärmen, före och efter: raketen 58 till 82, turbon 44 till 66, kometen 46 till 62, ballongen 29 till 40, vindtunneln 32 till 39 (vanlig fart 26). Nålen slår i botten under raketen, turbon och kometen. Bara en del av överfarten blir höjd (`BOH` .36), resten är känsla. Med full höjd nådde boten månen på en och en halv timme.

**Farten stiger snabbt i början och allt långsammare mot toppen** (ägarens beslut, `accF()`: `ACC`, `ACCB`, `ACCM`). Förut var det nästan en rak linje, så att en krock kändes som tvärstopp och en omstart från noll. Nu är man i gång igen på ett par sekunder, och det är den sista biten till maxfart som är kämpig. En krock tar också mindre (`SMÄLL` .18, `FARA` .25) och bromsar inte lika tvärt. Farten fortsätter att stiga även under en boost. En perfekt avfyrning ger mer (`STAQ`, `STAT0`, `STAA`), annars försvinner skillnaden i den snabba starten.

**Turbon ska kännas brutal men inte ge så mycket** (ägarens beslut). I version 285 kom ägaren från ungefär 400 till 1 900 m på en flygning så fort turbon gick att använda. Nu är toppfarten på skärmen högre än någonsin (`TBV` 40), men bara en liten del av överfarten blir höjd (`TBH`, 6 % på stora nivån 1, sedan 8 procentenheter mer per nivå), och första nivån varar 1,4 s i stället för 2,4 (`ruT`). Med tom tank är man tillbaka i sin vanliga fart när den är slut. Uppmätt för nivå 1: förut tredubblades höjden, nu ger den ungefär 35 till 70 % mer. Den får aldrig ge mindre än att låta bli att trycka, vilket hände när hela klättringen dämpades.

Priserna höjdes för att väga upp allt (`PRISA` 1, `PRISG` [1.85, 5.4, 5.2]). Till månen: 441 minuter för skicklig bot, 772 för vanlig, en körning av varje. Den vanliga ligger alltså över målet på 10 timmar. Högre priser gör mest den vanliga långsammare, så avståndet mellan dem går inte att pressa ihop med priserna.

## Ballongerna (version 285)

Ägarens beslut: en ballong ger bara en puff uppåt som klingar av på några sekunder, sedan är man tillbaka i farten man hade. Förut höjde den farten (`run.f`) för gott. Se `studs()`.

## Svag första motor, och hinder utan Wings (version 285)

Ägarens beslut. **De första nivåerna på Engine är svaga** (`SVAG0`, `SVAGV`, `motK()`): en runda med ny motor ska ge ungefär vad nästa nivå kostar, sedan blir den bättre efter hand. Förut hade man råd med 5 till 6 nivåer på en gång. Full kraft kommer vid nivå 10 i butiken (`SVAGN` = 4 stora), och därifrån är motorn som förut. Uppmätt med gummiband 7: utan motor 13 m och 20 mynt, Engine 1 21 m och 35 mynt (nästa nivå kostar 37), Engine 5 38 m och 61 mynt.

**Hinder kommer även utan Wings.** Version 278 tog bort dem, men då kunde man strunta i Wings och flyga rakt upp. Banan läggs nu som om man hade en låg nivå av Wings (`UTANW`), så att man krockar om man inte kan svänga.

`PRISG` är [1.65, 4.25, 4.1]. Skicklig bot: 343 till 377 minuter till månen, första Rebirth efter 20 till 23. Vanlig bot: ungefär 610, första Rebirth efter 25 till 29.

## Mätaren och bränslevarningen (version 279 till 285)

Ägarens önskemål. **Fart och bränsle sitter ihop i en mätare längst ner i mitten** (`mätare()`, version 285), mellan turboknappen till vänster och raketknappen till höger. Det blir aldrig fler än två knappar. Den ser ut som förut, med liggande bränslemätare under farten. I version 280 satt den ovanför turboknappen, men då var den i vägen. Raketen ligger lite högre upp på skärmen än förut så att den går fri, och mätaren blir genomskinlig om raketen ändå kommer ner över den (`mätA`). En stående tank provades i version 279 och togs bort. **I fallet** stiger nålen med fallfarten och slår i botten när man rasar (`nålMål()`, `DYKV`). Det är bara bilden, dubbla mynt hör fortfarande bara till maxfart uppåt. **Varningen** (`bränsleRam()`) är en skarp röd ram och en liten skylt högst upp, LOW FUEL, när mindre än en fjärdedel (`LÅGT`) av bränslet är kvar, dock alltid minst två sekunder innan det tar slut (`LÅGS`). När tanken är tom byter skylten till OUT OF FUEL (version 283, ägaren tyckte att det var konstigt att den bara försvann) och sitter kvar tills man landar eller får ny kraft. Ramen tonar bort när man börjar falla. Inget ljud. En svag, suddig ram utan text provades i version 279, men ägaren förstod inte varför den kom.

## Ägarens lista efter första provspelet (version 278)

**Gäller före version 277 nedanför där de skiljer sig.** Allt är ägarens beslut:

- **Ingen styrning utan Wings.** `styrV(0)` är 0. Varje stor nivå ger 17 % mer (`STYR1`, `STYRG`), nivå 1 är svag. Utan Wings lägger `välj()` bara mynt rakt fram, inga hinder. Ett snett skott driver åt sidan.
- **Wings kostar som en motor** (`pris(45, 1.66)`, förut 6).
- **Varje Rebirth börjar från noll.** `nivåEtt()` är borttagen. Old blueprints ger fortfarande nivåer.
- **Farten stiger hela tiden** så länge man inte krockar (`ACC`, `ACCB`). Den sjunker aldrig av sig själv medan motorn går. Lägsta farten är 9 och högsta 38 (`FART0`, `FART1`). Mynt, passager, tunnlar och tajmningar ger mindre än förut, bara en extra knuff. Feather weight gör att farten stiger fortare, Aerodynamics att hög fart ger mer höjd.
- **Slangbellan avgör starten:** träffen ger startfart (`STAQ`) och extra skjuts i tre sekunder (`STAA`, `STAT0`). Ett perfekt skott når ungefär dubbelt så högt som ett okej skott med samma raket.
- **Turbon driver raketen själv**, drar inget bränsle och fungerar med tom tank och även när man har börjat falla (`TBV`, `TBF`, `TBH`). Den kräver 70 mynt i stället för 42.
- **Vibration** har en egen knapp i inställningarna (`S.novib`). Den visas bara där telefonen kan vibrera, och är skild från Sound effects.
- **Den skickliga boten ska ta minst 6 timmar till månen.** `REBP` är nu 300, 900, 3 000, 6 000, 8 500, 10 500, 25 000, 80 000 m, 1 500, 30 000 och 160 000 km. `HÖJG` 1,05, `TRIM` .03, `MIX` .05, `PRISG` [1.65, 4.1, 4] och `PRISA` .85.
- **Bottarna:** skicklighet .9 tar 6 till 6,2 timmar (första Rebirth 18 till 23 minuter, varven mest 15 till 45). Skicklighet .5 tar 9,5 till 11,5 timmar (första Rebirth 25 minuter, varven 25 till 95). Tiderna varierar med slumpen.
- **Sparfilen är version 25.** Jorden börjar om från noll en gång till, med kopia under `snodden-v1-fore-278`. Ägaren ville ta bort alla gamla sparplatser i fuskmenyn, kopian ligger under `snodden-v1-point-fore-278`. Bottarnas sparfiler för jorden är nya.

## Total makeover av flygningen (version 277)

**Det här stycket gäller före allt äldre i filen.** Ägaren bad om en total omgörning av jorden: spelarens skicklighet ska avgöra mer, full gas hela tiden så att man bara styr och trycker av powerups, faror som måste undvikas även med full Ram nose, passager, en mätare utan siffror där det är kämpigt att nå maxfart, slow motion med tajming, och saker att samla på som ger små permanenta bonusar hos tomten. Ägaren svarade på fyra frågor: ersätt spelet direkt (jorden börjar om från noll, kopia av den gamla sparfilen), krockar kostar bara fart, de första 20 minuterna får göras om fritt, och jorden ska ta 6 till 10 timmar med 20 till 40 minuter per varv. Gå tillbaka: version 276 är commit `a3e9fdf`.

- **Styrningen:** motorn går av sig själv. Tummen styr bara i sidled. Högst två knappar: Turbo (vänster) och Booster rocket (höger).
- **Farten `run.f`** (0 till 1) är hela spelet. Mynt, passager, vindar, stora mynt och tajmningar höjer den (`fÖka`), krockar och tid sänker den (`TAPP0`, `TAPP1`, `smäll2`). Hög fart ger mer höjd (`höjdK`, `FHÖJ`) och drar mindre bränsle (`SNÅL`). Från `MAXF` är det maxfart: dubbla mynt. Samma raket nära 100 km: slarvig bot 35 km, vanlig 60 km, skicklig 250 km.
- **Rundan tar bara slut när bränslet är slut.** Krockar kostar fart, aldrig bränsle eller rundan. Full Ram nose kostar fortfarande lite fart.
- **Rött sken = går aldrig att krossa** (`ask`: åskmoln och minor, `vagg`: väggar med lucka). Bara turbon, raketen och kometen går igenom.
- **Banan läggs i stycken** (`STYCKE`, `välj()`, `jFill()`): mynten visar alltid en väg som går att flyga (`vägX()` räknar med hur fort man kan svänga).
- **Tajmning** (`timStart()`, `timTryck()`, `timKlar()`): tiden går på `SLO`, man trycker var som helst när ringen sluter sig. Vindtunnel, raketsteg, utbrytning, Second wind, komet och muren före månen. En miss straffas inte.
- **Skatter** (`SAML`, `S.skatt`, fliken Treasures): 24 stycken, fyra i varje av sex zoner. Fyra i en zon ger en liten bonus för alltid. De ligger där det är svårast att flyga, en i taget, och ger 2 Galaxy Jewels.
- **Kameran** zoomar ut i hög fart (`run.z`, `zooma()`). Världen är smalare än förut på jorden (`bredd()`).
- **Upplåsningar:** `REBP` är nu 300, 750, 2 500, 6 000, 11 000, 18 000, 42 000 m, 100, 800, 6 200 och 48 000 km. Ordningen står i `UPS` och `PERKS` (`RP(n)`). Junk plow är borttagen, muren före månen tas med tajming.
- **Pengar:** `heightPay()` börjar på 3 (de första minuterna var för sega med 2 mynt per skott), `PAYE` 1,7 och `PAYS2` 0,5.
- **Sparfilen är version 24.** `nyJord()` nollar jorden en gång. Juveler, tomtens hem, månen och Mars är kvar, och har man varit på månen får man fortfarande välja den. Läget före ligger under `snodden-v1-fore-277`.
- **Skärpan sänks av sig själv** mellan rundorna om telefonen inte hinner rita (`trögt()`, `skärpa()`). Den nya flygningen är ungefär en och en halv till två gånger så tung att rita som den gamla.
- **Bottarna** (`node tools/balance-bot.js .5 900`, minuter per varv): skicklighet .5: 17, 18, 24, 23, 33, 49, 29, 42, 19, 19, 22, 38, månen efter 332. Skicklighet .9: månen efter 180. Skicklighet .2: efter 515. Riktiga människor är långsammare, boten räknar 9 sekunder mellan flygningarna.
- **Månen och Mars är orörda**, kontrollerat bild för bild mot version 276.
- Inte provat: en riktig telefon, och ljuden är aldrig avlyssnade.

## Den nya jorden (version 237)

Det här stycket gäller före allt äldre i filen. Hela jorden från första Rebirth och uppåt gjordes om på ägarens begäran. **Vägen till första Rebirth är oförändrad** (kontrollerat: samma slump ger samma spel i version 236 och 237). Gå tillbaka: version 236 är commit `5722d61`, och sparfilen från före bytet ligger under `snodden-v1-fore-237` på varje enhet.

**Tanken** (ägarens ord: "ganska basic", saker som gör att man kommer längre, inga nya knappar): Rebirth-köpen ska ge mer i själva flygningen, inte mest pengar. Få nivåer som märks var för sig, och första nivån av något nytt är billig så att man kan prova det direkt. Den gamla regeln att permanenta köp ska vara dyra och ge lite gäller inte längre.

- **`P.ex`** är extra fart uppåt som ebbar ut av sig själv (`EXK`). Alla smällar och knuffar läggs dit, så att var och en ger en bestämd sträcka. Skrotfältet utan plog kapar den, annars kom man igenom på turbon.
- **Updrafts** (`vind`, 1,5 km): slingrande vindpelare upp till atmosfären. `nyVind()`, `vindX()`, `iVind()`. Bär en utan bränsle.
  - Version 239 (ägaren hittade felet): med tom tank kunde vinden vända fallet, och raketen flög uppåt med nosen neråt. Nu tar en knuff uppåt (`P.ex`) först ut fallet, så att `P.vy` alltid visar riktningen, och vinden fångar inte upp en som redan faller med tom tank. Den som fortfarande stiger bärs som förut.
- **Rocket stage** (`steg`, 9 km): `run.steg` är stegets tank i sekunder, brinner först. Ringen syns de sista `RINGT` sekunderna och är framme vid `RINGM`. Släpp ger `stegAv(q)`. Gör man inget ramlar det av utan straff. Släppet kostar varken fart, varv eller turbotryck.
- **Atmosfären** (70 till 100 km, `brott()`, `eldar()`, `eldTag()`, `eldRit()`, `utbrott()`). Sedan version 247 flyger man genom **ringar av eld** (tio sedan version 248) i en slingrande rad. Varje ring ger en knuff och en högre ton, en miss gör luften tjockare en stund, och andelen ringar man tog (`run.brQ`) avgör smällen vid 100 km. Alla ger PERFECT BREAKOUT. Man fastnar aldrig. **Samma spel hur fort man än är** (ägarens idé, version 248): det tar 11 till 12 sekunder för alla (ägarens tid), även med extraraket och komet. `luftTid()` saktar ner raketens egen tid medan styrningen går som vanligt, så bränslet per meter och farten vid 100 km blir som om man aldrig hade bromsats. Ju fler ringar, desto högre slutfart. Först (version 237) välte vinden raketen och tummen höll emot, men ägaren tyckte att man inte gjorde någonting utan bara pressade sig igenom, och pilar som visade hur (version 246) hjälpte inte. Boten når månen på cirka 6,1 timmar (332 till 389 minuter med fem slumpar, version 248), mot 6,4 med vinden. Inga hinder eller dunkar där inne. Musiken tystnar tre sekunder efter smällen.
- **Solar panels** (`sol`, 1 000 km): laddar ett eget batteri (`run.bat`) i rymden, vare sig man gasar eller inte, och det kopplas in av sig självt en gång när tanken är tom (version 250). Förut fyllde de på tanken, och ägaren tyckte att man lockades att släppa gasen för att ladda. Farten är 13 till 37 % av vad motorn drar, och taket är `solE()` per flygning. Batteriet syns som en gul båge utanför bränslemätaren.
- **Ion drive** (`ion`, 3 000 km): egen fart och kraft bara ovanför atmosfären (`rymd()`), lila låga.
- **Comets** (`komet`, 20 000 km): `komPå()`. Styrs med tummen, krossar allt och släpper av sig själv. Slutar före skrotfältet.
- **Second wind** (`wind`, 3 500 m sedan version 243, förut 60 000 km): tom tank, motorn hostar två gånger medan farten tar slut och tänder precis innan man vänder neråt. Ägarens önskemål, version 244. Förut väntade den tills man föll, och det kändes för sent.
- **Turbocharger**: smäller till när mätaren är full och börjar om, i stället för att ge jämn kraft. 5 nivåer. Version 241 (ägaren tyckte att smällen var mesig): laddar 4,8 sekunder i stället för 3,2 och knuffar en halv gång hårdare, så att summan är densamma (samma höjd inom 1 %, och boten når månen efter 540 till 542 minuter mot 525 till 582 med samma slump i version 240). Eldkula ur avgasröret, eldkvast, rökringar, tryckvåg, dån och ryck, och ett tjut som stiger när den är på väg (`tbSmäll()`, `tbLåga()`). Ägaren gillar smällen. Version 242 (ägarens idé): den bygger upp, från 75 % ryker det ur avgasröret, från 85 % gnistrar och hostar det, och sist skakar raketen och röret glöder. Släpper man gasen pyser det ut (`tbLadda()`, `tbGlöd()`). Bara bild och ljud. **Afterburner**: 1,6 till 4 sekunders rusch med blå låga när tanken nästan är tom. 5 nivåer.
- **Dunkar**: borttagna i version 251, se **Fynd och myntkedjor**.
- **Vändningen med tom tank** (`vändTid()`): ingen snabbspolning under 10 km, full från 100 km.
- **Borttaget:** Lucky coins, More coins, Coin polish, Wrecking crew, Piggy bank, Fuel saver och Shield bubble. `load()` betalar tillbaka allt stoft.
- **Balansen:** `PAYE` sänkt från 2,8 till 2,5, och från rymdgränsen (`PAYR`) ökar höjdens pengar långsammare (`PAYS2`), så att rymden tar ungefär tre omgångar i stället för en. Nivå 15 och uppåt kostar som förut.

Botarna (`tools/bot-flyg.js` är det de gör i luften), minuter: vanlig spelare gör Rebirth efter 26, 53, 103, 181, 236, 349 och 415 och når månen efter 467. En annan körning tog 519. Proffset cirka 290, nybörjaren cirka 870. Rebirth så fort det går: 526.

Ägarens egna tider från noll, version 237 till 240: första Rebirth efter 12 minuter, den andra tog 17 och den tredje 18 (cirka 47 minuter totalt, på ungefär 2 600 m). Den fjärde tog 32 minuter, till 3 500 m, och den kändes seg. Ägaren satsar bara på gummiband, tank och motor, och har kört starten många gånger. Tycker att 12 minuter är okej, starten rörs inte.

Första versionen av allt. Ägaren ska prova känslan, särskilt hur svår atmosfären och ringen är. Ljuden är inte avlyssnade.

**Version 243, mjukare priser på motor och tank.** Ägaren tyckte att det blev segt vid Rebirth 3: motorn kostade 21 500 och en flygning gav 3 500. `MJUK` gör steg 8 till 13 på Engine och Fuel tank 10 till 52 % billigare och steg 14 och 15 20 till 25 % dyrare. Botten som gör Rebirth direkt når månen på 491 och 537 minuter (förut 602 och 604), den vanliga på cirka 450 (förut cirka 541), och på cirka 420 med Second wind. Allt fram till andra Rebirth är oförändrat. Ägaren tycker att Steady hand (3 500 m) och Haggler (5 000 m) är tråkiga att låsa upp. Raketsteget dit valdes bort, för det kommer precis efter turbon och blir samma sak två gånger. I stället flyttade **Second wind** från 60 000 km till 3 500 m och **Steady hand** till 1 800 m, strax efter uppvindarna (ägarens ja. Inte samma höjd, för bara en sak låses upp åt gången). Med det når botten som gör Rebirth direkt månen på 416 och 495 minuter. **Rättelse i version 244:** botten köper det billigaste först och tog Second wind först på nionde varvet. Köper den Second wind direkt, som ägaren, når den månen på 350, 408 och 431 minuter (cirka 6,6 timmar). Första nivån ger ungefär 60 % högre höjd och mer mynt i samma takt, så den är stark för 50 stoft.

## Reglerna

**Avfyrning:** dra ner och släpp. En nål far upp och ner i en mätare. Kraften ändras steglöst med avståndet till mitten (`aim()`, `power()`): ×0,8 längst ut, ×1,15 vid 90 % och ×1,3 vid 100 %, som bara är en pixel hög. Från 95 % räknas skottet som perfekt i bedrifterna (ägarens gräns). Mätaren är ritad som en trästolpe för att passa miljön, och färgskalan ska vara en mjuk gradient. Startläget är slumpat. Rubber band styr hur långt man kan dra (`maxPull()`): utan uppgraderingar går bandet knappt att töja och man kommer nästan ingenstans, cirka 0,4 m eller 1,1 m vid perfekt avfyrning. Det är ägarens önskemål, så gör inte starten snällare.

**Styrning:** farkosten flyger mot tummens läge i sidled. Utan vingar går det knappt att styra. Hålls fingret nere gasar motorn. En joystick provades och valdes bort, så gå inte tillbaka till den.

**Kamera:** i sidled är den låst till farkostens läge (`camAt()`): mitten av världen är mitten av skärmen och världens kant är skärmens kant. Då hamnar farkosten alltid under tummen och stannar där. Förut stod kameran still nära mitten och gled sedan efter, och då drog farkosten iväg till väggen fast tummen var stilla. Ägaren tyckte att det kändes konstigt. Världen är tre skärmbredder.

**Fall:** när man faller utan att gasa ökar farten hela vägen ner. Rundan slutar vid marken, aldrig i luften. Nosen följer rörelsen. Raketer exploderar, pappersbollen dunsar. I fallet hörs ett lätt vindsus, aldrig motorljudet.

**Smällen:** `run.hot` (hettan vid nedslaget) styr kraterns storlek, skakning och ljud. Hur illa det går för planeten styrs av höjden man föll från (`run.fell`). Från 20 km (`LOW`) klipper det till rymden, och jorden får ett allt större hål (`damage()`). Sedan går allt i bitar i tur och ordning (`TIERS`): jorden från Mars avstånd, månen från Jupiter, solsystemet från Uranus, galaxen från Pluto och universum från 12,2 miljarder km. Varje steg visar också de tidigare. Ett tryck hoppar över. Allt är helt igen vid nästa skott, och pappersbollen exploderar aldrig. Ägaren vill att de stora smällarna ska komma högt upp, så att det alltid finns något värre att flyga mot.

**Fallet:** ju fortare man faller, desto mer händer runt farkosten: vindstrimmor, eld, vitglödgat, blå plasma och en stjärntunnel vid ljusets hastighet, med "LIGHT SPEED!" (`blaze()`, `HEAT`, `P.heat` 0 till 1). Tanken är att det ska locka en att flyga högre. Effekten gäller bara fallet, inte vägen upp. Hettan smyger alltid igång från noll där fallet börjar (`run.fs`) och byggs upp hela vägen till marken, hur fort man än faller från början. Farten bestämmer bara hur het den är vid nedslaget.

**Nedslag:** ju högre fart, desto djupare borrar man sig ner genom jord, sten, magma och till sist jordens mitt. Det tar högst drygt två sekunder och går att trycka bort. Djupet ger inga mynt, bara ett eget rekord (`S.st.deep`). Explosionen slår upp en krater, större ju djupare man kommit. Pappersbollen exploderar inte och gör bara en liten buckla. **Träffen vid ytan** (`slam()`, `gravel()`, `bowl()`, ägarens idé) växer med farten (`run.slam`, 0 till 1): grus och sten sprutar upp, en krater med vallar och sprickor slås upp i gräset, slangbellan slungas iväg och kameran dröjer kvar upp till 0,6 sekunder innan den följer med ner. Allt är helt igen vid nästa skott.

**Hastighetsmätare:** rund med visare och stor siffra, nere till vänster. Visaren har växlar (`GEARS`): när den slår i toppen byter mätaren till nästa skala, som står längst ner till höger på den. Med en enda skala stod visaren nästan still, och ägaren tyckte att det kändes fel. Byter från km/h till ljusets hastighet. Farten som visas (`P.spd`) har tröghet: en dutt på gasen ska inte ge 100 000 km/h direkt, för ägaren tycker att det känns orealistiskt. `P.kmh` är den verkliga farten och styr hettan i fallet. I fallet behålls skalan från toppen så att farten stiger hela vägen ner.

**Före avfyrning:** fåglar, mynt och ballonger rör sig, men bara kring sin egen plats, så att väntan inte ändrar banan.

**Ram nose:** (version 245: ägaren tyckte att varje nytt hinder blev en vägg med farmande, så priserna är ungefär halverade från väderballongerna och uppåt. Alla tre stegen kostar 25 600, 89 600, 230 400 och 512 000 för ballonger, flygplan, satelliter och asteroider. Fåglar och drönare är orörda, de hör till vägen till första Rebirth. Boten når månen på cirka 6,4 timmar mot 6,6. Ännu billigare gav 6,0, vilket är på gränsen.) Tre nivåer per hinder (`RAMSTEP`), från att bromsa lite mindre till att krossa. Det var sex till och med version 140, men ägaren ville ha färre och dyrare steg: ett helt hinder ska kosta lika mycket och krossas lika tidigt i spelet som förut. Tanken är att varje ny sorts hinder ska sätta stopp första gången man möter det, så priset hoppar kraftigt mellan sorterna. Krossade hinder ger mynt, inte bränsle. Nästa sort är låst och visas som "???" tills rekordet har nått höjden där den finns. En krock tar 5 % av bränslet och 70 % av farten uppåt. Man får inget för att flyga tätt förbi, det togs bort på ägarens begäran. Uppgraderingen Shell är också borttagen på ägarens begäran.

**Krockar:** fåglar kraxar kort och hest (version 240) och tappar fjädrar. Krossade hinder går sönder i bitar i samma färger som hindret. Varje hinder har egna ljud. Planet ska vara en mörk, kort smäll: ägaren tyckte att det gamla tjutet och klangerna var väldigt jobbiga. Krockar i rad staplas inte, nästa tonar ner den förra (`ut`, `förra`).

**Magnet:** ett mynt som magneten har fått tag i (`i.got`) följer med i farkostens fart och når alltid fram.

**Ljud och musik:** ställs in var för sig under kugghjulet uppe till höger (`S.mute` = effekter av, `S.nomus` = musik av). Musiken är egen och görs i kod: plock på bakgården, trummor och bas i luften, svävande toner och eko i rymden. Den dämpas i fallet och tystnar vid nedslaget.

**Mynt:** kommer från höjd, fångade mynt och krossade hinder. Milstolpar ger inga mynt.

**Milstolpar:** ger bara stjärnstoft, en enda gång, och det måste hämtas med Claim. `S.hit` = nådd, `S.paid` = hämtad.

**Botpanelen** togs bort i version 277, använd `tools/balance-bot.js`.

**Ingen gratis myntbonus per Rebirth:** ägaren tog bort de 20 % mynt man fick för varje Rebirth, för de saknade tak och gick att samla hur mycket som helst. Mer mynt köper man med Coin printer (max 20 nivåer). Lägg inte tillbaka den.

**Stjärnstoftet är knutet till höjden:** varje höjd betalas en enda gång (`dustFor()` är allt upp till en höjd, `S.rebU` den högsta som är betald, `rebGain()` skillnaden). Alla har fått lika mycket på samma höjd oavsett väg. Första Rebirth kräver 300 m. **Från version 216 får man göra Rebirth så fort man har slagit sitt bästa** (`canReb()`), precis som på månen (ägarens beslut). Det gamla kravet finns kvar som `rebVärt()` och styr utropstecknet, tomtens tjat och raden "Fly to … first and you get …". Bottarna väntar tills det är värt det, så deras tider är desamma. Det gamla kravet: nästa måste ge minst 25 % mer än allt som redan är betalt (`REBMORE`), och minst 20 stoft (`REBMIN`, räcker till en ny sak), så efter 350 m är det runt 930 m. Förut räckte ett enda nytt stoft, och då kändes Rebirth meningslös. Ägarens idé, som ersatte ett krav som ökade för varje Rebirth. Den som redan har nått kanten får ett fast belopp för varje nytt varv (`EDGEDUST`), annars går de sista sakerna inte att låsa upp.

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

**Stjärnstoft:** kommer också från milstolpar och bedrifter som hämtas med Claim. En Rebirth ska kännas värd det (`dustFor()`). Permanenta köp har få nivåer som märks (version 237, förut skulle de vara dyra och ge lite). Varje kort visar vad den valda nivån ger nu och vad nästa köp ger (`perkTxt()`). Nivån kan sänkas till Off och höjas igen gratis. Booster rocket når aldrig längre än 70 % av rekordet i u, och kortet visar höjden man faktiskt får. Köp för hinder man inte har nått är dolda.

**Butiken:** en uppgradering per rad i en enda kolumn, med priset till höger (ägarens önskemål). Håll texterna korta så att raderna blir låga. Grön prisknapp betyder att man har råd. Farkosten ligger kvar överst när man scrollar bland uppgraderingarna.

**Resultatskärm:** intjänade mynt ska synas stort överst och Launch-knappen ska ligga direkt under, utan att man behöver scrolla.

**Utseende:** varje sorts uppgradering ska synas på farkosten eller slangbellan, och varje nivå på Engine är en egen raket med eget namn och egen form. Lägg inte till nivåer utan att ge dem ett utseende.

**Samma grafik som i slingshot-game** (version 276, ägarens önskemål, bara jorden): himlen har tre färger, solen har strålar, bergen, kullarna och skogen tonar bort i dis, och gården har frodigt gräs, stig, svampar och blommor. Allt man rör vid har mörkblå kontur, och ljuset kommer från höger. Tomten, vindskyddet, lägerelden, slangbellan, siktmätaren, mynten, ballongerna och skatorna är ritade som där. Farkosterna, delarna, husen, hindren, fynden och skrotet är de gamla bilderna med kontur (`kontur()`) och toning (`lys`), så att alla uppgraderingar syns som förut. Slangbellan har kvar sina sex sorter, ringarna och bandfärgerna. Det vita fältet på siktmätaren är exakt det som räknas som perfekt (`METER.perfect`). Stilen gäller bara när `NY()` är sant. Månen och Mars är oförändrade och jämförda pixel för pixel, utom myntet i menyerna som är gemensamt. Inget i balansen eller fysiken är ändrat. Originalet ligger i repot `slingshot-game`, `app/js/`.

**Fyrverkerier under atmosfären** (version 275, godkänt av ägaren). Stjärnfall var ologiska där, så de finns nu bara i rymden.
- Från 8 km till atmosfären är fyrverkeriraketer på väg upp (`fyrverk`). De smäller när man är jämsides. Inom `FYRR` (3,6 u) får man en knuff av smällen: full styrka i mitten (BULLSEYE!), ner till knappt hälften i kanten (BOOM!). En miss kostar inget, men smällen syns ändå.
- Styrkan i rad och avståndet mellan dem är desamma som för stjärnorna (`STJK`, `STJGAP`). Uppmätt: vanlig spelare 4,9 till 6 timmar, snabb 4,1, alltså ungefär som i version 274.

**Skrotfältet byggs på, och nivå 1 vid Rebirth** (version 274).
- Ägaren: skärmen fylldes av skrot från ingenstans, det ska bli tätare och tätare. Tätheten är nu en enda kurva (`skTät`) från `SKL` (75 u före fältet) till 90 u in. Först enstaka små bitar, sedan fler och större (`skBak`), och den massiva väggen (`skMassa`) tonar in mellan 28 och 85 u in (`skVägg`). Röda skenet, ljuden och det som sprutar följer samma kurva.
- Vallarna börjar längre in, den första är tunn och går fort, sedan blir de tjockare och tyngre (`SKTR(n)`). Farten sjunker från 34 till 15 (`skFart`). Fältet tar cirka 18 sekunder med plogen.
- **Nivå 1 vid Rebirth** (`nivåEtt`, ägarens önskemål): varje nytt liv börjar med nivå 1 av alla upplåsta uppgraderingar, gratis. Det gäller även det som just öppnades. Gäller jorden. Första livet är som förut.
- Uppmätt: vanlig spelare 4,8 till 5,2 timmar, snabb 4,1 till 4,3 (förut 5,4 till 5,9 och 5,0 till 5,2). Under målet på 6 till 10, men en människa tar längre tid än botten. Justeras efter ägarens tider.

**Tungt skrotfält med plogen, och svagare stjärnfall** (version 273). Ägaren: man dunkade igenom hela skrotfältet på en sekund och var på månen. Det ska kännas tungt även med Junk plow, man ska mölja och trycka sig igenom så att det smäller och gnistrar.
- **Med plogen** (`skPlog`) bromsas man till `SKF` och fältet tar cirka 20 sekunder, förut cirka 2. Utan plog är allt som förut.
- **Fem vallar** (`skV`, `skVall`) ligger tvärs över världen. Där tar det stopp: man håller gasen och trycker (`run.skK`, `SKTR` sekunder), plogen glöder, vallen spricker och brister (`skBrist`), och man skjuts iväg. Släpper man gasen går det, men tar mycket längre tid.
- **Stora vrak** mellan vallarna ger tvärstopp ett ögonblick, med smäll och gnistor (`skDunk`).
- Bränslet står still i fältet och plogen drar en framåt, så man kommer alltid igenom. Raketknappen spränger vallen man står vid.
- **Stjärnfallen** var för starka, man kunde studsa på dem ända till atmosfären. Knuffen är .24 till .36 av toppfarten (`STJK`, förut .35 till .77) och de kommer ungefär hälften så ofta före atmosfären (`STJGAP`).
- Uppmätt: vanlig spelare 5,4 till 5,9 timmar, snabb 5,0 till 5,2. De flesta varven 20 till 35 minuter.
- **Öppen fråga:** ägaren tycker att stjärnfall är ologiska före atmosfären och funderar på något annat där. Inget är bestämt.

**Vakt och flyglogg för solvindarna** (version 272). Ägaren ser fortfarande bara en solvind per flygning på telefonen, i version 271. Felet är **inte återskapat**: 48 provflygningar (två skärmstorlekar, 20 till 120 bilder per sekund, svag och stark motor, raket, väggen, släppt gas) gav nya vindar hela vägen, så länge man kom igenom sörjan.
- **Vakten** (`solVakt`): syns ingen solvind på 3,5 sekunder (`SOLV`) läggs en ny ut strax ovanför skärmen, vad som än gick fel med planeringen (`run.nW`).
- **Flygloggen**: fuskmenyn, Test, Space log. Visar den senaste rymdflygningen: när vindar lades ut, syntes och träffades, och om vakten fick rycka in (`GUARD`). Sparas i `snodden-flyglogg`, bara på telefonen.

**Rymden: solvindarna syns, inget regn, och kometer från början** (version 271). Ägaren: det kom bara en solvind och sedan "regnade" det, inga kometer syntes, och med botens sparfil "Right before the Moon" kom hen bara 13 000 km.
- **Regnet** var fartstrecken. Nu ligger de bara ute på sidorna, är färre och kortare.
- **Solvindarna** är drygt hälften bredare (`SOLB`), har lysande kanter och pilar uppåt, och ligger närmare och tätare.
- **Kometer och stjärnfall** finns i rymden från början. Köpet heter nu Comet rider och ger fler och längre åkturer.
- **Bottarna styrde bättre än en människa** i rymden, så balansen blev för svår. `tools/bot-flyg.js` styr nu med reaktionstid och slarv i sörjan och rymden.
- **Raketknappen** är värd mycket: samma sparfil gick från cirka 10 000 till 40 000 km. Boten trycker alltid när farten tar slut.
- Sparfilen "Right before the Moon" får 5 nivåer extra (`tools/bot-saves.js`), så att den når månen.
- Balans: `RYMDL` .095, `RYMDK` -.045, `SOLG` 6, `KOMR` 2. Bottarna når månen efter 4,2 till 5,3 timmar, medvetet kortare än målet, eftersom en människa tar längre tid. Justeras efter hur lång tid det tar för ägaren.

**Varje träff gör nytta och känns** (version 270). Ägaren: det känns som samma fart när man tar stjärnor, åker genom vindar och får turborusch, och det ska kännas att det gör nytta att träffa saker. Uppmätt: en stjärna gav bara 7 % högre fart på skärmen och en uppvind 15 %, för `tempo()` hade ett tak.
- **Farten stannar kvar** (`run.fart`, `träff()`): stjärnor, uppvindar, solvindar och ballonger gör raketen upp till 3 % snabbare resten av flygningen, mindre ju mer man har, högst 40 % (`FARTMAX`, `FARTQ`). En krock tar upp till en tredjedel (`fartTapp()`). Texten "+3% speed", en bricka över hastighetsmätaren (`fartRit()`) och en grönare låga visar det. Gäller först efter första Rebirth.
- **Stjärnan** rycker till (`run.ry`): nästan dubbla farten på skärmen en stund, och en glittersvans som blir längre för varje i rad.
- **Vindarna** suger med en fortare och fortare (`run.sug`), och man slungas iväg när man åker ut (`vindKänsla()`). Inga hinder ligger i dem.
- **Turboruschen** (`run.tu`): allt rusar förbi i ungefär dubbla farten så länge ruschen varar, med blå fartstreck längs kanterna.
- **Balans:** solvindarna är lite svagare och ligger glesare ju längre man kommer (`SOLG` 7), kometen följer nu rymdens längd (`KOMR`), och rymden är ungefär som förut i början men längre mot slutet (`RYMDL` .112, `RYMDK` -.062). Den som flyger bra kommer mycket längre än den som inte gör det. Bottarna når månen efter cirka 6 timmar. Varven strax efter rymdgränsen är korta (10 till 20 minuter) och de sista långa (upp till 55).

**Solvindarna syns hela vägen** (version 269). Ägaren såg bara en, precis när hen kom ut i rymden. Varje ny ström lades ut i förhållande till den förra strömmen, så missade man en hamnade resten utanför skärmen (uppmätt: 2 av 9 syntes). Nu läggs de ut där farkosten är, och avståndet växer långsammare (`SOLG` 4). Bottarna når månen efter cirka 6 till 6,6 timmar. Rymden gjordes medvetet inte längre som motvikt, för ägaren tycker att det är svårt att komma vidare där.

**Bubblorna fyller tanken, och solvindar i rymden** (version 268). Ägaren: man har aldrig bränsle kvar när man kommer till rymden, och det behövs något som gör att man kommer fram. Uppmätt: tanken var tom vid sörjan i ungefär 8 av 10 flygningar.
- **Varje bubbla** i sörjan fyller en fjärdedel av tanken. Alla fyra ger FULL TANK, som en nystart (ägaren gillade det).
- **Solvindar** (`nySol()`, `solvV()`, ligger i `run.vindar` med `sol:1`): lysande strömmar i rymden från början, inget köp. I strömmen bränns inget bränsle och man bärs även med tom tank. Varje i rad är starkare (`run.sr`), men avståndet ökar för varje (`SOLG`), så att ingen åker gratis för evigt. Inga hinder ligger i dem.
- Rymden är ungefär 40 % längre som motvikt (`RYMDL` .121, `RYMDK` .018). Farten på skärmen påverkas inte.
- **Bortvalt av ägaren:** små månar som slungar en vidare, och astronauter på rep.

**Atmosfären är en seg sörja, och rymden har fartkänsla** (version 267). Ägaren: atmosfären var kass, rymden saknade fartkänsla och något att göra. Ägarens idé: man åker in i en seg sörja men pressas igenom, och sedan ska det gå skitfort. Ersätter eldringarna.
- **Sörjan** ligger från 92,5 till 100 km (`AIR0`, förut från 70) och tar cirka 4 sekunder i stället för 10. SPLAT, tvärstopp, trögt (`LUFTV`), och hinnan högst upp töjs ut av nosen tills den spricker (`luftRit()`).
- **Fyra luftbubblor** (`eldar()`, `eldTag()`, `eldRit()`, namnen är kvar från eldringarna) ger var sin skjuts och lite bränsle. Andelen man tar avgör hur hård smällen ut blir.
- **Skjutsen** (`run.skott`, `SKOTTV`, `SKOTTT`): allt rusar förbi i 80 u/s i stället för 7 och saktar in under 2 till 3 sekunder. Bara mynt ligger i vägen då, aldrig hinder.
- **Fartkänslan i rymden:** tempot är högre (`RYMDV`, ungefär 28 till 33 mot 19 till 24 i luften), stjärnorna blir streck, fler fartstreck, färgade dimslöjor sveper förbi (`slöjor()`) och vinden hörs. Bakgrunden rullar efter `run.fy`, alltså farten man ser, inte höjden.
- `RYMDL` och `RYMDK` är nu bara balans: hur lång rymden är. De märks inte i farten på skärmen.
- Bottarna når månen efter cirka 6,7 till 7,5 timmar.
- Saker att göra i rymden kom i version 268.

**Rymden går fort igen, och solpanelerna fungerar** (version 266). Ägaren på Rebirth 8: allt gick sakta i rymden och det var svårt att ta sig vidare, och solpanelerna funkade inte som tänkt.
- **Orsaken** var version 265: rymden blev längre genom att farkosten gick långsammare (`RYMDL`). Då rullade även hinder och mynt långsamt, och med tom tank kröp man i nästan 20 sekunder.
- **Tempot på skärmen följer nu raketens egen fart** i rymden (`medfart()`), så att det rullar minst lika fort som i luften. `RYMDL` och `RYMDK` styr bara hur fort höjden stiger. **Gör aldrig rymden längre så att det rullar långsammare.**
- **Utan bränsle** drar tyngdkraften hårdare (`RYMDS`), så flygningen tar slut i stället för att krypa.
- **Solpanelerna** laddar hela tiden i rymden, även med tom tank, och startar motorn om och om igen (`BATS`, `run.batN`). Högst 23 % av tanken extra per flygning på första nivån och 55 % på den högsta (`solM()`). Förut gav de cirka en sekund, en enda gång. Bränslemätaren är gul när solen driver motorn.
- Uppmätt: samma uppgraderingar på Rebirth 8 når cirka 2 900 km i stället för 1 300. Månen efter 6,6 till 7,3 timmar, varven 15 till 46 minuter.

**Turbocharger och Rocket stage gör nytta** (version 265, ägarens beslut). Ägaren tyckte att båda kändes meningslösa, men gillade tajmingen på Rocket stage.
- **Turbocharger laddas av mynt** (`tbMynt()`), inte av gasen: 14 mynt fyller mätaren, stora mynt räknas som 4, och varje ny rusning i samma flygning kräver 60 % mer (`TBMER`). Full mätare ger **TURBO RUSH** (`run.ru`, `ruT()`): 2 till 3,8 sekunder då man plöjer genom allt, mynten är värda dubbelt och farten hålls uppe. En krock tar högst halva mätaren.
- **Rocket stage har kvar ringen**, men träffen gäller hela resten av flygningen (`run.lätt`, `stegB()`): 20 % mer fart för en perfekt träff på första nivån, 30 % på den högsta, hälften för en bra och inget för en miss. Lågan är vitare och längre resten av turen.
- **Balansen:** båda blev mycket starkare (4 till 5 timmar till månen), så rymden är längre (`RYMDL` 0,21, `RYMDK` 0,15) och Rebirth-punkterna flyttade: 21 och 100 km, 2 500, 8 000, 17 000, 30 000 och 60 000 km. Uppmätt: 7,1 till 7,6 timmar, de flesta varven 20 till 45 minuter (som kortast 16, som längst 52). Allt till och med tredje Rebirth är oförändrat.

**En Rebirth-punkt i taget** (version 264, ägarens beslut). Flyger man förbi flera punkter i ett liv betalas och öppnas bara nästa (`rebTill()`). Resten är inte förlorat, det får man i kommande liv, men man måste nå punkten igen. `waits()` visar därför bara det som hör till nästa punkt, och låset på det som ligger längre fram säger "Rebirth at". Uppmätt: vanlig spelare 7,9 till 8,2 timmar till månen, snabb 7,3 till 7,8. De flesta varven 20 till 45 minuter, 13 Rebirths.

**Old blueprints ger även Ram nose** (version 263, ägarens beslut). Varje nivå ger ett helt hinder (`ramRit()`: fåglar, sedan drönare och så vidare), men bara hinder man redan har mött, så att inget hemligt avslöjas. Uppmätt med bottarna: månen efter 6,4 till 7,4 timmar, första Rebirth oförändrad.

**Fuskmenyn har flikar** (version 262, ägaren blev förvirrad av alla knappar): Saves, Give, Travel, Test och Reset (`devTab`, `data-sec`). Nya knappar läggs i rätt flik. Close ligger alltid längst ner, och allt som raderar frågar en gång till.
- **5x coins** (ägarens önskemål, för att snabbt kunna spela om): bocka i under Give. Flygningar och tomten ger fem gånger så mycket på jorden (`x5()` i `STAT.mult()`). Valet ligger i `snodden-v1-x5`, utanför sparfilen, så att det är kvar efter Reset. Tiderna blir då kortare än målen, så döm inte balansen med det på. Det ska bort tillsammans med fuskmenyn före släpp.

**Fasta Rebirth-punkter** (version 261, ägarens beslut). Ersätter "Rebirth så fort man har slagit sitt rekord" från version 216, på jorden. Månen är orörd.
- **Punkterna** (`REBP`): 300 m, 1,5, 3,5, 7, 12, 22 och 70 km, 1 000, 6 000, 16 000, 33 000, 70 000 och 130 000 km (skrotfältet), sedan månen. (Från 22 km flyttade i version 265, se ovan. Siffrorna i listan nedanför är de gamla.) Man kan inte göra Rebirth mellan dem. Når man förbi flera i ett liv räknas bara nästa (version 264).
- **Varje punkt låser upp något som gör en bättre** (`at:RP(i)`): 300 Tuned engine, Old blueprints, Coin chains, Feather weight. 1,5 km Balloons, Wider sweet spot, Rocket fuel. 3,5 Updrafts, Turbocharger. 7 Second wind, Coin printer. 12 Afterburner, tomten. 22 raketsteget. 70 Booster, solpaneler. 1 000 skatan, jonmotorn. 6 000 kometer. 16 000 Aero och Flame. 33 000 Spare rocket. 70 000 **Moon pull** (ny). 130 000 Junk plow. Inget låses upp mellan punkterna, röktestet kollar det.
- **Moon pull** (`dra`, `DRAV`): månen drar i farkosten från cirka 40 000 km och uppåt, 8 % mer fart per nivå, högst 5 nivåer.
- **Punkten syns i luften** som ett rosa band, REBIRTH POINT (`rebStreck()`), och "Rebirth ready!" när man far igenom (`rebPass()`). Menyn säger nästa punkt.
- **Mål** (ägarens): 20 till 40 minuter per varv, 7 till 8 timmar till månen. Därför går färden fortare längst ut (`RYMDK`), där varven förut tog upp till en timme.
- Uppmätt med bottarna, fyra frön: vanlig spelare 6,7 till 7,4 timmar, snabb 6,2 till 7,4. De flesta varven 20 till 44 minuter. Det sista före skrotfältet tar 33 till 52, och det till 1 000 km bara 16 till 26.
- Gamla sparfiler (`S.v` 23): det som redan var öppet ligger kvar (`S.had`). Läget före ligger under `snodden-v1-fore-261`.

**Mynten läggs ut snyggare** (version 260, ägarens beslut).
- **Kedjor överlappar aldrig.** `coins()` letar en ledig plats i sitt spår, annars hoppas kedjan över (`myntNära()`).
- **Stora mynt ligger aldrig inne i en kedja.** Skulle ett hamna där flyttas det till slutet av kedjan, som en belöning (`fynd()`).
- **Så långt som gummibandet slungar en finns bara mynt** (`slFri()`, `run.flU`): inga hinder, ballonger eller uppvindar, för de gör ändå ingenting där. Före skottet räknas ett fullt skott, efteråt det riktiga.
- Uppmätt, minuter per varv för Average player: 37, 38, 52, 74, 42, 64, 59, 61, totalt 7,1 timmar (6,1 med ett annat frö). Snabba botten: 6,0 till 6,6 timmar. Första varvet är oförändrat för den snabba (18 minuter) och 28 till 37 för den vanliga.

**Lägre tak på Rocket fuel** (version 259, `MIXN`, ägarens beslut). Skälet: den var OP om man lade allt stoft på den.
- Högst nivå 8 i stället för 12, alltså +104 % brinntid i stället för +156 %. Från femte nivån är den 15 % dyrare per nivå utöver den vanliga ökningen.
- `S.v` 22 betalar tillbaka mellanskillnaden till den som hade fler nivåer. Läget före ligger under `snodden-v1-fore-259`.
- Uppmätt, minuter per varv för Average player: 32, 41, 52, 39, 43, 32, 66, 56, 44, totalt 6,7 timmar (5,9 med ett annat frö). Snabba botten: 5,9 till 6,1 timmar.

**Ballongerna studsar på riktigt** (version 258, `studs()`, `STUDS`, `boing()`). Skälet: ägaren tyckte inte att de gjorde något, och de gav under 1 % höjd när man gasade. Farten lades på `P.vy`, som genast bromsas till raketens toppfart.
- Nu är det en knuff på 70 % av toppfarten (`P.ex`), ungefär fem gånger mer höjd än förut, och ett fall vänds uppåt. **Allt som ska ge en skjuts måste läggas på `P.ex`, till exempel med `knuffa()`, annars märks det inte.**
- Raketen trycks ihop som en boll, världen rusar förbi en kort stund (`run.bo` i `medfart()`), BOING! och ett fjädrande ljud.
- `RYMDL` sänktes till .365, för annars tog jorden drygt 5 timmar. Dyrare priser provades och gav varv på 84 till 97 minuter.
- Uppmätt, minuter per varv för Average player: 32, 41, 52, 39, 39, 25, 72, 39, totalt 5,7 timmar (6,0 med ett annat frö). Snabba botten: 5,0 till 5,4 timmar. Det längsta varvet ligger ute i rymden.

**Stjärnfall** (version 257, `STJ0`, `stjärna()`, `stjTag()`). Skälet: strax under rymden (20 till 60 km) var varven för långa, och där fanns bara samma saker som längre ner. Ägaren bad om något roligare och fortare där.
- Från 8 till 70 km faller glödande stjärnor snett över himlen, dit man hinner styra. Flyger man in i en får man en knuff uppåt och lite mynt. Varje stjärna i samma flygning ger mer (`STJK`). En miss kostar inget, och inget behöver köpas.
- De ger lite pengar med flit: när de betalade mer blev varven längre, för man hade alltid råd med något nytt.
- Rymden gjordes lite längre som motvikt (`RYMDL` .4). Annars tog hela jorden bara 5 timmar.
- Uppmätt, minuter per varv för Average player: 32, 41, 40, 33, 76, 36, 55, 35, totalt 5,8 timmar (6,2 med ett annat frö). Varvet på 76 minuter går från 10 till 233 km, alltså genom hela biten. Rymden nås ungefär 10 till 50 minuter tidigare än i version 256, mest för den vanliga spelaren. Snabba botten: 5,9 till 6,2 timmar.

**Varje Rebirth ger något som gör en bättre** (version 256, ägarens beslut). Skälet: ägaren gjorde sin andra Rebirth vid 900 m och fick bara Wider sweet spot. Upplåsningarna ligger nu i klungor där man brukar göra Rebirth, i stället för en i taget. Gäller före äldre höjder i den här filen.
- **300 m:** Tuned engine, Old blueprints, Coin chains, Feather weight. **700 m:** Wider sweet spot, Balloons. **1,5 km:** Updrafts, Rocket fuel. **2,5 km:** Turbo, Second wind. **4,5 km:** Coin printer. **7,5 km:** Afterburner. **10 km:** Garden gnome. **13 km:** Rocket stage. **22 km:** Booster rocket. **38 km:** Tame magpie. **60 km:** Solar panels. **200 km:** Ion drive. **1 500 km:** Comets. **8 000 km:** Aerodynamics. **30 000 km:** Flame colours. **130 000 och 200 000 km:** Junk plow och Spare booster.
- Röktestet kollar höjderna där bottarna gör Rebirth: varje gång ska något nytt öppnas, och tomten och lågfärgerna räknas inte. Ändras balansen så att höjderna flyttas: uppdatera listan i testet och flytta klungorna.
- Uppmätt, minuter per varv. Average player: 40, 33, 54, 51, 46, 39, 41, 41, 43, totalt 6,4 timmar (7,0 med ett annat frö, där två varv strax under rymden tog drygt 70). Snabba botten: 6,3 timmar.

**Fler och mindre nivåer** (version 255, ägarens idé). Skälet: priserna ökade nästan 5 gånger per nivå från nivå 6 till 7, och man fick köpa något för sällan.
- Varje stor nivå på Rubber band, Wings, Engine, Fuel tank, Magnet, Feather weight, Turbo och Afterburner är delad i tre små (`DEL`, `DELAD`). Tre små ger tillsammans lika mycket som en stor gjorde, och kostar i stort sett lika mycket. Första nivån är hel. De fem grunderna har 40 nivåer i stället för 14 (hemligt i spelet).
- **`S.lv` räknar små nivåer, `EL` samma sak i stora.** Formler och grafik läser alltid `EL`, aldrig `S.lv`. `dela()` och `delMax()` räknar om. Tester skriver `S.lv.motor=delMax(9)`.
- Priset ökar nu högst 75 % per köp (`delPris()`), och prisökningen blir brantare mjukt i stället för tvärt (`knä()`, `PRISM`). Röktestet larmar över 1,9 gånger.
- De 30 raketerna räcker inte till 40 nivåer. Där raketen är densamma får skrovet gula streck.
- Questen "Buy upgrades" ber om ungefär 2,5 gånger fler köp.
- `S.v` 21 räknar om sparfilen till samma styrka, läget före ligger under `snodden-v1-fore-255`.
- Uppmätt, minuter per varv. Average player: 40, 33, 33, 62, 59, 37, 59, 47, totalt 6,2 timmar (7,0 med ett annat frö). Snabba botten: 6,0 till 6,4 timmar.

**Stora mynt i stället för guldtackor, inga pilar** (version 254, ägarens beslut). Guldtackorna och ädelstenarna var för fula. Fynden är nu stora mynt med en stjärna: Big coin (gult), Green coin (2,5 km), Purple coin (12 km), Red coin (100 km) och Star coin (blått, 2 000 km).
- Pilarna mot fynden är borta. Föreslå dem inte igen. Fynden läggs i stället så att man hinner styra dit från det att de syns (`nåX()`, `LÄGGT`).
- Milstolpar som man har klarat ritas inte längre i luften, bara de som är kvar och de man klarar just då.
- Rymden kortades lite (`RYMDL` .47), eftersom Old blueprints inte längre ger de dyra uppgraderingarna. Uppmätt, minuter per varv för Average player: 27, 57, 48, 34, 56, 41, 50, 51, 36, 41, totalt 7,4 timmar. Snabba botten: 6,1 timmar.

**Varje varv tar stopp efter 20 till 40 minuter** (version 253, ägarens mål, helt fria händer). Skälet: i version 252 kom Average player från 21 km till nästan månen på ett enda varv. Gäller före äldre siffror i den här filen.
- **Väggen**: priserna ökar ungefär 2,5 gånger per nivå till nivå 6 och sedan ungefär 5 gånger (`prisK()`, `PRISG`, `PRISL`). Man kommer fort till sin gräns, sedan behövs en Rebirth. Feather weight, Turbo, Afterburner och Aerodynamics har egna priser (`pris2()`).
- **Permanenta köp som bär en vidare**: Tuned engine (från 300 m, +9 % fart per nivå, `TRIM`) och Rocket fuel (från 1 800 m, +13 % brinntid per nivå, `MIX`). De ersatte Steady hand och Haggler, som inte märktes i flygningen. Föreslå inte dem igen.
- **Old blueprints** kommer redan vid första Rebirth, så att man slipper harva om starten. Sedan version 254 ger den bara Rubber band, Wings, Engine, Fuel tank och Magnet (ägarens beslut, `GRUNDUPS`), inte Feather weight, Turbo och de andra. Wider sweet spot flyttades till 700 m och Balloons till 1 200 m.
- **Rymden** är längre (`RYMDG`, `RYMDL`), så att den tar flera varv.
- **Högsta nivån** på de fem grunduppgraderingarna är `NIV` (14). Bottarna når nivå 10 till 11 till månen. Varje nivå byter raket.
- Uppmätt, minuter per varv. Average player: 27, 27, 54, 29, 33, 39, 34, 75, 43, totalt 6,0 timmar. Snabba botten: 20, 14, 35, 29, 22, 32 och sedan mest korta varv, totalt 5,2 timmar. Andra frön ger 5 till 7 timmar. Det längsta varvet ligger strax före månen.
- `S.v` 20: stoftet för Steady hand och Haggler kommer tillbaka och nivåerna kapas vid `NIV`. Läget före ligger under `snodden-v1-fore-253`.

**Fart, uppgraderingar och priser från grunden** (version 252, ägaren: "du kan göra om hela alltihopa"). Skälet: det gick så fort att man inte hann se något, motorn var dyrast men gav minst, och priserna blev för höga vid nivå 14 till 15. Gäller före äldre siffror i den här filen.
- **Tempot**: höjden, molnen, fartstrecken och mätaren går i raketens riktiga fart. Hinder, mynt, fynd, vindar, milstolpar och rekordlinjer kommer emot en i `tempo()`, högst ungefär 20 u/s plus en liten bit för smällarna. Man ser dem 1,4 till 2 sekunder i förväg i stället för runt en halv. `medfart()` lyfter med sakerna uppåt, `takt()` ritar linjerna. I atmosfären och skrotfältet ligger sakerna fast, där är tempot redan styrt.
- Raketen ligger lite lägre på skärmen.
- **Engine, Fuel tank och Rubber band har 20 nivåer** i stället för 30, och varje nivå är starkare: motorn ger 8,5 % mer fart (`MOTG`), tanken 12,5 % längre brinntid (`TANKG`). Alla 30 raketer är kvar (`skepp()`). Tanken är lika stor i första livet (`TANKX` är borta).
- Uppvindar, ballonger, jonmotorn och eldringarnas bränsle följer motorn och tanken i procent. Turbon är starkare. Aerodynamics ger även lite högre fart.
- **Priserna** är en enda formel, `pris()`: `PRISA` (starten), `PRISG` (hur lång tid resten tar) och `PRISP` (planar ut den sista biten). `plan15` och `MJUK` är borta.
- Fynden kommer oftare (`FYNDGAP`), eftersom tempot är lugnare.
- Uppmätt med bottarna: första Rebirth efter cirka 20 minuter, hela jorden 5,4 timmar (5 liv) till 8,2 timmar (Rebirth så fort det går, 14 liv).
- Gamla sparfiler (`S.v` 19): motorn och tanken räknas om med 1,25 och högst 20, gummibandet högst 20. Läget före ligger under `snodden-v1-fore-252`.

**Fynd och myntkedjor** (version 251, ägarens idé, ersätter bensindunkarna). Skälet: spelet handlade bara om att hålla full gas och träffa dunkar, och missade man några var det kört. Nu siktar man på pengar, så en miss är aldrig slutet.
- **Fynd** (`FYND`, `fynd()`): Gold bar, Emerald (2,5 km), Amethyst (12 km), Golden record (100 km) och Star crystal (2 000 km). De finns från första Rebirth, läggs dit man hinner styra (`nåX()`) och har pilar. 40 % vaktas av ett hinder, skimrar och är värda 60 % mer (`VAKT`). Magneten tar dem inte.
- **Kedjor** (`kedja` i `PERKS`, Coin chains, vid 300 m i stället för Fuel cans): en hel rad mynt ger en bonus, och varje hel kedja i rad ger mer, upp till tre gånger så mycket (`serieX`). Har man tagit minst två mynt i en kedja och missar resten börjar serien om. Ett strömynt från magneten bryter inget.
- **Värdet** följer höjdens pengar, men `kedjaDel()` och `fyndDel()` gör andelen jämn: högt upp hinner man ta många fler per flygning. I mynt räknat är varje fynd alltid värt mer ju högre upp det ligger. För den som flyger bra ger de ungefär en fjärdedel av höjdens pengar vid 1 km, hälften vid 10 km och lika mycket som höjden nära månen.
- **Tanken** är 45 % större efter första Rebirth (`TANKX`). Den styr speltiden mest: 1,25 gav cirka 7,8 timmar och 1,5 cirka 6,0.
- Stoftet för Fuel cans betalas tillbaka (`S.v` 18, läget före ligger under `snodden-v1-fore-251`). Vägen till första Rebirth är oförändrad.
- Boten når månen på 369 till 411 minuter (snitt 6,5 timmar). Bottarnas sparfiler i fuskmenyn är omkörda: Average player 6 h 40 min och 7 Rebirths, Fast rebirther 8 h och 14 Rebirths.


**Pilar mot fynd** (borttagna i version 254; förut mot dunkarna, `fyndPil()`, ägarens idé): i full fart hann man inte styra mot dunkarna. En liten dunk med pil i skärmkanten visar var den är. Version 249: en enda regel, för ägaren tyckte att de var inkonsekventa (de släcktes när man tappade fart eller svängde bort). Varje dunk får en pil 1,5 sekunder (`PILT`) innan den syns, i alla farter, och den ligger kvar tills dunken syns eller är passerad. Den glider längs kanten. Hinner man inte dit är den blek (`hinner()`). Boten når månen på 335 till 357 minuter (cirka 5,8 timmar) mot 332 till 389 (6,1) i version 248, för den hinner till fler dunkar. Det är strax under ägarens mål på 6 till 10.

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
- **Tydligare landning** (version 198, ägaren: minispelet var tråkigt och det gick inte att se vad man skulle göra, men det skulle vara kvar). Bara bilden är ändrad, inte fysiken eller pengarna. "Land on the pad!" står kvar tills man styr, en ljusstråle visar plattan hela vägen, en prickad linje visar var man slår ner och blir grön när det är rätt (`siktLinje()`), fartmätaren syns hela vägen, "BRAKE!" blinkar när det är dags (`bromsNu()`), och `kvitto()` säger direkt hur det gick. Är den fortfarande tråkig behövs något nytt i själva spelet. Bilder: `tools/bilder/landning.js`.
- **Firandet när man har landat** (version 195, ägarens önskemål: bombastiskt, landningen kändes fattig). `framme()` startar det, `firaStep()` sköter det: dammvåg, chockring, kameran zoomar in (`ZOOM`) och centrerar farkosten, jorden växer fram stor bakom skylten, konfetti, fyrverkeri och en riktig fanfar (`storFanfar()`). En krasch firas inte.
- **Skylten står kvar tills man väljer** (ägarens beslut): knapparna `#arr` kommer efter `KNAPP` sekunder. **Start on the Moon** är en Rebirth direkt med månen som startplats och frågar en gång till, **Keep going on Earth** går till verkstaden som förut. Vid Mars finns bara vägen tillbaka tills världen är byggd (`nyPlanet()`). Tryck på själva skärmen gör ingenting, så tummen från landningen kan inte råka välja.
- Resultatet räknas in redan när man landar (`M.bok`), så att inget går förlorat om man stänger spelet medan skylten är uppe. En krasch räknas in när den är slut, som förut.
- **Tomtens entré** (ägarens idé, `ENTRE`): han dyker upp på olika sätt. Första gången på månen dimper han ner med huvudet före och gör en krater, första gången på Mars kommer han med paraply. Sedan slumpas det bland alla sex (gående, i solstol, på en kossa, som fripassagerare), aldrig samma två gånger i rad. Medan man väljer säger han saker ur `REPLIK.framme`.
- Fuskmenyn har **Fly straight to the Moon / Mars** för att prova framkomsten direkt. `tools/bilder/framme.js` tar bilder av den.
- Med `window.FAST` hoppar bottarna över landningen. Tester som vill landa sätter `window.MOONTEST=1`.
- **Solsystemet bortom månen är avstängt, inte borttaget.** Skalan (`FAR`), kometer, isblock och de stora smällarna (`TIERS`) ligger kvar i koden, och sista versionen med allt är version 146, commit `4936d16f7241c7f44724790cf092063de1490b47` på `main` (hämta med `git show 4936d16:app/index.html`). Taggen `solsystemet` som nämns i koden gick inte att skicka till GitHub från molnmiljön. Milstolpar och köp längre bort filtreras bort (`OFF`), och `load()` betalade tillbaka stoftet (sparfil version 8). More coins flyttades till månen.

**Rymden är en egen sträcka** (version 250). Ägaren: kommer man ut ur atmosfären med noll bränsle är det kört, men har man en sekund kvar räcker det nästan hela vägen till månen, och rymden swishar bara förbi. Tre rattar:
- `RYMDG` (5): extra tyngdkraft från 100 km till skrotfältet före månen, så att motorn måste jobba. `rymdT()` tonar in och ut den.
- `RYMDL` (.6): så stor del av farten som blir höjd där ute, alltså hur lång rymden känns. Den här styr speltiden mest: .7 gav cirka 5,7 timmar till månen, .5 cirka 8,3 och .35 cirka 11,6.
- Second wind är upp till hälften så stark i rymden.
I atmosfären ger varje ring lite bränsle (`ELDF`), mynten ligger på vägen genom ringarna (`eldX()`) och utbrytningen ger mer fart (`.35+1.5*q*q`).
Boten når månen på 393 till 449 minuter (snitt 6,9 timmar). Allt under atmosfären är oförändrat.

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

(Gäller fynden sedan version 251, `canX` heter nu `nåX`.) **Dunkarna ska handla om skicklighet, inte tur** (ägarens krav): varje dunk läggs så långt i sidled som man hinner från förra dunken med sin fart och sina vingar, men sällan rakt fram (`canX()`, `reach()`). Ibland ligger en till på andra sidan (`CANTWO`). Den som styr rätt tar runt 80 till 90 %, den som flyger rakt fram nästan inga. För att man inte ska kunna flyga hur länge som helst ger varje dunk i samma flygning 5 % mindre än den förra (`CANLESS`), och inga nya kommer ovanför det högsta sedan senaste Rebirth (`dunkTak`). Förut kom inga nya med tom tank heller, men den spärren tog ägaren bort i version 219: de fortsätter komma så länge man glider uppåt. Boten kom då till månen 3 till 18 % fortare (fyra körningar), och tiden till första Rebirth var densamma. Ändra inte avståndet mellan dunkarna utan att köra bottarna: glesare gjorde vägen till månen 100 minuter längre.

(Version 251: dunkarna är ersatta av Coin chains.) **Dunkar och ballonger** finns inte från början. De låses upp med stjärnstoft, `mCan` och `mBalloon`: första nivån lägger ut dem i himlen, resten ger fler. Ägarens idé, så att första Rebirth ger något man verkligen märker. Tillsammans med Wider sweet spot är det de tre första sakerna. Rebirth vid 300 m och milstolparna dit ger 57, och bedriften för första Rebirth ger 5 till. Därför kostar de 20 var, så att nästan alla har råd med en av varje. Uppdrag om dem dyker bara upp när de är upplåsta.

**Extraraketen (Booster rocket, id `boost`, hette förut Head start):** man skjuts först iväg med slangbellan. Sedan trycker man på den röda knappen, en gång per flygning och när som helst i luften, och skjuts iväg en gång till (`fire()`). Höjden läggs ovanpå den man redan har, så gummibandet gör alltid nytta. Den syns under farkosten tills den är använd. Skjutsen är 5 % av motorstyrkan per nivå (`BOOST`, `engineU()`, ägarens idé), så den växer när man köper Engine. Motorstyrkan är ungefär hur långt motorn orkar med en lika bra tank, minst 200 u så att raketen aldrig är helt död i början av ett liv. Kortet visar procenten och vad skjutsen blir uppe vid livets bästa höjd.

**Många små steg:** ägaren vill ha många nivåer med små prishopp hellre än få och dyra.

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

- **Version 201, nästa mål på Rebirth-sidan** (ägarens önskemål): under "Your next rebirth unlocks" står alltid en ruta med nästa djup eller höjd som ger något mer (`nextGoal()`). Den säger bara hur långt man ska, inte vad det är. Den syns från första Rebirth, även när inget väntar. På Mars är det `mål` i `marsRebRuta()`. Det är bara text och påverkar inte balansen.
- **Version 202, Rebirth räknas för sig på varje planet** (ägarens önskemål): `rebHere()` visar jordens eller månens antal på startplatsen, på Rebirth-sidan och i firandet, och Mars har sitt eget. En ny planet börjar på 0. Den Rebirth som tar en till en ny planet räknas till den man lämnar. `S.reb` räknar fortfarande alla på jorden och månen och styr upplåsningarna, och summan står i inställningarna.
- **Version 202, utropstecken på Rebirth-knappen i verkstaden** (ägarens önskemål): ett vanligt när man har råd med något på Rebirth-sidan (`rebShop()`), ett större som pulserar när man kan göra en Rebirth. Likadant på Mars.
- Månens räknare (`S.st.mreb`) finns först från version 170. Rebirth som gjordes på månen före det räknas till jorden i äldre sparfiler, det går inte att se i efterhand.
- **Version 203:** rutan med nästa mål säger "The next upgrade unlocks at 17.0 km". Den gamla texten ("Dig down to ... also unlocks something extra") kändes som ett krav att pressa sig ner (ägarens önskemål).
- **Version 207, slangbellan går sönder** (ägarens idé, ersätter den automatiska reklamen mellan rundorna; gäller alla planeter): efter en runda smäller bandet av, och tomten snickrar på den i 5 minuter (`LAGT`, ägarens siffra). Trycker man på honom eller på "Help him" ser man en reklam och den är hel direkt. Verkstaden och tomtens hem går att använda under tiden, och tiden går även när spelet är stängt (`S.trasig` = klockslag).
- **Version 238, slangbellan slits och snärtar av** (ägarens idé, ersätter att den bara är trasig efter en runda; lagningen från 207 är kvar): den är säker i `slGap()`, 20 minuter i början och ner till 10 vid månen. Sedan finns en risk varje gång man drar (`slRisk()`): 2 % i början av spelet och 6 % vid månen, och den växer med 1 till 3 procentenheter i minuten, högst 50 %. Mindre risk i början, så att nya spelare inte jagas bort (ägaren). Bandet ser risigare ut efter hand (`slSlit()`, `fransar()`). Ingen mätare, och det går inte att laga i förväg (ägaren): tomten kommer förbi och klagar varannan runda (`slVarna()`). Går den av trillar farkosten i gräset och rundan räknas inte. Mars har ingen trasig slangbella, precis som förut.
- **Version 238, tomten och kratern:** efter en krasch ritas han framför explosionen och kratern (`tomtFram()`), och han stannar vid kanten i stället för att gå på luft (`tomtKant()`).
- **Fåglarnas ljud** (version 240): ett kort, hest "kra" som en kråka (`kra()`) med ett fjäderpuff, och fåglar i rad tonar ner varandra. Ägaren valde det bland fyra ljud i en ljudfil. Bortvalt: det raspiga skriket (jobbigt) och kvacket i version 238 (lät som en ballong). Nya ljud: skicka gärna några förslag som ljudfil och låt ägaren välja. Månens kossor råmar som förut (`råm()`).
  - **Hur ofta** (`slGap()`): var 20:e minut tills man har nått 10 km på jorden (`SLHÖGT`), sedan jämnt tätare till var 10:e minut när man har nått månen. I början ska det hända sällan, så att man hinner fastna (ägarens beslut). Tiden är `S.played`, så verkstaden räknas men inte när telefonen ligger orörd. Aldrig mitt i en runda och aldrig före sjätte rundan.
  - Med **Remove ads** går den aldrig sönder. En reklam man valt själv ("Double it", "Restart this life") ger minst 5 minuter till nästa gång.
  - På månen är det grävbandet som går av, den lilla slangbellan uppåt fungerar.
  - Utvecklarläget har "Break the slingshot" för att prova direkt.
  - **Version 208:** hammaren låter `klonk()` (duns, knäck och metall) i stället för ett pip (ägarens önskemål). Det tredje slaget är tyngst.
- **Skrotfältet före månen** (version 214, ägarens idé, jordens motsvarighet till bossen vid månens kärna). Ligger mellan `SK0` (strax under 130 000 km) och `SK1` (strax före månen) och blir tätare och tätare.
  - **Utan Junk plow** sjunker högsta farten ju längre in man kommer (`skTak`), så att man kommer en bit in men aldrig fram. Extraraketen och slangbellan tar slut en bit in, så fältet går inte att hoppa över.
  - **Junk plow** (`plog`, 100 stjärnstoft, en nivå) blir klar vid 130 000 km (`SKREB`) och öppnas vid nästa Rebirth. Den sitter på nosen och knuffar undan skrotet (`knuff`). Farten och bränslet är som vanligt med plogen.
  - **Rebirth i takt med fältet** (ägarens beslut): man ska få känna på fältet en gång, och då ska en Rebirth vara redo. `rebNeed()` stannar därför vid `SKREB` om nästa krav annars hade legat längre bort. Lägre krav är orörda, och vägen till första Rebirth också.
  - Den som redan har varit så högt före sin senaste Rebirth kan köpa plogen direkt.
  - **Bossmusik** och rött sken genom hela fältet (`skBo`, samma `bossTick` som på månen) och en vall av hela vrak på slutet (`skMur`). Ingen boss med livmätare.
  - Meteorregnet slutar nu där fältet börjar, och skylten "Almost at the Moon!" är ersatt av "The junkyard!".
  - Botten, en körning per nivå före och efter: skicklighet 0,9 nådde 262 000 km efter 921 minuter (förut 931), 0,5 efter 1 229 (förut 1 013). Slumpen är stor och tätheten höjdes efter mätningen. Priset är ett första försök.
  - **Version 215:** jordens bottar i fuskmenyn (`BOTS`) är omkörda med skrotfältet. Botten gör Rebirth så fort plogen väntar och köper den först. Average player når månen efter 5 Rebirths och 6 h 10 min, Fast rebirther efter 13 och 10 h 21 min. Båda fastnar i fältet en gång (151 000 och 142 000 km) och når månen i nästa liv. Före fältet: 4 Rebirths och 5 h 16 min, 13 och 10 h 21 min.
- **Snabbare vändning** (version 218, ägarens önskemål, ingen knapp): med tom tank går tiden mjukt fortare runt toppen (`vändTid()`, upp till 3,5 gånger när farten är noll, vanlig tid från 16 u/s). Banan och höjden är desamma, bara väntan blir kortare: ungefär 7 i stället för 10 sekunder från tom tank till riktigt fall med hög aerodynamik. Gäller inte när en extraraket eller Second wind är kvar. Bara på jorden, och bottarna påverkas inte.
- **Version 219:** bränsledunkar kommer även med tom tank (ägarens beslut), se **Dunkarna ska handla om skicklighet** ovan. Jordens bottar är omkörda: Average player 5 h 59 min (förut 6 h 10 min), Fast rebirther 9 h 19 min (förut 10 h 21 min).
- **Version 220, mjukare in i skrotfältet** (ägarens önskemål, det var "som att köra in i en vägg"): man ska plöja sig in genom skrotet och bromsas efter hand. Utan plog knuffas varje bit undan och tar 6 till 14 % av farten (`buff`) i stället för 70 %, och kostar inget bränsle. Taket `skTak` sjunker mjukt, och farten man kommer in med ebbar ut (`run.skX`). Uppmätt med motor 14: från 42 till 5 u/s på ungefär fem sekunder, förut från 26 till 6 på en halv. Man kommer längre in (som mest cirka 250 000 km) men aldrig fram. Skylten kommer först när det har blivit trögt. Med plogen är allt som förut.
- **Version 221, längre in innan det blir tungt** (ägarens önskemål): utan plogen plöjer man på i nästan full fart till ungefär 170 000 km, sedan bromsas man, och från drygt 200 000 km kryper man. Med full tank kommer man som mest till cirka 290 000 km, aldrig fram. Siffrorna för 220 ovan gäller inte längre, men knuffarna är desamma.
- **Version 222, riktig känsla av skrot** (ägarens önskemål: mer skrot, tyngre och tyngre, andra ljud än klonk). Siffrorna om inbromsningen i 220 och 221 gäller inte längre.
  - **Inbromsningen** tar längre tid: taket `skTak` sjunker jämnt med höjden, vilket ger från 42 till 15 u/s på 4 sekunder och till 6 på 10 (motor 14). Djupt inne går det i ryck, det tar stopp och lossnar. Det tar slut vid ungefär 290 000 km.
  - **Mer skrot:** bakgrunden fylls tätare och tätare (`skBak`, färdigritade små bilder så att det går fort), och utan plog växer en hög av skrot framför nosen (`skHög`). Båda är bara utseende.
  - **Ljud** (`skLjud`): skrap, gnissel, knak, skrammel, ihålig plåt, rassel och muttrar, aldrig samma två gånger i rad. Med plogen också.
- **Version 223:** satelliter och allt annat skrot i rymden (`CRASH.sat`) klonkar inte längre som en klocka (ägarens önskemål). De bucklas, skrapar och knakar i tre varianter, och när man krossar dem går solpanelerna sönder.
- **Version 224, skrotfältet är en massiv vägg** (ägarens önskemål: "som en vägg som man plöjer sig igenom", inte enstaka saker som flyger runt).
  - `skMassa` ritar en vall av packat skrot över hela skärmen och stansar ut en tunnel där man har flugit (`run.tr`), med uppknuffade bitar längs kanterna. Med plogen är tunneln bredare. Lösa bitar finns bara i kanten av fältet (`skBak`), och inne i vallen sitter mynt och enstaka stora vrak (`skSpawn`).
  - Bitar sprutar åt sidorna medan man plöjer, och det mullrar dovt. Högen framför nosen och den långa inbromsningen från 222 är kvar.
  - **Mjukare ljud i rymden:** alla krockljud ovanför 100 km går genom ett filter som tar bort det vassa (`utgång`).
- **Version 225, planare priser från nivå 15** (`plan15`, ägarens beslut): Engine och Fuel tank ökar med en miljon per nivå och Rubber band med en halv, i stället för att nästan dubblas (nivå 25 till 26 på Engine kostade över en miljard). Så mycket behövs inte för månen, det är för dem som vill nöta. Priserna till och med nivå 15 är orörda. Botten når månen med motor och tank på 12 till 14, så resan dit påverkas inte av motorn och tanken.
