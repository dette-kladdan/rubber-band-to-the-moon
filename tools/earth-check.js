// Är jorden oförändrad? Jämför spelet som det är nu med en äldre version: node tools/earth-check.js [git-version, annars HEAD]
// Jämför priser, upplåsningar, milstolpar, bedrifter och stoft, och spelar sedan samma liv från noll i båda (samma slump, samma styrning och köp, med Rebirth)
const {chromium}=require('playwright'),fs=require('fs'),path=require('path'),{execFileSync}=require('child_process');
const rot=path.join(__dirname,'..'),ref=process.argv[2]||'HEAD',tmp=fs.mkdtempSync(path.join(require('os').tmpdir(),'jord-')),old=path.join(tmp,'index.html');
fs.writeFileSync(old,execFileSync('git',['show',ref+':app/index.html'],{cwd:rot,maxBuffer:1e8}));
const kör=async(b,fil,frö)=>{const p=await b.newPage({viewport:{width:390,height:760}}),fel=[];p.on('pageerror',e=>fel.push(e.message));await p.addInitScript(()=>{window.NOINTRO=1;window.FAST=1});await p.goto('file://'+fil);await p.waitForTimeout(200);
 const r=await p.evaluate(frö=>{const ut={},lv=u=>Array.from({length:u.max},(_,l)=>Math.round(u.cost(l)));S=structuredClone(fresh);S.mute=true;reset();
  for(const u of [...UPS,...PERKS])ut['pris '+u.name]=[u.at||0,u.max,...lv(u)].join();for(const m of MARKS)ut['milstolpe '+m.n]=[m.u,m.d].join();for(const a of AWARDS)if(!moonAch(a))ut['bedrift '+a.n]=[a.s,a.goal,a.d].join();ut['stoft vid Rebirth']=[300,1e3,1e4,1e5,1e6,1e8].map(m=>dustFor(units(m))).join();ut.hinder=JSON.stringify(FOE);
  let r=frö*7919;Math.random=()=>{r=r+0x6D2B79F5|0;let t=Math.imul(r^r>>>15,1|r);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  S=structuredClone(fresh);Object.assign(S,{mute:true,asked:1});const liv=[];
  for(let n=0;n<260;n++){reset();const mp=maxPull();pull={x:Math.sin(n)*.4,y:-mp*.98};charge=.3+(n%7)*.09;launch();let i=0;while(mode=='fly'&&i++<9000){inp.down=P.fuel>0&&P.vy>-5;inp.x=6*Math.sin(i/90+n);inp.y=9;bits.length=texts.length=0;step(1/30)}inp.down=false;clearTimeout(endT);if(mode=='done')toShop();
   claimMile('all');for(const a of AWARDS)if(!moonAch(a)&&ready(a)){S.ach[a.id]=1;S.dust+=a.d}
   for(let k=0;k<40;k++){const o=UPS.filter(u=>S.lv[u.id]<u.max&&!lockTxt(u)).sort((a,b)=>price(a)-price(b))[0];if(!o||!buy(o.id))break}
   if(n%65==64&&(typeof rebVärt=='function'?rebVärt:canReb)()){rebirth();for(let k=0;k<20;k++){const o=PERKS.filter(u=>S.pk[u.id]<u.max&&!lockTxt(u)).sort((a,b)=>price(a)-price(b))[0];if(!o||!buy(o.id))break}}
   liv.push([n,S.reb,Math.round(S.money),S.dust,S.best.toFixed(3)].join(' '))}
  return {ut,liv}},frö);await p.close();if(fel.length)throw Error(fel[0]);return r};
(async()=>{const b=await chromium.launch(),nu=process.env.NU||path.join(rot,'app','index.html');let fel=0,sist='';
 const par=await Promise.all([1,2].map(f=>Promise.all([kör(b,old,f),kör(b,nu,f)])));await b.close();fs.rmSync(tmp,{recursive:true});
 const [A,B]=par[0];for(const k of new Set([...Object.keys(A.ut),...Object.keys(B.ut)]))if(A.ut[k]!==B.ut[k]){fel++;console.log('ÄNDRAT',k,'\n  förut',String(A.ut[k]).slice(0,160),'\n  nu   ',String(B.ut[k]).slice(0,160))}
 par.forEach(([a,b],f)=>{const i=a.liv.findIndex((x,i)=>x!==b.liv[i]);if(i>=0){fel++;console.log(`ÄNDRAT spelet, frö ${f+1}, från flygning ${i} (nr, Rebirths, mynt, stoft, rekord)\n  förut ${a.liv[i]}\n  nu    ${b.liv[i]}`)}sist+=' | '+b.liv.at(-1)});
 console.log(fel?`JORDEN HAR ÄNDRATS (${fel}) mot ${ref}`:`Jorden är oförändrad mot ${ref}${sist}`);process.exit(fel?1:0)})();
