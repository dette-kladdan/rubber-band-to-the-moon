# Nytt spel: allt kretsar kring slangbellan

Den här filen är starten på ett **nytt spel från noll**. Skicka med den i ett nytt projekt tillsammans med bilderna `nytt-spel-stil.png` (stilen) och `nytt-spel-menyer.png` (menyerna). Den bygger på lärdomarna från *Snap to the Moon*:
- Spela: https://dette-kladdan.github.io/rubber-band-to-the-moon/
- Kod (publik): https://github.com/dette-kladdan/rubber-band-to-the-moon

**Till dig som ska bygga (AI-assistent):** läs hela filen först. Det under "Bestämt" gäller. Det under "Förslag" är bara idéer och ska pratas igenom med ägaren. Börja med prototypen längre ner, inte med hela spelet. Ta grafiken, stilen, menyerna och upplägget med Rebirth från det gamla spelet. Själva skottet, flygningen, uppgraderingarna och siffrorna görs nya.

## Idén i en mening

Du börjar med en usel slangbella på en svensk bakgård och skjuter dig lite högre för varje skott, och **det är slangbellan och din skicklighet som tar dig dit**, inte en motor.

## Varför vi börjar om

**Det som var kul i förra spelet**
- Början: man var värdelös och hackade sig upp lite högre varje gång.
- Känslan i slangbellan: dra, sikta, släpp.
- Grafiken, tomten och den svenska bakgården.

**Det som gick fel**
- Slangbellan blev bara en startknapp. Sedan handlade allt om raketens motor och bränsle.
- Det fanns för lite att bli bättre på. Man höll nere tummen och hoppades på det bästa.
- Det blev rörigt: för många saker byggdes på varandra (turbo, efterbrännare, raketsteg, solpaneler, kometer, vindar, tre världar, fyra valutor).
- Bygget styrdes av bottar och balanssiffror i stället för av om det var roligt.

## Bestämt

- **Slangbellan är spelet.** Skottet avgör det mesta av hur långt man kommer.
- **Skicklighet ska märkas.** Ett bra skott med en dålig slangbella ska kunna slå ett slarvigt skott med en bättre.
- **Slangbellan är det man uppgraderar mest.** Varje uppgradering ska synas och kännas.
- **Man skjuter rakt upp**, som i förra spelet. Höjden är det som räknas.
- **I början kan man inte styra alls.** Siktar man snett så åker man snett, så skottet är allt.
- **Styrningen låser man upp:** små styrraketer på sidorna som puttar en i sidled, och fler prylar efter det. Exakt hur de funkar är inte bestämt.
- **I luften finns lite att göra**, men det är kryddan. **Ingen motor som man håller inne.**
- **Trög start.** Första skottet når nästan ingenstans. Man ska alltid känna "ett skott till".
- **Korta rundor:** ner till nästa skott på några sekunder.
- **Samma upplägg (gameplay loop) som förra spelet**, med Rebirth. Se "Loopen" nedan.
- **Menyerna ska se likadana ut** som i förra spelet. Se "Menyerna" nedan.
- **Samma stil** som i förra spelet (se nedan). Texten i spelet är på engelska.
- **Mobilen först**, stående skärm, en tumme.

### Loopen

1. Skjut, flyg, landa. Höjden och mynten man tog ger pengar.
2. Köp uppgraderingar för mynten och kom lite längre nästa gång.
3. När det börjar ta stopp gör man **Rebirth**: man förlorar mynt och uppgraderingar men får **stjärnstoft** efter hur högt man har kommit.
4. Stjärnstoftet köper starkare saker som märks i själva skottet och flygningen. Vid varje Rebirth får man tillbaka allt stoft och kan lägga det på ett nytt sätt.
5. Varje Rebirth låser upp något nytt, till exempel styrraketerna, och nästa varv går snabbare och längre.

Regler som fungerade bra och ska med:
- Rebirth görs vid **fasta höjder**, en i taget, och varje punkt låser upp något som gör en bättre.
- Ett varv tar ungefär 20 till 40 minuter innan det tar stopp. Första Rebirth kommer efter cirka 20 minuter.
- Efter en Rebirth börjar man med **nivå 1 av allt man har låst upp**, gratis.
- Det man inte har nått än visas som **???**. Högsta nivån på en uppgradering är hemlig.
- **Milstolpar** ger stjärnstoft en gång var och hämtas med Claim. **Quests** (varje dag och vecka) ger juveler till tomtens hem. **Achievements** öppnar efter första Rebirth, Quests efter andra.

### Menyerna

