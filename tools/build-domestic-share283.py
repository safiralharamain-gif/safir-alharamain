"""Build 3 room-specific, Umrah-matched noindex share links for each published domestic offer.
Uses existing licensed destination art, with author, source and license retained.
Run whenever the domestic catalog or approved nature registry changes.
Static image describes the dated published offer, not current availability.
"""
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont,ImageFilter,ImageChops
import json,hashlib,html,datetime,re
from zoneinfo import ZoneInfo
from urllib.parse import quote,urlencode
root=Path(__file__).resolve().parents[1]/'umrah-catalogue/web-r1';services=root/'services'
BASE='https://safiralharamain.com/umrah-catalogue/web-r1/'
cream='#F8F5EE';ink='#1F2B2B';gold='#795B2C';champagne='#C2A46C'
records=json.JSONDecoder().raw_decode((services/'domestic149.js').read_text().split('const cfg=',1)[1])[0]['records']
feed=json.JSONDecoder().raw_decode((root/'data.js').read_text().split('const bundledFeed=',1)[1])[0]
companies={str(p['license']):{'company':p['name'],'logo':p['logo']} for p in feed['profiles'] if p.get('license') and p.get('name') and (p.get('logoChecked') or p.get('verifiedDate')) and p.get('logoSource') and re.fullmatch(r'firm[0-9]+\.png',p.get('logo','')) and (root/p['logo']).is_file()}
def company_logo(r):
 p=companies.get(str(r.get('registeredLicense')),{});return p.get('logo','') if p.get('company')==r.get('companyName') else ''
art=json.JSONDecoder().raw_decode((services/'domestic-visual190.js').read_text().split('const art=Object.freeze(',1)[1])[0]
registry=json.loads((services/'domestic-islamic282.js').read_text().split('/* APPROVALS_BEGIN */',1)[1].split('/* APPROVALS_END */',1)[0])
today=datetime.datetime.now(ZoneInfo('Africa/Cairo')).date().isoformat()
def verified(r):
 a=registry.get(r['id'],{})
 return a.get('status')=='approved' and a.get('record')==r and re.fullmatch(r'\d{4}-\d{2}-\d{2}',a.get('verifiedOn','')) and a['verifiedOn']<=today<=r['departureDate'] and set(a.get('details',{}))=={'music','prayer','privacy','activities','swimming','groups'} and all(isinstance(x,str) and x.strip() and len(x)<=300 for x in a['details'].values())
def font(n,b=False):return ImageFont.truetype(str(root/('bold.ttf' if b else 'reg.ttf')),n)
def fit(d,s,pos,w,n,fill=ink,b=False):
 while n>16 and d.textlength(s,font=font(n,b),direction='rtl')>w:n-=2
 assert d.textlength(s,font=font(n,b),direction='rtl')<=w,s
 d.text(pos,s,font=font(n,b),fill=fill,direction='rtl',anchor='ra')
 return d.textlength(s,font=font(n,b),direction='rtl')
def arabic_date(s):
 d=datetime.date.fromisoformat(s);months=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];return f'{d.day} {months[d.month-1]} {d.year}'.translate(str.maketrans('0123456789','٠١٢٣٤٥٦٧٨٩'))
def visual(out,src):
 im=Image.open(services/src).convert('RGBA')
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
 fit(d,'باقي التفاصيل على سفير',(646,553),310,18,gold,True)
 fit(d,'رحلة تليق بمقامك',(646,579),310,21,ink,True)
