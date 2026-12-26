# Nytt spel: allt kretsar kring slangbellan

Den här filen är starten på ett **nytt spel från noll**. Skicka med den i ett nytt projekt tillsammans med bilden `nytt-spel-stil.png`. Den bygger på lärdomarna från *Snap to the Moon*:
- Spela: https://dette-kladdan.github.io/rubber-band-to-the-moon/
- Kod (publik): https://github.com/dette-kladdan/rubber-band-to-the-moon

**Till dig som ska bygga (AI-assistent):** läs hela filen först. Det under "Bestämt" gäller. Det under "Förslag" är bara idéer och ska pratas igenom med ägaren. Börja med prototypen längre ner, inte med hela spelet. Kopiera grafik och stil från det gamla spelet, men **inte** dess spelregler, balans eller uppgraderingar.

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
- **Samma stil** som i förra spelet (se nedan). Texten i spelet är på engelska.
- **Mobilen först**, stående skärm, en tumme.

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

**En** valuta i början (mynt). Ingen Rebirth, inga uppdrag och ingen andra valuta förrän grundspelet är roligt i sig.

## Att bestämma tillsammans, innan mer än prototypen byggs

1. Vad gör man i luften innan man har styrraketer?
2. När låser man upp styrraketerna, och hur styr man dem?
3. Vad är målet, och hur långt ska spelet vara? Gärna mycket mindre än förra.
4. Vad heter spelet?

## Så börjar vi: prototypen

**Steg 1. Bara skottet.** Bakgården, slangbellan, en pappersboll, höjden och rekordet. Inga mynt, ingen butik och inga menyer. Ägaren provar på telefonen.

> Kontrollfråga: är det kul att skjuta tjugo gånger i rad, bara för att slå sitt rekord? Om inte, gör om skottet. Bygg inget mer förrän svaret är ja.

**Steg 2.** En sak att träffa i luften, utan styrning. Samma kontrollfråga.

**Steg 3.** Mynt, tre uppgraderingar till slangbellan och de första styrraketerna.

**Steg 4.** Först nu: fler höjder, milstolpar och saker att låsa upp.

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
| Papper | `#fffdf6` | Ljusa kort och rutor |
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

## Teknik

- HTML, CSS och JavaScript med canvas. Inga bibliotek och inget byggsteg.
- **Dela upp koden i flera filer från början** (skottet, flygningen, grafiken, ljudet, menyerna). Det gamla spelet låg i en enda jättefil och blev svårt att ändra i.
- Fast tidssteg i fysiken (1/60 sekund), så att det blir samma spel på alla telefoner.
- Ett **eget repo** och GitHub Pages, så att varje push går att prova på telefonen direkt.
- Visa versionsnumret i inställningarna, så att det syns att telefonen har fått senaste versionen.
- Ge sparfilen en egen nyckel i `localStorage`. Använd inte `snodden-v1`, den hör till det gamla spelet på samma webbadress.
- Repot är publikt: skriv aldrig in nycklar, lösenord, e-post eller annat privat.

## Så vill ägaren jobba

- Ordentlig svenska, avslappnad ton, gärna lite svordomar. Korta svar.
- Prata igenom idén först, bygg när ägaren säger till. Fråga hellre en gång för mycket.
- Känslan först, balansen sist. **Ägarens tumme avgör, inte bottarna.**
- Små versioner som går att prova på telefonen direkt.
- Säg ärligt vad som inte är provat.
- Skriv ner beslut i repot, så att nästa session vet vad som gäller.

## Första meddelandet i det nya projektet

> Läs filen och titta på bilden. Vi gör ett nytt spel där allt kretsar kring slangbellan. Ställ frågorna under "Att bestämma tillsammans" som behövs för steg 1, och bygg sedan bara steg 1.
