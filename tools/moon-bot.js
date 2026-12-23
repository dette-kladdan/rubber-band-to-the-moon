// Månbot som gräver och köper tills den når kärnan och slungas till Mars. node tools/moon-bot.js <frö> <minuter>
// SNABB=1 gör Rebirth så fort det går. SPARA=fil skriver spelet efter varje Rebirth (kristallerna inte utplacerade), tools/bot-saves.js lägger dem i fuskmenyn
// SKILL=0..1, DUST=Moon Crystals i början, OM=.4 gör Rebirth när det ger 40 % mer stoft (0 = bara när den kör fast), LOG=1 visar vägen, SUB='gammal text=>>ny text;;...' provar andra siffror
const {chromium}=require('playwright');(async()=>{let G=process.env.GAME||require('path').join(__dirname,'..','app','index.html');if(process.env.SUB){const fs=require('fs');let t=fs.readFileSync(G,'utf8');for(const x of process.env.SUB.split(';;')){const [a,b]=x.split('=>>');if(!t.includes(a)){console.log('saknas',a);process.exit(1)}t=t.replace(a,()=>b)}G=require('path').join(require('os').tmpdir(),'v'+process.pid+'.html');fs.writeFileSync(G,t)}const [,,seed=1,max=500]=process.argv,b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:760}});p.on('pageerror',e=>console.error('ERR',e.stack));
await p.goto('file://'+G);await p.waitForTimeout(300);
if(process.env.PATCH)await p.evaluate(x=>eval(x),process.env.PATCH);
const o=await p.evaluate(([seed,max,dust,sk,om,snabb])=>{let r=seed*7919;Math.random=()=>{r=r+0x6D2B79F5|0;let t=Math.imul(r^r>>>15,1|r);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
window.FAST=1;const process_om=om;S=structuredClone(fresh);S.mute=true;Object.assign(S,{asked:1,w:1,dust});S.st.end=1;setWorld(1);for(const f of ['beep','smack','cry','roar'])try{eval(f+'=()=>{}')}catch{}
const spar=[],D=1/30,t0=performance.now(),log=[],rows=[];let sek=0,digs=0,torr=0,dag=0,dagS=0;const nyDag=()=>{dag++;dagS=0;window.NOW=new Date(2026,0,4+dag,18).getTime();quests()};nyDag();
const perks=()=>{for(;;){const o=PERKS.filter(u=>S.pk[u.id]<u.max&&!lockTxt(u)).sort((a,b)=>price(a)-price(b))[0];if(!o||!buy(o.id))break}};perks();
const gräv=()=>{{const q=1-Math.abs(Math.random()-Math.random())*(1-.6*sk);mineGo(.25+.75*q**1.5)}let t=2;while(mode=='mine'&&t<200){t+=D;inp.down=true;let tx=P.x,best=0;for(const i of items){if(i.k!='berg')continue;const dy=P.y-i.y,dx=Math.abs(i.x-P.x);if(dy<.5||dy>12||dx>dy*Math.tan(tiltMax(S.lv.steer))+1)continue;const v=BERG[i.b][2]/BERG[i.b][1]/(3+dy);if(v>best&&i.b!='stone'){best=v;tx=i.x}}
 if(!best&&Math.random()<sk)for(const i of items)if(i.b=='stone'&&P.y-i.y>0&&P.y-i.y<7&&Math.abs(i.x-P.x)<i.r+1)tx=P.x+(P.x>i.x?1:-1)*5;
 if(run.mine.tnt&&items.filter(i=>i.k=='berg'&&Math.hypot(i.x-P.x,i.y-P.y)<6.5).length>4)mineBoom();
 inp.x=clamp(tx-camX,-V,V);inp.y=P.y-cam-5;bits.length=0;texts.length=0;step(D)}inp.down=false;while(mode=='fly'){t+=D;bits.length=texts.length=0;step(D)}return t+7};
while(sek/60<max&&!S.st.mars&&performance.now()-t0<50000){reset();const f=S.ml,t=gräv();digs++;torr=S.ml>f*1.02?0:torr+1;sek+=t;dagS+=t;
 claimMile('all');for(const a of AWARDS)if(ready(a)){S.ach[a.id]=1;S.dust+=a.d}quests();for(const q of ['d','w'])for(let i=0;i<3;i++)claimQuest(q,i);
 for(;;){const o=UPS.filter(u=>S.lv[u.id]<u.max&&!lockTxt(u)).sort((a,b)=>price(a)-price(b))[0];if(!o||!buy(o.id))break}
 perks();const g=rebGain();if(sek/60-(log.at(-1)?.[0]??-9)>=max/40)log.push([Math.round(sek/60),digs,S.reb,S.ml,metresTxt(metres(S.life)),short(S.mbest),['bit','cell','steer','spring','lamp','hull','grate','over'].map(k=>S.lv[k]).join('/')]);
 if((snabb&&g>0||torr>=8&&g>=30||process_om&&g>0&&g>=process_om*spent())&&!S.st.mars){rows.push([Math.round(sek/60),S.reb,S.ml,metresTxt(metres(S.life)),short(S.mbest),'+'+g]);rebirth();S.played=S.time=Math.round(sek);spar.push({n:S.reb,t:Math.round(sek),s:{...JSON.parse(JSON.stringify(S)),bot:1,q:{}}});perks();torr=0}
 if(dagS/60>=30)nyDag()}
return {spar,rows,log,sek,digs,mars:S.st.mars,ml:S.st.mdeep,dust:S.dust,pk:Object.fromEntries(MPERKS.map(u=>[u.id,S.pk[u.id]])),best:metresTxt(metres(S.best))}},[+seed,+max,+(process.env.DUST||0),+(process.env.SKILL||.5),+(process.env.OM||0),+(process.env.SNABB||0)]);
if(process.env.SPARA)require('fs').writeFileSync(process.env.SPARA,JSON.stringify(o.spar));
console.log((process.env.SUB||'')+' frö',seed,'min',Math.round(o.sek/60),'mars',!!o.mars,'grävningar',o.digs,'djup',o.ml,'bäst',o.best,'stoft',o.dust,JSON.stringify(o.pk));console.log(' reb:',o.rows.map(r=>r.join(' ')).join(' | '));if(process.env.LOG)console.log(o.log.map(r=>r.join('  ')).join('\n'));await b.close()})()
