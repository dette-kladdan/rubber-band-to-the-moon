// Bottarnas sparfiler i fuskmenyn: en vanlig spelare spelar till månen, och varje Rebirth sparas på raden "const BOTS=" i app/index.html.
// Kör om när balansen har ändrats: node tools/bot-saves.js [frö]   (tar ungefär en minut). Eller node tools/bot-saves.js <fil.json> från SPARA=1 bot-panel.js
const fs=require('fs'),path=require('path'),{execFileSync}=require('child_process'),a=process.argv[2]||'3',fil=path.join(__dirname,'..','app','index.html');
const d=JSON.parse(a.endsWith('.json')?fs.readFileSync(a):execFileSync('node',[path.join(__dirname,'bot-panel.js'),'1',a,'500'],{env:{...process.env,SPARA:'1'},maxBuffer:1e8}));
if(!d.spar?.length||d.spar.at(-1).n!='moon'){console.error('Boten nådde inte månen');process.exit(1)}
// Bara det som inte är noll, så att raden blir kort
const kort=o=>Object.fromEntries(Object.entries(o).filter(([k,v])=>v!==0&&v!==false&&k!='seen').map(([k,v])=>[k,v&&typeof v=='object'?kort(v):typeof v=='number'?+v.toPrecision(7):v]));
const rad='const BOTS='+JSON.stringify(d.spar.map(x=>({n:x.n,t:x.t,s:{...kort(x.s),adAt:x.s.time}})))+';',s=fs.readFileSync(fil,'utf8');
if(!/^const BOTS=.*$/m.test(s)){console.error('Hittar inte raden const BOTS=');process.exit(1)}
fs.writeFileSync(fil,s.replace(/^const BOTS=.*$/m,()=>rad));console.log(d.spar.map(x=>x.n+' efter '+Math.round(x.t/60)+' min').join(', '),'|',rad.length,'tecken');
