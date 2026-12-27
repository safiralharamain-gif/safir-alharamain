/* R46 — national public ETAA factual registry. No phones, street addresses, claims of current
   authorization, company logo fabrication or fake programs. Lazy-loaded, separate from curated feed. */
'use strict';
const NATIONAL46_URL='national46.json?site=r46';
const national46State={rows:null,pending:null,error:false,gov:'',q:'',district:'',sort:'near',offers:false,page:1,selected:'',y:0};
const national46Number=n=>Number(n).toLocaleString('ar-EG');
function national46Validate(v){
 if(!v||v.schema!==1||v.date!=='2026-12-27'||!Array.isArray(v.rows)||v.rows.length!==v.count||v.count<2000||v.count>4000)return null;
 const ids=new Set();const clean=[];
 for(const a of v.rows){
  if(!Array.isArray(a)||a.length!==4||!a.every(x=>typeof x==='string')||!/^\d{1,8}$/.test(a[0])||ids.has(a[0])||!a[1].trim()||a[1].length>180||!govs.includes(a[2])||a[3].length>80)return null;
  ids.add(a[0]);clean.push({license:a[0],name:a[1],gov:a[2],district:a[3],search:normalize091(a[1]+' '+a[0]+' '+a[2]+' '+a[3])});
 }
 return clean;
}
function national46Load(){
 if(national46State.rows||national46State.pending)return;
 national46State.error=false;
 national46State.pending=(async()=>{try{
  const url=new URL(NATIONAL46_URL,location.href);if(url.origin!==location.origin)throw Error('origin');
  const r=await fetch(url,{cache:'no-cache',credentials:'omit',redirect:'error'});if(!r.ok||r.url!==url.href)throw Error('response');
  const raw=await r.text();if(raw.length>500000)throw Error('length');
  const v=national46Validate(JSON.parse(raw));if(!v)throw Error('schema');
  national46State.rows=v;
 }catch(_){national46State.error=true}finally{national46State.pending=null;if(active==='national46')national46Draw();else if(active==='nationalCompany46')national46DetailDraw();if(Number.isFinite(national46State.restoreY)){const y=national46State.restoreY;delete national46State.restoreY;requestAnimationFrame(()=>scrollTo(0,y))}}})();
}
function national46Curated(){
 const m=new Map(),byLicense=new Map(directoryRecords102.map(x=>[x.license,x]));
 for(const g of publicFirms105()){
  const p=profile(g.name);if(p.license&&byLicense.has(p.license))m.set(p.license,{g,p});
 }
 return m;
}
function national46Match(r,m){const found=m.get(r.license);return found&&normalize091(found.p.name)===normalize091(r.name)?found:null}
function national46Tab(){return '<div class="national46Tabs" aria-label="نوع دليل الشركات"><button class="selected46" type="button" onclick="go(&quot;national46&quot;)">دليل مصر بالكامل</button><button type="button" onclick="allCompanies()">شركات وعروض سفير</button></div>'}
function national46Intro(){return '<h2>دليل شركات السياحة في مصر</h2>'+national46Tab()+'<section class="card national46Intro"><strong id="national46Total">دليل غرفة شركات السياحة</strong><p>ابحث بالاسم أو الترخيص. السجل لا يؤكد اعتماد العمرة الحالي أو توفر عرض.</p><small>المصدر: غرفة السياحة · ٢٧ ديسمبر ٢٠٢٦.</small></section>'}
function national46Screen(){
 queueMicrotask(national46Load);
 return national46Intro()+'<div id="national46Govs"></div><section class="card national46Filters" aria-label="بحث الشركات"><label>ابحث عن شركة أو ترخيص<input type="search" id="national46Query" value="'+esc(national46State.q)+'" placeholder="اسم الشركة أو رقم الترخيص" oninput="national46Change(&quot;q&quot;,this.value)"></label><div class="national46FilterGrid"><label>المحافظة<select id="national46Gov" onchange="national46Change(&quot;gov&quot;,this.value)">'+govOptions(national46State.gov,'كل المحافظات')+'</select></label><label>ترتيب<select id="national46Sort" onchange="national46Change(&quot;sort&quot;,this.value)">'+[['near','الإسكندرية أولًا'],['offers','لديها عروض أولًا'],['name','حسب الاسم'],['license','رقم الترخيص']].map(([v,t])=>'<option value="'+v+'" '+(national46State.sort===v?'selected':'')+'>'+t+'</option>').join('')+'</select></label><div id="national46DistrictWrap"></div></div><label class="national46Offers"><input type="checkbox" id="national46Offers" '+(national46State.offers?'checked':'')+' onchange="national46Change(&quot;offers&quot;,this.checked)"> الشركات التي لها عروض في سفير فقط</label></section><div id="national46Results" aria-live="polite"><div class="card">جاري تحميل دليل الشركات…</div></div>'+partner45();
}
function national46Change(key,val){
 const st=national46State;
 if(key==='gov'){if(val&&!govs.includes(val))return;st.gov=val;st.district='';const s=$('national46Gov');if(s)s.value=val}
 else if(key==='district'){st.district=String(val).slice(0,80)}
 else if(key==='q')st.q=String(val).slice(0,160);
 else if(key==='sort'){if(!['near','offers','name','license'].includes(val))return;st.sort=val}
 else if(key==='offers')st.offers=!!val;else return;
 st.page=1;national46Draw();
}
function national46Page(n){national46State.page=n;national46Draw();$('national46Results')?.scrollIntoView({block:'start',behavior:'auto'})}
function national46Draw(){
 if(active!=='national46'||!$('national46Results'))return;
 const st=national46State,results=$('national46Results');
 if(!st.rows){results.innerHTML='<div class="card">'+(st.error?'تعذر تحميل سجل الشركات حاليًا. <button type="button" onclick="national46Load()">حاول تاني</button> <button type="button" onclick="allCompanies()">شوف شركات سفير المتاحة</button>':'جاري تحميل دليل الشركات…')+'</div>';return}
 const rows=st.rows,m=national46Curated(),allOffer=rows.reduce((n,r)=>n+Number(!!national46Match(r,m)?.g.offers.length),0);
 $('national46Total').textContent=national46Number(rows.length)+' شركة في سجل الغرفة';
 const geo=$('national46Govs'),counts=new Map();for(const r of rows)counts.set(r.gov,(counts.get(r.gov)||0)+1);
 const chips='<section class="card national46Geo"><h3>اختار المحافظة</h3><div class="national46Chips"><button type="button" aria-pressed="'+(!st.gov)+'" data-gov="" onclick="national46Change(&quot;gov&quot;,this.dataset.gov)">كل مصر <b>'+national46Number(rows.length)+'</b></button>'+govs.filter(g=>counts.has(g)).map(g=>'<button type="button" aria-pressed="'+(st.gov===g)+'" data-gov="'+esc(g)+'" onclick="national46Change(&quot;gov&quot;,this.dataset.gov)">'+esc(g)+' <b>'+national46Number(counts.get(g))+'</b></button>').join('')+'</div></section>';
 if(geo.dataset.gov!==st.gov||!geo.innerHTML){const previous=geo.querySelector('.national46Chips')?.scrollLeft||0;geo.innerHTML=chips;geo.dataset.gov=st.gov;const c=geo.querySelector('.national46Chips');if(c)c.scrollLeft=previous}
 const wrap=$('national46DistrictWrap');if(wrap&&wrap.dataset.gov!==st.gov){wrap.dataset.gov=st.gov;const ds=new Map();for(const r of rows)if(st.gov&&r.gov===st.gov&&r.district)ds.set(r.district,(ds.get(r.district)||0)+1);wrap.innerHTML=ds.size?'<label>منطقة المقر<select id="national46District" onchange="national46Change(&quot;district&quot;,this.value)"><option value="">كل المناطق</option>'+[...ds].sort((a,b)=>a[0].localeCompare(b[0],'ar')).map(([d,c])=>'<option value="'+esc(d)+'" '+(st.district===d?'selected':'')+'>'+esc(d)+' ('+c+')</option>').join('')+'</select></label>':''}
 const query=normalize091(st.q),numeric=/^\d+$/.test(digits(st.q).trim())?digits(st.q).trim():'';
 let filtered=rows.filter(r=>(!st.gov||r.gov===st.gov)&&(!st.district||r.district===st.district)&&(!query||r.search.includes(query))&&(!st.offers||!!national46Match(r,m)?.g.offers.length));
 const name=(a,b)=>a.name.localeCompare(b.name,'ar')||Number(a.license)-Number(b.license);
 function noffers(r){return national46Match(r,m)?.g.offers.length||0}
 filtered.sort((a,b)=>{
  if(numeric){const exact=Number(b.license===numeric)-Number(a.license===numeric);if(exact)return exact}
  if(st.sort==='name')return name(a,b);if(st.sort==='license')return Number(a.license)-Number(b.license);if(st.sort==='offers')return noffers(b)-noffers(a)||name(a,b);
  const near=typeof window.safirLocationGov52==='function'&&window.safirLocationGov52()||'الإسكندرية';return Number(b.gov===near)-Number(a.gov===near)||Number(!!noffers(b))-Number(!!noffers(a))||name(a,b)
 });
 const size=20,pages=Math.max(1,Math.ceil(filtered.length/size));st.page=Math.min(pages,Math.max(1,st.page));
 const cards=filtered.slice((st.page-1)*size,st.page*size).map(r=>{const hit=national46Match(r,m),count=hit?.g.offers.length||0,logo=hit&&verifiedLogo105(hit.g.name,r.license);return '<button type="button" class="national46Row" data-license="'+r.license+'" onclick="national46Open(this.dataset.license)">'+(logo?'<img loading="lazy" decoding="async" src="'+esc(logo)+'" alt="شعار '+esc(r.name)+'">':'<span class="national46Icon" aria-hidden="true">'+icon(1)+'</span>')+'<span class="national46Info"><strong>'+esc(r.name)+'</strong><small>'+esc(r.gov)+(r.district?' · '+esc(r.district):'')+'</small><span class="national46License">ترخيص رقم '+r.license+'</span><small class="'+(count?'national46Available':'')+'">'+(count?national46Number(count)+' برنامج في سفير':'لا توجد عروض منشورة عندنا حاليًا')+'</small></span><span aria-hidden="true" class="chev">‹</span></button>'}).join('');
 results.innerHTML='<div class="national46Count"><b>'+national46Number(filtered.length)+' نتيجة</b><small>'+national46Number(allOffer)+' شركة من السجل عندها برامج في سفير</small></div><div class="national46Rows">'+(cards||'<p class="card empty">لا توجد نتائج مطابقة. جرّب بحث أو محافظة تانية.</p>')+'</div>'+(pages>1?'<div class="dirPager"><button type="button" '+(st.page<=1?'disabled':'')+' onclick="national46Page('+Math.max(1,st.page-1)+')">السابق</button><span>'+national46Number(st.page)+' / '+national46Number(pages)+'</span><button type="button" '+(st.page>=pages?'disabled':'')+' onclick="national46Page('+Math.min(pages,st.page+1)+')">التالي</button></div>':'');
}
function national46Open(id){
 if(!/^\d{1,8}$/.test(id)||!national46State.rows?.some(r=>r.license===id))return;
 national46State.selected=id;national46State.y=scrollY;const r=national46State.rows.find(x=>x.license===id),hit=national46Match(r,national46Curated());
 if(hit){companyTripBack112=null;chosenFirm=hit.g.key;lastFirmTab='national46';go('firm')}else go('nationalCompany46')
}
function national46DetailScreen(){queueMicrotask(national46Load);return '<button type="button" class="minor" onclick="national46Back()">‹ ارجع لدليل مصر</button><div id="national46Detail"><div class="card">جاري تحميل بيانات الشركة…</div></div>'}
function national46DetailDraw(){const el=$('national46Detail');if(!el)return;const st=national46State,r=st.rows?.find(r=>r.license===st.selected);
 if(!r){el.innerHTML='<section class="card">'+(st.error?'تعذر تحميل السجل، حاول مرة أخرى.':'بيانات الشركة غير متاحة في السجل الحالي.')+'</section>';return}
 el.innerHTML='<section class="card national46Profile"><h2>'+esc(r.name)+'</h2>'+line('رقم الترخيص المسجل',r.license)+line('محافظة المقر',r.gov)+(r.district?line('منطقة المقر',r.district):'')+'<small>المصدر: دليل غرفة السياحة · ٢٧ ديسمبر ٢٠٢٦. لا يعد هذا تأكيدًا لسريان الترخيص أو اعتماد عمرة الموسم.</small><p>لا توجد عندنا برامج منشورة للشركة حاليًا. يمكنك الاستفسار دون اعتبار الطلب حجزًا.</p><button type="button" class="primary" onclick="national46Ask(&quot;'+r.license+'&quot;)">استفسر من سفير</button><a class="national46Official" href="https://trans.hajj.gov.eg/Citizenservices/Business/CitizenservicesCompanySearchData.aspx" target="_blank" rel="noopener noreferrer">استعلم عن الترخيص من وزارة السياحة ↗</a></section>'
}
function national46Ask(id){const r=national46State.rows?.find(a=>a.license===id);if(r)openBooking112('','السلام عليكم، عايز استفسر عن برامج شركة '+r.name+'، رقم الترخيص '+r.license+'، محافظة '+r.gov+'. من فضلكم تحققوا من التفاصيل والتوفر.')}
function national46Back(){go('national46');requestAnimationFrame(()=>scrollTo(0,national46State.y||0))}
function national46Snapshot(){const s=national46State;return {gov:s.gov,q:s.q,district:s.district,sort:s.sort,offers:s.offers,page:s.page,selected:s.selected,y:s.y}}
function national46Restore(v){if(!v)return;const s=national46State;s.gov=govs.includes(v.gov)?v.gov:'';s.q=typeof v.q==='string'?v.q.slice(0,160):'';s.district=typeof v.district==='string'?v.district.slice(0,80):'';s.sort=['near','offers','name','license'].includes(v.sort)?v.sort:'near';s.offers=v.offers===true;s.page=Number.isSafeInteger(v.page)?Math.max(1,Math.min(200,v.page)):1;s.selected=/^\d{1,8}$/.test(String(v.selected||''))?v.selected:'';s.y=Number.isFinite(v.y)?Math.max(0,Math.min(v.y,1000000)):0}
