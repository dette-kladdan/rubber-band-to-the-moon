const {chromium}=require('playwright');(async()=>{const b=await chromium.launch(),p=await b.newPage({viewport:{width:360,height:640}});p.on('pageerror',e=>console.log('ERR',e.stack));
await p.goto(require('url').pathToFileURL(require('path').join(__dirname,'..','app','index.html')).href);await p.waitForTimeout(300);
await p.evaluate(()=>{S.money=5e6;S.dust=500;reset()});await p.click('#open');for(const u of ['motor','ram','band'])await p.click('#up-'+u);await p.click('#tab-rb');await p.click('#up-coinx');await p.click('#up-boost');
await p.reload();console.log('sparat',await p.evaluate(()=>[S.lv.motor,S.lv.ram,S.pk.coinx,S.pk.boost].join()));
// lagg i flykt på slutet av resan
await p.evaluate(()=>{for(const u of UPS)S.lv[u.id]=u.max;S.best=9e3;devU=9900;reset();pull={x:0,y:-2.2};charge=.5;launch();inp.down=true});await p.waitForFunction(()=>mode=='shop',null,{timeout:40000});console.log('kant:',await p.evaluate(()=>[$('title').textContent,S.st.end,document.documentElement.scrollWidth]));
await p.evaluate(()=>dev());await p.click('[data-dev=wipe]');console.log('ett tryck',await p.evaluate(()=>S.lv.motor));await p.click('[data-dev=wipe]');console.log('två',await p.evaluate(()=>[S.lv.motor,S.money,S.dust,S.best,mode]));await p.reload();console.log('efter omladdning',await p.evaluate(()=>[S.money,S.best]));await b.close()})().catch(e=>{console.log(e);process.exit(1)})
