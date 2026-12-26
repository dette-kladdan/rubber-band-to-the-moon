const {chromium}=require('playwright');const [,,sk,maxMin,fps='30']=process.argv;(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:390,height:760}});p.on('pageerror',e=>console.log('ERR',e.stack));
await p.goto(require('url').pathToFileURL(process.env.GAME||require('path').join(__dirname,'..','app','index.html')).href);await p.waitForTimeout(300);
await p.evaluate(require('./bot-flyg.js'));console.log('skill',sk,await p.evaluate(([sk,maxMin,F,QU])=>{let qd=0,tot=0,kl=0,wt=0,wk=0,qs=0;const miss=[],tag={d:[],w:[]},mid=a=>a.sort((x,y)=>x-y)[a.length>>1];window.FAST=1;S=structuredClone(fresh);S.mute=true;const beep0=beep;const log=[];let secs=0,n=0,stall=0,lastLog=0,firsts={},dub=500;const dbl=[];const t0=performance.now(),D=1/F;
const note=(k)=>{if(!firsts[k]){firsts[k]=1;log.push((secs/60).toFixed(0)+'min #'+n+' FIRST '+k+' lv '+Object.values(S.lv).join('/'))}};
while(secs/60<maxMin&&performance.now()-t0<52000){n++;reset();pull={x:0,y:-MAXPULL};charge=sk>0?(Math.random()<.35?.5:.32):.1;launch();
 while(mode=='fly'&&run.t<900){inp.down=true;let tx=P.x;
  if(sk>0){let best=1e9;for(const i of items){const dy=i.y-P.y;if(FOES.has(i.k)&&ram(i.k)<1||dy<0||dy>16||Math.abs(i.x-camX)>V+1)continue;const s=dy+Math.abs(i.x-P.x)*1.5-(i.k=='fynd'?12:0);if(s<best){best=s;tx=i.x}}
   if(Math.random()<sk)for(const i of items){const dy=i.y-P.y;if(FOES.has(i.k)&&ram(i.k)<1&&dy>-1&&dy<12){const fx=i.x+i.vx*dy/Math.max(8,P.vy);if(Math.abs(fx-P.x)<i.rx+1.6)tx=P.x+(P.x>fx?1:-1)*5*(Math.abs(P.x)>R-1?-1:1)}}}
  tx=botFlyg(tx,sk);
  inp.x=clamp(tx-camX,-V,V);if(P.vy<3)fire();bits.length=0;step(D)}
 inp.down=false;mode='done';secs+=run.t+8;
 for(const k of ['burj','everest','space','moon','mars','jupiter','saturn','pluto','edge'])if(S.hit[k])note(k);for(const [i,k] of KINDS.entries())if(S.lv.ram>=(i+1)*RAMSTEP)note('smash '+k);
 while(metres(S.best)>=dub){dbl.push(fmt(units(dub))+' '+(secs/60).toFixed(0)+'m/r'+S.reb);dub*=2}
 if(QU)for(const t of ['d','w'])for(const q of S.q[t]?.l||[]){q.z0??=n-1;if(questDone(q)&&!q.z){q.z=n-q.z0;tag[t].push(q.z)}}
 if(QU){const dag=Math.floor(secs/60/QU);if(dag!=qd){for(const q of S.q.d?.l||[]){tot++;if(questDone(q))kl++;else miss.push(q.n+' ('+num(q.p)+')')}if(dag%7==0)for(const q of S.q.w?.l||[]){wt++;if(questDone(q))wk++;else miss.push('VECKA '+q.n+' ('+num(q.p)+')')}qd=dag}window.NOW=new Date(2026,0,5+dag,12).getTime();quests();for(const t of ['d','w'])for(let i=0;i<3;i++){const q=S.q[t]?.l[i];if(claimQuest(t,i))qs+=q.d}}
 claimMile('all');for(const a of AWARDS)if(ready(a)){S.ach[a.id]=1;S.dust+=a.d}
 for(;;){const o=UPS.filter(u=>S.lv[u.id]<u.max&&!lockTxt(u)).sort((a,b)=>price(a)-price(b))[0];if(!o||!buy(o.id))break}
 buy('plog');for(;;){const o=PERKS.filter(u=>S.pk[u.id]<u.max&&!lockTxt(u)).sort((a,b)=>price(a)-price(b))[0];if(!o||!buy(o.id))break}
 stall=run.peak>=S.life&&run.peak>0?0:stall+1;const g=rebVärt()?rebGain():0;
 if(stall>9&&g>=6){const l=S.life;rebirth();stall=0;if(S.reb<6||S.reb%5==0)log.push((secs/60).toFixed(0)+'min #'+n+' rebirth '+S.reb+' at '+fmt(l)+' gain '+g+' perks '+Object.values(S.pk).join('/'))}
 if(secs-lastLog>maxMin*4){lastLog=secs;log.push((secs/60).toFixed(0)+'min #'+n+' '+fmt(run.peak)+' '+run.t.toFixed(0)+'s +'+num(run.sum)+' lv '+Object.values(S.lv).join('/'))}
}log.push('FÖRDUBBLING '+dbl.join(' | '));if(QU)log.push('UPPDRAG dag '+kl+'/'+tot+' vecka '+wk+'/'+wt+' stjärnstoft '+qs+' flygningar per klart uppdrag, dag '+mid(tag.d)+' ('+tag.d[0]+' till '+tag.d.at(-1)+') vecka '+mid(tag.w)+'\nMISSADE '+miss.join(' | '));log.push('SLUT '+(secs/60).toFixed(0)+'min best '+fmt(S.best)+' reb '+S.reb+' awards '+Object.keys(S.ach).length+' saknas '+AWARDS.filter(a=>!S.ach[a.id]).map(a=>a.id+':'+(S.st[a.s]||0)).join(' '));return log.join('\n')},[+sk,+maxMin,+fps,+(process.env.QUEST||0)]));await b.close()})()
