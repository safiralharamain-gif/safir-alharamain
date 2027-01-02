#!/usr/bin/env python3
"""Reproduce and check the small static startup packs. No executable loader.
Canonical files stay in web-r1; each inlined source remains a distinct classic script.
Run from any checkout: python tools/safir-startup239.py --check before publishing,
or --sync after changing one of the canonical sources. The source manifest prevents
silent stale copies. Never inline data.js, modules, async/defer scripts, credentials,
or code that uses script src/currentScript/document.write.
"""
from pathlib import Path
import argparse, hashlib, json, re, sys, subprocess
BASE=Path(__file__).resolve().parents[1]
def sha(b):return hashlib.sha256(b).hexdigest()
def main():
 ap=argparse.ArgumentParser();g=ap.add_mutually_exclusive_group(required=True);g.add_argument('--check',action='store_true');g.add_argument('--sync',action='store_true');ap.add_argument('--web-root',type=Path,default=BASE/'umrah-catalogue'/'web-r1')
 a=ap.parse_args();root=a.web_root;manifest_path=BASE/'tools'/'safir-startup239-map.json';m=json.loads(manifest_path.read_text());p=root/'index.html';original=p.read_bytes();s=original.decode();out={};seen=set()
 if a.check:
  version=re.search(r'<meta name="safir-site-build" content="(\d+)">',s)
  release=json.loads((root/'site-live.json').read_text())
  assert version and int(version[1])==release['build'], 'Main document build differs from global site-live.json: bump the main HTML even for guide/service-only releases'
  subprocess.run(['node',str(BASE/'tools/safir-historical-prices360.cjs'),'--check'],check=True,stdout=subprocess.DEVNULL)
  snapshot=root/'api/v1/umrah/catalogue.json'
  if snapshot.is_file():
   pub=json.loads(snapshot.read_text())
   assert pub['schema']=='safir.public.umrah.v1' and pub['source']['dataSha256']==sha((root/'data.js').read_bytes()) and pub['source']['numberLedgerSha256']==sha((root/'program-number-ledger206.js').read_bytes()), 'Public catalogue source changed: regenerate with tools/safir-build-public-catalogue359.py or withhold stale snapshot'
   pin=re.search(r"const SNAP_SHA='([a-f0-9]{64})';",(snapshot.parent/'reader.mjs').read_text())
   assert pin and pin[1]==sha(snapshot.read_bytes()), 'Public catalogue snapshot digest mismatch'
   policies=['public.js', 'catalog100.js', 'contact112.js', 'planning102.js', 'booking137.js', 'trip72.js', 'advisorMarket117.js', 'perf251-advisor.js', 'discovery101.js', 'control81.js', 'seed.js', 'views.js', 'program-number206.js', 'comparison103.js', 'duration119.js', 'flow128.js']
   assert pub['source'].get('policyDigests')=={n:sha((root/n).read_bytes()) for n in policies}, 'Public catalogue policy changed: regenerate snapshot'


 for js in m['scripts']:
  url=js['src'];name=url.split('?')[0];assert re.fullmatch(r'[\w.-]+\.js',name) and name!='data.js',name
  b=(root/name).read_bytes();assert b'</script' not in b.lower() and all(x not in b for x in [b'document.currentScript',b'document.scripts',b'document.write']),name
  regex=r'(<script data-safir-src239="[^"]*'+re.escape(name)+r'(?:\?[^"]*)?">)\n([\s\S]*?)\n</script>'
  found=list(re.finditer(regex,s));assert len(found)==1,(name,len(found))
  f=found[0];assert name not in seen;seen.add(name)
  expected=b.decode()
  if a.check:
   assert f.group(2)==expected and js['sha256']==sha(b),f'Stale inline source: {name}; run --sync'
  else:
   s=s[:f.start(2)]+expected+s[f.end(2):];js['sha256']=sha(b)
 for group in m['groups']:
  n=group['file'];assert re.fullmatch(r'perf239-group\d+\.css',n)
  pieces=[]
  for css in group['sources']:
   assert re.fullmatch(r'[\w.-]+\.css',css)
   b=(root/css).read_bytes();assert b'@import' not in b and b'@charset' not in b,n;pieces.append((css,b))
  merged=b'\n'.join(b'/* '+name.encode()+b' */\n'+b+b'\n' for name,b in pieces)
  version='perf239-'+sha(merged)[:16]
  pattern=r'(<link rel="stylesheet" href="'+re.escape(n)+r'\?site=)[^"]+(">)'
  assert len(re.findall(pattern,s))==1,n
  nexts=re.sub(pattern,lambda f:f.group(1)+version+f.group(2),s)
  if a.check:
   assert (root/n).read_bytes()==merged and nexts==s and group['sha256']==sha(merged),f'Stale stylesheet {n}; run --sync'
  else:
   s=nexts;out[root/n]=merged;group['sha256']=sha(merged)
 if a.sync:
  for dest,b in out.items():dest.write_bytes(b)
  p.write_bytes(s.encode());manifest_path.write_text(json.dumps(m,ensure_ascii=False,indent=2)+'\n')
 print(f'Startup verified: {len(m["scripts"])} separate scripts, {len(m["groups"])} CSS groups; data unchanged.')
if __name__=='__main__':main()
