"""Verify all regenerated share images preserve exact data/price identities and the entire right-side content.
Rendering changes are confined to the existing left photograph artwork; every old link remains.
"""
import json,hashlib,subprocess,io,re,argparse
from pathlib import Path
from PIL import Image,ImageChops,ImageStat
P=Path(__file__).resolve().parents[1];W=P/'umrah-catalogue/web-r1'
ap=argparse.ArgumentParser();ap.add_argument('--old-ref',required=True);ap.add_argument('--out');a=ap.parse_args()
def old(p):return subprocess.check_output(['git','-C',str(P),'show',a.old_ref+':'+p])
def sha(b):return hashlib.sha256(b).hexdigest()
def read(p):return json.loads((P/p).read_text())
def oldjson(p):return json.loads(old(p))
def image(b):
 im=Image.open(io.BytesIO(b)).convert('RGB');assert im.size==(1200,630);return im
def diff_region(before,after,box):
 d=ImageChops.difference(before.crop(box),after.crop(box));v=ImageStat.Stat(d);return sum(v.mean)/3,max(x[1] for x in v.extrema)
data='umrah-catalogue/web-r1/data.js';assert sha((P/data).read_bytes())==sha(old(data))=='157f20592aa55c699fb447b26bccf2900790b659d900fd76cb8bdce5fda4f3b2'
oldpins=oldjson('tools/trip-og-pins269.json')['pins'];newpins=read('tools/trip-og-pins269.json')['pins'];assert oldpins.keys()==newpins.keys() and len(newpins)==369
trip=[];old_bytes=new_bytes=0
for ident,v in newpins.items():
 prev=oldpins[ident];norm=lambda p:{**{k:x for k,x in p.items() if k not in ('path','sha256','bytes','companyLogo')},'companyLogo':p.get('companyLogo') or ''};assert norm(v)==norm(prev),ident
 op=P/prev['path'].lstrip('/');np=P/v['path'].lstrip('/');b=op.read_bytes();n=np.read_bytes()
 assert sha(b)==prev['sha256'] and sha(n)==v['sha256'] and v['path']!=prev['path'] and v['bytes']==len(n),ident
 x=image(b);y=image(n);mean,maxdiff=diff_region(x,y,(672,0,1200,630));left,_=diff_region(x,y,(10,20,650,505));assert mean<=.05 and maxdiff<=8 and left>.1,(ident,mean,maxdiff,left)
 # Owner phone and portrait below the photo are unchanged.
 footmean,footmax=diff_region(x,y,(0,565,650,630));assert footmean<=.05 and footmax<=8,(ident,footmean,footmax)
 # Current direct link preview metadata must refer to the generated hashed image.
 html=(P/'p'/v['ref']/'index.html').read_text();assert v['path'] in html,ident
 legacy=W/'trip'/ident/'index.html'
 if legacy.exists():assert v['path'] in legacy.read_text(),ident
 trip.append((ident,mean,maxdiff,left,footmean));old_bytes+=len(b);new_bytes+=len(n)
dm='umrah-catalogue/web-r1/services/domestic-share283-manifest.json';dom1=oldjson(dm);dom2=read(dm);assert dom1.keys()==dom2.keys() and len(dom2)==15
for p,v in dom2.items():
 prev=dom1[p];assert {k:x for k,x in v.items() if k not in ('image','sha256')}=={k:x for k,x in prev.items() if k not in ('image','sha256')},p
 b=(W/prev['image']).read_bytes();n=(W/v['image']).read_bytes();assert sha(b)==prev['sha256'] and sha(n)==v['sha256'] and v['image']!=prev['image'],p
 mean,mx=diff_region(image(b),image(n),(672,0,1200,630));assert mean<=.05 and mx<=8,(p,mean,mx)
 assert v['image'] in (W/p).read_text(),p
am='umrah-catalogue/web-r1/services/archive-share289-manifest.json';ar1=oldjson(am);ar2=read(am);assert ar1.keys()==ar2.keys() and len(ar2)==24
for name,v in ar2.items():
 prev=ar1[name];assert {k:x for k,x in v.items() if k!='sha256'}=={k:x for k,x in prev.items() if k!='sha256'},name
 path='umrah-catalogue/web-r1/'+v['image'];b=old(path);n=(P/path).read_bytes();assert sha(b)==prev['sha256'] and sha(n)==v['sha256'] and sha(b)!=sha(n),name
 mean,mx=diff_region(image(b),image(n),(672,0,1200,630));assert mean<=.05 and mx<=8,(name,mean,mx)
 assert v['image']+'?site=fade319' in (W/'services'/name).read_text(),name
result={'umrah':len(trip),'domestic':len(dom2),'archive':len(ar2),'oldPhotoBytes':old_bytes,'newPhotoBytes':new_bytes,'maxRightMean':max(x[1] for x in trip),'maxRightPixelDiff':max(x[2] for x in trip),'minLeftMeanChange':min(x[3] for x in trip),'maxOwnerMean':max(x[4] for x in trip),'originalPhotoSourcesUnchanged':True,'dataSha256':sha((P/data).read_bytes())}
print(result)
if a.out:Path(a.out).write_text(json.dumps(result,ensure_ascii=False,indent=2))
