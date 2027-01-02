from pathlib import Path
from urllib.parse import urlsplit, unquote
from playwright.sync_api import sync_playwright
import mimetypes,json,argparse,os,hashlib,re,subprocess

# All HTTP requests use local checkout bytes or explicitly empty fixture control state.
# No real accounts, comments, WhatsApp sends, bookings, or remote data writes.
parser=argparse.ArgumentParser(description='Safir January 2027 regression fixture: run before publishing code changes')
parser.add_argument('--chrome',default=os.environ.get('SAFIR_CHROME',''),help='Path to installed Chromium or Chrome for Testing headless shell')
parser.add_argument('--scenario',choices=['all','cards','rooms','search','domestic','share','reload','compare'],default='all')
parser.add_argument('--old-ref',default='HEAD',help='Git baseline for the release-refresh regression')
args=parser.parse_args()
if not args.chrome:parser.error('Supply --chrome or SAFIR_CHROME')
CHROME=Path(args.chrome).resolve()
if not CHROME.is_file():parser.error('Chrome executable not found')
P=Path(__file__).resolve().parents[1];U='https://safiralharamain.com/umrah-catalogue/web-r1/'
man={'revision':0,'programId':'','auditId':'','updatedAt':'1970-01-01T00:00:00.000Z'}
wire={'fields':{'revision':{'integerValue':'0'},'programId':{'stringValue':''},'auditId':{'stringValue':''},'updatedAt':{'timestampValue':'1970-01-01T00:00:00.000Z'}}}
def route(r):
 u=urlsplit(r.request.url)
 if u.hostname=='firestore.googleapis.com':
  hdr={'access-control-allow-origin':'*','access-control-allow-headers':'*'}
  if u.path.endswith('/controlManifest/current'):return r.fulfill(json=wire,headers=hdr)
  if u.path.endswith(':runQuery'):return r.fulfill(json=[{'readTime':'2027-01-01T00:00:00Z'}],headers=hdr)
 if u.path.endswith('/native-public-control/manifest'):return r.fulfill(json=man)
 if u.path.endswith('/native-public-control/snapshot'):return r.fulfill(json={'manifest':man,'docs':[]})
 if u.hostname=='safiralharamain.com':
  n=unquote(u.path.strip('/')) or 'index.html';n=n+'/index.html' if u.path.endswith('/') and n!='index.html' else n; f=P/n
  if f.resolve().is_relative_to(P.resolve()) and f.is_file():return r.fulfill(body=f.read_bytes(),content_type=mimetypes.guess_type(n)[0] or 'application/octet-stream')
 return r.abort()


