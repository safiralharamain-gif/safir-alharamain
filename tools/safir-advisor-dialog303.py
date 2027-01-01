import sys,importlib.util,argparse
from pathlib import Path
parser=argparse.ArgumentParser();parser.add_argument('--chrome',required=True);parser.add_argument('--width',type=int,default=390);args=parser.parse_args()
sys.argv=['fixture','--chrome',str(Path(args.chrome).resolve()),'--scenario','cards']
sp=importlib.util.spec_from_file_location('fixture',str(Path(__file__).resolve().parent/'safir-regression293.py'));m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m)
with m.sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=str(m.CHROME),args=['--no-sandbox','--disable-dev-shm-usage'])
 c=b.new_context(viewport={'width':args.width,'height':900},service_workers='block',reduced_motion='reduce');c.route('**/*',m.route);p=c.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)))
 p.goto(m.U,wait_until='domcontentloaded');p.wait_for_function('()=>window.safirReady83===true',timeout=60000)
 p.locator('#advisor296Launcher').click();p.wait_for_selector('#advisor296Chat[open]')
 def ask(t):
  f=p.locator('.advisor296-form');f.locator('textarea').fill(t);f.get_by_role('button',name='ابعته').click();p.wait_for_function("()=>!document.querySelector('.advisor296-form button')?.disabled",timeout=30000)
  s=p.locator('.advisor296-assistant').last.inner_text();print(t,'=>',s,flush=True);return s
 # Reproduce actual screenshot from signed-in context: no fake stored conversation.
 p.evaluate("window.SafirEntryState206=()=> 'account';window.dispatchEvent(new Event('safir-entry-state206'))")
 assert 'عمرة ولا حج' in ask('تمام')
 s=ask('شرط ايه');assert 'مفيش شرط' in s and 'الشرط اللي باقي' not in s
 assert 'للفرد' in ask('عاوز عمرة في شعبان ومعايا 50 ألف')
 s=ask('تمام يا عم');assert '50,000' in s and ('الفرد' in s or 'للفرد' in s) and 'المسافرين' in s
 s=ask('طب شرط ايه بقى');assert '50,000' in s and ('الفرد' in s or 'للفرد' in s)
 s=ask('للشخص الواحد');assert 'لقيت' in s or 'لقينا' in s
 ids=p.locator('.advisor296-result').count();assert ids>0
 s=ask('تمام');assert 'نراجع تفاصيل' in s and 'شرط' not in s
 s=ask('عاوز رمضان بالكامل بدل شعبان');assert 'رمضان كامل' in s and '50,000' in s and 'ملقيناش' in s
 assert p.locator('[data-advisor-program]').count()>=ids
 s=ask('شكرا');assert 'العفو' in s
 # After an ambiguous constraint, confirm first; do not silently discard it.
 s=ask('عاوز رحلة رمضان بالكامل مع حاجه خرافيه');assert 'أبحث بالاختيارات دي الأول' in s
 s=ask('شرط ايه');assert 'مفيش شرط إلزامي' in s
 s=ask('تمام');assert 'ملقيناش' in s and 'رمضان كامل' in s
 s=ask('عاوز عمرة شعبان في حدود 120 ألف');assert 'للفرد' in s
 s=ask('للأسرة');assert 'كام بالغ' in s
 s=ask('2');assert 'لقيت' in s or 'لقينا' in s or 'ملقيناش' in s
 s=ask('عاوز عمرة شعبان ومعايا خمسين ألف للفرد');assert 'لقيت' in s or 'لقينا' in s
 s=ask('عاوز عمرة شعبان ومعايا ميه وعشرين ألف للاتنين');assert 'لقيت' in s or 'لقينا' in s
 assert not p.evaluate("sessionStorage.getItem('safir-advisor296-guest-tab')")
 # In guest mode, a pending specific question persists across modal reload.
 p.evaluate("window.SafirEntryState206=()=> 'guest';window.dispatchEvent(new Event('safir-entry-state206'))")
 s=ask('عاوز عمرة رمضان ومعايا 40 ألف');assert 'للفرد' in s
 p.locator('.advisor296-close').click();p.locator('#advisor296Launcher').click();p.wait_for_selector('#advisor296Chat[open]')
 s=ask('شرط ايه');assert '40,000' in s
 p.locator('.advisor303-choices').get_by_role('button',name='للفرد',exact=True).click();s=p.locator('.advisor296-assistant').last.inner_text();assert 'لقيت' in s or 'لقينا' in s or 'ملقيناش' in s
 assert not errors,errors;print('PASS screenshot exact phrases, acknowledgement vs search, specific clarification, confirmation, correction, pending guest persistence and account isolation',flush=True)
 b.close()
