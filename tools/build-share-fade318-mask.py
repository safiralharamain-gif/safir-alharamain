"""Rasterize the same versioned card SVG alpha mask for offline PIL share builders.
No source photo edits or external resources. The exact mask is generated locally.
"""
import argparse,base64,io,hashlib
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
p=argparse.ArgumentParser();p.add_argument('--chrome',required=True);p.add_argument('--check',action='store_true');a=p.parse_args()
ROOT=Path(__file__).resolve().parents[1];svg=ROOT/'umrah-catalogue/web-r1/guides/guide-cloud318.svg';target=ROOT/'tools/share-fade318-mask.png'
url='data:image/svg+xml;base64,'+base64.b64encode(svg.read_bytes()).decode()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(Path(a.chrome).resolve()),args=['--no-sandbox','--disable-dev-shm-usage'])
 page=b.new_page();data=page.evaluate("""async url=>{const im=new Image;im.src=url;await im.decode();const c=document.createElement('canvas');c.width=1040;c.height=1010;const x=c.getContext('2d');x.drawImage(im,0,0,c.width,c.height);return c.toDataURL('image/png').split(',')[1]}""",url);b.close()
mask=Image.open(io.BytesIO(base64.b64decode(data))).getchannel('A');assert mask.size==(1040,1010)
assert mask.getpixel((520,505))>=240 and mask.getpixel((890,505))<140 and mask.getpixel((140,505))>=200
out=io.BytesIO();mask.save(out,format='PNG',optimize=True);payload=out.getvalue()
if a.check:assert target.read_bytes()==payload
else:target.write_bytes(payload)
print('SVG',hashlib.sha256(svg.read_bytes()).hexdigest(),'mask',hashlib.sha256(payload).hexdigest(),'bytes',len(payload))
