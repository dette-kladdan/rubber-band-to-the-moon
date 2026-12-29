// Går igenom hela spelet på svenska och skriver ut texter utan översättning, och texter som inte får plats på en skärm på 320x568.
// En ny text läggs in i SV i app/index.html. Kör: node tools/svenska.js [mapp för bilder]
const {chromium}=require('playwright'),path=require('path'),{pathToFileURL}=require('url');const UT=process.argv[2];
(async()=>{const b=await chromium.launch(),x=await b.newContext({viewport:{width:320,height:568},locale:'sv-SE'}),p=await x.newPage();await p.addInitScript(()=>window.NOINTRO=1);p.on('pageerror',e=>{console.log('ERR',e.stack.slice(0,400));process.exitCode=1});
await p.goto(pathToFileURL(path.join(__dirname,'..','app','index.html')).href);await p.waitForTimeout(300);
if(!await p.evaluate(()=>LANG=='sv'&&document.documentElement.lang=='sv')){console.log('FEL svenska är inte förvalt');process.exitCode=1}
// 1. varje text som kan visas: listorna i koden
await p.evaluate(()=>{const t=x=>{if(typeof x=='string'&&/[A-Za-z]{2}/.test(x))T(x)};
 for(const w of WORLDS)for(const m of w.marks||[]){t(m.n);t(m.t||m.d2||'')}
 for(const l of Object.values(REPLIK))(Array.isArray(l)?l:[]).forEach(t);
 for(const q of TQ)for(const v of Object.values(q))(Array.isArray(v)?v:[v]).forEach(v=>typeof v=='string'&&/ /.test(v)&&t(v))});
const spill=[],kolla=async(n,bild)=>{await p.waitForTimeout(60);spill.push(...await p.evaluate(n=>{const f=[];if(document.documentElement.scrollWidth>innerWidth)f.push(n+': sidan är för bred');
 for(const e of document.querySelectorAll('button,b,span,p,h2,h3,dt,dd,small')){if(!e.offsetParent||e.closest('#dev,svg'))continue;const r=e.getBoundingClientRect();if(!r.width)continue;if(e.tagName=='BUTTON'&&(e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+2)||r.right>innerWidth+1||r.left<-1)f.push(n+': '+(e.id?'#'+e.id+' ':'')+e.textContent.slice(0,60)+` (${e.scrollWidth}/${e.clientWidth} ${e.scrollHeight}/${e.clientHeight})`)}const h=$('where').getBoundingClientRect(),q=$('purse').getBoundingClientRect(),g=document.createRange();g.selectNodeContents($('where'));if(!$('sheet').hidden&&h.width&&g.getBoundingClientRect().right>q.left)f.push(n+': rubriken krockar med pengarna');return f},n));if(UT&&bild)await p.screenshot({path:`${UT}/${n.replace(/\W+/g,'_')}.png`})};
const sidor=async(v,ny)=>{for(const t of ['up','rb','qu','ms','ac','sk','ho']){const ok=await p.evaluate(([t,ny])=>{try{if(ny){if(t=='sk')return false;marsVerkstad()}else mode='shop';if($('tab-'+t).hidden)return false;openPage(t);return true}catch(e){return false}},[t,ny]);if(ok)await kolla(v+' '+t,1)}};
// 2. menyerna, från en ny spelare till en som har allt, på jorden och månen
for(const läge of ['ny','mitt','allt'])for(const w of [0,1]){await p.evaluate(([l,w])=>{closePage();S=structuredClone(fresh);if(w)setWorld(1);S.w=w;if(l!='ny'){S.reb=l=='mitt'?1:9;S.money=5e6;S.dust=5e3;S.jewels=l=='mitt'?20:5e3;S.best=S.openU=S.life=S.rebU=l=='mitt'?units(3e4):GOAL;S.st.end=1;S.ml=S.openD=S.st.mdeep=digU(l=='mitt'?9e3:17e5);S.st.runs=80;S.st.digs=80;if(l=='allt'){for(const u of UPS)S.lv[u.id]=5;for(const u of PERKS)S.pk[u.id]=1;S.hus=5;S.st.mars=1}}reset();ui()},[läge,w]);await kolla(`${läge} ${w} start`,1);await sidor(`${läge} ${w}`)
 // andra beskrivningar: varje nivå på varje köp
 await p.evaluate(()=>{for(const u of UPS)for(let l=0;l<=30;l+=1){S.lv[u.id]=l;try{const d=document.createElement('div');mode='shop';ui()}catch{}}})}
// 3. inställningarna och rutorna
await p.evaluate(()=>{closePage();S=structuredClone(fresh);S.w=0;setWorld(0);S.st.mars=1;S.st.end=1;reset();settings(true)});await kolla('inställningar',1);await p.evaluate(()=>{settings(false);S.asked=0;askRate()});await kolla('betyg',1);await p.evaluate(()=>{$('rate').hidden=true});
// 4. Mars, alla zoner och sidor
await p.evaluate(()=>{$('arr').hidden=true;nyTill()});await kolla('mars start',1);await sidor('mars ny',1);
await p.evaluate(()=>{N.reb=8;N.rub=500;N.money=1e7;N.life=N.best=N.open=MEND;for(const u of WKÖP)N.lv[u[0]]=3;for(const u of WPK)N.pk[u[0]]=1;N.klar=1;nyMark()});await kolla('mars klar',1);await sidor('mars allt',1);
const s=await p.evaluate(()=>[...saknas]);console.log('saknas',s.length);for(const t of s)console.log('  '+JSON.stringify(t).slice(0,240));console.log('får inte plats',spill.length);for(const t of new Set(spill))console.log('  '+t);
if(s.length||spill.length)process.exitCode=1;await b.close()})().catch(e=>{console.log(e);process.exit(1)});
