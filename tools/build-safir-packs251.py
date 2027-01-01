#!/usr/bin/env python3
"""Regenerate Safir's exact-source, order-preserving public startup packs.

Each constituent is an IIFE/expression script (no top-level declarations or
per-script currentScript dependency). Never reorder, omit or rewrite sources.
Run after editing any constituent. This does not publish or change the data feed.
"""
from pathlib import Path
from hashlib import sha256
import argparse,json,re,subprocess
ROOT=Path(__file__).resolve().parents[1]/'umrah-catalogue/web-r1'
GROUPS=[
 ('advisor',['arabicMarketSearch117.js','advisorMarket117.js'],False),
 ('motion',['motion125.js','council122.js'],False),
 ('saved',['favorites128.js','watch134.js'],False),
 ('compare',['request66.js','compare71.js','compare66.js'],False),
 ('home',['catalog-ui205.js','section-nav206.js','homepage-v1.js'],False),
 ('extras',['editorial-tips219.js','results-display223.js','shared-card223.js'],True),
 ('card-layout',['program-art-title313.js','cards234.js','layout238.js'],True),
]
def pin(data):return sha256(data).hexdigest()[:16]
def original_tag(name,defer):
 # All sources are in the same directory; no path semantics change.
 src=r'src="'+re.escape(name)+r'\?[^"]+"'
 return r'<script\s+(?:defer\s+'+src+r'|'+src+r'\s+defer)></script>' if defer else r'<script\s+'+src+r'></script>'
def verify_top_level(path):
 # Require a syntax parser; refuse to bundle script-level declarations or directives.
 check=r"""const fs=require('fs'),M=require('module');let a;try{a=require('acorn')}catch(_){const raw=process.binding('natives')['internal/deps/acorn/acorn/dist/acorn'];if(!raw)throw Error('Acorn parser needed: refuse unsafe pack');const m=new M('acorn');m._compile(raw,'acorn.js');a=m.exports}const p=process.argv[1],s=fs.readFileSync(p,'utf8'),ast=a.parse(s,{ecmaVersion:'latest',sourceType:'script'});if(!ast.body.every(x=>['ExpressionStatement','EmptyStatement'].includes(x.type)&&!x.directive))throw Error(p+' contains script-level declarations/directives; keep it separate')"""
 subprocess.run(['node','-e',check,str(path)],check=True)
def run(check=False):
 index=ROOT/'index.html';html=index.read_text();manifest=[];outputs={}
 for label,names,defer in GROUPS:
  output=ROOT/f'perf251-{label}.js';data=b'/* Safir public startup pack: exact ordered sources. Regenerate via tools/build-safir-packs251.py. */\n'
  sources=[]
  for name in names:
   verify_top_level(ROOT/name)
   raw=(ROOT/name).read_bytes()
   assert not any(x in raw for x in (b'currentScript',b'document.scripts',b'document.write',b'import.meta',b'sourceMappingURL',b'sourceURL'))
   data+=b'\n;/* '+name.encode()+b' */\n'+raw+b'\n;\n'
   sources.append({'path':name,'sha256':sha256(raw).hexdigest()})
  manifest.append({'pack':output.name,'sha256':sha256(data).hexdigest(),'defer':defer,'sources':sources})
  tag='<script '+('defer ' if defer else '')+'src="'+output.name+'?site=perf251-'+pin(data)+'"></script>'
  pattern=r'\s*'.join(original_tag(n,defer) for n in names)
  oldpack=r'<script\s+'+(r'defer\s+' if defer else '')+r'src="'+re.escape(output.name)+r'\?site=([A-Za-z0-9-]+)"></script>'
  hits=list(re.finditer(oldpack,html))
  if hits:
   assert len(hits)==1,(label,len(hits))
   old=hits[0];oldpin=old.group(1).split('-')[-1];same=output.is_file() and output.read_bytes()==data
   pinned=len(oldpin)>=12 and sha256(data).hexdigest().startswith(oldpin)
   if check:assert same and pinned,(label,'stale pack or pin')
   elif not (same and pinned):html=html[:old.start()]+tag+html[old.end():]
  else:
   assert not check,(label,'missing packed script')
   html,n=re.subn(pattern,lambda _:tag,html);assert n==1,(label,n)
  outputs[output]=data
 manifest_file=ROOT/'perf251-manifest.json';manifest_text=json.dumps({'schema':1,'packs':manifest},indent=2)+'\n'
 if check:
  assert manifest_file.read_text()==manifest_text,'stale pack manifest'
  print('Verified all exact JS startup packs and cache pins.')
 else:
  # All source parsing and HTML recognition succeeded before any file is written.
  for p,data in outputs.items():p.write_bytes(data)
  index.write_text(html);manifest_file.write_text(manifest_text)
if __name__=='__main__':
 parser=argparse.ArgumentParser();parser.add_argument('--check',action='store_true',help='Verify without writing files')
 run(parser.parse_args().check)