manifest={};sharemap={}
for r in records:
 id=r['id'];assert re.fullmatch('[a-z0-9-]+',id)
 k={'سيوة':'oasis','الأقصر':'temple','الأقصر وأسوان':'nile','أسوان':'nubia'}[r['destination']];a=art[k];src=a.get('wide',a['src']);credit=a['credit'];assert a['license']=='CC BY 4.0'
 commons='https://commons.wikimedia.org/wiki/File:'+quote(a['source'])
 basis='variable' if r.get('priceBasis') else 'published'
 for tier,room in [('single','فردي'),('double','ثنائي'),('triple','ثلاثي/عائلي' if 'triple_family' in r['roomPricesEGP'] else 'ثلاثي')]:
  value=r['roomPricesEGP'].get(tier,r['roomPricesEGP'].get('triple_family') if tier=='triple' else None)
  assert isinstance(value,int) and value>0
  img=Image.new('RGB',(1200,630),'#f7f3ea');d=ImageDraw.Draw(img);d.rounded_rectangle((10,10,1190,620),radius=32,outline='#c8ab72',width=2)
  visual(img,src);header(img);d=ImageDraw.Draw(img)
  if verified(r):d.rounded_rectangle((20,40,385,88),radius=12,fill='#287A50');fit(d,'بالضوابط الإسلامية',(360,44),320,30,'white',True)
  # Same right/left grid, font files, soft photo, gold detail labels and
  # dark centered room-price panel as the approved Umrah share artwork.
  fit(d,r['title'],(1160,104),495,42,b=True)
  fit(d,arabic_date(r['departureDate']),(1160,168),495,31,gold,True)
  fit(d,('مدة الإقامة: ' if r['departureDate']!=r['start'] else '')+str(r['days'])+' أيام / '+str(r['nights'])+' ليالي',(1160,216),495,27,b=True)
  fit(d,'مكان الإقامة',(1160,261),495,20,gold)
  fit(d,r['property'],(1160,290),495,31,b=True)
  fit(d,'الانطلاق',(1160,343),495,20,gold)
  fit(d,r['origin'],(1160,373),495,29,b=True)
  mark=company_logo(r)
  width=fit(d,r['companyName'],(1160,419),375 if mark else 495,25,gold,True)
  if mark:
   stamp=Image.open(root/mark).convert('RGBA');stamp.thumbnail((100,38),Image.Resampling.LANCZOS)
   img.paste(stamp,(round(1160-width-10-stamp.width),414+(38-stamp.height)//2),stamp)
  note='التوافر عند الاستفسار'
  if r.get('priceBasisConflict'):note='القطار: أساس متعارض 2,900 أو 4,200 ج'
  elif r.get('priceBasis'):note='النقل متغير حسب تذكرة القطار'
  fit(d,note,(1160,471),495,22,gold,True)
  d.rounded_rectangle((660,525,1165,610),radius=20,fill=ink)
  d.text((912,526),'سعر الفرد المعلن - '+room,font=font(20,True),fill='#F4E7CF',anchor='ma',direction='rtl',language='ar')
  d.text((912,550),format(value,',')+' ج',font=font(36,True),fill='white',anchor='ma',direction='rtl',language='ar')
  fit(d,'صورة للوجهة، مش مكان الإقامة',(646,466),630,18,gold,True)
  d.text((646,493),credit+' · resized/soft edge',font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',15),anchor='ra',fill=ink)
  footer(img)
  temp=root/'media/og'/('domestic-'+id+'-'+tier+'.jpg');img.save(temp,quality=92,subsampling=0,optimize=True,progressive=True)
  sha=hashlib.sha256(temp.read_bytes()).hexdigest();imagepath='media/og/domestic-'+id+'-'+tier+'-'+sha[:12]+'.jpg';temp.replace(root/imagepath)
  path='services/domestic-share/'+id+'/'+tier+'.html';p=root/path;p.parent.mkdir(parents=True,exist_ok=True)
  url=BASE+path;target=BASE+'services/travel.html?'+urlencode({'offer':id,'room':tier,'basis':basis})
  title=r['title']+' | '+room+' | سفير الرحلات'
  description='السفر '+r['departureDate']+(' · الإقامة '+r['start']+' إلى '+r['end'] if r['departureDate']!=r['start'] else '')+' · '+r['property']+' · '+format(value,',')+' جنيه للفرد، سعر '+room+' المعلن للرحلة دي. '+note+'؛ شوف التفاصيل الحالية داخل سفير.'
  if verified(r):description='بالضوابط الإسلامية · '+description
  attr=html.escape;alt=a['label']+'؛ '+credit+'؛ مش صورة مكان الإقامة'
  p.write_text(f'''<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><meta name="referrer" content="no-referrer"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; base-uri 'none'; form-action 'none'"><title>{attr(title)}</title><meta name="description" content="{attr(description)}"><link rel="canonical" href="{attr(target)}"><meta property="og:type" content="website"><meta property="og:site_name" content="سفير الرحلات"><meta property="og:locale" content="ar_EG"><meta property="og:title" content="{attr(title)}"><meta property="og:description" content="{attr(description)}"><meta property="og:url" content="{attr(url)}"><meta property="og:image" content="{BASE+imagepath}"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="{attr(alt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{attr(title)}"><meta name="twitter:description" content="{attr(description)}"><meta name="twitter:image" content="{BASE+imagepath}"><meta http-equiv="refresh" content="0;url={attr(target)}"><style>body{{font:18px system-ui;background:#f8f5ee;color:#202b2b;text-align:center;margin:24px}}img{{max-width:100%;width:800px;height:auto}}a{{color:#795b2c}}</style></head><body><h1>{attr(title)}</h1><p>{attr(description)}</p><img src="{BASE+imagepath}" alt="{attr(alt)}" width="1200" height="630"><p><a href="{attr(target)}">افتح تفاصيل الرحلة</a></p><p>الصورة: <a href="{commons}">{attr(credit)}</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>؛ تم تصغيرها وتنعيم الحواف.</p></body></html>\n''')
  manifest[path]={'id':id,'room':tier,'basis':basis,'price':value,'target':target,'image':imagepath,'sha256':sha,'source':src,'credit':credit,'sourceUrl':commons,'approved':bool(verified(r)),'companyLogo':mark}
  sharemap.setdefault(id,{'record':r,'approved':bool(verified(r)),'links':{},'images':{}})['links'][tier]=BASE+path
  sharemap[id]['images'][tier]='/umrah-catalogue/web-r1/'+imagepath
(services/'domestic-share283-manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
(services/'domestic-share283.js').write_text('/* Generated stable public share links; exact verified domestic company logos. */\nwindow.SafirDomesticShare283=Object.freeze('+json.dumps(sharemap,ensure_ascii=False,separators=(',',':'))+');\nwindow.SafirDomesticCompanyLogo287=Object.freeze('+json.dumps({str(r['registeredLicense']):companies[str(r['registeredLicense'])] for r in records if company_logo(r)},ensure_ascii=False,separators=(',',':'))+');\n')
