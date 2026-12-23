const fs=require('fs'),{chromium}=require('playwright');
let t=fs.readFileSync('/home/user/rubber-band-to-the-moon/app/index.html','utf8');
const i=t.indexOf(" at(-6.6,0,()=>{ // stugan"),j=t.indexOf(" at(6.8,0,()=>{L('#fff',5",i);if(i<0||j<0)throw 1;
t=t.slice(0,i)+t.slice(j);
{const a="under();if(S.pk.gnome)drawGnome()";if(!t.includes(a))throw 2;t=t.replace(a,"at(-6.6,-.35,()=>HUS());"+a);const f="if(i>-3&&i<3||";if(!t.includes(f))throw 3;t=t.replace(f,"if(i>-8&&i<3||")}
t=t.replace("function yard(){",`
function sitt(x,y,s=1){c.save();c.translate(x,y);c.scale(s,s);gnome(0,0,.4);for(const d of [-1,1]){L('#3f6fa8',6,[d*5,-4],[d*11,-1]);E(d*14,-2,4.5,5.5,'#23233f')}c.restore()}
function stå(x,y,l=0){c.save();c.translate(x,y);gnome(0,0,l);c.restore()}
function lykta(x,y){L('#4a4658',2,[x,y-8],[x,y-13]);B('#4a4658',x-5,y-8,10,2.5,1);B('#ffe08a',x-4,y-5.5,8,9,1);B('#4a4658',x-5,y+3,10,2.5,1);c.globalAlpha=.22;E(x,y,16,16,'#ffe08a');c.globalAlpha=1}
function fönster(x,y,w,h,k={}){B(k.karm||'#fff',x-4,y-4,w+8,h+8,2);B('#ffe08a',x,y,w,h);if(k.gard){Q(k.gard,[x,y],[x+w*.45,y],[x,y+h*.8]);Q(k.gard,[x+w,y],[x+w*.55,y],[x+w,y+h*.8])}L(k.karm||'#fff',2.6,[x+w/2,y],[x+w/2,y+h]);L(k.karm||'#fff',2.6,[x,y+h/2],[x+w,y+h/2]);if(k.bräda){B(k.bräda,x-7,y+h+3,w+14,5,1.5)}if(k.blom){B('#8b5a35',x-5,y+h+4,w+10,8,2);for(let i=0;i<5;i++){E(x+i*w/4,y+h+2,4,4,'#4b9643');E(x+i*w/4,y+h-1,3,3,k.blom[i%k.blom.length])}}}
function rök(x,y){for(let i=0;i<4;i++){c.globalAlpha=.75-i*.15;E(x+i*7+Math.sin(i)*3,y-8-i*13,6+i*3,5+i*2.6,'#fff')}c.globalAlpha=1}
function stuga(k={}){const v=k.vägg||['#c9352c','#a92a23'],r=k.tak||['#5d586e','#4a4658'],kn=k.karm||'#fff';
 if(k.rök)rök(27,-128);B(k.skor||'#8b4a3c',18,-128,16,28);
 B(v[1],-58,-66,116,68);B(v[0],-58,-66,80,68);for(let i=-52;i<58;i+=10)L('#0000001c',1.5,[i,-64],[i,0]);
 Q(v[0],[-58,-65],[-18,-104],[22,-65]);Q(v[1],[-18,-108],[34,-60],[18,-60]);Q(r[1],[-67,-62],[-18,-112],[-11,-112],[-55,-62]);Q(r[0],[-18,-112],[40,-112],[68,-62],[24,-62]);
 for(const x of [-60,20,54])B(kn,x,-66,5,68);
 if(k.prick)for(const [x,y] of [[0,-100],[18,-86],[36,-102],[44,-78],[26,-70]])E(x,y,4.5,3.4,'#fff');
 fönster(-48,-46,20,22,{karm:kn,gard:k.gard,bräda:k.bräda,blom:k.blom});fönster(32,-46,16,22,{karm:kn,gard:k.gard,bräda:k.bräda,blom:k.blom});
 B(kn,-18,-48,26,50,2);B(k.dörr||'#2f6f73',-14,-44,18,46);if(k.hjärta){E(-7.5,-33,3,3,'#fff');E(-2.5,-33,3,3,'#fff');Q('#fff',[-10.3,-32],[.3,-32],[-5,-26])}E(1,-22,1.8,1.8,'#ffc933');
 if(k.ljus){const p=[[-60,-60],[-39,-52],[-18,-60],[3,-52],[22,-60],[40,-52],[58,-60]];L('#23233f',1.2,...p);p.forEach(([x,y],i)=>{c.globalAlpha=.3;E(x,y+3,8,8,k.ljus[i%k.ljus.length]);c.globalAlpha=1;E(x,y+3,3.4,4.2,k.ljus[i%k.ljus.length])})}
 if(k.låda){L('#6b4630',4,[70,2],[70,-22]);B(k.låda,62,-34,17,13,[6,6,1,1]);L('#fff',2,[79,-34],[79,-42]);Q('#ffc933',[79,-42],[86,-39],[79,-36])}}
const HUSEN=[
 ()=>{L('#8b5e3a',5,[-30,2],[10,-66]);L('#6b4630',5,[34,2],[-8,-68]);Q('#5b3d28',[-24,0],[2,-54],[28,0]);Q('#3a2719',[-14,2],[2,-40],[18,2]);
  for(const [a,b,f] of [[-40,-4,'#8b5e3a'],[-34,0,'#a0714a'],[-27,3,'#7a4f30'],[-20,5,'#9a6a42']])L(f,5,[a,3],[b,-60]);for(const [a,b,f] of [[42,8,'#7a4f30'],[36,5,'#a0714a'],[29,2,'#8b5e3a'],[23,0,'#6b4630']])L(f,5,[a,3],[b,-60]);
  L('#d9c08a',4,[-7,-53],[11,-55]);L('#d9c08a',4,[-6,-48],[10,-50]);for(const [x,y] of [[-31,-14],[33,-20],[-14,-42]])E(x,y,5,3,'#5aa84f');sitt(2,2,.92);
  for(const x of [48,56,64])E(x,2,5,3.6,'#8d8a99');L('#6b4630',4,[49,0],[64,-7]);L('#8b5e3a',4,[63,0],[49,-7]);Q('#ff9a2e',[50,-5],[53,-19],[57,-12],[61,-23],[64,-5]);Q('#ffe08a',[54,-5],[57,-13],[60,-5])},
 ()=>{L('#8b5e3a',4,[0,0],[0,-88]);Q('#e0b04a',[-60,2],[0,-82],[60,2]);Q('#f3cd6e',[-60,2],[0,-82],[-6,2]);Q('#c9943a',[60,2],[0,-82],[42,2]);Q('#4a3524',[-19,2],[0,-58],[19,2]);Q('#ffe9b0',[-19,2],[0,-58],[-27,-4]);Q('#ffe9b0',[19,2],[0,-58],[27,-4]);
  L('#fffdf6',1.6,[0,-82],[-76,3]);L('#fffdf6',1.6,[0,-82],[76,3]);for(const x of [-76,76])L('#6b4630',4,[x,4],[x*.97,-5]);Q('#d8392f',[0,-88],[17,-83],[0,-77]);B('#6fa8d6',-46,-30,15,14,2);L('#fff',1.4,[-46,-30],[-31,-16]);L('#fff',1.4,[-31,-30],[-46,-16]);sitt(0,3,.88);lykta(46,-3)},
 ()=>{B('#8b5e3a',-44,-50,88,52);for(let i=0;i<6;i++){B(i%2?'#a0714a':'#94653f',-44,-50+i*8.8,88,8,1)}L('#5b3d28',1.6,[-30,-40],[-30,-34]);Q('#4b7d3a',[-58,-46],[-6,-86],[2,-86],[58,-46],[50,-40],[-50,-40]);for(let i=0;i<9;i++)E(-50+i*12.5,-44,8,6,i%2?'#5aa84f':'#66b859');for(const [x,y] of [[-24,-62],[8,-74],[26,-58],[-4,-56]])E(x,y,9,6,'#5aa84f');for(const [x,y,f] of [[-18,-66,'#fff'],[14,-66,'#ffc933'],[34,-52,'#fff']])E(x,y,2.6,2.6,f);
  B('#7d7a8a',22,-94,13,26,2);rök(28,-94);B('#5b3d28',-11,-34,22,36,[11,11,0,0]);B('#7a4f30',-8,-31,16,33,[8,8,0,0]);E(4,-14,1.8,1.8,'#ffc933');E(-29,-22,9,9,'#5b3d28');E(-29,-22,6.5,6.5,'#ffe08a');L('#5b3d28',2,[-29,-29],[-29,-15]);L('#5b3d28',2,[-36,-22],[-22,-22]);lykta(28,-22);stå(62,4,-.4)},
 ()=>{stuga({rök:1});stå(80,4,-.4)},
 ()=>{const w=['#c9352c','#a92a23'];rök(38,-176);B('#8b4a3c',28,-178,18,34);B(w[1],-70,-122,140,124);B(w[0],-70,-122,98,124);for(let i=-64;i<70;i+=11)L('#0000001c',1.5,[i,-120],[i,0]);Q(w[0],[-70,-121],[-21,-164],[28,-121]);Q(w[1],[-21,-168],[40,-115],[22,-115]);Q('#4a4658',[-81,-117],[-21,-174],[-13,-174],[-67,-117]);Q('#5d586e',[-21,-174],[50,-174],[82,-117],[29,-117]);
  for(const x of [-72,26,66])B('#fff',x,-122,6,124);B('#fff',-72,-64,144,5);E(-21,-134,9,9,'#fff');E(-21,-134,6,6,'#ffe08a');for(const x of [-54,-12,42]){fönster(x,-105,x>30?17:22,26,{gard:'#fff',blom:x==-12?null:['#ff7ab8','#ffc933']})}
  fönster(-56,-46,24,26,{gard:'#fff'});fönster(44,-46,17,26,{gard:'#fff'});B('#fff',-14,-50,28,52,2);B('#2f6f73',-10,-46,20,48);E(6,-24,2,2,'#ffc933');
  Q('#5d586e',[-30,-56],[-22,-68],[22,-68],[30,-56]);for(const x of [-26,23])B('#fff',x,-56,4,58);B('#d9d3c4',-32,-3,64,6,1);stå(84,4,-.4)},
 ()=>{const w=['#f7efdc','#e3d6b8'];
  B('#c9352c',-74,-64,58,66);for(let i=-68;i<-18;i+=10)L('#0000001c',1.5,[i,-62],[i,0]);Q('#5d586e',[-84,-60],[-66,-92],[-20,-92],[-14,-60]);fönster(-62,-46,22,24,{gard:'#fff',blom:['#ff7ab8','#ffc933']});
  Q(w[1],[-26,2],[-20,-128],[44,-128],[52,2]);Q(w[0],[-26,2],[-20,-128],[22,-128],[24,2]);
  Q('#d8392f',[-40,-122],[-20,-172],[14,-214],[58,-232],[44,-188],[66,-122]);Q('#b52a22',[28,-122],[34,-182],[58,-232],[44,-188],[66,-122]);E(58,-232,8,8,'#fffdf6');B('#fffdf6',-44,-128,114,13,6);
  E(12,-150,10,10,'#fffdf6');E(12,-150,7,7,'#ffe08a');fönster(0,-104,22,25,{gard:'#ff9ac8',karm:'#8b5a35'});
  B('#8b5a35',-34,-64,96,5,2);for(let i=-31;i<62;i+=10)L('#8b5a35',2.4,[i,-64],[i,-77]);L('#8b5a35',3,[-34,-77],[62,-77]);
  L('#4a4658',3,[48,-66],[54,-84]);L('#4a4658',3,[60,-66],[54,-84]);c.save();c.translate(54,-86);c.rotate(-.7);B('#ffc933',-9,-5,24,9,2);B('#5d6f9c',13,-7,9,13,2);c.restore();
  B('#8b5a35',-1,-50,28,52,[14,14,0,0]);B('#2f6f73',3,-46,20,48,[10,10,0,0]);E(18,-22,2,2,'#ffc933');E(13,-34,4,4,'#ffe08a');
  const p=[[-74,-58],[-50,-50],[-26,-58]];p.forEach(([x,y],i)=>E(x,y+3,3.4,4,['#ffc933','#ff7ab8','#8fe8ff'][i]));stå(86,4,-.4)}];
const DEKO=[
 {},
 {vägg:['#ffd23f','#e0ae22'],tak:['#3f6fa8','#2f558a'],dörr:'#c9352c',gard:'#fff',blom:['#ff7ab8','#fff'],rök:1,låda:'#c9352c'},
 {vägg:['#8fd0e8','#6fb4d0'],tak:['#e88a4a','#c96f35'],karm:'#fffdf6',dörr:'#ff7ab8',gard:'#ffc933',bräda:'#ff7ab8',hjärta:1,låda:'#ffc933',rök:1},
 {vägg:['#b58ae8','#9468cc'],tak:['#d8392f','#b52a22'],prick:1,dörr:'#25a08f',gard:'#8fe8ff',bräda:'#ffc933',hjärta:1,ljus:['#ffc933','#ff7ab8','#8fe8ff','#9be86f'],rök:1,skor:'#4a4658',låda:'#25a08f'}];
let HUS=()=>{};
function yard(){`);
fs.writeFileSync(process.env.S+'/hus/index.html',t);
(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:700,height:900},deviceScaleFactor:2});p.on('pageerror',e=>console.log('ERR',e.stack));await p.addInitScript(()=>{window.NOINTRO=1});await p.goto('file://'+process.env.S+'/hus/index.html');await p.waitForTimeout(500);
const ut=await p.evaluate(()=>{window.requestAnimationFrame=()=>0;S=structuredClone(fresh);Object.assign(S,{asked:1,mute:true});reset();items=[];marks=99;c.setLineDash=()=>{c.globalAlpha=0};const bild=f=>{HUS=f;camX=-6.4;P.x=60;draw();const k=dpr*scale,o=document.createElement('canvas'),w=11.4*PX,h=14.4*PX;o.width=w*k;o.height=h*k;o.getContext('2d').drawImage(cv,(W/2-w/2)*k,(H-(-1.3-cam)*PX-h)*k,w*k,h*k,0,0,w*k,h*k);return o.toDataURL()};
return [HUSEN.map(bild),DEKO.map(d=>bild(()=>{stuga(d);stå(-78,4,.4)}))]});
ut[0].forEach((d,i)=>fs.writeFileSync(process.env.S+`/hus/s${i}.png`,Buffer.from(d.split(',')[1],'base64')));ut[1].forEach((d,i)=>fs.writeFileSync(process.env.S+`/hus/d${i}.png`,Buffer.from(d.split(',')[1],'base64')));await b.close()})()
