#!/usr/bin/env python3
"""Build full-photo public link-preview JPEGs with the approved existing quad price.
Uses the exact current stable card photo and source data identity pins. No network.
"""
from pathlib import Path
from PIL import Image,ImageOps,ImageDraw,ImageFont,ImageFilter
import json,hashlib,re,io,sys
ROOT=Path(__file__).resolve().parents[1]
P=ROOT/'umrah-catalogue/web-r1'
models=json.loads((ROOT/'tools/trip-art-models269.json').read_text())
assert models['schema']==1
assert hashlib.sha256((P/'data.js').read_bytes()).hexdigest()==models['dataSha256']
logoManifest=ROOT/'tools/company-logo-pins288.json'
logoPins={}
if logoManifest.exists():
 doc=json.loads(logoManifest.read_text());assert doc['schema']==1 and doc['dataSha256']==models['dataSha256']
 logoPins=doc['pins']
 for id,v in logoPins.items():
  assert re.fullmatch(r'firm[0-9]+\.png',v['logo']) and hashlib.sha256((P/v['logo']).read_bytes()).hexdigest()==v['sha256']
def verified_stamp(id):
 v=logoPins.get(id)
 if not v:return None
 src=Image.open(P/v['logo']).convert('RGBA');src.thumbnail((100,40),Image.Resampling.LANCZOS);return src

W,H=1200,630;BG='#f7f3ea';INK='#202b2b';GOLD='#795b2c'
fonts={}
def font(n,b=True):
 key=(n,b)
 if key not in fonts:fonts[key]=ImageFont.truetype(str(P/('bold.ttf' if b else 'reg.ttf')),n)
 return fonts[key]
logo=ImageOps.contain(Image.open(P/'logowide.png').convert('RGBA'),(205,66),Image.Resampling.LANCZOS)
owner=ImageOps.contain(Image.open(P/'media/ahmed-ihram-original.webp').convert('RGB'),(100,100),Image.Resampling.LANCZOS)
owner_mask=Image.new('L',owner.size,0);ImageDraw.Draw(owner_mask).ellipse((0,0,owner.width-1,owner.height-1),fill=255)
def clean(v):
 s=str(v or '').replace('·',' - ').replace('–',' - ').replace('—',' - ').replace('،','، ')
 s=re.sub(r'\s+',' ',s).strip()
 s=re.sub(r'\s*-\s*H[-\s]*M\s*TOURS\s*$','',s,flags=re.I)
 s=re.sub(r'(?<![A-Za-z])(?:H[-\s]*M\s*TOURS)(?![A-Za-z])','إتش إم تورز',s,flags=re.I)
 s=re.sub(r'(?<![A-Za-z])(?:VIP)(?![A-Za-z])','مميز',s,flags=re.I)
 s=re.sub(r'(?<![A-Za-z])[ABC](?![A-Za-z])',lambda m:{'A':'أ','B':'ب','C':'ج'}[m.group()],s)
 s=s.replace('(راجع التسكين)','').strip()
 # Avoid static promo price/contact leakage. Keep actual hotel names/dates.
 s=re.sub(r'(?:https?://\S+|www\.\S+|\b(?:\+?20)?01[0125]\d{8}\b)','',s)
 s=re.sub(r'\s*[-|]?\s*تاريخ العودة غير معلن\s*$','',s)
 return s.strip(' -')
def known(v):
 s=clean(v)
 return '' if not s or re.match(r'^(?:غير |لم |يحتاج |الشركة غير|المدة غير |التاريخ غير )',s) else s
def lines(d,s,f,width):
 out=[];row=''
 for word in s.split():
  nxt=(row+' '+word).strip()
  if row and d.textlength(nxt,font=f,direction='rtl',language='ar')>width:out.append(row);row=word
  else:row=nxt
 if row:out.append(row)
 return out
