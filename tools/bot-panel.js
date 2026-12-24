// En panel med påhittade spelare. node tools/bot-panel.js <index> <frö> <minuter> skriver JSON.
// Med SPARA=1 följer sparfiler med: efter varje Rebirth (stoftet inte utplacerat) och före flygningen som når månen. tools/bot-saves.js lägger dem i fuskmenyn.
// OM och VINST byter ut om och vinst: OM=0 VINST=1 gör Rebirth så fort det går.
// Leda är en modell, inte en känsla: mätaren stiger en minut per spelad minut och sjunker när något nytt händer (FUN).
const {chromium}=require('playwright');
// sikt = spridning i mätaren, sk = hur ofta hinder ses i tid, dag = minuter per dag, tål = minuter utan något nytt innan det blir tråkigt,
// köp = billigast | slump | motor, om = flygningar utan rekord före Rebirth, vinst = minsta stjärnstoft, paus = sekunder mellan flygningar
const WHO=[
 {id:'proffs',namn:'Proffset',sikt:.02,sk:1,dag:60,tål:12,köp:'billigast',om:9,vinst:35,paus:6,boost:'fall'},
 {id:'vanlig',namn:'Vanliga spelaren',sikt:.12,sk:.5,dag:30,tål:8,köp:'billigast',om:12,vinst:30,paus:9,boost:'fall'},
 {id:'nybörjare',namn:'Nybörjaren',sikt:.25,sk:.12,dag:20,tål:8,köp:'billigast',om:20,vinst:20,paus:12,boost:'slump'},
 {id:'nötare',namn:'Nötaren',sikt:.08,sk:.6,dag:150,tål:25,köp:'billigast',om:40,vinst:50,paus:6,boost:'fall'},
 {id:'omstart',namn:'Rebirth-fantasten',sikt:.1,sk:.5,dag:45,tål:10,köp:'billigast',om:0,vinst:32,paus:8,boost:'fall'},
 {id:'slösare',namn:'Slösaren',sikt:.12,sk:.5,dag:30,tål:8,köp:'slump',om:12,vinst:30,paus:9,boost:'direkt'},
 {id:'otålig',namn:'Den otåliga',sikt:.12,sk:.4,dag:15,tål:3.5,köp:'motor',om:6,vinst:25,paus:6,boost:'direkt'},
 {id:'barn',namn:'Sexåringen',sikt:.4,sk:0,dag:20,tål:5,köp:'slump',om:60,vinst:20,paus:14,boost:'direkt'}];
