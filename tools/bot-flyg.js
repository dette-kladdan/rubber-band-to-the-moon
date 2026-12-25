// Det som bottarna gör i luften med jordens nyheter från version 237: följer uppvindar och kometer, släpper raketsteget och håller raketen rak genom atmosfären.
// Körs inne i sidan. botFlyg(tx,sk) får dit botten tänkte styra och ger tillbaka dit den ska. sk = skicklighet 0 till 1. Sätter även inp.down när steget ska släppas
module.exports=`void(window.botFlyg=(tx,sk)=>{
 const g=()=>Math.sqrt(-2*Math.log(Math.random()+1e-9))*Math.cos(6.283*Math.random());
 if(run.steg>0&&run.steg<RINGT){run.bS??=RINGM+g()*(.3-.24*sk);if(run.steg<=run.bS)run.bU=run.t+.3}
 if(run.bU>run.t)inp.down=false;
 if(inAir(P.y)&&P.vy>0&&!P.boost&&!P.fling){if(sk<=0)return tx;if(!(run.bT>run.t)){run.bT=run.t+.34-.24*sk;run.bX=clamp(-(P.lut*1.6+P.lutV*.55)*(.35+.65*sk),-1,1)/.17}return P.x+run.bX}
 if(run.kom||sk<=0)return tx;
 const k=items.find(i=>i.k=='kom'&&i.y>P.y&&i.y<cam+H/PX);if(k&&(k.b??=Math.random()<.35+.6*sk))return k.x+k.vx*.3;
 const w=run.vindar.find(w=>P.y>w.y-14&&P.y<w.y+w.h);if(w&&(w.b??=Math.random()<.4+.6*sk))return vindX(w,Math.max(w.y,P.y+P.vy*.2))+(w.j??=g()*(1.2-sk));
 return tx})`;