Se bilden `nytt-spel-menyer.png`, från vänster: verkstaden, uppgraderingar, Rebirth, milstolpar och quests.

- **Verkstaden** glider upp nerifrån som ett papper med rundade hörn, med spelet synligt ovanför. Överst en stor röd knapp, "To the slingshot". Sedan ett ljusblått kort för Upgrades med bild, och under det två kolumner: Rebirth (rosa), Quests, Milestones och Achievements (ljusblå). Längst ner The gnome's home (lila). Ett rött utropstecken visar att något går att hämta.
- **Undersidorna** fyller hela skärmen: rubriken uppe till vänster, pengarna i ett mörkt piller uppe till höger, en rullande lista med kort, och längst ner en tillbakaknapp till vänster och "To the slingshot" till höger.
- **Uppgraderingskortet:** namn och nivå, en kort rad om vad nästa nivå ger ("Perfect shot: 217 m → 242 m") och priset i en knapp till höger. Grön knapp och ljusblått kort om man har råd, grått om inte. Hela kortet går att trycka på.
- **Överst bland uppgraderingarna** visas det man bygger på, med namn. I det nya spelet är det **slangbellan**, som byter utseende och namn när den blir bättre.
- **Pilen längst ner i listan** visar att det finns mer, och säger till om något längre ner går att köpa ("1 more you can afford").
- Knappar har en tjock mörkare kant undertill och är minst 44 punkter höga. Det man trycker på ofta ligger längst ner, nära tummen.

I det gamla repots `app/index.html`: `shopHTML()`, `card()`, `rideCard()`, `rebHTML()`, `questHTML()`, `achHTML()` och CSS-reglerna högst upp i filen.

## Förslag: hur skottet kan funka

1. **Dra** bakåt var som helst på skärmen. Längden ger kraft, riktningen ger vinkel. Rakt upp ger mest höjd, snett kostar höjd. Men ibland vill man sikta lite snett med flit, för att träffa något på vägen.
2. **Bandet darrar** ju längre man drar. Fullt drag ger mest kraft men är svårast att träffa rätt med.
3. **Släpp i rätt ögonblick.** En kort puls i bandet visar när. Perfekt släpp ger en tydlig smäll, ett ryck i skärmen och klart mer fart.
4. **Perfekta skott i rad** bygger en svit som ger lite mer varje gång. Ett dåligt skott bryter den.

Man ska kunna se efteråt varför skottet blev bra eller dåligt, till exempel "Pull 92 %, angle 88 %, timing perfect".

## Förslag: i luften

Utan styrning är det siktet som avgör vad man träffar. Välj **en** sak till prototypen och lägg till mer först när den är rolig:
- **Studsa:** sikta så att man träffar ballonger och moln som studsar en vidare. Man ser dem innan man skjuter, så varje skott blir ett litet pussel.
- **Ett tryck i rätt läge:** en enda boost per skott, som är starkast precis när man håller på att tappa farten.
- **Smäll av något:** skjut iväg en liten last under sig för en extra knuff.

**Styrraketerna, när man har låst upp dem:** tryck på vänster eller höger halva av skärmen för en kort puff åt det hållet. Man har bara några puffar per skott, så de ska sparas till rätt läge. Uppgraderingar ger fler och starkare puffar. De puttar bara i sidled, aldrig uppåt, så att slangbellan fortfarande gör jobbet.

## Förslag: uppgraderingar

Få, tydliga och sådana som ändrar hur det känns:
- **Bandet:** mer kraft. Från gummisnodd till cykelslang till bungylina.
- **Klykan:** längre drag och mindre darr. Från grenklyka till stål.
- **Lädret (hållaren):** större fönster för perfekt släpp, men aldrig så stort att det blir lätt.
- **Det man skjuter:** pappersboll, kotte, fotboll, trädgårdstomte, flygplan av papper. Var och en flyger på sitt sätt, så att valet spelar roll.

Rebirth, stjärnstoft och resten av loopen ska med, men de **byggs först när skottet är roligt i sig**. Annars vet man inte om det är spelet eller belöningarna som drar.

## Att bestämma tillsammans, innan mer än prototypen byggs

1. Vad gör man i luften innan man har styrraketer?
2. När låser man upp styrraketerna, och hur styr man dem?
3. Vad är målet, och hur långt ska spelet vara? Gärna mycket mindre än förra.
4. Vad heter spelet?

## Så börjar vi: prototypen

**Steg 0. Sätt upp allt.** Följ "Kom igång: steg för steg" tillsammans med ägaren. Allt annat blir smidigt när det här funkar.

