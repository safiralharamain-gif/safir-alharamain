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
 im.thumbnail((630,464),Image.Resampling.LANCZOS)
 x=18+(630-im.width)//2;y=22+(464-im.height)//2
 edge=max(6,min(16,round(min(im.size)*.045)))
 m=Image.new('L',im.size);ImageDraw.Draw(m).rounded_rectangle((edge,edge,im.width-edge-1,im.height-edge-1),radius=max(15,edge*2),fill=255)
 m=m.filter(ImageFilter.GaussianBlur(edge*.8));im.putalpha(ImageChops.multiply(im.getchannel('A'),m));out.paste(im,(x,y),im)
original=Image.open(root/'logowide.png').convert('RGBA')
logo=original.crop((0,0,455,458));logo.thumbnail((66,66),Image.Resampling.LANCZOS)
word=original.crop((530,0,1100,245));word.thumbnail((91,36),Image.Resampling.LANCZOS)
owner=Image.open(root/'media/ahmed-ihram-original.webp').convert('RGB');owner.thumbnail((100,100),Image.Resampling.LANCZOS)
owner_mask=Image.new('L',owner.size);ImageDraw.Draw(owner_mask).ellipse((0,0,owner.width-1,owner.height-1),fill=255)
def header(img):
 img.paste(logo,(1000,13),logo);img.paste(word,(1069,15),word)
 d=ImageDraw.Draw(img);fit(d,'الرحلات',(1160,48),90,23,'#bd9447',True);d.line((670,86,1160,86),fill='#c8ab72',width=3)
def footer(img):
 d=ImageDraw.Draw(img);d.ellipse((22,500,132,610),fill='#c2a46c');img.paste(owner,(27,505),owner_mask)
 d.text((148,553),'01150337383',font=font(25,True),fill=gold,anchor='la')
 fit(d,'باقي التفاصيل على سفير',(646,553),310,22,gold,True)
 fit(d,'رحلة تليق بمقامك',(646,579),310,24,ink,True)
manifest={}
for path in sorted((root/'services').glob('trip-*.html')):
 s=Page();s.feed(path.read_text());title=s.meta['og:title'];name=title.removeprefix('رحلة سابقة: ').split(' | سفير الرحلات')[0];parts=name.split(' · ',1);name=parts[0];date=parts[1] if len(parts)>1 else ''
 # Existing Africano photograph has a prominent person; use the existing
 # generic travel illustration instead, not a purported Africano photograph.
 source='services/'+s.photos[0];shown=source
 if shown.endswith('/africano.jpg'):shown='services/assets/img/travel-trips.png'
 img=Image.new('RGB',(1200,630),'#f7f3ea');d=ImageDraw.Draw(img);d.rounded_rectangle((10,10,1190,620),radius=32,outline='#c8ab72',width=2)
 visual(img,shown);header(img);d=ImageDraw.Draw(img)
 fit(d,'رحلة سابقة',(1160,124),495,31,gold,True)
 fit(d,name,(1160,201),495,53,ink,True)
 if date:fit(d,date,(1160,296),495,34,gold,True)
 duration=re.search(r'<p class="domLine37"><b>مدة الرحلة</b><span>(.*?)</span>',path.read_text())
 if duration and re.fullmatch(r'[^<>]{1,80}',duration[1]):fit(d,html.unescape(duration[1]),(1160,407),495,32,ink,True)
 else:fit(d,'من أرشيف رحلات سفير',(1160,407),495,32,ink,True)
 d.rounded_rectangle((660,525,1165,610),radius=20,fill=ink)
 d.text((912,526),'رحلة سابقة - للاطلاع بس',font=font(22,True),fill='#F4E7CF',anchor='ma',direction='rtl',language='ar')
 d.text((912,553),'مش عرض متاح دلوقتي',font=font(32,True),fill='white',anchor='ma',direction='rtl',language='ar')
 fit(d,'صورة توضيحية للوجهة',(646,477),630,23,gold,True)
 footer(img)
 target='media/og/archive-'+path.stem.removeprefix('trip-')+'-286.jpg'
 img.save(root/target,quality=94,subsampling=0,optimize=True,progressive=True)
 manifest[path.name]={'image':target,'source':shown,'originalPagePhoto':source,'title':title,'date':date,'width':1200,'height':630,'sha256':hashlib.sha256((root/target).read_bytes()).hexdigest()}
(root/'services/archive-share286-manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
