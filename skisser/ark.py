import os
from PIL import Image,ImageDraw,ImageFont
import glob
S=os.environ['S']+'/hus/'
fs=[f for f in glob.glob('/usr/share/fonts/**/*.ttf',recursive=True) if 'Bold' in f and ('DejaVuSans-Bold.' in f or 'LiberationSans-Bold.' in f)]
F=ImageFont.truetype(fs[0],38)
def ark(namn,pre,tx,kol,topp=0):
    w,h=480,int(480*14.4/11.4);im=[Image.open(f'{S}{pre}{i}.png').convert('RGB').resize((w,h)) for i in range(len(tx))]
    im=[x.crop((0,topp,w,h)) for x in im];h-=topp;g=18;r=-(-len(tx)//kol)
    o=Image.new('RGB',(kol*(w+g)+g,r*(h+72+g)+g),'#fffdf6');d=ImageDraw.Draw(o)
    for i,t in enumerate(tx):
        x=g+i%kol*(w+g);y=g+i//kol*(h+72+g);o.paste(im[i],(x,y));d.text((x+w/2,y+h+38),t,font=F,fill='#23233f',anchor='mm')
    o.save(S+namn)
ark('steg.png','s',['1. Pinntält','2. Riktigt tält','3. Koja','4. Liten stuga','5. Stort hus','6. Tomteslottet'],2,40)
ark('dekor.png','d',['Utan dekorationer','Gult och blommor','Rosa fönsterbrädor','Allt på en gång'],2,170)
