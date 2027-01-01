"""Build public service share cards from existing Safir assets and licensed photo bank.
No customer data, no property-specific claim about generic hotel imagery."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter
import hashlib,json
root=Path(__file__).resolve().parents[1]/'umrah-catalogue/web-r1'
assets='services/assets/img/'
cards={
'index':('سفير','اختار الخدمة اللي محتاجها','العمرة والحج والرحلات والخدمات',assets+'umrah-trips.png'),
'hajj':('سفير الحج','برامج الحج','اعرف أنواع البرامج واختار اللي يناسبك',assets+'hajj-trips.png'),
'travel':('سفير الرحلات','رحلات داخل مصر','دوّر على رحلة تناسبك',assets+'travel-trips.png'),
'hotels':('سفير الفنادق','الفنادق والإقامة','اسأل عن الإقامة اللي تناسبك',assets+'hotel.png','صورة توضيحية للإقامة'),
'transport':('سفير النقل','النقل والليموزين','اختار وسيلة النقل المناسبة',assets+'transport.png'),
'flights':('سفير الطيران','حجز الطيران','اسأل عن رحلة طيران',assets+'flight-booking-3.png'),
'visa':('سفير التأشيرات','خدمات التأشيرات','اعرف تفاصيل التأشيرة',assets+'visa-booking.png'),
'store':('متجر سفير','جهّز شنطة سفرك','مستلزمات الحج والعمرة والسفر',None),
'stay-preview':('سفير المصيف','إقامة ومصيف','معاينة القسم قبل إطلاقه',assets+'villa.png','صورة توضيحية للإقامة'),
'gift':('سفير الحرمين','أهدي عمرة','هدية لحد بتحبه','card-photos253-hd/137.webp'),
'barcode':('سفير الباركود','خدمة الباركود','اسأل عن إجراءات السفر',assets+'barcode-airport.png'),
'gallery':('سفير الحرمين','معرض رحلاتنا','شوف صور الرحلات والحرمين','card-photos253-hd/138.webp','صورة توضيحية للحرمين'),
'guides':('سفير الحرمين','دليل المناسك','دليل الحج والعمرة','card-photos253-hd/135.webp'),
'blog':('سفير الحرمين','مقالات ونصايح','جهّز نفسك قبل السفر','card-photos253-hd/136.webp'),
'haramain-guide':('سفير الحرمين','دليل الوجهات','اعرف طريقك في الحرمين','card-photos253-hd/138.webp'),
'video':('سفير الحرمين','عيش أجواء الحرمين','شوف أجواء الحرمين','card-photos253-hd/137.webp'),
'about':('سفير','اتعرف على سفير','أصل المقام | أحمد شريف',assets+'ahmed-sherif.png'),
'faq':('سفير','أسئلة بتتكرر','اعرف الإجابات قبل ما تسافر',assets+'kaaba-1.jpg'),
'download':('سفير','تطبيق سفير','صفحة التطبيق',None),
'advertise':('سفير الشركات','اعرض برامج شركتك','تواصل مع فريق سفير',assets+'ahmed-sherif.png'),
'affiliate':('سفير الشركاء','تعاون مع سفير','اعرف تفاصيل التعاون معانا',assets+'travel-trips.png'),
}
cream='#F8F5EE'; ink='#1F2B2B'; gold='#9A7139'; champagne='#C2A46C'
def font(size,bold=False): return ImageFont.truetype(str(root/('bold.ttf' if bold else 'reg.ttf')),size)
def text_fit(d,text,xy,maxw,size,fill,bold=False):
 f=font(size,bold)
 while d.textlength(text,font=f,direction='rtl')>maxw and size>24:
  size-=2;f=font(size,bold)
 d.text(xy,text,font=f,fill=fill,direction='rtl',anchor='ra')
def visual(bg,src):
 im=Image.open(root/src).convert('RGBA')
 # Keep the source aspect ratio; no zoom/crop. Fade only the very outer edges.
 im.thumbnail((815,620),Image.Resampling.LANCZOS)
 x=33+(815-im.width)//2;y=116+(620-im.height)//2
 alpha=im.getchannel('A')
 m=Image.new('L',im.size,0);md=ImageDraw.Draw(m)
 inset=max(1,min(10,min(im.size)//30))
 md.rounded_rectangle((inset,inset,im.width-inset-1,im.height-inset-1),radius=min(78,min(im.size)//5),fill=255)
 m=m.filter(ImageFilter.GaussianBlur(7))
 from PIL import ImageChops
 im.putalpha(ImageChops.multiply(alpha,m))
 shadow=Image.new('RGBA',im.size,(89,70,40,0));shadow.putalpha(im.getchannel('A').point(lambda a:int(a*.20)))
 shadow=shadow.filter(ImageFilter.GaussianBlur(12));bg.paste(shadow,(x+6,y+12),shadow)
 bg.paste(im,(x,y),im)
def illustration(d,slug):
 # Original symbolic illustration, not a stock or product claim.
 if slug=='store':
  d.rounded_rectangle((235,290,638,625),radius=64,fill='#EADDC6',outline=gold,width=9)
  d.arc((347,207,517,397),180,360,fill=gold,width=12)
  d.rounded_rectangle((333,395,540,560),radius=27,outline=gold,width=8)
  d.line((436,413,436,543),fill=gold,width=5)
 else:
  d.rounded_rectangle((310,173,562,690),radius=45,fill='#EADDC6',outline=gold,width=9)
  d.rounded_rectangle((330,218,542,620),radius=26,fill=cream)
  d.ellipse((423,642,449,668),fill=gold)
  text_fit(d,'سفير',(515,355),180,50,ink,True)
logo=Image.open(root/'logowide.png').convert('RGBA').crop((0,0,455,458))
logo.thumbnail((117,117),Image.Resampling.LANCZOS)
out={}
for slug,(brand,title,caption,src,*label) in cards.items():
 img=Image.new('RGB',(1600,840),cream);d=ImageDraw.Draw(img)
 d.rounded_rectangle((19,19,1580,820),radius=56,outline=champagne,width=3)
 # Match the cloud to the champagne background, with a subtle decorative trace.
 d.arc((42,92,830,748),210,279,fill='#DDCBAA',width=3)
 d.arc((53,99,824,753),29,94,fill='#E5D6BB',width=2)
 if src:visual(img,src)
 else:illustration(ImageDraw.Draw(img),slug)
 img.paste(logo,(1400,62),logo);d=ImageDraw.Draw(img)
 text_fit(d,brand,(1375,85),510,49,ink,True)
 d.line((862,217,1510,217),fill=champagne,width=4)
 text_fit(d,title,(1510,265),650,72,ink,True)
 text_fit(d,caption,(1510,412),650,39,gold)
 text_fit(d,'رحلة تليق بمقامك',(1510,545),650,37,ink,True)
 d.rounded_rectangle((1015,676,1510,750),radius=30,fill=ink)
 d.text((1262,714),'safiralharamain.com',font=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf',29),anchor='mm',fill='white')
 if label:text_fit(d,label[0],(790,764),690,23,ink)
 path=f'media/og/service-{slug}-254.jpg'
 img.save(root/path,quality=95,subsampling=0,optimize=True,progressive=True)
 out[slug]={'image':path,'source':src or 'original symbolic illustration','width':1600,'height':840,'sha256':hashlib.sha256((root/path).read_bytes()).hexdigest()}
(root/'services/service-share254-manifest.json').write_text(json.dumps(out,ensure_ascii=False,indent=2)+'\n')
