// Nytt versionsnummer i spelet. Kör före varje push som ändrar app/: node tools/version.js
const fs=require('fs'),path=require('path'),f=path.join(__dirname,'..','app','index.html'),s=fs.readFileSync(f,'utf8'),m=s.match(/const VERSION=(\d+),BUILT='[^']*'/);
if(!m)throw Error('hittar inte VERSION i app/index.html');
const nu=new Date().toLocaleString('en-GB',{timeZone:'Europe/Stockholm',day:'numeric',month:'short',year:'numeric',hour:'2-digit',minute:'2-digit'});
fs.writeFileSync(f,s.replace(m[0],`const VERSION=${+m[1]+1},BUILT='${nu}'`));console.log('version',+m[1]+1,nu);
