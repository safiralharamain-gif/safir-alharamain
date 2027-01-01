#!/usr/bin/env python3
"""Inventory public Safir pages and review coverage. Does not turn arbitrary
web text or personal records into training. Run after adding public pages."""
from pathlib import Path
from urllib.parse import urlparse
from lxml import html
import json,hashlib,argparse,re
ROOT=Path(__file__).resolve().parents[1]
WEB=ROOT/'umrah-catalogue/web-r1'
BASE='/umrah-catalogue/web-r1/'
BASE_REVIEWED={'services/faq.html','services/booking-conditions.html'}
REGISTRY=WEB/'advisor-registry300.json'
def inventory():
 out=[]
 bank=json.loads(REGISTRY.read_text()) if REGISTRY.exists() else {'topics':[]}
 approved={t['source'] for t in bank['topics'] if t.get('status')=='approved'};reviewed=approved if REGISTRY.exists() else BASE_REVIEWED
 pending={t['source'] for t in bank['topics'] if t.get('status')=='pending'}
 for p in sorted(WEB.rglob('*.html')):
  name=p.relative_to(WEB).as_posix()
  if name not in ['index.html'] and not name.startswith(('services/','guides/','hotels/')):continue
  if re.search(r'(^|/)(?:account|company-login|affiliate|admin)(?:[-./]|$)',name):continue
  raw=p.read_bytes()
  try:d=html.fromstring(raw)
  except Exception:continue
  canon=d.xpath('//link[@rel="canonical"]/@href')
  u=urlparse(canon[0]) if len(canon)==1 else urlparse('')
  canonical=u.path
  self_canonical=u.scheme=='https' and u.netloc=='safiralharamain.com' and canonical in (BASE+name,BASE+name.removesuffix('index.html'))
  if not self_canonical and not re.search(rb'(?:advisor-launch296|service-header238)\.js\?site=advisor\d+',raw):continue
  robots=' '.join(d.xpath('//meta[translate(@name,"ROBOTS","robots")="robots"]/@content')).lower()
  # No index is not always private, but it is not independently reviewed for the bank.
  if 'noindex' in robots and name not in reviewed and not re.search(rb'(?:advisor-launch296|service-header238)\.js\?site=advisor\d+',raw):continue
  title=' '.join((d.xpath('//title/text()') or [''])[0].split())[:160]
  linked=name in reviewed and self_canonical
  question_count=len({h for t in bank['topics'] if t.get('status')=='approved' and t.get('source')==name for h in t.get('headings',[])}) if linked and REGISTRY.exists() else len(d.xpath('//main//details[summary and not(@hidden)]')) if linked else 0
  out.append(dict(path=name,title=title,coverage=('reviewed-live-faq' if name in BASE_REVIEWED else 'reviewed-registry-source') if linked else 'needs-knowledge-review',indexable='noindex' not in robots,selfCanonical=self_canonical,pendingRegistryReview=name in pending,questionHeadings=question_count,sourceSha256=hashlib.sha256(raw).hexdigest() if linked else None))
 return {'schema':1,'rule':'Public canonical pages, including non-indexed pages with the public advisor or explicitly reviewed source. No training from unreviewed pages; review additions. Reviewed means linked FAQ or policy topics, not all page content approved.', 'pages':out,'counts':{'total':len(out),'reviewedSources':sum(x['coverage'].startswith('reviewed-') for x in out),'needsReview':sum(x['coverage']=='needs-knowledge-review' for x in out)}}
def main():
 a=argparse.ArgumentParser();a.add_argument('--check',action='store_true');args=a.parse_args()
 data=inventory();p=ROOT/'docs/advisor-knowledge-inventory.json';s=json.dumps(data,ensure_ascii=False,indent=2)+'\n'
 if args.check:
  assert p.exists() and p.read_text()==s,'Knowledge inventory changed. Review the new/changed public pages and regenerate.'
 else:p.write_text(s)
 print(data['counts'])
if __name__=='__main__':main()
