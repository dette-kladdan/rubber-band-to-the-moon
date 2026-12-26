// Det som bottarna gör i luften med jordens nyheter från version 237: följer uppvindar och kometer, släpper raketsteget och siktar på eldringarna i atmosfären.
// Körs inne i sidan. botFlyg(tx,sk) får dit botten tänkte styra och ger tillbaka dit den ska. sk = skicklighet 0 till 1. Sätter även inp.down när steget ska släppas
module.exports=`void(window.botFlyg=(tx,sk)=>{
 const g=()=>Math.sqrt(-2*Math.log(Math.random()+1e-9))*Math.cos(6.283*Math.random());
 if(run.steg>0&&run.steg<RINGT){run.bS??=RINGM+g()*(.3-.24*sk);if(run.steg<=run.bS)run.bU=run.t+.3}
 if(run.bU>run.t)inp.down=false;
 // Sörjan och rymden styrs som en människa: tittar upp var tredje tiondel, siktar på något som syns och lite fel (version 271, ägaren kom 13 000 km med sparfilen som boten nådde månen med)
 if(!WO&&P.y>AIR0-10&&P.vy>0&&!inSk(P.y)&&!run.kom&&sk>0){if(run.bN===undefined||run.t>=run.bN){run.bN=run.t+.3+.1/(sk+.2);const top=cam+H/PX,syns=x=>Math.abs(x-camX)<V,e=run.eld?.find(o=>!o.k&&o.y>P.y&&o.y<top),w=run.vindar.find(w=>P.y<w.y+w.h-3&&w.y<top-6&&syns(vindX(w,Math.max(w.y,P.y)))),k=items.find(i=>(i.k=='star'||i.k=='kom')&&i.y>P.y+2&&i.y<top&&syns(i.x));
  run.bX=(P.y<AIR1&&e?e.x:k&&(k.b??=Math.random()<.3+.5*sk)?k.x+k.vx*.4:w?vindX(w,Math.max(w.y+2,P.y+run.vs*.25)):tx)+(Math.random()+Math.random()-1)*(3.6-2.8*sk)}return run.bX}
 if(inAir(P.y)&&P.vy>0){if(sk<=0||!run.eld)return tx;const o=run.eld.find(o=>!o.k);return o?o.x+(o.j??=g()*2.6*(1.15-sk)):tx}
 if(run.kom||sk<=0)return tx;
 const s=items.find(i=>(i.k=='star'||i.k=='fyr')&&i.y>P.y&&i.y<cam+H/PX);if(s&&(s.b??=Math.random()<.3+.6*sk))return s.x+s.vx*(s.y-P.y)/(pilV()-s.vy)+(s.j??=g()*(1.2-sk));
 const k=items.find(i=>i.k=='kom'&&i.y>P.y&&i.y<cam+H/PX);if(k&&(k.b??=Math.random()<.35+.6*sk))return k.x+k.vx*.3;
 const w=run.vindar.find(w=>P.y>w.y-(w.sol?40:14)&&P.y<w.y+w.h);if(w&&(w.b??=Math.random()<.4+.6*sk))return vindX(w,Math.max(w.y,P.y+run.vs*.2))+(w.j??=g()*(1.2-sk));
 return tx})`;