def cards():
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=str(CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
  for viewport in (390,1440):
   c=b.new_context(viewport={'width':viewport,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',route);pg=c.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.goto(U+'?section=programs',wait_until='domcontentloaded',timeout=60000);pg.wait_for_function('()=>window.safirReady83===true',timeout=60000)
   pg.wait_for_selector('.safirCard235 .safirCardLabel292');pg.evaluate("document.fonts.ready")
   # actual card link and correct same-page comment subject
   card=pg.locator('.safirCard235[data-offer234]').first
   card_id=card.get_attribute('data-offer234')
   assert card.locator('.safirTools235 button').count()==4
   assert card.locator('.safirCardLabel292').all_inner_texts()==['احفظ','قارن','علّق','ابعته']
   card.locator('[data-action-icon220=favorite]').click()
   assert pg.evaluate("fav.includes("+json.dumps(card_id)+")")
   pg.locator('.safirCard235[data-offer234="'+card_id+'"] [data-action-icon220=favorite]').first.click()
   assert not pg.evaluate("fav.includes("+json.dumps(card_id)+")")
   pg.locator('.safirCard235[data-offer234="'+card_id+'"] [data-action-icon220=compare]').first.click()
   assert pg.evaluate("pair.includes("+json.dumps(card_id)+")")
   pg.locator('.safirCard235[data-offer234="'+card_id+'"] [data-action-icon220=compare]').first.click()
   assert not pg.evaluate("pair.includes("+json.dumps(card_id)+")")
   assert pg.locator('.safirCard235[data-offer234="'+card_id+'"] [data-action-icon220=share]').first.get_attribute('onclick')=="share69Open('"+card_id+"')"

   card=pg.locator('.safirCard235[data-offer234="'+card_id+'"]').first
   card.locator('[data-action-icon220=comment]').click()
   pg.wait_for_selector('[data-comments199="trip_'+card_id+'"]',timeout=10000)
   assert pg.evaluate("active==='details' && detail==="+json.dumps(card_id))
   room=pg.locator('.safirUnifiedDetail238 [data-detail-room219]').inner_text().strip()
   assert room and 'الغرفة' in room
   assert pg.locator('.safirDetailArt237 .safirCardLabel292').all_inner_texts()==['احفظ','قارن','علّق','ابعته']
   print(viewport,'comment route OK',card_id,flush=True)
   pg.evaluate("go('home')")
   cards=pg.evaluate('''()=>{const p=document.getElementById('page'),rows=data();p.innerHTML='<div id="test292"></div>';const host=p.querySelector('#test292');host.style.display='grid';host.style.gridTemplateColumns='repeat(1,minmax(0,1fr))';host.innerHTML=rows.map(o=>SafirCompactCard235(o,0)).join('');return rows.length}''')
   assert cards>0
   for w in (278,332,362,375):
    result=pg.evaluate('''w=>{const h=document.getElementById('test292');h.style.width=w+'px';const out=[];for(const c of h.querySelectorAll('.safirCard235')){const a=c.querySelector('.shopArtwork110').getBoundingClientRect(),t=c.querySelector('.safirCardSummary234'),bar=c.querySelector('.safirTools235').getBoundingClientRect(),price=t.querySelector('.safirPrice235').getBoundingClientRect(),basis=t.querySelector('.safirPricePanel294>small').getBoundingClientRect(),panel=t.querySelector('.safirPricePanel294').getBoundingClientRect(),title=t.querySelector('strong').getBoundingClientRect();if(panel.bottom>bar.top+1||basis.bottom>panel.bottom+1||price.top<panel.top-1||bar.left<a.left-1||bar.right>a.right+1||price.top<title.bottom-1||title.top<a.top-1||t.scrollHeight>t.clientHeight+2)out.push({id:c.dataset.offer234,a:a.height,bar:bar.top-a.top,basis:basis.bottom-a.top,overflow:t.scrollHeight-t.clientHeight, title:title.top-a.top})}return out}''',w)
    print(viewport,w,cards,'bad',len(result),result[:5],flush=True);assert not result
   assert not errs,errs;print(viewport,'PASS',errs,flush=True)
   c.close()
  b.close()


def rooms():
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=str(CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
  for width in [390,1440]:
   c=b.new_context(viewport={'width':width,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',route);pg=c.new_page();errors=[];pg.on('pageerror',lambda e:errors.append(str(e)))
   def load(suffix=''):
    pg.goto(U+suffix,wait_until='domcontentloaded',timeout=60000);pg.wait_for_function('()=>window.safirReady83===true',timeout=60000)
   def setv(sel,v):
    pg.locator(sel).evaluate('(e,v)=>{e.value=String(v);e.dispatchEvent(new Event("change",{bubbles:true}))}',v)
   def state():
    return pg.evaluate('()=>({s:trip72State(activeBooking112(detail)),f:trip81Family(activeBooking112(detail),trip72State(activeBooking112(detail))),r:document.querySelector("#trip72Room")?.value})')
   def fold():
    pg.locator('.trip72Panel').evaluate("e=>{const d=e.closest('details');if(d)d.open=true}")
   load('?section=programs');pg.wait_for_selector('#search234')
   pg.locator('#moreSearch234').click();setv('#room234',2)
   pg.locator('#search234 > .searchButtons234 button[type=submit]').click()
   pg.wait_for_function('room===2 && document.querySelector("#results .safirCard235")')
   pg.evaluate("SafirCardOpen235('alex415_101_0',2)")
   pg.wait_for_selector('.trip72Panel[data-trip114="alex415_101_0"]',state='attached');fold()
   x=state();assert x['s']['a']==1 and x['s']['r']==0 and x['r']=='0' and x['f']['adult']==42500,x
   assert pg.locator('#trip72Room option[value="2"]').evaluate('(e)=>e.disabled')
   setv('#trip72Adults',2);setv('#trip72Room',2)
   x=state();assert x['s']['a']==2 and x['s']['r']==2 and x['f']['adult']==103000,x
   setv('#trip72Adults',3);assert state()['s']['r']==0;setv('#trip72Room',1);assert state()['f']['adult']==136500
   print(width,'room inherited valid, 2 double /3 triple totals exact',flush=True)
   # Fresh group on home: real primary search, remove room facet, preserve group and open card.
   load('?section=programs');pg.wait_for_selector('#search234')
   if not pg.locator('#advanced234').is_visible():pg.locator('#moreSearch234').click()
   setv('#room234',2);setv('#basis234','total');setv('#budget234','custom');setv('#customBudget234',120000);setv('#count234',2)
   pg.locator('#search234 > .searchButtons234 button[type=submit]').click()
   pg.wait_for_function('currentGroup180()?.count===2 && currentGroup180()?.total==="120000"')
   pg.evaluate("removeFacet109('room')")
   g=pg.evaluate('currentGroup180()');assert g['count']==2 and g['room']==0 and g['total']=='120000' and g['limit']=='60000',g
   pg.wait_for_selector('#results .safirCard235')
   x=pg.locator('#results .safirCard235').first;id=x.get_attribute('data-offer234');x.get_by_role('button',name='باقي التفاصيل').click()
   pg.wait_for_selector('.trip72Panel[data-trip114="'+id+'"]',state='attached');assert state()['s']['a']==2 and state()['s']['r']==0
   print(width,'group budget preserved after room facet removal and open trip',id,flush=True)
   # Real public 567 and malicious stale quote ignored.
   load('?trip=asl1448_13_jan21&room=0&adults=5&pay=installment&quote=1')
   pg.wait_for_selector('.trip72Panel[data-trip114="asl1448_13_jan21"]',state='attached');fold()
   x=state();assert x['s']['a']==5 and x['f']['adult']==225000,x
   pay=pg.evaluate('installmentTerms137(activeBooking112(detail),trip72State(activeBooking112(detail)))')
   assert pay['down']==135000 and pay['left']==90000 and pay['regular']==18000 and pay['months']==5,pay
   assert pg.locator('#page .safirUnifiedDetail238 [data-detail-price219]').inner_text().strip().find('45,000')>=0
   setv('#trip72Adults',2);setv('[data-family81=c]',1);setv('[data-family81=ca]',7);setv('[data-family81=cb]','no')
   x=state();assert x['f']['childTotal']==33500 and x['f']['total']==123500,x
   setv('[data-family81=i]',1);setv('[data-family81=ia]',8)
   x=state();assert x['f']['total'] is None and x['f']['pending']==1,x
   synth=pg.evaluate('''()=>{const o=activeBooking112(detail),f=trip81OfferState237({...o,fifthBedAvailable:false},{r:0,a:5,fifth:true});return {f,total:trip81Family({...o,fifthBedAvailable:false},f).adult,markup:fifthBox139({...o,fifthBedAvailable:false},f)}}''')
   assert not synth['f']['fifth'] and synth['total']==225000 and 'غير متاح' in synth['markup']
   print(width,'5 adult installment exact, known child 33,500, unknown infant withheld, fifth unavailable fixture correct',flush=True)
   assert not errors,errors;print(width,'errors',errors,flush=True);c.close()
  b.close()


def search():
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=str(CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
  for width in [390,1440]:
   c=b.new_context(viewport={'width':width,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',route);pg=c.new_page();errors=[];pg.on('pageerror',lambda e:errors.append(str(e)))
   pg.goto(U+'?section=programs',wait_until='domcontentloaded',timeout=60000);pg.wait_for_function('()=>window.safirReady83===true',timeout=60000);pg.wait_for_selector('#search234')
   pg.locator('#budget234').evaluate("(e)=>{e.value='40000';e.dispatchEvent(new Event('change',{bubbles:true}))}")
   pg.locator('#search234 > .searchButtons234 button[type=submit]').click();pg.wait_for_function("limit==='40000'")
   x=pg.evaluate("""()=>{const expected=data().filter(o=>o.prices?.[0]>0&&o.prices[0]<=40000&&DurationPrice119.currency(o)==='EGP'),strict=filteredOffers100(),alt=uncertainFacet109(),sections=[...document.querySelectorAll('#results .other138')].map(x=>({text:x.querySelector('h3')?.textContent,n:x.querySelectorAll('.safirCard235').length}));return {expected:expected.map(o=>o.id),strict:strict.map(o=>o.id),alt:alt.map(o=>o.id),sections,results:document.getElementById('results').innerText.slice(0,500)}}""")
   print(width,'budget',x,flush=True);assert set(x['expected'])==set(x['strict']+x['alt']);assert not x['alt'] or any(s['n']>0 for s in x['sections'])
   # Direct search by real visible name, different orthography and program Arabic number.
   pg.evaluate("homeReset109();go('home')");pg.wait_for_selector('#query234');pg.locator('#query234').fill('سنود الريان');pg.locator('#query234').press('Enter');pg.wait_for_function("q==='سنود الريان'")
   assert pg.evaluate('filteredOffers100().length')>0
   pg.evaluate("go('home')");pg.wait_for_selector('#query234');pg.locator('#query234').fill('٣٦٨');pg.locator('#query234').press('Enter');pg.wait_for_selector('.safirDetailArt237[data-offer234="alex415_101_0"]');assert '42,500' in pg.locator('.safirUnifiedDetail238 [data-detail-price219]').inner_text()
   pg.evaluate("go('home'); advisor117.start()");pg.wait_for_selector('#advSentence231')
   sentence='أنا ومراتي عايزين عمرة في رمضان من برج العرب معانا 120 ألف جنيه إجمالي وعايزين فندق قريب من الحرم'
   pg.locator('#advSentence231').fill(sentence);pg.get_by_role('button',name='شوف اللي فهمناه من طلبك').click()
   parsed=pg.evaluate('(s)=>SafirSentence231.parse(s)',sentence);print(width,'advisor parsed',parsed,'UI',pg.locator('#advSentenceReview231').inner_text(),flush=True)
   spec=parsed['criteria'];assert spec['adults']==2 and spec['budget']==120000 and spec['basis']=='total' and spec['origin']=='برج العرب' and spec['season']=='رمضان' and spec['priority']=='near'
   # Synthetic reviewed new offer, never writes real catalogue/source. Only exact fixture ID is discoverable during test.
   fixture=pg.evaluate("""()=>{const orig=activeBooking112,old=orig('asl1448_13_jan21'),o={...old,id:'fixture-review-293',verified:'2026-12-26',sourceLabel:'fixture verified',sourceUrl:'https://example.invalid/fixture',prices:[46000,49000,55000],kid:34000,baby:19000,minorTerms:{verified:'2026-12-26',source:'https://example.invalid/fixture',currency:'EGP',child:[{minAge:2,maxAgeExclusive:12,unit:'years',bed:'no',airfare:'included',amount:34000}],infant:[{minAge:0,maxAgeExclusive:24,unit:'months',bed:'not_applicable',airfare:'included',amount:19000}]},installments:true,deposit:50,months:10,plan:'50% قبل السفر + 50% بعد العودة على 10 أشهر'};const s={r:0,a:2,c:1,i:1,ca:[7],cb:['no'],ia:[8],pay:'installment'};activeBooking112=id=>id===o.id?o:orig(id);referenceFull115.set(o.id,snapshot115(o));try{let f=trip81Family(o,s),t=installmentTerms137(o,s);let stale=trip81Family({...o,kid:1},s);return {f,t,stale}}finally{activeBooking112=orig;referenceFull115.delete(o.id)}}""")
   print(width,'new structured fixture',fixture,flush=True);assert fixture['f']['total']==145000 and fixture['f']['childTotal']==34000 and fixture['f']['infantTotal']==19000;assert fixture['t']['down']==46000 and fixture['t']['regular']==4600;assert fixture['stale']['total'] is None
   assert not errors,errors;print(width,'PASS budget results, number, advisor, dynamic verified child/infant/installment, errors',errors,flush=True);c.close()
  b.close()


def domestic():
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=str(CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
  for width in [390,1440]:
   c=b.new_context(viewport={'width':width,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',route);pg=c.new_page();errors=[];pg.on('pageerror',lambda e:errors.append(str(e)))
   pg.goto(U+'services/travel.html',wait_until='domcontentloaded',timeout=60000);pg.wait_for_selector('#dxSentence231 textarea')
   pg.wait_for_selector('.dxArtActions235 [data-dx-comment293]');initial=pg.evaluate("""()=>[...document.querySelectorAll('[data-dx-card]:not([hidden])')].map(c=>{const a=c.querySelector('.dxArt235').getBoundingClientRect(),b=c.querySelector('.dxArtActions235').getBoundingClientRect(),s=c.querySelector('.dxArtSummary235'),t=s.querySelector('.dxSelectedRate235').getBoundingClientRect();return {id:c.dataset.id,overlap:t.bottom>b.top,left:b.left<a.left,right:b.right>a.right,labels:[...c.querySelectorAll('.dxArtActions235 .safirActionLabel220')].map(x=>x.textContent)}})""");assert len(initial)>0 and all(not x['overlap'] and not x['left'] and not x['right'] and x['labels']==['احفظ','قارن','علّق','ابعته'] for x in initial),initial
   sentence='رحلة لسيوة من إسكندرية في يناير لثلاثة أشخاص في حدود 9000 للفرد'
   sec=pg.locator('#dxSentence231');sec.locator('textarea').fill(sentence);sec.get_by_role('button',name='شوف اللي فهمناه').click()
   sec.locator('select').select_option('triple');sec.get_by_role('button',name='طبّق المعايير').click()
   x=pg.evaluate("""()=>({filter:document.getElementById('dx-budget-tier').value,room:document.getElementById('dx-family-tier').value,adults:document.getElementById('dx-family-adults').value,trip:document.getElementById('dx-family-trip').value,result:document.getElementById('dx-family-result').innerText,request:document.getElementById('dx-family-request').disabled,visible:[...document.querySelectorAll('[data-dx-card]:not([hidden])')].map(e=>e.dataset.id)})""")
   print(width,'Siwa review',x,flush=True)
   assert x['filter']=='triple' and x['room']=='triple' and x['adults']=='3' and x['trip']=='dom-kadmar1247-siwa-shali-20270125'
   assert '23,250' in x['result'] or '٢٣٬٢٥٠' in x['result'],x
   assert '15,500' not in x['result'] and not x['request']
   phone=pg.evaluate("""()=>['1234567','+0000000','01012345678','٠١٠١٢٣٤٥٦٧٨','abc','+447911123456'].map(x=>[x,window.SafirPhone237.normalize(x)])""")
   print(width,'phone validator',phone,flush=True)
   assert not phone[0][1] and not phone[1][1] and phone[2][1] and phone[3][1] and not phone[4][1] and phone[5][1]
   card=pg.locator('[data-dx-card][data-id="dom-kadmar1247-siwa-shali-20270125"]')
   assert card.locator('.dxArtActions235 .safirActionLabel220').all_inner_texts()==['احفظ','قارن','علّق','ابعته']
   card.locator('[data-dx-comment293]').click()
   box=card.locator('[data-comments199="domestic_dom-kadmar1247-siwa-shali-20270125"]')
   box.wait_for(state='visible',timeout=10000);assert box.evaluate('(e)=>e.open===true')
   assert card.locator('.dxArtActions235 [data-fav]').get_attribute('aria-pressed') in ('true','false')
   for k in ('[data-fav]','[data-cmp]'):
    btn=card.locator('.dxArtActions235 '+k);before=btn.get_attribute('aria-pressed');btn.click();assert btn.get_attribute('aria-pressed')!=before;btn.click();assert btn.get_attribute('aria-pressed')==before
   geo=pg.evaluate("""()=>[...document.querySelectorAll('[data-dx-card]:not([hidden])')].map(c=>{const a=c.querySelector('.dxArt235').getBoundingClientRect(),b=c.querySelector('.dxArtActions235').getBoundingClientRect(),s=c.querySelector('.dxArtSummary235'),t=s.querySelector('.dxSelectedRate235').getBoundingClientRect();return {id:c.dataset.id,overlap:t.bottom>b.top,left:b.left<a.left,right:b.right>a.right,overflow:s.scrollHeight-s.clientHeight}})""")
   assert all(not v['overlap'] and not v['left'] and not v['right'] and v['overflow']<=2 for v in geo),geo
   assert not errors,errors;print(width,'PASS exact domestic reviewer case, 4 labels, comment/fav/compare, phone normalization, errors',errors,geo,flush=True);c.close()
  b.close()


def share():
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=str(CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
  c=b.new_context(viewport={'width':390,'height':900},user_agent='Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/128.0.0.0 Mobile Safari/537.36',service_workers='block',reduced_motion='reduce');c.route('**/*',route)
  pg=c.new_page();pg.add_init_script("""Object.defineProperty(navigator,'canShare',{value:(v)=>!!v?.files?.length,configurable:true});Object.defineProperty(navigator,'share',{value:async v=>{window.fixtureShare={text:v.text,title:v.title,files:v.files?.map(f=>({name:f.name,type:f.type,size:f.size}))}},configurable:true});""")
  errors=[];pg.on('pageerror',lambda e:errors.append(str(e)))
  pg.goto(U+'?trip=asl1448_13_jan21',wait_until='domcontentloaded',timeout=60000);pg.wait_for_function('()=>window.safirReady83===true',timeout=60000)
  pg.locator('.safirDetailArt237 [data-action-icon220=share]').click();d=pg.locator('dialog.programShare129');d.wait_for(state='visible',timeout=20000)
  img=d.locator('.compare71Images img');img.wait_for(state='visible',timeout=30000);pg.wait_for_function("document.querySelector('.programShare129 .compare71Images img')?.naturalWidth>0")
  dims=img.evaluate('(e)=>[e.naturalWidth,e.naturalHeight]');caption=d.get_by_role('textbox',name='معاينة الكابشن والرابط').input_value();print('photo',dims,'caption',caption[:700],flush=True)
  assert dims[0]>=1080 and '45,000' in caption and '567' in caption
  d.get_by_role('button',name='شارك الصورة والكابشن والرابط').click();pg.wait_for_function('window.fixtureShare!==undefined')
  share=pg.evaluate('window.fixtureShare');print('SHARE',share,flush=True);assert len(share['files'])==1 and share['files'][0]['type']=='image/jpeg' and share['files'][0]['size']>20000 and share['text']==caption
  assert not errors,errors
  c.close();b.close()

def reload():
 old_html=subprocess.check_output(['git','-C',str(P),'show',args.old_ref+':umrah-catalogue/web-r1/index.html'])
 new_html=(P/'umrah-catalogue/web-r1/index.html').read_bytes()
 old_marker=json.loads(subprocess.check_output(['git','-C',str(P),'show',args.old_ref+':umrah-catalogue/web-r1/site-live.json']))
 new_marker=json.loads((P/'umrah-catalogue/web-r1/site-live.json').read_text())
 if old_marker==new_marker:
  old_marker={**new_marker,'build':new_marker['build']-1,'revision':hashlib.sha256(b'fixture-previous-release'+new_html).hexdigest()}
  old_html=re.sub(rb'(name="safir-site-build" content=")'+str(new_marker['build']).encode()+rb'(")',lambda m:m[1]+str(old_marker['build']).encode()+m[2],new_html)
 print('builds',old_marker,new_marker,flush=True)
 state={'new':False,'navs':0}
 def route_live(r):
  u=urlsplit(r.request.url);path=u.path
  if u.hostname=='safiralharamain.com' and path.endswith('/site-live.json'):
   return r.fulfill(json=new_marker if state['new'] else old_marker)
  if u.hostname=='safiralharamain.com' and path in ['/umrah-catalogue/web-r1/','/umrah-catalogue/web-r1/index.html']:
   if r.request.is_navigation_request():state['navs']+=1
   is_new=state['new'] and 'live='+new_marker['revision'] in u.query
   return r.fulfill(body=new_html if is_new else old_html,content_type='text/html')
  return route(r)
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=str(CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
  c=b.new_context(viewport={'width':390,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',route_live);pg=c.new_page();pg.goto(U+'?section=programs',wait_until='domcontentloaded',timeout=60000);pg.wait_for_function('()=>window.safirReady83===true',timeout=60000)
  pg.wait_for_selector('#search234')
  pg.locator('#moreSearch234').click()
  for k,v in [('room234','2'),('basis234','total'),('budget234','custom'),('customBudget234','120000'),('count234','2')]:pg.locator('#'+k).evaluate('(e,v)=>{e.value=v;e.dispatchEvent(new Event("change",{bubbles:true}))}',v)
  for key,selector in [('season234','option[value^="m"]'),('hotel234','option[value]:not([value=""])'),('madina234','option[value]:not([value=""])')]:
   opt=pg.locator('#'+key+' '+selector).first
   assert opt.count()==1
   value=opt.get_attribute('value')
   pg.locator('#'+key).evaluate('(e,v)=>{e.value=v;e.dispatchEvent(new Event("change",{bubbles:true}))}',value)
  pg.locator('#search234 > .searchButtons234 button[type=submit]').click();pg.wait_for_function('currentGroup180()?.count===2')
  before=pg.evaluate('({group:currentGroup180(),month:month234,hotel:hotel234,madina:madina234})')
  assert before['month'] and before['hotel'] and before['madina'],before
  pg.evaluate("document.activeElement?.blur();scrollTo(0,400)")
  pg.wait_for_timeout(3000);state['new']=True;pg.evaluate("window.dispatchEvent(new Event('focus'))")
  try:pg.wait_for_url('**live='+new_marker['revision']+'**',timeout=40000)
  except Exception as e:
   print('no refresh',pg.url,pg.evaluate('({busy:safirEditBusy50(),pending:safirRevisionPending50(),nav:window.safirCaptureReload121?.()})'),flush=True);raise
  pg.wait_for_function('()=>window.safirReady83===true',timeout=60000)
  x=pg.evaluate('({group:currentGroup180(),room,limit,month:month234,hotel:hotel234,madina:madina234,scroll:scrollY,build:document.querySelector("meta[name=safir-site-build]").content})')
  print('after update',x,'navs',state['navs'],flush=True)
  assert x['build']==str(new_marker['build']) and x['group']['count']==2 and x['group']['total']=='120000' and x['room']==2
  assert x['limit']=='60000' and state['navs']==2 and x['group']==before['group']
  assert all(x[k]==before[k] for k in ('month','hotel','madina'))
  c.close();b.close()

def compare():
 with sync_playwright() as p:
  b=p.chromium.launch(executable_path=str(CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
  for width in (390,1440):
   c=b.new_context(viewport={'width':width,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',route);pg=c.new_page();errors=[];pg.on('pageerror',lambda e:errors.append(str(e)))
   pg.goto(U+'?section=programs',wait_until='domcontentloaded',timeout=60000);pg.wait_for_function('()=>window.safirReady83===true',timeout=60000);pg.wait_for_selector('#search234')
   if not pg.locator('#advanced234').is_visible():pg.locator('#moreSearch234').click()
   for k,v in [('room234','0'),('basis234','total'),('budget234','custom'),('customBudget234','120000'),('count234','2')]:pg.locator('#'+k).evaluate('(e,v)=>{e.value=v;e.dispatchEvent(new Event("change",{bubbles:true}))}',v)
   pg.locator('#search234 > .searchButtons234 button[type=submit]').click();pg.wait_for_function('currentGroup180()?.count===2')
   ids=['hamsa2244_116_0','asl1448_01','asl1448_02','asl1448_03','asl1448_04']
   assert pg.evaluate("id=>activeBooking112(id).prices[0]",ids[0])==45900
   for id in ids[:4]:pg.evaluate('id=>toggleState121(id,false)',id)
   assert pg.evaluate('pair.slice()')==ids[:4]
   # Fifth offer: cancellation preserves all four; explicit replacement commits once.
   pg.evaluate('id=>toggleState121(id,false)',ids[4]);d=pg.locator('dialog.compareLimit156');d.wait_for(state='visible');d.get_by_role('button',name='إلغاء').click();assert pg.evaluate('pair.slice()')==ids[:4]
   pg.evaluate('id=>toggleState121(id,false)',ids[4]);d.wait_for(state='visible');d.locator('input').last.check();d.get_by_role('button',name='استبدل وأضف البرنامج').click();assert pg.evaluate('pair.slice()')==ids[:3]+[ids[4]]
   pg.evaluate("go('compare')");pg.wait_for_selector('.webCompareGridR2');pg.get_by_text('قارن الآن (4)',exact=True).click();pg.wait_for_selector('.compareDecision240')
   budget=pg.locator('.compareDecision240 > div').filter(has_text='ميزانية المجموعة')
   assert '120,000' in budget.inner_text() and '553' in budget.inner_text() and '91,800' in budget.inner_text()
   assert pg.locator('.webCompareTableR2 thead th').count()==5
   assert not pg.locator('details.compareTrade66').evaluate('(e)=>e.open')
   field=pg.locator('#page input[onchange="setCompareCount(this.value)"]').first
   field.fill('5');field.press('Tab')
   assert 'مفيش سعر مكتمل' in budget.inner_text() and '553' not in budget.inner_text()
   assert '229,500' in pg.locator('.webCompareTableR2').inner_text()
   assert pg.evaluate('compareCount')==5
   assert 'localcompare=1' in pg.url
   pg.reload(wait_until='domcontentloaded');pg.wait_for_function('()=>window.safirReady83===true',timeout=60000);pg.wait_for_selector('.compareDecision240')
   print('after immediate reload',width,pg.url,pg.evaluate('({active,pair,group180,room,limit,compareCount,shared:!!document.querySelector(".compareShared66"),history:history.state})'),flush=True)
   assert pg.evaluate("active==='summary'&&compareCount===5&&group180?.total==='120000'&&!document.querySelector('.compareShared66')")
   assert 'مفيش سعر مكتمل' in budget.inner_text()
   field=pg.locator('#page input[onchange="setCompareCount(this.value)"]').first;field.fill('1');field.press('Tab')
   pg.locator('select[aria-label="تسكين"]').first.select_option('2')
   assert 'عدّل عدد البالغين' in budget.inner_text()
   assert not pg.locator('.webCompareTableR2').get_by_text('إجمالي أسعار البالغين المعلنة',exact=False).count()
   # An explicit shared link is not a local-cart resume, even when the IDs match.
   shareurl=pg.locator('input[aria-label="رابط المقارنة"]').input_value();assert 'localcompare' not in shareurl
   pg.goto(shareurl,wait_until='domcontentloaded');pg.wait_for_function('()=>window.safirReady83===true',timeout=60000);pg.wait_for_selector('.compareShared66')
   assert pg.locator('.compareDecision240').count()==1
   assert 'ميزانية المجموعة' not in pg.locator('.compareDecision240').inner_text()
   assert pg.evaluate('pair.slice()')==ids[:3]+[ids[4]]
   pg.locator('[data-compare-adults66]').fill('2');pg.locator('[data-compare-adults66]').press('Tab')
   assert 'adults=2' in pg.url and pg.evaluate('pair.slice()')==ids[:3]+[ids[4]]
   pg.locator('[data-compare-return66]').click();pg.wait_for_selector('.webCompareGridR2')
   assert pg.evaluate("active==='compare'&&pair.length===4")
   assert not errors,errors;print(width,'PASS 4-program replacement/cancel, 120k group 2 vs 5, invalid private room, local refresh, shared isolation',flush=True);c.close()
  b.close()

if __name__=='__main__':
 for name,fn in [('cards',cards),('rooms',rooms),('search',search),('domestic',domestic),('share',share),('reload',reload),('compare',compare)]:
  if args.scenario in ('all',name):
   print('Running',name,flush=True)
   fn()
