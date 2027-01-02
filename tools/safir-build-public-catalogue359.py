#!/usr/bin/env python3
"""Export only Safir's existing reviewed public catalogue projection.
Build against release checkout with local Chromium; require the actual public control
manifest to be genesis (revision 0) before and after. Do not export private records.
On a later nonzero control revision, refuse generation rather than publish stale prices.
"""
import argparse,sys,importlib.util,json,hashlib,time,re,urllib.request
from datetime import datetime,timezone
from pathlib import Path
p=argparse.ArgumentParser();p.add_argument('--repo',type=Path,default=Path(__file__).resolve().parents[1]);p.add_argument('--chrome',type=Path,required=True);p.add_argument('--out',type=Path,required=True);a=p.parse_args()
repo=a.repo.resolve();web=repo/'umrah-catalogue/web-r1'
url='https://firestore.googleapis.com/v1/projects/safir-accounts/databases/(default)/documents/controlManifest/current'
def control():
 req=urllib.request.Request(url,headers={'Cache-Control':'no-cache','Accept':'application/json'})
 with urllib.request.urlopen(req,timeout=20) as r:
  if r.url!=url or r.status!=200:raise ValueError('unexpected manifest response')
  m=json.loads(r.read(65537));f=m['fields']
  assert f['revision']['integerValue']=='0' and f['programId']['stringValue']=='' and f['auditId']['stringValue']=='', 'nonzero or malformed public control; snapshot refused'
  return f['updatedAt']['timestampValue']
verified=control()
sys.argv=['fixture','--chrome',str(a.chrome.resolve()),'--scenario','share']
sp=importlib.util.spec_from_file_location('fixture',repo/'tools/safir-regression293.py');m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage']);c=b.new_context(viewport={'width':390,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);pg=c.new_page();pg.goto(m.U,wait_until='domcontentloaded');pg.wait_for_function('()=>window.safirReady83===true&&window.SafirControl81?.fresh()===true',timeout=60000)
 rows=pg.evaluate("""()=>{if(viewLocal||!SafirControl81.fresh())throw Error('not public/fresh');const text=v=>safePublicText100(String(v||''))||null;return data().map(o=>{const d=catalogPublicRow100(o);if(!d)throw Error('not eligible');const num=SafirProgramReference173.number(o);if(!num)throw Error('missing number');const types=['quad','triple','double'],price={},caption={},installment={};for(let r=0;r<3;r++){price[types[r]]=d.prices[r]??null;caption[types[r]]=text(d.priceCaption95[r]);if(!o.installments)continue;const n=[1,3,2][r],t=installmentTerms137(o,{r,a:n,c:0,i:0,pay:'installment'});if(!t)continue;const per=paymentSchedule127(t.total/n,o.deposit,t.months);if(!per||Math.round(per.down*100)*n!==Math.round(t.down*100)||Math.round(per.regular*100)*n!==Math.round(t.regular*100)||Math.round(per.last*100)*n!==Math.round(t.last*100))continue;installment[types[r]]={downEGP:per.down,monthlyEGP:per.regular,lastEGP:per.last,months:per.months,subjectToCompanyConfirmation:true}}return {number:num,id:o.id,url:'https://safiralharamain.com/umrah-catalogue/web-r1/?trip='+encodeURIComponent(o.id),title:text(d.title),company:text(d.company),license:d.license||null,period:text(d.period),departureDate:isDate102(o.start)?o.start:null,returnDate:isDate102(o.returnDate)?o.returnDate:isDate102(o.end)?o.end:null,durationDays:d.days||null,airport:text(d.airport),hotels:{makkah:text(d.hotel),madina:text(d.madina)},priceEGPPerPerson:price,priceCaption:caption,conditions:text(d.warning95),installment:{announced:d.installments,termsByRoom:installment},sourceReviewDate:isDate102(o.verified)?o.verified:null,offerValidUntil:d.until}}).sort((a,b)=>a.number-b.number)}""")
 c.close();b.close()
assert control()==verified,'public control changed during generation'
assert len(rows)>0 and len({r['id'] for r in rows})==len(rows)==len({r['number'] for r in rows})
for row in rows:
 assert set(row)=={'number','id','url','title','company','license','period','departureDate','returnDate','durationDays','airport','hotels','priceEGPPerPerson','priceCaption','conditions','installment','sourceReviewDate','offerValidUntil'}
 assert row['url']=='https://safiralharamain.com/umrah-catalogue/web-r1/?trip='+row['id']
 assert re.fullmatch(r'[A-Za-z0-9_-]{1,120}',row['id']) and isinstance(row['number'],int)
 assert set(row['priceEGPPerPerson'])=={'quad','triple','double'} and any(isinstance(v,(int,float)) and v>0 for v in row['priceEGPPerPerson'].values())
 assert all(v is None or (isinstance(v,(int,float)) and v>0) for v in row['priceEGPPerPerson'].values())
 verify=json.dumps({k:v for k,v in row.items() if k not in ('id','url','number','license','offerValidUntil','departureDate','returnDate','priceEGPPerPerson','installment','sourceReviewDate')},ensure_ascii=False)
 assert not re.search(r'https?://|[\w.+-]+@[\w.-]+\.\w+|(?:\+?20[\s-]*)?0?1[0125](?:[\s().-]*\d){8}(?!\d)',verify),row['id']
sha=lambda f:hashlib.sha256((web/f).read_bytes()).hexdigest()
out={'schema':'safir.public.umrah.v1','snapshotAtUTC':datetime.now(timezone.utc).isoformat(),'source':{'dataSha256':sha('data.js'),'numberLedgerSha256':sha('program-number-ledger206.js'),'dataUrl':'https://safiralharamain.com/umrah-catalogue/web-r1/data.js','ledgerUrl':'https://safiralharamain.com/umrah-catalogue/web-r1/program-number-ledger206.js','controlManifestUrl':url,'controlRevision':0,'controlUpdatedAt':verified},'freshness':'Snapshot only. Verify source digests and current public control manifest each read; reject mismatches or unreachable checks. Filter expired rows. Price is published per person, not confirmed seats, reservation or payment approval. Unspecified data stays null.','currency':'EGP','scope':'public Umrah catalogue only; no customer data, free-form notes, private contacts, credentials or admin operations','programCount':len(rows),'programs':rows}
out['source']['policyDigests']={n:sha(n) for n in ['public.js', 'catalog100.js', 'contact112.js', 'planning102.js', 'booking137.js', 'trip72.js', 'advisorMarket117.js', 'perf251-advisor.js', 'discovery101.js', 'control81.js', 'seed.js', 'views.js', 'program-number206.js', 'comparison103.js', 'duration119.js', 'flow128.js']}
a.out.parent.mkdir(parents=True,exist_ok=True);a.out.write_text(json.dumps(out,ensure_ascii=False,separators=(',',':'))+'\n')
reader=a.out.parent/'reader.mjs'
if reader.is_file():
 text=reader.read_text();pin=hashlib.sha256(a.out.read_bytes()).hexdigest()
 updated,n=re.subn(r"(const SNAP_SHA=')[a-f0-9]{64}(';)",lambda m:m[1]+pin+m[2],text)
 if n!=1:raise ValueError('missing or duplicate snapshot hash pin')
 reader.write_text(updated)
print('exact public programs',len(rows),'installment',sum(x['installment']['announced'] for x in rows),'bytes',a.out.stat().st_size,'control revision0')
