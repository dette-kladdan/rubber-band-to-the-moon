// Skisser på nya Mars med lådbilen sedd uppifrån (ägarens idé, inget är byggt). NODE_PATH=$(npm root -g) node tools/bilder/mars-ladbil.js <mapp>
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:844}});p.on('pageerror',e=>console.log('ERR',e.stack));await p.addInitScript(()=>window.NOINTRO=1);await p.goto('file://'+require('path').join(__dirname,'..','..','app','index.html')+'');await p.waitForTimeout(900);
const ut=await p.evaluate(()=>{window.FAST=1;const res=[],Wd=390,Hd=844;
const scen=o=>{const cv2=document.createElement('canvas');cv2.width=Wd*2;cv2.height=Hd*2;c=cv2.getContext('2d');c.scale(2,2);
 const {Rp,h,bak,pit,f,cy,pal}=o,cp=Math.cos(pit),sp=Math.sin(pit);
 // punkt på klotet: x i sidled, z framåt (längs ytan), y höjd
 const P3=(x,z,y=0)=>{const a=z/Rp,b=x/Rp,r=Rp+y;return [r*Math.sin(b),r*Math.cos(b)*Math.cos(a)-Rp,r*Math.cos(b)*Math.sin(a)]};
 const pr=(x,z,y=0)=>{const [X,Y,Z]=P3(x,z,y),dy=Y-h,dz=Z+bak,d=dz*cp-dy*sp,u=dy*cp+dz*sp;return d>.3?[Wd/2+X*f/d,cy-u*f/d,f/d,d]:null};
 const syns=(x,z)=>{const [X,Y,Z]=P3(x,z),n=[X,Y+Rp,Z];return n[0]*(0-X)+n[1]*(h-Y)+n[2]*(-bak-Z)>0};
 const poly=(col,l)=>{const q=l.map(a=>pr(...a));if(q.some(a=>!a))return;Q(col,...q)};
 const g=c.createLinearGradient(0,0,0,Hd*o.himmel);g.addColorStop(0,pal.s1);g.addColorStop(1,pal.s2);c.fillStyle=g;c.fillRect(0,0,Wd,Hd);
 if(pal.stj)for(let i=0;i<60;i++){c.globalAlpha=.2+hash(i)*.7;E(hash(i+9)*Wd,hash(i+31)*Hd*o.himmel,1.2,1.2,'#fff')}c.globalAlpha=1;o.bg?.();
 // horisonten: där ytan vänder bort sig, per riktning i sidled
 const kant=[];for(let i=-40;i<=40;i++){const x=i/40*Rp*.95;let a=-bak,b=Rp*1.5;for(let k=0;k<30;k++){const m=(a+b)/2;syns(x,m)?a=m:b=m}const q=pr(x,a);if(q&&syns(x,-bak+a*.0+ .01))kant.push([q[0],q[1]])}
 kant.sort((a,b)=>a[0]-b[0]);const ground=()=>{c.beginPath();c.moveTo(-600,Hd+9);if(kant[0])c.lineTo(Math.min(-20,kant[0][0]),Math.max(kant[0][1],0)+0);for(const k of kant)c.lineTo(...k);c.lineTo(Wd+600,Hd+9);c.closePath()};
 const saker=[...o.saker].sort((a,b)=>b.z-a.z),rit=s=>{const q=pr(s.x,s.z,s.y||0);if(!q)return;c.save();c.translate(q[0],q[1]);const k=q[2]*(s.s||1)/20;c.scale(k,k);const q1=pr(s.x,s.z,(s.y||0)+1),v=q1?clamp((q[1]-q1[1])/q[2],0,1):1;s.f(v);c.restore()};
 for(const s of saker)if(!s.platt&&!syns(s.x,s.z)&&s.z<Rp)rit(s);
 c.save();c.shadowColor=pal.dis;c.shadowBlur=60;ground();c.fillStyle=pal.m1;c.fill();c.restore();c.save();ground();c.clip();
 // band som följer krökningen
 for(let i=70;i>=-8;i--){const z=i*3;if(!syns(0,z+2))continue;if(i%2)continue;for(let x=-60;x<60;x+=6)if(syns(x,z)&&syns(x+6,z+3))poly(pal.m2,[[x,z],[x+6,z],[x+6,z+3.05],[x,z+3.05]])}
 for(let i=0;i<150;i++){const x=(hash(i+500)-.5)*70,z=hash(i+700)*70-6;if(syns(x,z)){const r=.25+hash(i)*.7,l=[];for(let a=0;a<10;a++)l.push([x+Math.cos(a*.628)*r*1.5,z+Math.sin(a*.628)*r]);poly(i%3?pal.fl:pal.lj,l)}}
 const ring=(x,z,r,col,y=0)=>{const l=[];for(let a=0;a<26;a++)l.push([x+Math.cos(a*.2417)*r,z+Math.sin(a*.2417)*r,y]);poly(col,l)};
 for(const k of o.krat){if(!syns(k[0],k[1]))continue;ring(k[0],k[1],k[2]*1.22,pal.lj);ring(k[0],k[1],k[2],pal.k1);ring(k[0],k[1]-k[2]*.16,k[2]*.8,pal.k2);if(k[3])ring(k[0],k[1]-k[2]*.16,k[2]*.62,k[3])}
 // hjulspår
 for(const d of [-.62,.62])for(let z=-9;z<o.rz-1;z+=.55){const w=.16,X=z=>o.rx*Math.max(0,1-(o.rz-z)*.09)+Math.sin(z*.3)*.25;poly(pal.k1,[[X(z)+d-w,z],[X(z)+d+w,z],[X(z+.4)+d+w,z+.36],[X(z+.4)+d-w,z+.36]])}
 for(const [x,z,w,l] of o.ramp||[]){poly('#8a4a2a',[[x-w,z+l,0],[x+w,z+l,0],[x+w,z+l,1.7],[x-w,z+l,1.7]]);poly('#5a2d3a',[[x-w,z,0],[x-w,z+l,0],[x-w,z+l,1.7]]);poly('#c08a55',[[x-w,z],[x+w,z],[x+w,z+l,1.7],[x-w,z+l,1.7]]);for(let i=1;i<4;i++){const q=i/4;poly('#ffc933',[[x-w*.5,z+l*(q-.13),1.7*(q-.13)],[x,z+l*q,1.7*q],[x+w*.5,z+l*(q-.13),1.7*(q-.13)],[x,z+l*(q-.05),1.7*(q-.05)]])}}
 c.restore();
 // mjukt dis mot kröken
 c.save();ground();c.clip();const gt=Math.min(...kant.map(k=>k[1])),dg=c.createLinearGradient(0,gt,0,gt+170);dg.addColorStop(0,pal.dis+'bb');dg.addColorStop(1,pal.dis+'00');c.fillStyle=dg;c.fillRect(0,0,Wd,Hd);c.restore();
 let ritad=0;for(const s of saker){if(!ritad&&s.z<o.rz){rit(o.rov);ritad=1}if(syns(s.x,s.z))rit(s)}if(!ritad)rit(o.rov);
 // enkel HUD
 mText(o.km,64,30,24,'#fff',110);B('#23233f',Wd-126,14,108,34,17);E(Wd-106,31,9,9,'#ffc933');mText('1,240',Wd-62,32,17,'#fff');res.push(cv2.toDataURL())};
// lådbilen bakifrån/ovanifrån. t = 0 rakt uppifrån, 1 = bakifrån. Tomten kör
const rover=(t,luft=0,sv=0)=>()=>{const L0=46*(1-t*.55),hh=30*t;c.globalAlpha=.28;E(0,(luft?70:16)*1+6,34,L0*.45+6,'#23101f');c.globalAlpha=1;c.rotate(sv);
 for(const [y,z] of [[-L0*.62-hh*.1,.86],[L0*.42,1]])for(const d of [-1,1]){const x=d*27*z;B('#23233f',x-7*z,y-11*z,14*z,24*z,5);B('#5d6f9c',x-3*z,y-11*z,6*z,24*z,2);for(let i=0;i<4;i++)L('#23233f',2,[x-6*z,y-7*z+i*6*z],[x+6*z,y-7*z+i*6*z])}
 L('#7a4a2b',5,[-26,-L0*.62],[26,-L0*.62]);L('#7a4a2b',6,[-27,L0*.42+2],[27,L0*.42+2]);
 Q('#c08a55',[-13,-L0*.95],[13,-L0*.95],[19,L0*.5],[-19,L0*.5]);for(const x of [-7,0,7])L('#a86f42',1.6,[x*.8,-L0*.93],[x*1.15,L0*.48]);Q('#e8473d',[-13,-L0*.95],[13,-L0*.95],[14.5,-L0*.72],[-14.5,-L0*.72]);
 B('#a86f42',-19,L0*.5-2,38,8+hh*.42,3);B('#e2bd8a',-19,L0*.5-2,38,4,2);if(t>.2)for(const d of [-1,1])E(d*13,L0*.5+7+hh*.12,3.4,3.4,'#ff6b5e');
 E(0,L0*.06,13,12,'#5a3420');E(0,L0*.06,17,16,'#5a3420');c.save();c.translate(0,L0*.02-hh*.4);c.scale(1.15,1.15);ballArt();c.restore();
 L('#8794a8',2.4,[15,L0*.42],[21,L0*.1-34*t-18]);Q('#ffc933',[21,L0*.1-34*t-18],[37,L0*.1-34*t-12],[20.5,L0*.1-34*t-6]);
 for(const d of [-1,1]){Q('#c3ccd8',[d*8-5,L0*.5+5],[d*8+5,L0*.5+5],[d*8+6,L0*.5+13],[d*8-6,L0*.5+13]);if(o0.eld)for(const [k,q] of [['#ff7b2e',1],['#ffe694',.55]])Q(k,[d*8-5*q,L0*.5+13],[d*8+5*q,L0*.5+13],[d*8,L0*.5+13+26*q])}};const o0={eld:1};
const sten=i=>v=>{const w=v;if(v<.75){const n=.35+v*.65;E(0,3,27,22,'#23101f44');Q('#a8483f',[-23,4],[-17,-15],[2,-22],[20,-13],[24,6],[8,19],[-13,17]);Q('#d96a50',[-17,-15],[2,-22],[20,-13],[6,0],[-9,-2]);for(const [x,y,h,f] of [[-7,2,26,'#5affd6'],[7,-3,34,'#ff7ac8'],[4,10,20,'#b06bff']]){Q(f,[x-6,y],[x,y-h*n],[x+6,y],[x,y+5]);Q('#ffffff66',[x-6,y],[x,y-h*n],[x-1,y+3])}return}E(0,4,25,8,'#23101f44');Q('#a8483f',[-22,4],[-16,-18],[6,-26],[21,-9],[23,4]);Q('#d96a50',[-16,-18],[6,-26],[4,-8],[-10,-3]);for(const [x,h,f] of [[-8,20,'#5affd6'],[6,29,'#ff7ac8']])Q(f,[x-5,-10],[x,-10-h],[x+5,-10])},
 träd=i=>v=>{const f=['#1fc7b0','#ff6fae','#ffb02e'][i%3];if(v<.75){const y=-44*v,m=['#159a89','#d44a8c','#d98a14'][i%3];E(5,5,23,19,'#23101f44');L('#7a3f6b',7,[0,0],[0,y]);for(let a=0;a<6;a++)E(Math.cos(a*1.047+i)*14,y+Math.sin(a*1.047+i)*13,11,10.5,a%2?m:f);E(0,y,15,14,f);E(-5,y-5,6,5,'#ffffff88');return}E(0,2,16,5,'#23101f44');L('#7a3f6b',6,[0,0],[2,-36]);for(const [x,y,r] of [[-12,-38,13],[14,-39,12],[1,-49,15]])E(x,y,r,r*.78,f);E(-3,-54,6,3.5,'#ffffffaa')},
 mynt=()=>{E(0,9,8,3,'#23101f44');E(0,-10,11,11,'#d18a10');E(0,-10,9,9,'#ffc933');E(-3,-13,2.6,3,'#fff1b8')},
 kup=(i,r=60)=>()=>nKupol(0,0,r,i,1),ufo=()=>{c.globalAlpha=.25;Q('#b6ff5c',[-9,6],[9,6],[30,86],[-30,86]);c.globalAlpha=1;c.scale(1.5,1.5);ART.ufo({t:1})},
 virv=()=>{for(let i=0;i<7;i++){c.globalAlpha=.55;E(Math.sin(i*1.4)*5,-i*13,7+i*5,5+i*1.2,i%2?'#ffd9a0':'#ff9f6a')}c.globalAlpha=1},mars=()=>{ART.tefat};
const dag={s1:'#ff8f98',s2:'#ffe0a8',m1:'#e0664a',m2:'#d85c44',fl:'#c24c3e',lj:'#f58a62',k1:'#b8443f',k2:'#7d2c3a',dis:'#ffd0a0'},blå={s1:'#2b3f9e',s2:'#8fe6f0',m1:'#b04f74',m2:'#a5476d',fl:'#8a3a62',lj:'#d6708c',k1:'#7d3260',k2:'#4a1f4c',dis:'#8fd8f0'},natt={s1:'#0d0a2a',s2:'#6a2f8a',m1:'#7a3570',m2:'#702f68',fl:'#5a2458',lj:'#a04f90',k1:'#4c1c50',k2:'#28103a',dis:'#ff7ac8',stj:1};
const strö=(n,fr,till,bredd,o=0)=>Array.from({length:n},(_,i)=>{const z=fr+(till-fr)*(i+hash(i+o))/n,d=i%2?1:-1;return {x:d*(3.6+hash(i+o+40)*bredd),z,s:.8+hash(i+o+3)*.5,f:hash(i+o+7)>.5?träd(i):sten(i)}}),rad=(x0,z0,n,dx)=>Array.from({length:n},(_,i)=>({x:x0+i*dx,z:z0+i*1.7,s:.75,f:mynt}));
const moln=(y,f)=>{for(const [x,q,s] of [[70,0,1],[290,26,.8],[180,-24,.6]]){c.globalAlpha=.5;E(x,y+q,54*s,12*s,f);E(x-14*s,y+q-9*s,26*s,13*s,f);E(x+17*s,y+q-7*s,24*s,12*s,f)}c.globalAlpha=1};
const kp=(i,r)=>v=>{if(v>.7)return nKupol(0,0,r,i,1);const f=NNEON[i%5],y=-r*v*.55;c.globalAlpha=.2;E(0,0,r*1.3,r*1.25,f);c.globalAlpha=1;E(0,0,r*1.06,r,'#8f3a4a');E(0,0,r,r*.94,'#3a2560');for(let k=0;k<9;k++){const a=k*.698,q=k?r*.58:0,X=Math.cos(a)*q,Y=Math.sin(a)*q,w=r*.27,H=r*(.2+hash(i+k)*.35)*v;B(['#4a2a78','#6a3a88','#3a3f88'][k%3],X-w/2,Y-w/2-H,w,w+H,2);B(['#8a4aa8','#a85ab8','#6f75c8'][k%3],X-w/2,Y-w/2-H,w,w,2);E(X,Y-H,2.4,2.4,k%2?'#ffe694':f)}for(let k=0;k<7;k++)E(Math.cos(k*.9+.3)*r*.84,Math.sin(k*.9+.3)*r*.78,r*.1,r*.1,k%2?'#4fc48a':'#7ed862');c.globalAlpha=.2;E(0,y*.4,r,r*.96,'#b8f4ff');c.globalAlpha=.85;c.strokeStyle=f;c.lineWidth=3.4;c.beginPath();c.ellipse(0,0,r,r*.95,0,0,7);c.stroke();c.strokeStyle='#fff';c.lineCap='round';c.beginPath();c.ellipse(0,0,r*.8,r*.75,0,3.6,4.5);c.stroke();c.globalAlpha=1};
const krat=[[-4.2,7,1.8],[4.4,12,1.6],[-3,17.5,1.5],[5.6,1.5,1.3],[-5,-2.5,1.2],[2.2,23,1.3],[-5,28,1.6],[1.6,-7,.8]],ob=[[-6.6,2,träd(1)],[6.4,6.5,träd(0)],[-7.2,11.5,träd(2)],[6.8,17,träd(1)],[-6.6,22,träd(0)],[7,27,träd(2)],[-2.4,31,träd(1)],[4.4,33,träd(0)],[3.6,-3.6,sten(1)],[-1.9,3.4,sten(2)],[-7,-7,sten(1)],[7.2,-8,sten(1)],[2.9,18.5,sten(1)],[-1.4,24.5,sten(1)],[7.6,22.5,sten(1)],[-8,17,sten(1)],[0,29,sten(1)]].map(([x,z,f],n)=>({x,z,f,s:.85+hash(n)*.3})),
 mk=(x0,z0,n,dx)=>rad(x0,z0,n,dx),sak=[...ob,...mk(-.6,5.5,6,.1),{x:-6,z:33,s:1.5,f:kp(1,50)},{x:6.5,z:12+20,s:1.6,f:kp(3,50)}];
const g=(o,hz)=>{const dip=Math.acos(o.Rp/(o.Rp+o.h));return scen({himmel:.16,km:'3.2 km',bak:0,cy:hz+o.f*Math.tan(o.pit-dip),rx:.3,rz:0,krat,saker:sak,bg(){},...o})};
g({pal:dag,Rp:40,h:30,pit:1.12,f:720,ramp:[[2.1,7.5,1.15,2.1]],rov:{x:.3,z:0,s:1.15,f:rover(.08,0,.05)}},120);
g({pal:dag,Rp:30,h:36,pit:1.2,f:900,ramp:[[2.1,7.5,1.15,2.1]],rov:{x:.3,z:0,s:1.15,f:rover(0,0,.05)}},84);
g({pal:blå,km:'212 km',Rp:40,h:30,pit:1.12,f:720,krat:[[0,1.2,3],[-5,9,1.7],[4.4,14,1.7,'#5affd6'],[-3,20,1.5],[5,-5,1.2],[2,26,1.4]],ramp:[[0,-5.2,1.3,2.2]],rx:0,rz:-3,rov:{x:0,z:.4,y:2.5,s:1.25,f:rover(.08,1,-.1)},saker:[...ob.filter((_,i)=>![1,9,8,2].includes(i)),...rad(0,5.6,5,.1),{x:-4.4,z:15,s:1.3,y:3,f:ufo},{x:5.5,z:7,s:1,f:virv},{x:6,z:32,s:1.6,f:kp(3,50)}]},120);
return res});ut.forEach((u,i)=>require('fs').writeFileSync(require('path').join(process.argv[2]||'.','EFG'[i])+'.png',Buffer.from(u.split(',')[1],'base64')));await b.close()})()
