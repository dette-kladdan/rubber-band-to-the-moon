// Bottarnas sparfiler i fuskmenyn: två bottar spelar till månen, och varje Rebirth sparas på raden "const BOTS=" i app/index.html.
// Kör om när balansen har ändrats: node tools/bot-saves.js (en minut)
// Två sparfiler per varv (ägarens önskemål): när varvet börjar, och precis innan nästa Rebirth (e = 1). Sist en före flygningen till månen eller grävningen till kärnan
const fs=require('fs'),path=require('path'),{execFile}=require('child_process'),fil=path.join(__dirname,'..','app','index.html'),arg=process.argv.slice(2);
// b = vilken lista i menyn (BOTTAR i spelet): 0 den vanliga spelaren, 1 en som väjer för nästan allt
const kör=sk=>new Promise((ok,fel)=>{const ut=path.join(require('os').tmpdir(),`jbot${process.pid}-${sk}.json`);execFile('node',[path.join(__dirname,'balance-bot.js'),sk,'1500'],{env:{...process.env,SPARA:ut}},e=>{if(e)return fel(e);const l=JSON.parse(fs.readFileSync(ut));fs.unlinkSync(ut);ok(l)})});
// Bara det som inte är noll, så att raden blir kort
const kort=o=>Object.fromEntries(Object.entries(o).filter(([k,v])=>v!==0&&v!==false&&k!='seen').map(([k,v])=>[k,v&&typeof v=='object'?kort(v):typeof v=='number'?+v.toPrecision(7):v]));
// node tools/bot-saves.js månen gör om bara månens bottar, raden "const MBOTS=" (en minut)
const månen=()=>{const os=require('os'),en=(b,env,min)=>new Promise((ok,fel)=>{const ut=path.join(os.tmpdir(),`mbot${process.pid}-${b}.json`);execFile('node',[path.join(__dirname,'moon-bot.js'),'1',min],{env:{...process.env,...env,SPARA:ut}},e=>{if(e)return fel(e);const l=JSON.parse(fs.readFileSync(ut));fs.unlinkSync(ut);ok(l.map(x=>({b,n:x.n,...(x.e?{e:1}:{}),t:x.t,s:{...kort(x.s),adAt:x.s.time}})))})});
 return Promise.all([en(2,{RAK:'1.6',SKILL:'.5'},'1500'),en(3,{RAK:'1',SKILL:'.85'},'1500')]).then(l=>{const rad='const MBOTS='+JSON.stringify(l.flat())+';',s=fs.readFileSync(fil,'utf8');if(!/^const MBOTS=.*$/m.test(s))throw Error('Hittar inte raden const MBOTS=');fs.writeFileSync(fil,s.replace(/^const MBOTS=.*$/m,()=>rad));for(const d of l)console.log(d.map(x=>x.n+(x.e?' slut':'')+' efter '+Math.round(x.t/60)+' min').join(', '));console.log(rad.length,'tecken')})};
// node tools/bot-saves.js mars gör om bara Mars bottar, raden "const NBOTS=" (en minut)
const mars=()=>{const en=(b,frö,sk)=>new Promise((ok,fel)=>{const ut=path.join(require('os').tmpdir(),`nbot${process.pid}-${b}.json`);execFile('node',[path.join(__dirname,'mars-bot.js'),frö,sk,'100','30'],{env:{...process.env,SPARA:ut}},e=>{if(e)return fel(e);const l=JSON.parse(fs.readFileSync(ut));fs.unlinkSync(ut);if(l.at(-1)?.n!='top')return fel(Error('En bot nådde inte toppen'));
  // Botten når toppen på en lyckokörning. Fem nivåer till, så att en vanlig spelare också når fram
  for(const x of l)if(x.n=='top')for(const k of ['band','hjul','motor','tank','ratt'])x.s.lv[k]=Math.min(40,x.s.lv[k]+5);ok(l.map(x=>({b,n:x.n,...(x.e?{e:1}:{}),t:Math.round(x.t),s:{...kort(x.s),v:x.s.v,q:{}}})))})});
 return Promise.all([en(4,'1','.5'),en(5,'2','.9')]).then(l=>{const rad='const NBOTS='+JSON.stringify(l.flat())+';',s=fs.readFileSync(fil,'utf8');if(!/^const NBOTS=.*$/m.test(s))throw Error('Hittar inte raden const NBOTS=');fs.writeFileSync(fil,s.replace(/^const NBOTS=.*$/m,()=>rad));for(const d of l)console.log(d.map(x=>x.n+(x.e?' slut':'')+' efter '+Math.round(x.t/60)+' min').join(', '));console.log(rad.length,'tecken')})};
if(arg[0]=='mars')mars();else if(arg[0]=='månen')månen();else (async()=>{const alla=await Promise.all(['.5','.9'].map(kör));if(alla.some(d=>d.at(-1)?.n!='moon')){console.error('En bot nådde inte månen');process.exit(1)}
 // Boten nådde månen på en lyckoflygning av många. "Right before the Moon" får 5 nivåer till, så att även en vanlig spelare når fram (version 271, ägaren kom 13 000 km)
 for(const d of alla)for(const x of d)if(x.n=='moon')for(const k of ['motor','tank','band','wing'])x.s.lv[k]+=5;
 const rad='const BOTS='+JSON.stringify(alla.flatMap((d,b)=>d.map(x=>({b,n:x.n,...(x.e?{e:1}:{}),t:x.t,s:{...kort(x.s),adAt:x.s.time}}))))+';',s=fs.readFileSync(fil,'utf8');
 if(!/^const BOTS=.*$/m.test(s)){console.error('Hittar inte raden const BOTS=');process.exit(1)}
 fs.writeFileSync(fil,s.replace(/^const BOTS=.*$/m,()=>rad));for(const d of alla)console.log(d.map(x=>x.n+(x.e?' slut':'')+' efter '+Math.round(x.t/60)+' min').join(', '));console.log(rad.length,'tecken')})();
