// Bottarnas sparfiler i fuskmenyn: två bottar spelar till månen, och varje Rebirth sparas på raden "const BOTS=" i app/index.html.
// Kör om när balansen har ändrats: node tools/bot-saves.js   (ett par minuter). Eller med två färdiga filer från SPARA=1 bot-panel.js: node tools/bot-saves.js <vanlig.json> <snabb.json>
// Två sparfiler per varv (ägarens önskemål): när varvet börjar, och precis innan nästa Rebirth (e = 1). Sist en före flygningen till månen eller grävningen till kärnan
const fs=require('fs'),path=require('path'),{execFile}=require('child_process'),fil=path.join(__dirname,'..','app','index.html'),arg=process.argv.slice(2);
// b = vilken lista i menyn (BOTTAR i spelet): 0 den vanliga spelaren, 1 samma spelare som gör Rebirth så fort det går
const KOR=[{},{OM:'0',VINST:'1'}],kor=(env,i)=>arg[i]?Promise.resolve(JSON.parse(fs.readFileSync(arg[i]))):new Promise((ok,fel)=>execFile('node',[path.join(__dirname,'bot-panel.js'),'1','3','1100'],{env:{...process.env,...env,SPARA:'1'},maxBuffer:1e8},(e,ut)=>e?fel(e):ok(JSON.parse(ut))));
// Bara det som inte är noll, så att raden blir kort
const kort=o=>Object.fromEntries(Object.entries(o).filter(([k,v])=>v!==0&&v!==false&&k!='seen').map(([k,v])=>[k,v&&typeof v=='object'?kort(v):typeof v=='number'?+v.toPrecision(7):v]));
// node tools/bot-saves.js månen gör om bara månens bottar, raden "const MBOTS=" (en minut)
const månen=()=>{const os=require('os'),en=(b,env,min)=>new Promise((ok,fel)=>{const ut=path.join(os.tmpdir(),`mbot${process.pid}-${b}.json`);execFile('node',[path.join(__dirname,'moon-bot.js'),'1',min],{env:{...process.env,...env,SPARA:ut}},e=>{if(e)return fel(e);const l=JSON.parse(fs.readFileSync(ut));fs.unlinkSync(ut);ok(l.map(x=>({b,n:x.n,...(x.e?{e:1}:{}),t:x.t,s:{...kort(x.s),adAt:x.s.time}})))})});
 return Promise.all([en(2,{RAK:'1'},'1500'),en(3,{RAK:'1',SNABB:'1'},'1500')]).then(l=>{const rad='const MBOTS='+JSON.stringify(l.flat())+';',s=fs.readFileSync(fil,'utf8');if(!/^const MBOTS=.*$/m.test(s))throw Error('Hittar inte raden const MBOTS=');fs.writeFileSync(fil,s.replace(/^const MBOTS=.*$/m,()=>rad));for(const d of l)console.log(d.map(x=>x.n+(x.e?' slut':'')+' efter '+Math.round(x.t/60)+' min').join(', '));console.log(rad.length,'tecken')})};
if(arg[0]=='månen')månen();else (async()=>{const alla=await Promise.all(KOR.map(kor));if(alla.some(d=>d.spar?.at(-1)?.n!='moon')){console.error('En bot nådde inte månen');process.exit(1)}
 // Boten nådde månen på en lyckoflygning av många. "Right before the Moon" får 5 nivåer till, så att även en vanlig spelare når fram om hen trycker på raketknappen (version 271, ägaren kom 13 000 km)
 for(const d of alla)for(const x of d.spar)if(x.n=='moon')for(const k of ['motor','tank','band','wing'])x.s.lv[k]+=5;
 const rad='const BOTS='+JSON.stringify(alla.flatMap((d,b)=>d.spar.map(x=>({b,n:x.n,...(x.e?{e:1}:{}),t:x.t,s:{...kort(x.s),adAt:x.s.time}}))))+';',s=fs.readFileSync(fil,'utf8');
 if(!/^const BOTS=.*$/m.test(s)){console.error('Hittar inte raden const BOTS=');process.exit(1)}
 fs.writeFileSync(fil,s.replace(/^const BOTS=.*$/m,()=>rad));for(const d of alla)console.log(d.spar.map(x=>x.n+(x.e?' slut':'')+' efter '+Math.round(x.t/60)+' min').join(', '));console.log(rad.length,'tecken')})();
