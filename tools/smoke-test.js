const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:360,height:640}});p.on('pageerror',e=>console.log('ERR',e.stack));
await p.goto(require('url').pathToFileURL(require('path').join(__dirname,'..','app','index.html')).href);await p.waitForTimeout(300);
await p.evaluate(()=>{S.money=5e6;S.dust=500;S.best=100;reset()});await p.click('#open');for(const u of ['motor','ram','band'])await p.click('#up-'+u);await p.click('#tab-rb');await p.click('#up-coinx');await p.click('#up-boost');
await p.reload();console.log('sparat',await p.evaluate(()=>[S.lv.motor,S.lv.ram,S.pk.coinx,S.pk.boost].join()));
// milstolpar hämtas en gång, nivå på Head start går att sänka, okända hinder är låsta, nedslaget borrar sig ner
const kolla=(n,ok)=>{console.log(ok?'OK':'FEL',n);if(!ok)process.exitCode=1};
kolla('milstolpar',await p.evaluate(()=>{S.hit={hoop:1,burj:1};S.paid={};const d=S.dust;claimMile('hoop');claimMile('all');claimMile('all');return S.dust-d==2&&!milesReady().length}));
await p.click('#open');await p.click('#tab-rb');await p.click('[data-use=boost][data-d="-1"]');kolla('sänkt nivå',await p.evaluate(()=>S.use.boost===0&&S.pk.boost==1&&boostNow()==0));
kolla('låst hinder',await p.evaluate(()=>{S.best=60;S.lv.ram=3;return !buy('ram')&&S.lv.ram==3}));
await p.evaluate(()=>{reset();mode='fly';P.y=20;P.vy=-400;run.peak=900});await p.waitForFunction(()=>mode=='shop',null,{timeout:9000});kolla('hål i jorden',await p.evaluate(()=>S.st.deep>1000&&P.y<-30));
kolla('gammal sparfil',await p.evaluate(()=>{const d={v:3,best:2450,life:2450,lv:{},pk:{},paid:{burj:1}},was=S;load(d);const ok=Math.abs(metres(S.best)/metresV3(2450)-1)<1e-6&&S.hit.iss&&S.paid.burj;S=was;return !!ok}));
kolla('gummiband',await p.evaluate(()=>{const was=S,h=l=>{S=structuredClone(fresh);S.lv.band=l;reset();pull={x:0,y:-9};charge=.5;const F=window.FAST;window.FAST=1;launch();while(mode=='fly')step(1/60);window.FAST=F;return [maxPull(),run.peak]},a=h(0),b=h(5),c=h(15);S=was;reset();return a[1]>.3&&a[1]<2&&a[0]<b[0]&&b[0]<c[0]&&b[1]>10&&c[0]==MAXPULL}));
kolla('siktmätare',await p.evaluate(()=>{const v=[0,.2,.4,.45,.49,.5].map(n=>power(aim(n)));return v.every((x,i)=>!i||x>v[i-1])&&Math.abs(power(aim(.3))-power(aim(.7)))<1e-9&&v[5]>1.29}));
kolla('perfekt från 98 %',await p.evaluate(()=>{const was=S,t=q=>{S=structuredClone(fresh);reset();pull={x:0,y:-9};charge=q/2;launch();return S.st.perfect|0};const a=[t(.9),t(.975),t(.985),t(1)];S=was;reset();return a.join()=='0,0,1,1'}));
// lagg i flykt på slutet av resan
await p.evaluate(()=>{for(const u of UPS)S.lv[u.id]=u.max;S.best=9e3;devU=9900;reset();pull={x:0,y:-2.2};charge=.5;launch();inp.down=true});await p.waitForFunction(()=>mode=='shop',null,{timeout:40000});console.log('kant:',await p.evaluate(()=>[$('title').textContent,S.st.end,document.documentElement.scrollWidth]));
await p.evaluate(()=>dev());await p.click('[data-dev=wipe]');console.log('ett tryck',await p.evaluate(()=>S.lv.motor));await p.click('[data-dev=wipe]');console.log('två',await p.evaluate(()=>[S.lv.motor,S.money,S.dust,S.best,mode]));await p.reload();console.log('efter omladdning',await p.evaluate(()=>[S.money,S.best]));await b.close()})().catch(e=>{console.log(e);process.exit(1)})
