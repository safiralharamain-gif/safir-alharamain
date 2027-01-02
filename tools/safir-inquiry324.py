"""Desktop inquiry preview/links regression (local fixture only, no WhatsApp submission)."""
from pathlib import Path
from urllib.parse import urlsplit,parse_qs
import sys,argparse,importlib.util,json,re
ap=argparse.ArgumentParser();ap.add_argument('--chrome',required=True);ap.add_argument('--out',required=True);a=ap.parse_args()
sys.argv=['fixture','--chrome',str(Path(a.chrome).resolve()),'--scenario','rooms']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
def setv(p,sel,v):
 p.locator(sel).evaluate('(e,v)=>{e.value=String(v);e.dispatchEvent(new Event("change",{bubbles:true}))}',v)
def money(text,n):
 return re.search(r'(?<![0-9])'+re.escape(f'{n:,}')+r'(?![0-9])',text) or re.search(r'(?<![0-9])'+str(n)+r'(?![0-9])',text)
out=[]
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in (1366,1440):
  c=b.new_context(viewport={'width':w,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
  p.goto(m.U+'?trip=asl1448_13_jan21&room=0&adults=2&pay=installment',wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true');p.wait_for_selector('.trip72Panel[data-trip114="asl1448_13_jan21"]',state='attached')
  p.locator('.trip72Panel').evaluate("e=>{const d=e.closest('details');if(d)d.open=true}")
  setv(p,'#trip72Adults',2);setv(p,'#trip72Room',0);setv(p,'#trip72Pay','installment');setv(p,'[data-family81=c]',1);setv(p,'[data-family81=ca]',7);setv(p,'[data-family81=cb]','no')
  f=p.evaluate('()=>trip81Family(activeBooking112(detail),trip72State(activeBooking112(detail)))');assert f['total']==123500 and f['childTotal']==33500,f
  # Actual detailed button, then preview. No navigation to WhatsApp.
  p.locator('.tripSummaryBook219').click();p.wait_for_selector('#bookingOverlay112 [data-review66]');p.locator('#bookingOverlay112 [data-review66]').click();ta=p.locator('#bookingOverlay112 textarea[aria-label="معاينة رسالة واتساب"]');ta.wait_for(state='visible');txt=ta.input_value()
  nums=[123500,90000,33500,54000,36000,7200]
  assert all(money(txt,n) for n in nums),txt
  assert 'بدون سرير' in txt and '567' in txt and '7' in txt and '5' in txt,txt
  link=p.locator('#bookingOverlay112 a.bookingText186[href]').first;link.wait_for(state='attached');href=link.get_attribute('href');assert href.startswith('https://wa.me/201150337383?text='),href
  assert parse_qs(urlsplit(href).query)['text'][0]==txt
  out.append({'width':w,'mode':'detail','text':txt,'numbers':nums,'matchesLink':True})
  print(w,'detailed family and installment/owner exact PASS',flush=True)
  # Change choice inside dialog and verify previously reviewed message/link invalidates.
  p.locator('#bookingOverlay112 [data-family-edit186] summary').click();setv(p,'#bookingOverlay112 [data-field66="pay"]','cash')
  assert ta.input_value()=='' and p.locator('#bookingOverlay112 a.bookingText186[href]').count()==0
  p.locator('#bookingOverlay112 [data-review66]').click();ta.wait_for(state='visible');cash=ta.input_value()
  assert money(cash,123500) and not money(cash,54000) and 'كاش' in cash and not money(cash,7200),cash
  out.append({'width':w,'mode':'edited-cash','text':cash,'invalidatedPrevious':True});print(w,'edit clears old installment and reviewed link PASS',flush=True)
  p.locator('#bookingOverlay112 button[aria-label="إغلاق"]').click();setv(p,'#trip72Pay','installment')
  # Quick inquiry uses the same live selection. Invoke the site's own UI handler, no send.
  p.evaluate("trip72Inquiry('asl1448_13_jan21')");p.wait_for_selector('#bookingOverlay112 [data-fast-preview274]',state='attached')
  fast=p.locator('#bookingOverlay112 [data-fast-preview274]').input_value();assert all(money(fast,n) for n in nums) and 'بدون سرير' in fast,fast
  href=p.locator('#bookingOverlay112 [data-fast-open137]').get_attribute('href');assert href.startswith('https://wa.me/201150337383?text=') and parse_qs(urlsplit(href).query)['text'][0]==fast
  out.append({'width':w,'mode':'fast','text':fast,'numbers':nums,'matchesLink':True});print(w,'fast inquiry same totals and link exact PASS',flush=True)
  p.locator('#bookingOverlay112 button[aria-label="إغلاق"]').click()
  setv(p,'[data-family81=i]',1);setv(p,'[data-family81=ia]',8)
  # Unknown infant price must stay out of total; no invented amount.
  p.evaluate("trip72Inquiry('asl1448_13_jan21')");p.wait_for_selector('#bookingOverlay112 [data-fast-preview274]',state='attached');pending=p.locator('#bookingOverlay112 [data-fast-preview274]').input_value()
  assert 'الإجمالي غير مكتمل' in pending and not money(pending,123500) and money(pending,54000) and money(pending,7200),pending
  out.append({'width':w,'mode':'unknown-infant','text':pending,'noInventedTotal':True});print(w,'unknown infant excluded while verified adult plan retained PASS',flush=True)
  assert not errors,errors;c.close()
 b.close()
Path(a.out).write_text(json.dumps(out,ensure_ascii=False,indent=2))
