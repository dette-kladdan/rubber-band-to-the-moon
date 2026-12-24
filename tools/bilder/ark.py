# python3 tools/bilder/ark.py <ut.png> <antal per rad> <bild> <bild> ...: lägger ihop bilder till ett ark (kräver Pillow)
import sys
from PIL import Image
ut,n,b=sys.argv[1],int(sys.argv[2]),[Image.open(f).convert('RGB') for f in sys.argv[3:]]
w,h=b[0].size
o=Image.new('RGB',(w*n,h*-(-len(b)//n)))
for i,x in enumerate(b):o.paste(x,(i%n*w,i//n*h))
o.save(ut)
