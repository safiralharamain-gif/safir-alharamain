import sys,importlib.util,json,base64,argparse
from pathlib import Path
from PIL import Image
ap=argparse.ArgumentParser();ap.add_argument('--chrome',required=True);ap.add_argument('--out',type=Path,required=True);args=ap.parse_args();args.out.mkdir(parents=True,exist_ok=True)
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','share']
sp=importlib.util.spec_from_file_location('fixture',Path(__file__).resolve().with_name('safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
out=[]
with m.sync_playwright() as p:
 b=p.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for width in [390,1440]:
  c=b.new_context(viewport={'width':width,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);pg=c.new_page();errors=[];pg.on('pageerror',lambda e:errors.append(str(e)));pg.goto(m.U,wait_until='domcontentloaded');pg.wait_for_function('()=>window.safirReady83===true&&window.SafirControl81?.fresh()===true&&!!window.SafirCardPhrase339',timeout=60000)
  pg.evaluate("share69LoadModule251()")
  ids=pg.evaluate("()=>data().map(o=>o.id)")
  # Render every active public card through the real canvas path; bypass only JPEG serialization here to measure drawing without 369 encodes.
  if width==390:
   pg.evaluate("""()=>{window.trace361=[];window.origFill361=CanvasRenderingContext2D.prototype.fillText;window.origBlob361=HTMLCanvasElement.prototype.toBlob;CanvasRenderingContext2D.prototype.fillText=function(t,...args){window.trace361.push(String(t));return window.origFill361.call(this,t,...args)};HTMLCanvasElement.prototype.toBlob=function(cb){cb(new Blob(['fixture only'],{type:'image/jpeg'}))}}""")
   bad=[];total=0
   for start in range(0,len(ids),20):
    rows=pg.evaluate("""async ids=>{let out=[];for(const id of ids){const o=activeBooking112(id),s=trip81Norm({r:0,a:1,c:0,i:0,pay:'ask'}),expected=SafirCardPhrase339.phrase(o),alias=SafirMarketingName338.name(o);window.trace361=[];try{const result=await SafirProgramShare129.render(o,s,'program','info','classic'),t=window.trace361.map(x=>x.replace(/ـ/g,'')),phrase=t.includes(expected)||t.some((x,i)=>x+' '+t[i+1]===expected);out.push({id,phrase,alias:t.includes(alias)||t.some((x,i)=>x+' '+t[i+1]===alias),photo:SafirTripPhoto235(o),result:result.size})}catch(e){out.push({id,error:String(e)})}}return out}""",ids[start:start+20])
    total+=len(rows);bad.extend([x for x in rows if x.get('error') or not x.get('phrase') or not x.get('alias')]);print('canvas',total,'bad',len(bad),bad[-2:],flush=True)
   pg.evaluate("""()=>{CanvasRenderingContext2D.prototype.fillText=window.origFill361;HTMLCanvasElement.prototype.toBlob=window.origBlob361}""")
   out.append({'width':width,'allProgramCanvasCount':total,'bad':bad});assert total==len(ids) and not bad,bad[:20]
  # Real JPEG encode, actual browser data model and actual QR/file image. Program-only and family selections, vertical formats and different portrait templates.
  tests=[('alex415_101_0','program','info','classic'),('asl1448_13_jan21','selection','info','navy'),('moon23a','program','ad','ivory'),('mahmoud999_r49_415','program','status','cream'),('asl1448_13_jan21','program','ad','center'),('alex415_101_0','program','status','white')]
  for id,scope,kind,variant in tests:
   pg.evaluate('id=>go("details",id)',id)
   x=pg.evaluate("""async ([id,scope,kind,variant])=>{const o=activeBooking112(id),sel=scope==='selection'?trip81Norm({...trip72State(o),r:0,a:2,c:0,i:0,pay:'installment'}):trip72State(o),expected=SafirCardPhrase339.phrase(o);let text=[],f=CanvasRenderingContext2D.prototype.fillText;CanvasRenderingContext2D.prototype.fillText=function(t,...args){text.push(String(t).replace(/ـ/g,''));return f.call(this,t,...args)};try{let data=SafirProgramShare129.model(o,sel,scope),b=await SafirProgramShare129.render(o,sel,scope,kind,variant);let u=await new Promise((res,rej)=>{const r=new FileReader;r.onload=()=>res(r.result);r.onerror=rej;r.readAsDataURL(b)});return {id,expected,data,hit:text.includes(expected)||text.some((x,i)=>x+' '+text[i+1]===expected),u,size:b.size,text}}finally{CanvasRenderingContext2D.prototype.fillText=f}}""",[id,scope,kind,variant])
   file=args.out/f'{width}-{kind}-{id}.jpg';file.write_bytes(base64.b64decode(x.pop('u').split(',')[1]));img=Image.open(file);img.verify();size=Image.open(file).size
   assert x['hit'] and x['size']<=450000 and x['data']['link'].startswith('https://safiralharamain.com/'),x['hit']
   assert any('رقم البرنامج' in r['text'] for r in x['data']['rows'])
   if kind!='info':assert size==(1080,1920),size
   # Only actual program or selected family rates; unchanged QR and caption are checked independently in the regression suite.
   out.append({'width':width,'id':id,'type':kind,'scope':scope,'variant':variant,'phrase':x['expected'],'size':size,'bytes':x['size'],'imageExists':True})
   print(width,id,scope,kind,variant,size,x['size'],'PASS',flush=True)
  assert not errors,errors
  c.close()
 b.close()
(args.out/'test-results.json').write_text(json.dumps(out,ensure_ascii=False,indent=2))