def render(o):
 assert re.fullmatch(r'[A-Za-z0-9_-]{1,120}',o['id'])
 assert re.fullmatch(r'card-photos(?:234|253-hd)/\d{3}\.webp',o['file'])
 im=Image.new('RGB',(W,H),BG);d=ImageDraw.Draw(im);d.rounded_rectangle((10,10,1190,620),radius=32,outline='#c8ab72',width=2)
 photo=ImageOps.exif_transpose(Image.open(P/o['file'])).convert('RGB')
 scale=min(1,630/photo.width,530/photo.height);pic=photo.resize((round(photo.width*scale),round(photo.height*scale)),Image.Resampling.LANCZOS)
 edge=max(6,min(16,round(min(pic.size)*.045)));mask=Image.new('L',pic.size,0);ImageDraw.Draw(mask).rounded_rectangle((edge,edge,pic.width-edge-1,pic.height-edge-1),radius=max(15,edge*2),fill=255)
 im.paste(pic,(18+(630-pic.width)//2,22+(530-pic.height)//2),mask.filter(ImageFilter.GaussianBlur(edge*.8)))
 im.paste(logo,(1160-logo.width,13),logo);d=ImageDraw.Draw(im);d.line((670,86,1160,86),fill='#c8ab72',width=3)
 title=clean(o['title']) or 'برنامج عمرة'
 title=title.replace('شعبان واستقبال رمضان','أيام من شعبان وأيام من رمضان').replace('استقبال رمضان','أيام من شعبان وأيام من رمضان')
 date=known(o['date']);duration=known(o['duration'])
 if date and duration and duration in date:duration=''
 if date and re.search(r'[0-9٠-٩]{1,2}\s*[-]\s*[0-9٠-٩]{1,2}\s+(?:يناير|فبراير|مارس|أبريل|مايو|يونيو|يوليو|أغسطس|سبتمبر|أكتوبر|نوفمبر|ديسمبر)',title):date=''
 makkah=known(o['makkah']);madina=known(o['madina']);company=known(o['company'])
 if company=='أصل المقام - سفير الحرمين':company='أصل المقام'
 stamp=verified_stamp(o['id']) if company and company!='أصل المقام' else None
 # A confirmed no-flight qualifier has its own line, rather than breaking the title across parentheses.
 qualifier='بدون طيران' if title.endswith('(بدون طيران)') else ''
 if qualifier:title=title.removesuffix('(بدون طيران)').strip() or 'برنامج عمرة'
 rows=[(title,42,True,INK,7)]
 if qualifier:rows.append((qualifier,25,True,GOLD,5))
 if date:rows.append((date,30,True,GOLD,5))
 if duration:rows.append((duration,27,True,INK,6))
 if makkah:rows.extend([('مكة المكرمة',20,False,GOLD,1),(makkah,29,True,INK,5)])
 if madina:rows.extend([('المدينة المنورة',20,False,GOLD,1),(madina,29,True,INK,5)])
 if company:rows.append((company,24,True,GOLD,0))
 layout=None
 for k in range(100,60,-2):
  allrows=[];height=0
  for i,(text,n,b,c,gap) in enumerate(rows):
   badge=stamp is not None and company and i==len(rows)-1
   maxw=375 if badge else 488
   n=max(15,round(n*k/100));f=font(n,b);ls=lines(d,text,f,maxw)
   lineh=round(n*1.25)
   if badge:lineh=max(lineh,(-(-stamp.height//len(ls))))
   height+=len(ls)*lineh+gap
   if any(d.textlength(l,font=f,direction='rtl',language='ar')>maxw for l in ls):height=9999
   allrows.append((ls,f,lineh,c,gap,badge))
  if height<=414:layout=(allrows,height);break
 if layout is None:raise ValueError('text layout overflow '+o['id'])
 y=95+(414-layout[1])//2
 for ls,f,lineh,c,gap,badge in layout[0]:
  left=1160;ystart=y
  for line in ls:
   box=d.textbbox((1160,y),line,font=f,anchor='ra',direction='rtl',language='ar')
   if not(660<=box[0]<=box[2]<=1164 and 85<=box[1]<=box[3]<=521):raise ValueError(('text overflow',o['id'],line,box))
   left=min(left,box[0])
   d.text((1160,y),line,font=f,fill=c,anchor='ra',direction='rtl',language='ar');y+=lineh
  if badge:
   sx=left-10-stamp.width;sy=ystart+(y-ystart-stamp.height)//2
   assert sx>=660 and sy>=85 and sy+stamp.height<=521,(o['id'],sx,sy)
   im.paste(stamp,(sx,sy),stamp)
  y+=gap
 d.rounded_rectangle((660,525,1165,610),radius=20,fill=INK)
 label='سعر الفرد في الغرفة الرباعية'
 raw=o['quad'];number=f'{raw:,.0f}' if raw==int(raw) else f'{raw:,.2f}'.rstrip('0').rstrip('.')
 price=('يبدأ من ' if o['starting'] else '')+number+' ج'
 d.text((912,524),label,font=font(20),fill='#F4E7CF',anchor='ma',direction='rtl',language='ar')
 fs=36 if not o['starting'] else 33
 assert d.textlength(price,font=font(fs),direction='rtl',language='ar')<475
 box=d.textbbox((912,550),price,font=font(fs),anchor='ma',direction='rtl',language='ar')
 assert box[1]>=550 and box[3]<=606,(o['id'],price,box)
 d.text((912,550),price,font=font(fs),fill='white',anchor='ma',direction='rtl',language='ar')
 d.ellipse((22,500,132,610),fill='#c2a46c');im.paste(owner,(27,505),owner_mask);d.text((148,553),'01150337383',font=font(25),fill=GOLD,anchor='la')
 assert isinstance(o['number'],int) and 300<=o['number']<=999999999
 d.text((646,554),'باقي التفاصيل على سفير',font=font(18),fill=GOLD,anchor='ra',direction='rtl',language='ar')
 d.text((646,576),'رقم البرنامج '+str(o['number']),font=font(24),fill=INK,anchor='ra',direction='rtl',language='ar')
 stream=io.BytesIO();im.save(stream,'JPEG',quality=92,subsampling=0,optimize=True);b=stream.getvalue();h=hashlib.sha256(b).hexdigest()
 dest=P/'trip'/o['id']/f'preview-{h[:16]}.jpg';dest.parent.mkdir(parents=True,exist_ok=True);dest.write_bytes(b)
 return {'identityPin':o['identityPin'],'pricePin':o['pricePin'],'quad':o['quad'],'number':o['number'],'starting':o['starting'],'path':'/'+str(dest.relative_to(ROOT)),'sha256':h,'width':W,'height':H,'bytes':len(b),'source':o['file'],'ref':o['ref'],'companyLogo':logoPins[o['id']]['logo'] if stamp else ''}
only='--logos-only' in sys.argv;changed='--changed-only' in sys.argv
rebuild=set(models.get('rebuildIds',[])) if changed else set()
pins=json.loads((ROOT/'tools/trip-og-pins269.json').read_text())['pins'] if only or changed else {}
for o in models['programs']:
 assert isinstance(o['quad'],(int,float)) and o['quad']>0 and re.fullmatch(r'[a-f0-9]{16}',o['pricePin'])
 if only and o['id'] not in logoPins:continue
 if changed and o['id'] not in rebuild:
  prev=pins.get(o['id']);assert prev and all(prev[k]==o[k] for k in ('identityPin','pricePin','quad','number'))
  continue
 pins[o['id']]=render(o)
(ROOT/'tools/trip-og-pins269.json').write_text(json.dumps({'schema':1,'pins':pins},ensure_ascii=False,separators=(',',':'))+'\n')
print(len(pins),sum(x['bytes'] for x in pins.values()))