**Steg 1. Bara skottet.** Bakgården, slangbellan, en pappersboll, höjden och rekordet. Inga mynt, ingen butik och inga menyer. Ägaren provar på telefonen.

> Kontrollfråga: är det kul att skjuta tjugo gånger i rad, bara för att slå sitt rekord? Om inte, gör om skottet. Bygg inget mer förrän svaret är ja.

**Steg 2.** En sak att träffa i luften, utan styrning. Samma kontrollfråga.

**Steg 3.** Mynt, tre uppgraderingar till slangbellan och de första styrraketerna.

Menyerna får rätt utseende direkt.

**Steg 4.** Rebirth, stjärnstoft och det man låser upp. Ägaren spelar från noll till första Rebirth och säger om det känns bra.

**Steg 5.** Fler höjder, milstolpar, achievements, quests och tomtens hem.

**Regel hela vägen:** en ny sak läggs bara till om den gör skottet eller flygningen roligare. Gör den inte det tas den bort igen.

## Stilen

Platt, glad vektorgrafik. Allt ritas i kod på en canvas, inga bildfiler. Mjuka runda former, lager på lager med parallax, mörkblå konturfärg i stället för svart, och humor i detaljerna.

**Typsnitt** (Google Fonts): Lilita One till rubriker, siffror och knappar, Nunito 700 och 800 till löptext.

| Färg | Kod | Används till |
|---|---|---|
| Mörkblå | `#23233f` | Text, konturer, mörka paneler. Aldrig ren svart |
| Solgul | `#ffc933` | Knappar, mynt, det viktigaste |
| Knappens kant | `#d18a10` | Tjock kant under gula knappar (`box-shadow: 0 4px 0`) |
| Röd | `#c9352c` | Tomteluvan, varningar |
| Papper | `#fffdf6` | Bakgrunden i menyerna |
| Rosa | `#e0459b` | Rebirth och stjärnstoft |
| Himmel | `rgb(74,184,214)` till `rgb(255,226,170)` | Uppe till nere vid marken |
| Berg | `#b5dbe3`, `#93c3d1` | Bortre och närmare, med snö på topparna |
| Kullar | `#8fcfc0`, `#5fb287` | Bortre och närmare |
| Granskog | `#6fb8a0`, `#43916f` | Bortre och närmare |
| Ballonger | `#e8473d`, `#ffc933`, `#3f7fd9`, `#f08bb0` | |

**Bakgården:** slangbella av en grenklyka, vitt staket, flaggstång med svensk flagga, en tomte i ett litet vindskydd med brasa, granar, kullar och snötäckta berg. En skata flyger förbi.

**Milstolpar** är streckade vita linjer med ett mörkt piller och en rund bild (korg, giraff, flaggstång, trädtopp). De är lätta att förstå och roliga att passera.

**Känsla (juice):** skärmen skakar lite, bandet dallrar, puffar och gnistor, texter som hoppar fram ("BULLSEYE!"), korta ljud från WebAudio och vibration. Respektera `prefers-reduced-motion`.

**Rithjälp från det gamla spelet** (`c` är canvasens 2d-kontext):

```js
// Ellips, månghörning och linje. Nästan all grafik är byggd av de här tre
function E(x,y,rx,ry=rx,f){if(f)c.fillStyle=f;c.beginPath();c.ellipse(x,y,rx,ry,0,0,7);c.fill()}
function Q(f,...p){c.fillStyle=f;c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fill()}
function L(col,w,...p){c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()}

// Exempel: skatan. f är vingslaget
const f=Math.sin(t*11)*11;
Q('#23233f',[-10,0],[-28,-3],[-26,4]);E(0,0,13,8,'#23233f');E(3,3,8,5,'#fff');E(12,-4,6.5,6.5,'#23233f');
Q('#ffc933',[17,-6],[25,-3],[17,-1]);E(14,-5,1.7,1.7,'#fff');Q('#3f5f9f',[-7,-2],[-3,-7-f],[7,-2]);
```

**Att hämta ur `app/index.html` i det gamla repot** (sök på namnen): `sling()` slangbellan, `gnome()` tomten, `cloud()`, `peaks()`, `hills()`, `forest()` landskapet, `ART` alla djur och prylar, `beep()`, `to()`, `sus()` ljuden, `puff()` partiklarna. Städa dem på vägen, den gamla koden är väldigt tät.

## Så byggs och uppdateras spelet (Bestämt: exakt som i förra spelet)

Ägaren säger vad hen vill ha, ofta från telefonen. Assistenten bygger, testar och lägger ut. Ägaren trycker på en knapp i spelet och har den nya versionen. Inget annat ska behövas.

