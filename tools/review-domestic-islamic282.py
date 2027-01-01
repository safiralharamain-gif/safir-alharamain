"""Owner-reviewed registry generator. This writes a local source change only;
no deployment or change to Firebase permissions. Explicit owner approval
of each trip is required before using --approved-draft, followed by QA/publish.
Never store private review evidence in the public registry."""
import argparse,json,re,datetime
from pathlib import Path
from zoneinfo import ZoneInfo
root=Path(__file__).resolve().parents[1]/'umrah-catalogue/web-r1/services'
fields={'music','prayer','privacy','activities','swimming','groups'}
records=json.JSONDecoder().raw_decode((root/'domestic149.js').read_text().split('const cfg=',1)[1])[0]['records']
by_id={r['id']:r for r in records}
p=root/'domestic-islamic282.js';s=p.read_text();b='/* APPROVALS_BEGIN */';e='/* APPROVALS_END */'
registry=json.loads(s.split(b,1)[1].split(e,1)[0])
parser=argparse.ArgumentParser(description=__doc__)
mode=parser.add_mutually_exclusive_group(required=True)
mode.add_argument('--approved-draft',type=Path,help='Owner-reviewed and explicitly approved JSON draft')
mode.add_argument('--revoke',help='Revoke this exact offer ID after owner instructions')
args=parser.parse_args()
if args.revoke:
 if args.revoke not in by_id and args.revoke not in registry:raise SystemExit('unknown offer')
 registry.pop(args.revoke,None)
else:
 draft=json.loads(args.approved_draft.read_text())
 if set(draft)!= {'id','decision','reviewedOn','record','details'} or draft['decision'] not in ('approve','revoke'):raise SystemExit('invalid draft')
 id=draft['id'];r=by_id.get(id)
 if not r or draft['record']!=r:raise SystemExit('offer has changed; review current data again')
 if draft['decision']=='revoke':registry.pop(id,None)
 else:
  today=datetime.datetime.now(ZoneInfo('Africa/Cairo')).date()
  verified=datetime.date.fromisoformat(draft['reviewedOn'])
  departure=datetime.date.fromisoformat(r['departureDate'])
  if not verified<=today<=departure or verified.isoformat()!=draft['reviewedOn']:raise SystemExit('invalid review/departure date')
  d=draft['details']
  if not isinstance(d,dict) or set(d)!=fields or any(not isinstance(v,str) or not v.strip() or len(v)>300 for v in d.values()):raise SystemExit('each field must have verified public details, or a verified not-applicable description')
  registry[id]={'status':'approved','verifiedOn':verified.isoformat(),'record':r,'details':d}
# Retain unrelated owner approvals; stale IDs automatically fail at render.
new=s.split(b,1)[0]+b+json.dumps(registry,ensure_ascii=False,separators=(',',':'))+e+s.split(e,1)[1]
p.write_text(new)
print('Local registry staged:',len(registry),'approved records. Verify test and deployment before reporting live.')
