// Skisser på nya Mars från sidan: lådbilen uppför Olympus Mons, samma vy som på jorden (inget är byggt). NODE_PATH=$(npm root -g) node tools/bilder/mars-vulkan.js <mapp>
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>console.log('ERR',e.stack));await p.addInitScript(()=>window.NOINTRO=1);await p.goto('file://'+require('path').join(__dirname,'..','..','app','index.html'));await p.waitForTimeout(900);
const ut=await p.evaluate(()=>{window.FAST=1;S.mute=true;nyTill();const res=[],z=scale;
const him=(a,b)=>{const g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,a);g.addColorStop(1,b);c.fillStyle=g;c.fillRect(0,0,W,H)};
const moln=(l,f)=>{for(const [x,y,s] of l){c.globalAlpha=.5;E(x,y,62*s,14*s,f);E(x-20*s,y-9*s,27*s,14*s,f);E(x+18*s,y-12*s,32*s,17*s,f)}c.globalAlpha=1};
const stj=n=>{for(let i=0;i<n;i++){c.globalAlpha=.3+hash(i)*.7;const s=1+hash(i+5)*2;c.fillStyle='#fff';c.fillRect(hash(i+9)*W,hash(i+31)*H*.8,s,s)}c.globalAlpha=1};
// Bergssidan: linje av punkter, ljus kant överst som marken på jorden, fläckar och skikt under
const berg=(l,[a,b,d],dj=900,seed=0)=>{c.save();c.beginPath();c.moveTo(...l[0]);for(let i=1;i<l.length-1;i++){const [x,y]=l[i],[x2,y2]=l[i+1];c.quadraticCurveTo(x,y,(x+x2)/2,(y+y2)/2)}c.lineTo(...l.at(-1));const kant=new Path2D();c.lineTo(l.at(-1)[0],dj);c.lineTo(l[0][0],dj);c.closePath();c.fillStyle=a;c.fill();c.clip();for(let i=0;i<46;i++){const x=hash(i+seed)*W,y=yv(l,x)+34+hash(i+seed+60)*420;c.save();c.translate(x,y);c.rotate(-.5);E(0,0,10+hash(i)*22,4+hash(i+3)*6,i%4?d:b);c.restore()}
 c.lineWidth=26;c.strokeStyle=b;c.lineJoin='round';c.beginPath();c.moveTo(...l[0]);for(let i=1;i<l.length-1;i++){const [x,y]=l[i],[x2,y2]=l[i+1];c.quadraticCurveTo(x,y,(x+x2)/2,(y+y2)/2)}c.lineTo(...l.at(-1));c.stroke();c.restore()};
const yv=(l,x)=>{for(let i=1;i<l.length;i++)if(x<=l[i][0]){const [a,b]=l[i-1],[e,f]=l[i];return lerp(b,f,(x-a)/(e-a||1))}return l.at(-1)[1]};
const pl=(x,y,a,s,f)=>{c.save();c.translate(x,y);c.rotate(a);c.scale(s,s);f();c.restore()};
const träd=i=>()=>{const f=['#1fc7b0','#ff6fae','#ffb02e'][i%3];L('#7a3f6b',5,[0,2],[1,-30]);for(const [x,y,r] of [[-11,-31,11],[12,-32,10],[1,-41,13]])E(x,y,r,r*.78,f);E(-3,-45,5,3,'#ffffffaa')},
 sten=()=>{Q('#a8483f',[-22,5],[-16,-15],[4,-22],[19,-8],[23,5]);Q('#d96a50',[-16,-15],[4,-22],[3,-7],[-9,-2]);for(const [x,h,f] of [[-7,18,'#5affd6'],[6,25,'#ff7ac8']])Q(f,[x-5,-8],[x,-9-h],[x+5,-8])},
 mynt=(x,y)=>{E(x,y,10,10,'#d18a10');E(x,y,8,8.4,'#ffc933');E(x-2,y-3,2.4,2.6,'#fff1b8')};
const hjul=(x,y,r,k=0)=>{E(x,y,r,r,'#23233f');for(let i=0;i<9;i++){const a=i*.698+k;c.save();c.translate(x+Math.cos(a)*r,y+Math.sin(a)*r);c.rotate(a);B('#23233f',-2,-3.4,5,6.8,1.5);c.restore()}E(x,y,r*.62,r*.62,'#c3ccd8');E(x,y,r*.3,r*.3,'#5d6f9c');for(let i=0;i<3;i++){const a=i*2.09+k;L('#8794a8',2.4,[x,y],[x+Math.cos(a)*r*.55,y+Math.sin(a)*r*.55])}};
const eld=(x,y,s)=>{for(const [f,q] of [['#ff7b2e',1],['#ffc933',.68],['#fff1b8',.36]])Q(f,[x,y-6*s*q],[x,y+6*s*q],[x-30*s*q,y+1])};
// Lådbilen: plankor, brädlapp och pappersbollen med hjälmen
const lådbil=(e=1)=>{if(e)eld(-29,-16,1);B('#8794a8',-33,-21,8,11,2);L('#7a4a2b',5,[-20,-10],[22,-10]);Q('#c08a55',[-28,-26],[14,-24],[36,-14],[36,-8],[-28,-8]);L('#a86f42',1.8,[-27,-17],[35,-13]);Q('#e8473d',[14,-24],[36,-14],[36,-8],[24,-8]);E(4,-26,13,5,'#5a3420');pl(4,-34,0,1,ballArt);L('#8794a8',2,[-24,-25],[-28,-54]);Q('#ffc933',[-28,-55],[-46,-49],[-27.5,-43]);B('#fffdf6',-18,-20,13,10,2);c.fillStyle='#23233f';c.font='400 9px "Lilita One"';c.textAlign='center';c.textBaseline='middle';c.fillText('1',-11.5,-14.6);hjul(-18,-7,9);hjul(23,-7,8,.4)};
// Samma bil, uppgraderad till en riktig rover
const rover=(e=1)=>{if(e){eld(-42,-27,1.5);eld(-42,-18,1.2)}for(const y of [-33,-23])B('#5d6f9c',-46,y,14,10,3);Q('#e9edf5',[-38,-40],[18,-40],[44,-24],[44,-14],[-38,-14]);Q('#ffc933',[-38,-22],[44,-22],[44,-14],[-38,-14]);B('#a9b4c8',-38,-16,82,4,2);Q('#2f69b8',[-36,-44],[-8,-44],[-2,-54],[-42,-54]);for(const x of [-30,-20,-10])L('#8fc0f5',1.5,[x,-44],[x-1,-54]);E(16,-42,18,6,'#4a4a7a');pl(16,-51,0,1.15,ballArt);L('#8794a8',2.4,[-36,-40],[-40,-72]);Q('#5affd6',[-40,-73],[-60,-66],[-39,-60]);E(43,-19,4,4,'#fff1b8');for(const x of [-27,4,34])hjul(x,-9,13,x)};
const damm=(x,y,n,f)=>{for(let i=0;i<n;i++){c.globalAlpha=.75*(1-i/n);E(x-i*8-hash(i)*8,y+i*5-hash(i+4)*14,5+i*1.3,4+i*1.1,i%3?f:'#ffe0b0')}c.globalAlpha=1};
const hud=(h,m,fart,tank,plats)=>{c.textAlign='left';c.textBaseline='middle';c.font='400 31px "Lilita One",sans-serif';c.fillStyle='#23233f88';c.fillText(h,14,32);c.fillStyle='#fff';c.fillText(h,14,29);B('#23233f',W-150,12,92,36,18);E(W-130,30,8.5,8.5,'#ffc933');c.fillStyle='#fff';c.font='400 18px "Lilita One",sans-serif';c.fillText(m,W-114,31);B('#23233f',W-50,12,38,36,18);E(W-31,30,8,8,'#fff');E(W-31,30,3.6,3.6,'#23233f');
 if(fart){const lås=nLåtsas();lås.lv.tank=12;const w=S,om=mode;S=lås;mode='fly';P.fuel=STAT.fuel(12)*tank;P.spd=fart;gear=shift(0,fart);needleAt=dial(gear,fart);kmhNow=kmhTxt(fart);kmhT=time;const r=run.blast;fuelGauge();gauge();S=w;mode=om;}};
const skylt=(y,t,hö)=>{c.setLineDash([3,11]);L('#ffffffaa',2.5,[0,y],[W,y]);c.setLineDash([]);c.font='400 15px "Lilita One",sans-serif';const w=c.measureText(t).width,X=hö?W-w-22:14;B('#23233f',X-9,y-13,w+18,26,13);c.fillStyle='#fff';c.textAlign='left';c.textBaseline='middle';c.fillText(t,X,y+1)};
const bild=f=>{const o=document.createElement('canvas');o.width=390*2;o.height=844*2;c=o.getContext('2d');c.scale(z*2,z*2);f();res.push(o.toDataURL())};
const röd=['#d9583f','#ff8f5e','#b8443f'],lila=['#a8496f','#e07a96','#8a3a62'],natt=['#6a2f68','#b0579a','#4f2250'];
// 1: starten vid foten av berget
bild(()=>{him('#ff8084','#ffd696');E(W*.78,120,34,34,'#fff6d8');moln([[80,190,1],[250,250,.8],[40,310,.7]],'#ffe9dc');
 Q('#f0937c',[W*.12,640],[W*.6,250],[W*.7,214],[W*.98,206],[W+80,230],[W+80,640]);Q('#ffb294',[W*.7,214],[W*.98,206],[W+80,230],[W+80,262],[W*.9,238],[W*.64,262]);c.globalAlpha=.6;for(let i=0;i<4;i++)E(W*.86+i*9,186-i*22,14+i*7,9+i*4,'#fff0e6');c.globalAlpha=1;
 Q('#e0705c',[-9,600],[40,520],[110,512],[160,560],[W+9,470],[W+9,700],[-9,700]);for(const [x,y,r,i] of [[52,560,32,1],[128,566,24,3],[-4,566,24,0]])nKupol(x,y,r,i,1);
 const l=[[-20,626],[130,626],[200,618],[262,560],[320,470],[W+30,370]];berg(l,röd);
 pl(300,500,-.95,.9,träd(1));pl(20,622,0,1,träd(0));
 cam=-(H-622)/PX;camX=0;const x0=W/2+(-3.7)*PX;c.save();c.translate(x0-W/2,0);nSom('ready',()=>sling(false));pl(W/2-24,H+cam*PX-46,-.35,.78,()=>lådbil(0));nSom('ready',()=>sling(true));c.restore();
 at(-7.4,-.2,()=>{E(0,2,17,4,'#23233f33');hjälm=1;gnome(0,0,1);hjälm=0});for(let i=0;i<5;i++)mynt(206+i*27,560-i*i*5-i*18);
 hud('0 m','120');mText('Olympus Mons',W/2,130,34,'#ffc933');mText('Drag down, then let go',W/2,162,17,'#fff')});
// 2: upp längs sluttningen, hopp över en spricka
bild(()=>{him('#f0726e','#ffc489');moln([[60,120,1.1],[290,210,.9],[110,330,.8],[40,470,.7]],'#ffe3cc');Q('#ef8f78',[W*.5,-9],[W+9,-9],[W+9,H],[-30,H]);Q('#e27d68',[W*.72,-9],[W+9,-9],[W+9,H],[40,H]);nKupol(238,250,30,2,1);nKupol(300,150,22,4,1);
 berg([[-20,760],[30,716],[92,640],[140,562],[146,900]],röd,1200,5);berg([[214,980],[214,470],[262,392],[300,300],[332,210],[W+20,90]],röd,1200,30);
 Q('#7d2c3a',[139,H],[141,590],[150,640],[158,H]);Q('#8a3440',[214,480],[206,560],[200,H],[214,H]);
 for(let i=0;i<4;i++)E(154+i*14,744-i%2*8,18,12,i%2?'#ff7b2e':'#ffc933');c.globalAlpha=.3;E(178,744,60,60,'#ff7b2e');c.globalAlpha=1;
 L('#8a4a2a',5,[118,600],[126,566]);Q('#c08a55',[92,634],[146,540],[152,546],[104,644]);pl(300,296,-1.1,.8,sten);pl(56,690,-.85,.9,träd(2));pl(340,190,-1.1,.8,träd(1));
 damm(118,548,9,'#e88a56');pl(172,474,-.85,1.05,()=>lådbil(1));for(let i=0;i<6;i++)mynt(150+i*17,420-i*21+i*i*1.2);pl(262,404,-1,1,()=>0);
 pl(78,300,0,1,()=>NART.fågel({t:1.2,h:.1}));pl(120,250,0,.9,()=>NART.fågel({t:1.5,h:.8}));skylt(196,'Higher than Everest',0);hud('6,840 m','1,240',92,.6)});
// 3: serpentinvägen i den blå solnedgången
bild(()=>{him('#3448ac','#86e2ea');for(const [r,a] of [[120,.2],[74,.35],[34,1]]){c.globalAlpha=a;E(96,250,r,r,'#eafcff')}c.globalAlpha=1;moln([[70,150,.9],[260,90,.7],[60,420,.8]],'#b8f0ff');nÖ(70,560,.8,1,1);
 Q('#8a4a80',[W*.32,H+9],[W*.52,340],[W*.7,-9],[W+9,-9],[W+9,H+9]);
 const hyll=(l,m)=>{c.lineCap='round';for(const [f,w,dy] of [[lila[2],46,24],[lila[0],36,14],[lila[1],13,2]]){c.strokeStyle=f;c.lineWidth=w;c.lineJoin='round';c.beginPath();c.moveTo(l[0][0],l[0][1]+dy);for(const q of l.slice(1))c.lineTo(q[0],q[1]+dy);c.stroke()}};
 hyll([[372,130],[250,176],[166,214]]);hyll([[140,330],[250,288],[366,236]]);hyll([[372,452],[240,404],[118,352]].map(([x,y])=>[x,y+16]));hyll([[96,640],[230,574],[368,498]]);hyll([[380,760],[230,712],[70,664]]);
 pl(176,322,-.36,.7,träd(0));pl(330,560,-.5,.8,sten);pl(336,440,.35,.75,träd(1));pl(300,268,-.4,.8,()=>nKupol(0,0,26,3,1));
 for(let i=0;i<5;i++)mynt(284+i*17,518-i*9);damm(176,596,8,'#e07a96');pl(222,570,-.47,1,()=>lådbil(1));pl(92,474,0,1.05,()=>{c.globalAlpha=.3;Q('#b6ff5c',[-9,6],[9,6],[34,84],[-24,84]);c.globalAlpha=1;ART.ufo({t:1})});skylt(212,'Best',0);hud('14.2 km','18,300',310,.45)});
// 4: nära toppen med uppgraderad bil
bild(()=>{him('#0d0a2a','#7a3a90');stj(90);c.save();c.translate(82,190);c.beginPath();for(let n=0;n<14;n++){const A=n*.4488,q=46*(.9+hash(n+46)*.16);c[n?'lineTo':'moveTo'](Math.cos(A)*q*1.12,Math.sin(A)*q*.92)}c.closePath();c.fillStyle='#a06a7a';c.fill();c.clip();E(-12,-12,44,37,'#c98f92');for(let n=0;n<8;n++)E((hash(n+20)-.5)*84,(hash(n+40)-.5)*70,4+hash(n)*6,3+hash(n)*5,'#7d4c66');c.restore();
 c.globalAlpha=.55;moln([[60,700,1.2],[180,745,1.3],[20,620,.8]],'#c98fe0');c.globalAlpha=1;
 for(let i=0;i<6;i++){c.globalAlpha=.5-i*.07;E(318+i*9,196-i*28,20+i*10,14+i*7,i%2?'#ff9f6a':'#7a4a78')}c.globalAlpha=.35;E(330,226,90,52,'#ff7b2e');c.globalAlpha=1;
 berg([[-20,740],[60,690],[130,600],[190,500],[236,396],[276,292],[300,242],[W+30,236]],natt,1200,12);E(336,240,34,7,'#ff7b2e');E(338,240,24,4,'#ffe694');L('#ff7b2e',6,[318,246],[322,310],[306,360],[318,420]);L('#ffe694',2.4,[318,246],[322,310],[306,360],[318,420]);
 pl(96,650,-.85,.9,sten);pl(250,366,-1.15,.75,sten);damm(120,590,9,'#b0579a');pl(166,540,-1.03,1.05,()=>rover(1));for(let i=0;i<5;i++)mynt(182+i*15,420-i*33);pl(82,400,0,1.1,()=>NART.skytt({t:1}));pl(250,130,.0,.9,()=>ART.ufo({t:2}));skylt(240,'The summit',0);hud('20.9 km','2.4M',1900,.3)});
return res});ut.forEach((u,i)=>require('fs').writeFileSync(require('path').join(process.argv[2]||'.','vulkan'+(i+1)+'.png'),Buffer.from(u.split(',')[1],'base64')));await b.close()})()