**Vad ägaren ser**
1. Assistenten skriver "version 12 är ute" och berättar kort vad som är nytt.
2. Ägaren stänger och öppnar spelet, eller öppnar **inställningarna** (kugghjulet). Där står versionsnumret och när den byggdes, till exempel "Version 12, 27 Dec 2026, 14:05".
3. Spelet letar själv efter en nyare version när inställningarna öppnas ("Checking for updates…"). Finns en visas en grön knapp, **"Update to version 13"**. Ett tryck sparar spelet och laddar om. Annars står det "You have the latest version", eller "Could not check for updates" utan nät.
4. Spelet ligger på hemskärmen som en egen app och startar även utan nät. Framstegen ligger kvar efter en uppdatering.

**Vad assistenten gör varje gång**
1. Hämta senaste: `git pull`.
2. Ändra och testa: `bash tools/test.sh`. Läs resultatet innan något läggs ut.
3. Höj versionen en gång: `node tools/version.js`.
4. Skriv in beslut i `docs/`.
5. Commit **direkt på `main`**, ingen pull request (ägarens val). Kräver sessionen en egen gren: commit där och flytta sedan fram `main` till samma commit.
6. `bash tools/live.sh`: skickar upp `main` och väntar tills sidan på nätet är identisk med filerna. Fallerar GitHubs utläggning startas den om.
7. Först när det är ute: berätta versionsnumret, vad som är nytt och vad som inte är provat.

**Filerna som gör jobbet.** Hämta dem ur det gamla repot och anpassa namn och adresser:

| Fil | Gör |
|---|---|
| `.github/workflows/pages.yml` | Lägger ut mappen `app/` på GitHub Pages vid varje push till `main`. Kan även startas för hand. |
| `tools/version.js` | Höjer `VERSION` med ett och skriver in tiden (`BUILT`, svensk tid) i `app/index.html`. |
| `tools/live.sh` | Skickar upp och väntar tills rätt version är ute. Byt repots namn och adressen i filen. |
| `tools/test.sh` | Kör syntaxkoll, röktest och apptest samtidigt och skriver bara ut fel. |
| `tools/app-test.js` | Kollar att appen går att installera, startar utan nät och behåller sparfilen. |
| `app/sw.js` | Hämtar alltid från nätet först och tar den sparade kopian om nätet är borta eller segt (3 sekunder). Frågor med `?fresh` går aldrig via cachen. |
| `app/manifest.webmanifest`, `app/icons/`, `tools/make-icons.js` | Gör spelet till en app på hemskärmen, stående och i helskärm. |
| `checkVersion()` och `settings()` i `app/index.html` | Versionskollen: hämtar `./?fresh` utan cache, läser `const VERSION=` och visar knappen om numret är högre. Knappen kör `save();location.reload()`. |

**Se upp: båda spelen ligger på samma webbadress** (`dette-kladdan.github.io`), och webbläsaren delar lagring mellan dem.
- Sparfilen måste ha en egen nyckel. Använd aldrig något som börjar på `snodden`.
- Cachen i `sw.js` måste ha ett eget namn som **inte börjar på `moon-`**, för det gamla spelet städar bort sådana. Det nya spelet får bara städa bort sina egna.

**Se upp: flera filer.** Det gamla spelet är en enda fil, det nya ska delas upp. Då får telefonen aldrig blanda gamla och nya filer. Låt `version.js` sätta `?v=nummer` på alla skript i `index.html`, lägg alla filer i listan i `sw.js`, och låt `live.sh` jämföra alla filer i `app/`. Apptestet ska kolla att en uppdatering byter ut allt.

**Fuskmenyn** ska också med, den gör det lätt att prova: tre snabba tryck högst upp till vänster när inställningarna är öppna. Sparplatser, mynt, hoppa till en höjd, snabbare tid och nollställning. Tas bort före släpp.

## Kom igång: steg för steg (ägaren vill bli guidad)

**Till assistenten:** börja med det här, före allt annat. Guida ägaren **ett steg i taget**: säg exakt vad hen ska trycka på, vänta på svar, kolla själv att det funkade och gå sedan vidare. Ägaren sitter ofta på telefonen och är inte programmerare. Gör allt du kan göra själv och be bara om det som kräver ägarens konto eller telefon. Ser en sida annorlunda ut än här, be om en skärmbild i stället för att gissa. Hoppa över det som redan är klart.

