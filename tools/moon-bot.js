// Månbot som gräver, köper och flyger till Mars. node tools/moon-bot.js <frö> <minuter>
// SKILL=0..1, DUST=stoft i början, OM=.4 gör Rebirth när det ger 40 % mer stoft (0 = bara när den kör fast), LOG=1 visar vägen, SUB='gammal text=>>ny text;;...' provar andra siffror
const {chromium}=require('playwright');(async()=>{let G=process.env.GAME||require('path').join(__dirname,'..','app','index.html');if(process.env.SUB){const fs=require('fs');let t=fs.readFileSync(G,'utf8');for(const x of process.env.SUB.split(';;')){const [a,b]=x.split('=>>');if(!t.includes(a)){console.log('saknas',a);process.exit(1)}t=t.replace(a,()=>b)}G=require('path').join(require('os').tmpdir(),'v'+process.pid+'.html');fs.writeFileSync(G,t)}const [,,seed=1,max=500]=process.argv,b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:760}});p.on('pageerror',e=>console.error('ERR',e.stack));
await p.goto('file://'+G);await p.waitForTimeout(300);
if(process.env.PATCH)await p.evaluate(x=>eval(x),process.env.PATCH);
const o=await p.evaluate(([seed,max,dust,sk,om])=>{let r=seed*7919;Math.random=()=>{r=r+0x6D2B79F5|0;let t=Math.imul(r^r>>>15,1|r);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
window.FAST=1;const process_om=om;S=structuredClone(fresh);S.mute=true;Object.assign(S,{asked:1,reb:7,runs:140,openU:GOAL,w:1,alt:{best:GOAL,rebU:GOAL},dust});S.st.end=1;for(const m of WORLDS[0].marks)S.hit[m.k]=S.paid[m.k]=1;for(const a of AWARDS)if(!'xy'.includes(a.id[0])&&Math.random()<.6)S.ach[a.id]=1;setWorld(1);for(const f of ['beep','smack','cry','roar'])try{eval(f+'=()=>{}')}catch{}
const D=1/30,t0=performance.now(),log=[],rows=[];let sek=0,digs=0,fl=0,torr=0,köptF=0,sist=0,dag=0,dagS=0;const nyDag=()=>{dag++;dagS=0;window.NOW=new Date(2026,0,4+dag,18).getTime();quests()};nyDag();
const perks=()=>{for(;;){const o=PERKS.filter(u=>S.pk[u.id]<u.max&&!lockTxt(u)).sort((a,b)=>price(a)-price(b))[0];if(!o||!buy(o.id))break}};perks();
const hoppa=()=>{pull={x:0,y:-MAXPULL};charge=clamp(.5+(Math.random()-.5)*.1/METER.sweep,.02,.98);launch();while((mode=='fly')&&run.t<900){inp.down=true;let tx=P.x,best=1e9;
 for(const i of items){const dy=i.y-P.y;if(FOES.has(i.k)||dy<0||dy>16||Math.abs(i.x-camX)>V+1)continue;const s=dy+Math.abs(i.x-P.x)*1.5-(i.k=='can'?12:0);if(s<best){best=s;tx=i.x}}
 if(Math.random()<sk)for(const i of items){const dy=i.y-P.y;if(FOES.has(i.k)&&dy>-1&&dy<12){const fx=i.x+i.vx*dy/Math.max(8,P.vy);if(Math.abs(fx-P.x)<i.rx+1.6)tx=P.x+(P.x>fx?1:-1)*5*(Math.abs(P.x)>R-1?-1:1)}}
 inp.x=clamp(tx-camX,-V,V);bits.length=0;step(D)}inp.down=false;return run.t+8};
const gräv=()=>{mineGo();let t=0;let bt=0;while(mode=='mine'&&t<200){t+=D;inp.down=true;const li=S.lv.lamp*1.1+5;let tx=P.x,best=1e9;for(const i of items){if(!MLOOT[i.k]&&i.k!='cell')continue;const dy=P.y-i.y,dx=Math.abs(i.x-P.x);if(dy<.5||dy>12||dx>dy*2+1)continue;const v=i.k=='chest'?16:i.k=='cell'?12:MLOOT[i.k];const s=(dy+dx*1.4)/v**.45;if(s<best){best=s;tx=i.x}}
 if(Math.random()<sk)for(const i of items)if((i.k=='boulder'&&S.lv.bit<8||i.k=='lava')&&P.y-i.y>-.5&&P.y-i.y<6&&Math.abs(i.x-P.x)<i.r+1.2)tx=P.x+(P.x>i.x?1:-1)*4;
 if(run.mine.tnt&&items.filter(i=>MLOOT[i.k]&&Math.hypot(i.x-P.x,i.y-P.y)<6.5).length>5)mineBoom();
 inp.x=clamp(tx-camX,-V,V);inp.y=P.y-cam-5;bits.length=0;texts.length=0;step(D)}inp.down=false;return t+6};
while(sek/60<max&&!S.st.mars&&performance.now()-t0<50000){reset();const vill=köptF>=(S.lv.motor?3:2)||sist>=5;let t;if(vill&&S.st.digs>0){const f=S.life;t=hoppa();fl++;köptF=0;sist=0;torr=S.life>f*1.03?0:torr+1}else{t=gräv();digs++;sist++}sek+=t;dagS+=t;
 claimMile('all');for(const a of AWARDS)if(ready(a)){S.ach[a.id]=1;S.dust+=a.d}quests();for(const q of ['d','w'])for(let i=0;i<3;i++)claimQuest(q,i);
 for(;;){const o=UPS.filter(u=>S.lv[u.id]<u.max&&!lockTxt(u)).sort((a,b)=>price(a)-price(b))[0];if(!o||!buy(o.id))break;if(!o.dig)köptF++}
 perks();const g=rebGain();if(sek/60-(log.at(-1)?.[0]??-9)>=max/40)log.push([Math.round(sek/60),S.reb,S.ml,metresTxt(metres(S.life)),short(S.mbest),Object.values(S.lv).slice(0,4).join('/')+' '+['bit','cell','claw','lamp','hull'].map(k=>S.lv[k]).join('/')]);
 if((torr>=3&&g>=30||process_om&&g>=process_om*spent())&&!S.st.mars){rows.push([Math.round(sek/60),S.reb,S.ml,metresTxt(metres(S.life)),short(S.mbest),'+'+g]);rebirth();perks();torr=0;köptF=0}
 if(dagS/60>=30)nyDag()}
return {rows,log,sek,digs,fl,mars:S.st.mars,ml:S.st.mdeep,dust:S.dust,pk:Object.fromEntries(MPERKS.map(u=>[u.id,S.pk[u.id]])),best:metresTxt(metres(S.best))}},[+seed,+max,+(process.env.DUST||2300),+(process.env.SKILL||.5),+(process.env.OM||0)]);
console.log((process.env.SUB||'')+' frö',seed,'min',Math.round(o.sek/60),'mars',!!o.mars,'grävningar',o.digs,'flyg',o.fl,'djup',o.ml,'bäst',o.best,'stoft',o.dust,JSON.stringify(o.pk));console.log(' reb:',o.rows.map(r=>r.join(' ')).join(' | '));if(process.env.LOG)console.log(o.log.map(r=>r.join('  ')).join('\n'));await b.close()})()
