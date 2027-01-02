import json,subprocess,asyncio,mimetypes
from pathlib import Path
from urllib.parse import urlsplit,unquote
from playwright.async_api import async_playwright
P=Path('safir-public246').resolve();U='https://safiralharamain.com/umrah-catalogue/web-r1/'
r=json.load(open('startup322-all.json'));paths=[x['path'] for x in r if x['width']==390 and not x['native'] and x.get('after',{}).get('overflow')];old={str(Path('umrah-catalogue/web-r1')/q):subprocess.check_output(['git','-C',str(P),'show','HEAD:umrah-catalogue/web-r1/'+q]) for q in paths}
async def main():
 async with async_playwright() as pw:
  b=await pw.chromium.launch(executable_path=str(Path('browser273/chrome-headless-shell-linux64/chrome-headless-shell').resolve()),args=['--no-sandbox']);sem=asyncio.Semaphore(5);out=[]
  async def t(path,before):
   async with sem:
    c=await b.new_context(viewport={'width':390,'height':900},service_workers='block')
    async def route(r):
     u=urlsplit(r.request.url);n=unquote(u.path.strip('/'));f=P/n
     if u.hostname=='safiralharamain.com' and f.resolve().is_relative_to(P) and f.is_file():
      return await r.fulfill(body=old[n] if before and n in old else f.read_bytes(),content_type=mimetypes.guess_type(n)[0] or 'application/octet-stream')
     return await r.abort()
    await c.route('**/*',route);p=await c.new_page();await p.goto(U+path,wait_until='domcontentloaded');await p.wait_for_timeout(700)
    x=await p.evaluate("""()=>({width:document.documentElement.scrollWidth,overflow:[...document.querySelectorAll('body *')].filter(e=>{let b=e.getBoundingClientRect();return b.width>0&&(b.left < -2||b.right>innerWidth+2)&&getComputedStyle(e).position!=='fixed'}).slice(0,8).map(e=>({tag:e.tagName,c:String(e.className).slice(0,100),r:Math.round(e.getBoundingClientRect().right),l:Math.round(e.getBoundingClientRect().left)}))})""")
    out.append({'path':path,'before':before,'result':x});print(path,before,x,flush=True);await c.close()
  await asyncio.gather(*(t(q,bf) for q in paths for bf in (True,False)))
  Path('overflow322-audit.json').write_text(json.dumps(out,ensure_ascii=False,indent=2));await b.close()
asyncio.run(main())
