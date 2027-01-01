"""Build 3 room-specific, noindex share links for each published domestic offer.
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
def visual(out,src):
 im=Image.open(services/src).convert('RGBA');im.thumbnail((720,510),Image.Resampling.LANCZOS)
 x=40+(720-im.width)//2;y=120+(510-im.height)//2
 m=Image.new('L',im.size);ImageDraw.Draw(m).rounded_rectangle((3,3,im.width-4,im.height-4),radius=min(52,min(im.size)//7),fill=255)
 m=m.filter(ImageFilter.GaussianBlur(7));im.putalpha(ImageChops.multiply(im.getchannel('A'),m));out.paste(im,(x,y),im)
logo=Image.open(root/'logowide.png').convert('RGBA').crop((0,0,455,458));logo.thumbnail((110,110),Image.Resampling.LANCZOS)
manifest={};sharemap={}
for r in records:
 id=r['id'];assert re.fullmatch('[a-z0-9-]+',id)
 k={'سيوة':'oasis','الأقصر':'temple','الأقصر وأسوان':'nile','أسوان':'nubia'}[r['destination']];a=art[k];src=a.get('wide',a['src']);credit=a['credit'];assert a['license']=='CC BY 4.0'
 commons='https://commons.wikimedia.org/wiki/File:'+quote(a['source'])
 basis='variable' if r.get('priceBasis') else 'published'
 for tier,room in [('single','فردي'),('double','ثنائي'),('triple','ثلاثي/عائلي' if 'triple_family' in r['roomPricesEGP'] else 'ثلاثي')]:
  value=r['roomPricesEGP'].get(tier,r['roomPricesEGP'].get('triple_family') if tier=='triple' else None)
  assert isinstance(value,int) and value>0
  img=Image.new('RGB',(1600,840),cream);d=ImageDraw.Draw(img);d.rounded_rectangle((19,19,1580,820),radius=56,outline=champagne,width=3)
  visual(img,src);img.paste(logo,(1400,48),logo);d=ImageDraw.Draw(img);fit(d,'سفير الرحلات',(1375,72),555,47,b=True)
  if verified(r):d.rounded_rectangle((40,134,615,198),radius=12,fill='#287A50');fit(d,'بالضوابط الإسلامية',(590,143),525,39,'white',True)
  fit(d,r['title'],(1510,185),695,60,b=True)
  fit(d,r['property'],(1510,265),695,42,b=True)
  fit(d,'السفر: '+r['departureDate'],(1510,327),695,41,gold,True)
  fit(d,('مدة الإقامة: ' if r['departureDate']!=r['start'] else '')+str(r['days'])+' أيام / '+str(r['nights'])+' ليالي',(1510,391),695,37)
  fit(d,'الانطلاق: '+r['origin'],(1510,446),695,33)
  fit(d,format(value,',')+' جنيه',(1510,498),695,70,gold,True)
  fit(d,'سعر الفرد المعلن - '+room,(1510,590),695,35,b=True)
  note='التوافر عند الاستفسار'
  if r.get('priceBasisConflict'):note='القطار: أساس متعارض 2,900 أو 4,200 ج'
  elif r.get('priceBasis'):note='النقل متغير حسب تذكرة القطار'
  fit(d,note,(1510,647),695,31,gold,True)
  fit(d,'باقي التفاصيل على سفير',(1510,714),695,37,b=True)
  fit(d,a['label'],(750,652),700,29,gold)
  fit(d,'صورة للوجهة، مش مكان الإقامة',(750,694),700,25,gold)
  d.text((400,743),credit+' · resized/soft edge',font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',22),anchor='mm',fill=ink)
  d.text((400,781),'safiralharamain.com',font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',26),anchor='mm',fill=ink)
  temp=root/'media/og'/('domestic-'+id+'-'+tier+'.jpg');img.save(temp,quality=92,subsampling=0,optimize=True,progressive=True)
  sha=hashlib.sha256(temp.read_bytes()).hexdigest();imagepath='media/og/domestic-'+id+'-'+tier+'-'+sha[:12]+'.jpg';temp.replace(root/imagepath)
  path='services/domestic-share/'+id+'/'+tier+'.html';p=root/path;p.parent.mkdir(parents=True,exist_ok=True)
  url=BASE+path;target=BASE+'services/travel.html?'+urlencode({'offer':id,'room':tier,'basis':basis})
  title=r['title']+' | '+room+' | سفير الرحلات'
  description='السفر '+r['departureDate']+(' · الإقامة '+r['start']+' إلى '+r['end'] if r['departureDate']!=r['start'] else '')+' · '+r['property']+' · '+format(value,',')+' جنيه للفرد، سعر '+room+' المعلن للرحلة دي. '+note+'؛ شوف التفاصيل الحالية داخل سفير.'
  if verified(r):description='بالضوابط الإسلامية · '+description
  attr=html.escape;alt=a['label']+'؛ '+credit+'؛ مش صورة مكان الإقامة'
  p.write_text(f'''<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><meta name="referrer" content="no-referrer"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; base-uri 'none'; form-action 'none'"><title>{attr(title)}</title><meta name="description" content="{attr(description)}"><link rel="canonical" href="{attr(target)}"><meta property="og:type" content="website"><meta property="og:site_name" content="سفير الرحلات"><meta property="og:locale" content="ar_EG"><meta property="og:title" content="{attr(title)}"><meta property="og:description" content="{attr(description)}"><meta property="og:url" content="{attr(url)}"><meta property="og:image" content="{BASE+imagepath}"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1600"><meta property="og:image:height" content="840"><meta property="og:image:alt" content="{attr(alt)}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{attr(title)}"><meta name="twitter:description" content="{attr(description)}"><meta name="twitter:image" content="{BASE+imagepath}"><meta http-equiv="refresh" content="0;url={attr(target)}"><style>body{{font:18px system-ui;background:#f8f5ee;color:#202b2b;text-align:center;margin:24px}}img{{max-width:100%;width:800px;height:auto}}a{{color:#795b2c}}</style></head><body><h1>{attr(title)}</h1><p>{attr(description)}</p><img src="{BASE+imagepath}" alt="{attr(alt)}" width="1600" height="840"><p><a href="{attr(target)}">افتح تفاصيل الرحلة</a></p><p>الصورة: <a href="{commons}">{attr(credit)}</a> · <a href="https://creativecommons.org/licenses/by/4.0/">CC BY 4.0</a>؛ تم تصغيرها وتنعيم الحواف.</p></body></html>\n''')
  manifest[path]={'id':id,'room':tier,'basis':basis,'price':value,'target':target,'image':imagepath,'sha256':sha,'source':src,'credit':credit,'sourceUrl':commons,'approved':bool(verified(r))}
  sharemap.setdefault(id,{'record':r,'approved':bool(verified(r)),'links':{}})['links'][tier]=BASE+path
(services/'domestic-share283-manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2)+'\n')
(services/'domestic-share283.js').write_text('/* Generated stable public share links. Internal routing still uses travel.html?offer. */\nwindow.SafirDomesticShare283=Object.freeze('+json.dumps(sharemap,ensure_ascii=False,separators=(',',':'))+');\n')
