// Boten som flyger på jorden (version 277). Körs inne i sidan: BOTFLYG(skicklighet) startar, sedan anropas botTänk() före varje step().
// skicklighet 0 till 1: hur ofta den ser faror i tid, hur ofta den tänker om och hur bra den tajmar
module.exports = `
window.BOTFLYG=sk=>{window.BSK=sk;window.TIMQ=()=>{const r=Math.random();return r<.08+.62*sk*sk?1:r<.5+.48*sk?rnd(.3,.85):rnd(0,.4)}};
window.botN=0;window.botX=0;
window.botTänk=()=>{const sk=window.BSK;if(mode!='fly'){inp.down=false;return}
 if(run.rocket&&!run.again&&!P.fling&&(P.vy<3&&P.fuel<=0||P.fuel<=0&&P.y>AIR0-90&&P.y<AIR1))fire();
 if(P.tb>=1&&!run.ru&&P.vy>0&&(P.fuel<STAT.fuel(EL.tank)*.9)&&Math.random()<.01+.03*sk)turbo();
 if(--botN>0)return;botN=Math.round((.3-.2*sk)*60*rnd(.7,1.3));
 const v=Math.max(8,run.vs||P.vy),T=[],G=[],fri=rusar()||run.kom||P.boost>0;
 for(const i of items){const dy=i.y-P.y;if(dy<-1||dy>v*1.5)continue;
  if(i.k=='vagg'||i.k=='ask'||FOES.has(i.k)&&!(ram(i.k)==1)){if(fri||P.fling)continue;i.sett??=Math.random()<.35+.63*sk;if(i.sett)T.push(i)}
  else if(!i.got&&i.k!='fyr')G.push(i)}
 let bäst=-1e9,bx=0;for(let x=-R+1.3;x<=R-1.3;x+=.6){let p=-Math.abs(x-P.x)*.06;
  for(const i of T){const dy=i.y-P.y,t=Math.max(.02,dy/v),r=styrV(EL.wing)*Math.max(0,t-.12),px=clamp(x,P.x-r,P.x+r),ix=i.x+(i.vx||0)*t;
   if(i.k=='vagg'){const o=Math.abs(px-(i.nu??i.gx))-(i.g-.8);if(o>0)p-=(26+o*4)/(1+t*.8)}
   else{const o=i.rx+1.15-Math.abs(px-ix);if(o>0)p-=(i.k=='ask'?24:14)*Math.min(1,.4+o)/(1+t*.8)}}
  for(const i of G){const t=Math.max(.02,(i.y-P.y)/v),r=styrV(EL.wing)*t,px=clamp(x,P.x-r,P.x+r);if(Math.abs(px-i.x)<i.rx+.7+STAT.magnet(EL.magnet))p+=(i.k=='coin'?1:i.k=='tunn'?9:i.k=='skatt'?20:4)/(1+t)}
  for(const w of run.vindar)if(P.y>w.y-15&&P.y<w.y+w.h&&Math.abs(x-vindX(w,P.y+5))<vindB(w)*.7)p+=7;
  if(run.met&&iGo())for(const o of run.met){const dy=o.y-P.y,t=dy/22;if(o.k||dy<-1||t>1.3)continue;const q=o.r+1-Math.abs(x-o.x);if(q>0)p-=10*sk*q}
  if(inAir(P.y)&&run.eld){const o=run.eld.find(o=>!o.k&&o.y>P.y);if(o&&Math.abs(x-o.x)<1.6)p+=12*(.4+sk)}
  if(p>bäst){bäst=p;bx=x}}
 botX=bx+rnd(-1,1)*(1-sk)*2.2;inp.down=true;inp.cx=null;inp.x=botX-camX};
const _s=step;window.botSteg=dt=>{botTänk();if(mode=='fly')inp.x=botX-camX;step(dt)};
`;
