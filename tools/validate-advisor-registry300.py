#!/usr/bin/env python3
"""Validate the approved public knowledge registry before a Safir release.
Adding/editing a topic is a data change, not JavaScript or training. Pending
topics stay excluded. This isn't an admin authorization or publish endpoint."""
from pathlib import Path
from lxml import html
from urllib.parse import urlparse
import json,re,unicodedata
ROOT=Path(__file__).resolve().parents[1]/'umrah-catalogue/web-r1'
BASE='https://safiralharamain.com/umrah-catalogue/web-r1/'
BASES={'home','umrah','hajj','domestic','hotel','flight','transport','summer','visa','store','guide','company','contact'}
PATH=re.compile(r'^(?:services/[a-z0-9][a-z0-9-]{0,90}\.html|guides/[a-z0-9][a-z0-9-]{0,90}/index\.html|hotels/[a-z0-9][a-z0-9-]{0,100}\.html)$')
def safe(p):return isinstance(p,str) and PATH.fullmatch(p) and not re.search(r'(?:^|/)(?:account|admin|company-login|affiliate|trip-fb-|trip-legacy-)',p)
def txt(s,n):return isinstance(s,str) and 0<len(s.strip())<=n and not re.search(r'[<>\x00-\x1f]',s)
def norm(s):return ' '.join(re.sub(r'[^\w\s]',' ',re.sub(r'[\u0640\u064b-\u065f]','',unicodedata.normalize('NFKC',s)).translate(str.maketrans('أإآٱىة','اااايه'))).split())
def read():
 d=json.loads((ROOT/'advisor-registry300.json').read_text());assert d.get('schema')==1 and d.get('reviewState')=='approved';assert len(d['sections'])<=40 and len(d['topics'])<=500
 ids=set();routes={};aliases={};reviewed=set();pending=[]
 for s in d['sections']:
  assert s['status']=='approved' and s['id'] not in ids and re.fullmatch('[a-z0-9-]{1,60}',s['id']) and s['base'] in BASES
  ids.add(s['id']);assert safe(s['source']) and (ROOT/s['source']).exists() and txt(s['name'],90) and txt(s['welcome'],160)
  for path in s['paths']:
   assert path=='index.html' or safe(path),path
   assert (ROOT/path).exists(),path
   assert path not in routes,(path,s['id'],routes[path]);routes[path]=s['id']
 seen=set()
 for t in d['topics']:
  assert t['id'] not in seen and re.fullmatch('[a-z0-9-]{1,60}',t['id']);seen.add(t['id'])
  assert t['scope'] in ids and t['action']=='answer' and t['sourceType'] in ('details','heading') and safe(t['source']) and (ROOT/t['source']).exists(),t['id']
  if t['status']=='pending':assert txt(t['reason'],250);pending.append(t['id']);continue
  assert t['status']=='approved' and 1<=len(t['headings'])<=5 and 1<=len(t['aliases'])<=25
  page=html.fromstring((ROOT/t['source']).read_text());assert page.xpath('//link[@rel="canonical"]/@href')==[BASE+t['source']],t['id']
  for h in t['headings']:
   assert txt(h,180)
   if t['sourceType']=='details':
    a=[x for x in page.xpath('//main//details/summary') if norm(x.text_content())==norm(h) and not x.xpath('ancestor-or-self::*[@hidden or @aria-hidden="true"]')]
   else:a=[x for x in page.xpath('//main//h2|//main//h3') if norm(x.text_content())==norm(h) and not x.xpath('ancestor-or-self::*[@hidden or @aria-hidden="true"]')]
   assert len(a)==1 and a[0].getnext() is not None and a[0].getnext().tag=='p', (t['id'],h)
   assert 0<len(a[0].getnext().text_content().strip())<=600,(t['id'],h)
  for a in t['aliases']:
   assert txt(a,180);key=norm(a)
   assert key not in aliases or aliases[key]==t['id'],(t['id'],key);aliases[key]=t['id']
  groups=t.get('groups',[]);assert len(groups)<=4 and all(1<=len(g)<=8 and all(txt(x,60) for x in g) for g in groups)
  reviewed.add(t['source'])
 print(json.dumps({'sections':len(ids),'routes':len(routes),'approvedTopics':len(seen)-len(pending),'sourcePages':len(reviewed),'pendingTopics':pending},ensure_ascii=False))
 return d
if __name__=='__main__':read()