**Del 1. Innan sessionen (ägaren)**
1. Öppna https://github.com/new i webbläsaren. GitHubs app räcker inte till allt.
2. Skriv ett namn på repot, till exempel `slingshot-game`. Namnet hamnar i spelets adress och är krångligt att byta sedan.
3. Välj **Public** och kryssa i **Add a README file**, så att repot inte är tomt. Tryck **Create repository**.
4. Ge Claude tillgång till repot: https://github.com/apps/claude/installations/select_target. Välj kontot och lägg till det nya repot, om Claude inte redan har alla.
5. Starta en ny session på claude.ai/code eller i Claude-appen. Välj det nya repot, och **samma miljö (environment) som det gamla spelet använder**, så att sessionen kommer åt `dette-kladdan.github.io`.
6. Bifoga de tre filerna och klistra in startmeddelandet längst ner här.

**Del 2. Utläggningen**
1. *Assistenten:* kolla att du kan läsa och skriva i repot. Fråga om det är okej att committa direkt på `main`, som i förra spelet.
2. *Ägaren:* öppna repot i webbläsaren, **Settings, Pages**, och välj **GitHub Actions** under **Source**. Det finns ingen spara-knapp.
3. *Assistenten:* lägg in filerna i tabellen ovan, en `CLAUDE.md` med reglerna härifrån, den här filen och bilderna i `docs/`, och ett enkelt spel där man bara ser bakgården, kugghjulet och inställningarna. Lägg ut version 1 och vänta tills `live.sh` säger att den är ute.
4. *Assistenten:* skicka adressen, `https://dette-kladdan.github.io/<repots namn>/`.

**Del 3. Telefonen (ägaren)**
1. Öppna adressen. På iPhone i **Safari**, på Android i **Chrome**.
2. Lägg den på hemskärmen. iPhone: **Dela, Lägg till på hemskärmen**. Android: menyn med tre prickar, **Lägg till på startskärmen** eller **Installera app**.
3. Öppna spelet från hemskärmen, tryck på kugghjulet och kolla att det står **Version 1**.

**Del 4. Prova att uppdateringen funkar**
1. *Assistenten:* ändra något som syns, till exempel en ballong på himlen, och lägg ut version 2.
2. *Ägaren:* öppna inställningarna. Den gröna knappen **"Update to version 2"** ska komma. Tryck på den och kolla att ballongen syns och att det står **Version 2**.
3. *Assistenten:* fråga om allt stämde. Fungerar det inte, laga det innan något annat byggs.

**Klart när** ägaren har sett version 2 på telefonen via knappen. Berätta då att allt är uppsatt och fortsätt med steg 1 i prototypen, skottet.

**Vanliga problem**
- *Sidan säger 404:* Source under Pages är inte satt till GitHub Actions, eller så är utläggningen inte klar. Rätta och kör om den under **Actions** i repot.
- *Repot är privat:* utläggningen hoppas över. Gör repot publikt.
- *Assistenten kan inte skicka upp:* Claude saknar tillgång till repot, gör om steg 4 i del 1.
- *`live.sh` når inte sidan:* miljön släpper inte fram `dette-kladdan.github.io`. Byt till det gamla spelets miljö eller lägg till adressen.
- *Den gamla versionen ligger kvar:* stäng spelet helt och öppna det igen.

## Teknik

- HTML, CSS och JavaScript med canvas. Inga bibliotek och inget byggsteg.
- **Dela upp koden i flera filer från början** (skottet, flygningen, grafiken, ljudet, menyerna). Det gamla spelet låg i en enda jättefil och blev svårt att ändra i.
- Fast tidssteg i fysiken (1/60 sekund), så att det blir samma spel på alla telefoner.
- Ha ett versionsnummer i sparfilen från början, så att gamla sparfiler kan räknas om när något ändras.
- Repot är publikt: skriv aldrig in nycklar, lösenord, e-post eller annat privat.

## Så vill ägaren jobba

- Ordentlig svenska, avslappnad ton, gärna lite svordomar. Korta svar.
- Prata igenom idén först, bygg när ägaren säger till. Fråga hellre en gång för mycket.
- Känslan först, balansen sist. **Ägarens tumme avgör, inte bottarna.**
- Små versioner som går att prova på telefonen direkt.
- Säg ärligt vad som inte är provat.
- Skriv ner beslut i repot, så att nästa session vet vad som gäller.

## Första meddelandet i det nya projektet

> Läs hela filen och titta på bilderna. Vi gör ett nytt spel där allt kretsar kring slangbellan. Repot är skapat, så börja med del 2 i "Kom igång" och guida mig ett steg i taget, så att allt funkar likadant som i det gamla spelet. När jag har fått version 2 via uppdateringsknappen ställer du frågorna som behövs för skottet, och sedan bygger du bara steg 1.
