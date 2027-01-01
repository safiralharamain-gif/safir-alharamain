"""Rebuild public archive share cards from the existing archive illustrations.
No inferred dates, offers, people added or prices. Existing page photos are
illustrations only, not proof of a particular departure or current availability."""
from pathlib import Path
from html.parser import HTMLParser
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageChops
import re,hashlib,json,html
root=Path(__file__).resolve().parents[1]/'umrah-catalogue/web-r1'
BASE='https://safiralharamain.com/umrah-catalogue/web-r1/'
cream='#F8F5EE';ink='#1F2B2B';gold='#795B2C';champagne='#C2A46C'
class Page(HTMLParser):
 def __init__(self): super().__init__();self.meta={};self.photos=[]
 def handle_starttag(self,t,a):
  a=dict(a)
  if t=='meta' and a.get('property','').startswith('og:'):self.meta[a['property']]=a.get('content')
  if t=='img' and 'assets/img/inside-trip-imgs/' in a.get('src',''): self.photos.append(a['src'])
def font(n,b=False):return ImageFont.truetype(str(root/('bold.ttf' if b else 'reg.ttf')),n)
def fit(d,s,pos,w,n,fill=ink,b=False):
 while n>22 and d.textlength(s,font=font(n,b),direction='rtl')>w:n-=2
 assert d.textlength(s,font=font(n,b),direction='rtl')<=w,(s,n,w)
 d.text(pos,s,font=font(n,b),fill=fill,direction='rtl',anchor='ra')
def visual(out,src):
 im=Image.open(root/src).convert('RGBA')
 im.thumbnail((720,532),Image.Resampling.LANCZOS)
 x=38+(720-im.width)//2;y=116+(532-im.height)//2
 # Uncropped whole picture; cloud blends into warm background.
 m=Image.new('L',im.size);md=ImageDraw.Draw(m);md.rounded_rectangle((3,3,im.width-4,im.height-4),radius=min(56,min(im.size)//7),fill=255)
 m=m.filter(ImageFilter.GaussianBlur(7));im.putalpha(ImageChops.multiply(im.getchannel('A'),m))
 shadow=Image.new('RGBA',im.size,(89,70,40,0));shadow.putalpha(im.getchannel('A').point(lambda a:int(a*.19)));shadow=shadow.filter(ImageFilter.GaussianBlur(11))
 out.paste(shadow,(x+4,y+9),shadow);out.paste(im,(x,y),im)
logo=Image.open(root/'logowide.png').convert('RGBA').crop((0,0,455,458));logo.thumbnail((110,110),Image.Resampling.LANCZOS)
manifest={}
for path in sorted((root/'services').glob('trip-*.html')):
 s=Page();s.feed(path.read_text());title=s.meta['og:title'];name=title.removeprefix('رحلة سابقة: ').split(' | سفير الرحلات')[0];parts=name.split(' · ',1);name=parts[0];date=parts[1] if len(parts)>1 else ''
 # Existing Africano photograph has a prominent person; use the existing
 # generic travel illustration instead, not a purported Africano photograph.
 source='services/'+s.photos[0];shown=source
 if shown.endswith('/africano.jpg'):shown='services/assets/img/travel-trips.png'
 img=Image.new('RGB',(1600,840),cream);d=ImageDraw.Draw(img);d.rounded_rectangle((19,19,1580,820),radius=56,outline=champagne,width=3)
 visual(img,shown)
 img.paste(logo,(1400,62),logo);d=ImageDraw.Draw(img)
 fit(d,'سفير الرحلات',(1375,80),555,49,b=True)
 d.rounded_rectangle((1100,205,1510,281),radius=32,fill=ink)
 fit(d,'رحلة سابقة',(1472,220),340,43,'white',True)
 fit(d,name,(1510,338),670,72,b=True)
 if date:fit(d,date,(1510,451),670,44,gold,True)
 fit(d,'للّاطلاع بس، مش عرض متاح دلوقتي',(1510,566),670,37,gold)
 fit(d,'باقي التفاصيل على سفير',(1510,665),670,38,b=True)
 fit(d,'صورة توضيحية',(750,692),700,30,gold)
 d.text((400,767),'safiralharamain.com',font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',29),anchor='mm',fill=ink)
 target='media/og/archive-'+path.stem.removeprefix('trip-')+'-281.jpg'
 img.save(root/target,quality=94,subsampling=0,optimize=True,progressive=True)
 manifest[path.name]={'image':target,'source':shown,'originalPagePhoto':source,'title':title,'date':date,'width':1600,'height':840,'sha256':hashlib.sha256((root/target).read_bytes()).hexdigest()}
(root/'services/archive-share281-manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