module.exports=WHO;
if(require.main===module)(async()=>{const [,,i,seed=1,max=600]=process.argv,w={...WHO[i],...(process.env.OM?{om:+process.env.OM}:{}),...(process.env.VINST?{vinst:+process.env.VINST}:{})},b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:760}});p.on('pageerror',e=>console.error('ERR',e.stack));
await p.goto(require('url').pathToFileURL(process.env.GAME||require('path').join(__dirname,'..','app','index.html')).href);await p.waitForTimeout(300);
console.log(JSON.stringify(await p.evaluate(([w,seed,max,spara])=>{
 let r=seed*7919+w.id.length*104729;Math.random=()=>{r=r+0x6D2B79F5|0;let t=Math.imul(r^r>>>15,1|r);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 window.FAST=1;S=structuredClone(fresh);S.mute=true;for(const f of ['beep','smack','cry','roar'])try{eval(f+'=()=>{}')}catch{}
 const FUN={upp:1,uppdrag:3,bedrift:3,rekord:2,plats:5,kross:5,omstart:8,köp:3};
 const gauss=()=>Math.sqrt(-2*Math.log(Math.random()+1e-9))*Math.cos(6.283*Math.random()),D=1/30,t0=performance.now();
 let sek=0,n=0,torr=0,leda=0,dag=0,dagSek=0,tidigt=0,slut=null,tr=null,sidst=-1,trötta=0;const spar=[],fil=(namn,lt)=>{const s=structuredClone(S);for(const k of ['q','last','mute','nomus','noAds','gnomeAt'])delete s[k];Object.assign(s,{asked:1,bot:1,time:Math.round(sek),played:Math.round(sek),lifeT:Math.round(lt)});return {n:namn,t:Math.round(sek),s}};let livAt=0,innan=null;const linje=[],först={},tråk=[],reb=[],antal={upp:0,uppdrag:0,bedrift:0,rekord:0,plats:0,kross:0,omstart:0,köp:0},flyg=[];let stoft={uppdrag:0,omstart:0,annat:0};
 const nyDag=()=>{dag++;dagSek=0;leda=0;window.NOW=new Date(2026,0,4+dag,18).getTime();quests()};nyDag();
 while(sek/60<max&&performance.now()-t0<150000){n++;if(spara&&!S.hit.moon)innan=fil('moon',sek-livAt);const kul={},k=(x,a=1)=>{kul[x]=(kul[x]||0)+a;antal[x]+=a};
  reset();pull={x:0,y:-MAXPULL*(w.sk?1:.6+.4*Math.random())};charge=clamp(.5+gauss()*w.sikt*.3/METER.sweep,.02,.98);launch();const före=S.life,bäst=S.best,hit=Object.keys(S.hit).length,skjut=w.boost=='slump'?Math.random()*12+1:0;let drift=0,kant=0;
  while(mode=='fly'&&run.t<900){inp.down=true;let tx=P.x;
   if(w.sk>0){let best=1e9;for(const i of items){const dy=i.y-P.y;if(FOES.has(i.k)&&ram(i.k)<1||dy<0||dy>16||Math.abs(i.x-camX)>V+1)continue;const s=dy+Math.abs(i.x-P.x)*1.5-(i.k=='can'?12:0);if(s<best){best=s;tx=i.x}}
    {const s=items.filter(i=>i.k=='can'&&i.y>P.y&&i.y<cam+H/PX&&Math.abs(i.x-P.x)<1.5+reach((i.y-P.y)/Math.max(20,P.vy))),q=s.sort((a,b)=>a.y-b.y)[0]||canTips()[0];if(q&&Math.random()<w.sk*.8)tx=q.x} // dunkar man ser och hinner nå, annars pilarna som varnar för dem
    if(P.y>AIR0-5&&P.y<AIR1&&P.vy>0&&Math.random()<.4+w.sk*.6)tx=airX(P.y+P.vy*.2); // följ gången genom atmosfären
    if(Math.random()<w.sk)for(const i of items){const dy=i.y-P.y;if(FOES.has(i.k)&&ram(i.k)<1&&dy>-1&&dy<12){const fx=i.x+i.vx*dy/Math.max(8,P.vy);if(Math.abs(fx-P.x)<i.rx+1.6)tx=P.x+(P.x>fx?1:-1)*5*(Math.abs(P.x)>R-1?-1:1)}}}
   else{if((kant-=D)<0){kant=.4+Math.random();drift=rnd(-R,R)}tx=drift;inp.down=Math.random()<.9}
   inp.x=clamp(tx-camX,-V,V);if(run.rocket&&(w.boost=='direkt'?run.t>.8:w.boost=='slump'?run.t>skjut||P.vy<-4:P.vy<3))fire();bits.length=0;step(D)}
  inp.down=false;const t=run.t+w.paus;sek+=t;dagSek+=t;flyg.push(run.t);
  if(S.life>före*1.02+.5)k('rekord');const nytt=Object.keys(S.hit).length-hit;if(nytt>0)k('plats',nytt);
  const d0=S.dust;claimMile('all');for(const a of AWARDS)if(ready(a)){S.ach[a.id]=1;S.dust+=a.d;k('bedrift')}stoft.annat+=S.dust-d0;
  quests();for(const q of ['d','w'])for(let i=0;i<3;i++){const v=S.q[q]?.l[i]?.d;if(claimQuest(q,i)){k('uppdrag');stoft.uppdrag+=v}}
  const ram0=S.lv.ram/RAMSTEP|0,val=o=>w.köp=='slump'?o[Math.random()*o.length|0]:w.köp=='motor'&&o.find(u=>u.id=='motor'&&price(u)<S.money)||o.sort((a,b)=>price(a)-price(b))[0];
  for(let g=0;g<200;g++){let o=UPS.filter(u=>S.lv[u.id]<u.max&&!lockTxt(u)&&(w.köp!='slump'||price(u)<=S.money));if(!o.length)break;const u=val(o);if(!buy(u.id))break;k('upp')}
  if((S.lv.ram/RAMSTEP|0)>ram0)k('kross');
  buy('plog');for(;;){const o=PERKS.filter(u=>S.pk[u.id]<u.max&&!lockTxt(u)).sort((a,b)=>price(a)-price(b))[0];if(!o||!buy(o.id))break;k('köp')}
  torr=S.life>före*1.02?0:torr+1;const g=rebVärt()?rebGain():0; // man får göra det tidigare, men då är det inte värt det
  
  // Upplevelsen av flygningen, före en eventuell Rebirth
  leda+=t/60;for(const x in kul)leda-=FUN[x]*(x=='upp'?Math.min(2,kul[x]):1);
  const m=sek/60;for(const x of ['eiffel','burj','everest','space','moon','mars','jupiter','pluto','edge'])if(S.hit[x]&&!(x in först)){först[x]={min:m,flyg:n,reb:S.reb,dag};if(x=='moon'&&spara){spar.push(innan);return {id:w.id,seed,min:m,först,reb,spar}}}
  if(torr>=w.om&&g>=w.vinst||g>0&&waits(plogP)){ // skrotfältet: plogen väntar på en Rebirth
   const h=metres(S.life);if(spara)spar.push({...fil(S.reb,sek-livAt),e:1});rebirth();livAt=sek;if(spara)spar.push(fil(S.reb,0));buy('plog');for(;;){const o=PERKS.filter(u=>S.pk[u.id]<u.max&&!lockTxt(u)).sort((a,b)=>price(a)-price(b))[0];if(!o||!buy(o.id))break}torr=0;k('omstart');leda-=FUN.omstart;reb.push({min:m,h,g});stoft.omstart+=g}
  leda=Math.max(0,leda);
  if(leda>w.tål){if(!tr)tr={från:m-leda,h:metres(S.life),reb:S.reb,torr,lv:Object.values(S.lv).join('/'),n};tr.till=m;tr.max=Math.max(tr.max||0,leda);tr.flyg=n-tr.n}else if(tr){tråk.push(tr);tr=null}
  if(m-sidst>max/240){sidst=m;linje.push([+m.toFixed(1),Math.round(metres(S.life)),Math.round(metres(S.best)),+(leda/w.tål).toFixed(2)])}
  // Slut för dagen: tiden är ute, eller så tråkigt att man lägger bort telefonen
  const trött=leda>w.tål*2;if(trött||dagSek/60>=w.dag){if(tr){tråk.push(tr);tr=null}if(trött){trötta++;tidigt++}else tidigt=0;if(tidigt>=3&&!slut)slut={min:m,dag,h:metres(S.best),reb:S.reb};nyDag()}}
 if(tr)tråk.push(tr);flyg.sort((a,b)=>a-b);
 return {id:w.id,seed,min:sek/60,n,dag,linje,först,tråk,reb,antal,stoft,slut,trötta,best:metres(S.best),nreb:S.reb,mitt:flyg[flyg.length>>1],lv:S.lv,pk:S.pk,kvar:AWARDS.filter(a=>!S.ach[a.id]).length}},[w,+seed,+max,!!process.env.SPARA])));await b.close()})();
