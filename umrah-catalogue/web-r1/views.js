let hubReturn110='',area='',airport='',kids=0,babies=0,filters=false,external=null,photo='',lastIDs='',lastURL=''
const navigate=(name,label,cls='')=>btn(label,`go('${name}')`,cls)
const head=s=>'<div class="top">'+back()+'<h2>'+s+'</h2></div>'
const short=(o)=>[o.title,o.period,o.hotel].filter(Boolean).join(' · ')
function isDemo(){return false}
function data(){
 let a=viewLocal?local():effectiveFeed().offers
 return a.filter(publicEligibleOffer105)
}
function badge(){$('status').textContent='الأسعار والتوفر النهائي حسب وقت الحجز'}
function go(t,id){if(t==='filter'&&openFilter121())return;let sheetClosed=closeFilter121(false);if(booking112)closeBooking112(false);if(!PUBLIC_ROUTES.has(t))return notice('هذه الوظيفة غير متاحة في الكتالوج العام');if(active==='more'&&t!=='more')hubReturn110=t;else if(t==='home'||t==='more')hubReturn110='';if(t==='details'){prev=active;detail=id}if(active==='ad'&&t!=='ad'&&photo){URL.revokeObjectURL(photo);photo=''}if(active!==t&&typeof travel103Draft!=='undefined')travel103Draft={};active=t;document.body.dataset.view=active;render();if(typeof window.scrollTo==='function')window.scrollTo(0,0);$('viewport').scrollTop=0;if(sheetClosed)focusFilter121()}
function goHomeWebR2(){go('home');if(typeof window.scrollTo==='function')window.scrollTo(0,0)}
function goProgramsWebR2(){if(active!=='home')go('home');const r=$('results');if(r&&typeof r.scrollIntoView==='function')r.scrollIntoView({block:'start',behavior:'auto'})}
function goBack(){if(typeof closeCompare71==='function'&&closeCompare71())return true;if(closePortal47())return true;if(active==='explorer118Page'){go('more');return true;}if(closeStories121())return true;if(closeFilter121())return true;if(closeBooking112())return true;if(active==='firm'&&companyTripBack112){const c=companyTripBack112;companyTripBack112=null;go('details',c.id);prev=c.previous;drawTabs();return true}if(hubReturn110&&active===hubReturn110){hubReturn110='';go('more');return true}if(active==='details'){go(prev);return true}if(active==='nationalCompany46'){national46Back();return true}if(active==='national46'){go('home');return true}if(['media47','supplies47','draft47','official47','check47'].includes(active)){go('more');return true}if(active==='firm'){if(lastFirmTab==='national46')national46Back();else go(lastFirmTab);return true}if(['phase2Travel','hotel103','meeting103','bus103','steps103','bags103','report103'].includes(active)){go('travel103');return true}if(['umrah','hajj','verify','faq','packing','ritualCounter'].includes(active)){go('guides');return true}if(active==='majlis106Questions'){go('majlis106Main');return true}if(active==='summary'){go('compare');return true}if(active==='filter'){go('home');return true}if(active==='catalog100'){go(catalogReturn100);return true}if(active==='sharedCatalog79'||active==='liveResults82'){go('home');return true}if(active==='home'){if(window.scrollY>15||$('viewport').scrollTop>15){window.scrollTo(0,0);$('viewport').scrollTop=0;return true}return false}go('more');return true}
function toggle(id,heart){toggleState121(id,heart)}
function card(o){
 const id=o.id,chosen=pair.includes(id),saved=fav.includes(id);
 return `<section class="trip card shopTrip110"><div class="shopCardHead110">${active==='firm'?'<span>'+esc(companyName(o))+'</span>':companyLink(o)}<button aria-label="حفظ في المفضلة" aria-pressed="${saved}" class="heart" onclick="toggle('${id}',true)">${saved?'♥':'♡'}</button></div>
 <div class="shopArtwork110" role="button" tabindex="0" aria-label="تفاصيل البرنامج" onclick="go('details','${id}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();go('details','${id}')}">${thumbMarkup(o)}</div>
 <div class="shopMeta110"><span>${esc(airportLabel77(o))}</span>${o.installments===true?'<span class="pill">'+esc(installmentStatus72(o))+'</span>':''}${priceCaution95(o)?'<span class="shopWarn110" title="'+esc(priceCaution95(o))+'">'+esc(cardCaution95(o))+'</span>':''}</div>
 ${swipeHandle122(o)}<div class="actions cardActions73"><button class="primary" onclick="go('details','${id}')">التفاصيل</button>${'<button aria-pressed="'+chosen+'" class="'+(chosen?'accent':'')+'" onclick="toggle(\''+id+'\')">'+(chosen?'✓ في المقارنة':eligiblePrice95(o,room)?'+ قارن':'+ قارن التفاصيل')+'</button>'}<button type="button" class="minor shareCard73" aria-label="مشاركة الرحلة" onclick="share69Open('${id}')">↗ مشاركة</button></div><button class="shopBook112" onclick="openBooking112('${id}')">احجز لي في الرحلة</button></section>`
}
function filter(){
 const menu=(id,label,choices,value)=>`<label>${label}<select id="${id}">${choices.map(x=>`<option value="${esc(x)}" ${x===value?'selected':''}>${esc(x||'الكل')}</option>`).join('')}</select></label>`
 const unique=k=>Array.from(new Set(['',...data().map(o=>o[k]).filter(Boolean)]))
 return head('فلترة البرامج')+`<form id="filterForm" onsubmit="applySearch(event)">
 <section class="card">
 ${menu('season','البرنامج',['الكل','رجب','شعبان','رمضان','العشر الأواخر','تقسيط'],chip)}
 ${menu('kind','نوع الغرفة',rooms,rooms[room])}
 <label>أقصى سعر للفرد بالجنيه<input type="number" inputmode="numeric" id="maxCost" value="${esc(limit)}" placeholder="أي سعر" min="0"></label>
 ${menu('zone','منطقة الفندق',unique('area'),area)}
 ${menu('governorate','محافظة الشركة',['',...govs],region)}
 ${menu('port','مطار السفر',airportChoices77(),airportChoice77(airport))}
 ${additionalFilters()}
 </section>
 <button class="primary">عرض النتائج</button>
 <button type="button" class="full" onclick="resetSearch()">مسح الفلاتر</button></form>`
}
function applySearch(e){
 e.preventDefault()
 if(!readExtraFilters())return;
 region=$('governorate').value;chip=$('season').value;room=rooms.indexOf($('kind').value);limit=$('maxCost').value;area=$('zone').value;airport=$('port').value
 shopPage110=1;go('home')
}
function resetSearch(){resultCostFilter82='all';shopPage110=1;q=limit=area=airport=region='';chip='الكل';room=0;sort=false;clearExtraFilters();go('home')}
function offerQueryMatch72(o,query){const s=normalize091(query);if(/^\d+$/.test(s)&&s.length<=8)return normalize091(o.license||companyLicense(o.company))===s;return norm([areaFor(o),o.title,o.hotel,o.area,o.period,o.madina,o.company,o.airport].join(' ')).includes(norm(query))}
function filteredOffers100(){
 let a=visibleOffers102().filter(o=>extraFilter(o)&&(!region||areaFor(o)===region)&&offerQueryMatch72(o,q)&&(!area||o.area===area)&&airportMatch70(o,airport)&&(!limit||budgetEligible121(o,room)&&o.prices[room]<=Number(limit))&&(chip==='الكل'||(chip==='تقسيط'?o.installments:norm([o.title,o.period,o.season||''].join(' ')).includes(norm(chip)))))
 if(sortMode==='price'||sortMode==='dayPrice')return costFilter82(durationRows119(a));sortOffers(a);return costFilter82(a)
}
function showResults(){
 const a=filteredOffers100(),costBase=resultCostBase82(),filtered=!!(resultCostFilter82!=='all'||q||area||airport||limit||region||chip!=='الكل'||dateFrom||dateTo||durationMin||durationMax||searchCompany||sortMode!=='default');
 const rail=$('shopDiscovery110');if(rail)rail.hidden=filtered;const selected=airport==='برج العرب'||airport==='مطار برج العرب'?'borg':chip==='تقسيط'?'installments':chip==='رمضان'?'ramadan':sortMode==='price'?'price':sortMode==='date'?'date':'all';document.querySelectorAll('.shopChips110 button').forEach((b,i)=>b.setAttribute('aria-pressed',String(['all','price','borg','installments','ramadan','date'][i]===selected)));
 const initial=shopInitial127(),count=Math.min(a.length,initial+(shopPage110-1)*24);
 $('results').innerHTML=`<div class="shopResultsHead110"><h2>البرامج <small role="status" aria-live="polite">(${a.length})</small></h2><div>${roomSelect('shopPage110=1;render()')}<select aria-label="ترتيب البرامج" onchange="sortMode=this.value;shopPage110=1;showResults()">${[['default',typeof window.safirLocationSortLabel52==='function'?window.safirLocationSortLabel52():'الإسكندرية أولًا'],['price','الأقل سعرًا لنفس المدة'],['date','أقرب سفر'],['latest60','آخر تحديث'],['days','أقصر مدة'],['dayPrice','الأقل / يوم لنفس المدة']].map(([v,t])=>'<option value="'+v+'" '+(sortMode===v?'selected':'')+'>'+t+'</option>').join('')}</select></div></div>`
  +resultCostBar82(costBase)+(group66Eligible()?group66Checkbox():'')+(sortMode==='price'||sortMode==='dayPrice'?durationSelector119():'')+(filtered?'<button class="shopReset110 minor" onclick="shopPage110=1;resetSearch()">مسح الفلاتر ×</button>':'')+(a.length?'<div class="shopGrid110">'+(group66Can()?group66Rows(a.slice(0,count))+(!filtered?stories121Rail():''):a.slice(0,count).map((o,i)=>card(o)+(!filtered&&i===Math.min(count-1,storyRow121()-1)?stories121Rail():'')).join(''))+'</div>'+(count<a.length?'<button class="full" id="showMore127" onclick="showMore127()">عرض المزيد · '+count+' من '+a.length+'</button>':'')+'<button class="full minor" onclick="openCatalog100(filteredOffers100(),captureFilter82())">'+(filtered?'كتالوج النتائج':'كل برامج العمرة')+' ('+a.length+')</button>':'<section class="card empty">مفيش برامج مطابقة حاليًا.'+((sortMode==='price'||sortMode==='dayPrice')?'<p>محتفظين باختيار '+priceDuration119+' يوم. غيّر الشهر أو المدة بنفسك، أو استعرض كل البرامج لمعرفة العروض اللي محتاجة تأكيد للتكلفة.</p>':'')+(!data().length?'<p>مفيش عروض حالية موثقة؛ الموسم بيتجدد.</p>':'')+btn('مسح الفلاتر',"shopPage110=1;resetSearch()",'full')+(data().length?'':navigate('season108','استعد للموسم القادم','full')+navigate('archive108','الأرشيف الموسمي','full'))+'</section>');
 $('results').renderRows127={ids:a.map(o=>o.id),feed:effectiveFeed(),room,shown:count,initial,storyRow:storyRow121()};
}
function shopInitial127(){const filtered=!!(resultCostFilter82!=='all'||q||area||airport||limit||region||chip!=='الكل'||dateFrom||dateTo||durationMin||durationMax||searchCompany||sortMode!=='default');return filtered?(matchMedia('(max-width: 767px)').matches?8:24):6}
function showMore127(){
 const r=$('results'),before=r?.renderRows127,g=r?.querySelector('.shopGrid110'),button=$('showMore127'),a=filteredOffers100(),initial=shopInitial127();
 shopPage110++;
 if(group66Can())return showResults();
 if(viewLocal||!before||!g||!button||before.feed!==effectiveFeed()||before.room!==room||before.initial!==initial||before.storyRow!==storyRow121()||before.ids.length!==a.length||!a.every((o,i)=>o.id===before.ids[i])||g.querySelectorAll('.shopTrip110').length!==before.shown)return showResults();
 const count=Math.min(a.length,initial+(shopPage110-1)*24);
 g.insertAdjacentHTML('beforeend',a.slice(before.shown,count).map(o=>card(o)).join(''));
 before.shown=count;
 if(count<a.length)button.textContent='عرض المزيد · '+count+' من '+a.length;
 else {button.textContent='تم عرض كل النتائج · '+count;button.disabled=true;button.setAttribute('aria-disabled','true')}
 button.setAttribute('aria-live','polite');
}
function shareOffers(ids){if(ids.length===1)return share69Trip(ids[0]);if(!ids.some(id=>data().some(o=>o.id===id)))return notice('لا توجد برامج متاحة للمشاركة')
 let msg=(isDemo()?'أمثلة للتجربة فقط، غير متاحة للحجز\n':viewLocal?'مسودة للمراجعة فقط\n':'')+'برامج العمرة · سفير الحرمين\n'+ids.map(id=>data().find(o=>o.id===id)).filter(Boolean).map(o=>companyName(o)+' · '+short(o)+'\n'+rooms.map((r,i)=>r+' '+priceDisplay106(o,i)).join(' | ')+'\n'+(priceCaution95(o)?priceCaution95(o)+'\n':'')+(o.plan||'')+(publicTripURL49(o)?'\nرابط البرنامج: '+publicTripURL49(o):'')).join('\n\n')+'\nالأسعار تخضع لتأكيد التوفر.'
 if(window.Device)Device.share(msg)
}
function details(o){
 if(!o)return back()+' العرض غير معروض حاليًا لعدم اكتمال شروط النشر أو انتهاء صلاحيته'
 const lines=keys=>keys.split(' ').map(k=>o[k]?line(fields[k],typeof fareCopy79==='function'&&typeof o[k]==='string'?fareCopy79(o[k]):o[k]):'').join('')
 return head(esc(o.title))+`<section class="card">${thumbMarkup(o,true)}${compactArtwork119(o)}<p class="sourceLine">${o.sourceLabel?esc(String(o.sourceLabel).replace(/\s*\(مرآة عامة\)/g,'').replace(/تحليل محلي/g,'ملخص العرض'))+(o.verified?' · '+esc(o.verified):''):(o.id.startsWith('asl1448_')?'عرض أصل المقام حسب الإعلان':'عرض مُسجل')}</p><span class="tag">${esc(o.period)}</span>${o.priceState==='needs_check'?'<div class="sourceLine">السعر يحتاج مراجعة</div>':''}<h2>الإقامة والانتقالات</h2>${lines('hotel area distance mekkaDays madina madinaDays days airport flight first meals')+(isAslBrand105(o.company)?line('التسويق والمتابعة','أصل المقام – سفير الحرمين')+line('الشركة السياحية المنفذة','لم يُذكر اسمها'):line('الشركة المعلنة',companyName(o)))}<h2>سعر الفرد</h2>${window.SafirControl81?.hasChanged(o)?'<p class="sub">السعر الحالي منشور من إدارة سفير؛ تفاصيل البرنامج حسب الإعلان الأصلي.</p>':''}${flightLabel105(o)}${rooms.map((r,i)=>line(r,priceDisplay106(o,i))).join('')}${ocr103Evidence(o)}${lines('kid baby plan deposit months')}${o.included||o.excluded?'<h3>الخدمات المذكورة بالإعلان</h3>'+lines('included excluded'):''}${lines('notes')}<small>الأسعار والخدمات حسب الإعلان والتوفر وقت الحجز.</small>${o.until&&!o.bundled?line('صالح حتى',new Date(o.until).toLocaleString('ar-EG')):''}</section>
 ${trip72Panel(o)}<button class="primary full bookRed113" onclick="openBooking112('${o.id}')">احجز لي في الرحلة</button><button class="primary full trip72Inquiry" onclick="trip72Inquiry('${o.id}')">راجع وافتح واتساب</button>${share69Actions(o)}<br>${companyTrip112(o)}${priceHistory(o)}${navigate('calc','احسب تكلفة الأسرة المعلنة','primary')}<div class="actions">${btn(pair.includes(o.id)?'إزالة من السلة':eligiblePrice95(o,room)?'+ قارن':'+ قارن التفاصيل','toggle(detail)')}</div>${isHidden102(o)?btn('إظهار البرنامج','restoreHidden102(detail)','full'):btn('إخفاء من الاكتشاف','hideOffer102(detail)','full')}
 `
}
function options(a){return a.map(o=>`<option value="${o.id}" ${detail===o.id?'selected':''}>${esc(o.title+' · '+o.hotel)}</option>`).join('')}
function calc(a){a=a.filter(o=>o.prices?.some(n=>Number.isFinite(n)&&n>0));if(!a.length)return head('التكلفة')+'لا توجد برامج حاليًا';let o=a.find(o=>o.id===detail)||a[0];detail=o.id;const s=trip72State(o);return head('تكلفة الأسرة حسب الإعلان')+'<section class="card trip72Panel"><label>البرنامج<select onchange="detail=this.value;render()">'+options(a)+'</select></label>'+trip81PanelFields(s)+'<div id="total">'+trip72PriceMarkup(o,s)+'</div><small>التكاليف حسب الخدمات المذكورة فقط؛ الشروط والتوفر النهائي عند التواصل.</small></section>'+navigate('custom','اطلب تسعيرًا للأسرة','primary')}
function total(){const o=activeBooking112(detail),t=$('total');if(!o||!t||!trip81CanAct(detail))return;const s=trip72State(o);t.innerHTML=trip72PriceMarkup(o,s);const f=trip81Family(o,s);if(f.total!==null&&!s.c&&!s.i&&paymentTerms102(o,s.r,s.a)){const n=Math.round(f.total*100),down=Math.round(n*o.deposit/100),each=Math.floor((n-down)/o.months);t.innerHTML+=line('المقدم',fmt(down/100))+line('المتبقي',fmt((n-down)/100))+line('قسط × '+o.months,fmt(each/100))+((n-down)%o.months?line('آخر قسط بعد التقريب',fmt((each+(n-down)%o.months)/100)):'')}}
function ad(a){
 a=a.filter(o=>eligiblePrice95(o,room));
 return head('قارن بإعلان عندك')+`<section class="card"><p class="sub">افتح صورة الإعلان واكتب السعر الظاهر فيها يدويًا. قراءة الصورة الآلية غير مفعلة في نسخة الويب؛ الصورة تبقى على جهازك.</p><input type="file" accept="image/*" onchange="loadPhoto(this)"><img id="photo" class="cam"><label>سعر الفرد في الإعلان<input type="number" id="cost" oninput="delta()"></label><label>البرنامج عندنا<select id="choice" onchange="delta()">${options(a)}</select></label><label>التسكين${roomSelect('delta()')}</label><div id="delta"></div><small>راجع التواريخ وعدد الليالي والفنادق وتكلفة الطيران قبل الحكم على فرق السعر.</small></section>`
}
function loadPhoto(i){if(!i.files.length)return;let f=i.files[0];if(!/^image\/(jpeg|png|webp)$/i.test(f.type)||f.size>15000000)return notice('اختار صورة JPG أو PNG أو WebP حتى 15 ميجا');if(photo)URL.revokeObjectURL(photo);photo=URL.createObjectURL(f);$('photo').src=photo;notice('الصورة للمعاينة فقط. اكتب السعر الظاهر فيها.')}
function delta(){let o=data().find(o=>o.id===$('choice').value),x=+$('cost').value,p=o&&o.prices[room];$('delta').innerHTML=eligiblePrice95(o,room)?line('السعر المعلن عندنا',fmt(p))+(x>0?'<p class="notice">الفرق الرقمي في السعر المعلن '+fmt(Math.abs(p-x))+'؛ لا نقدر نحكم مين الأرخص من غير نفس المدة والتسكين وأساس التكلفة.</p>':''):'السعر غير صالح للمقارنة المباشرة'}
function custom(){
 let o=data().find(o=>detail===o.id)
 return head('اطلب برنامج يناسبك')+`<div class="card"><label>موعد السفر<input id="when" value="${esc(o&&o.period)}" placeholder="مثلاً أول رمضان"></label><label>المسافرون<input id="count" value="${persons} بالغ · ${kids} أطفال · ${babies} رضّع"></label><label>غرفة<input id="stay" value="${rooms[room]}"></label><label>الميزانية الإجمالية بالجنيه<input id="budget" inputmode="numeric" placeholder="اختياري"></label><label>طلبات خاصة<textarea id="notes" placeholder="المطار، التقسيط، أعمار الأطفال…" maxlength="550">${esc(o&&o.hotel)}</textarea></label><p class="sub">راجع طلبك في واتساب قبل إرساله للمكتب.</p><button class="primary" onclick="sendRequest()">فتح واتساب</button></div>`
}
function sendRequest(){let s='السلام عليكم، عاوز برنامج عمرة';for(let id of ['when','count','stay','budget','notes'])if($(id).value)s+='\n'+$(id).parentElement.firstChild.textContent+' '+$(id).value;openBooking112('',s+'\nمن فضلك أكدوا التوفر والسعر قبل الحجز.')}
function contact(){
 return head('تواصل معنا')+'<div class="rate"><b class="big">سفير الحرمين</b><p>أحمد شريف · رحلة تليق بمقامك</p></div><section class="card">الإسكندرية، الحضرة الجديدة، شارع التوحيد، مقابل ألبان الشوكي<hr>'+btn('اتصال أو واتساب · اختار الرقم','openBooking112()','primary full')+navigate('custom','طلب برنامج مخصص','full')+navigate('ad','مقارنة صورة إعلان','full')+'</section><details><summary>الخصوصية وحفظ البيانات</summary>تُخزّن المسودات والمفضلة محليًا. لا تُرفع صورة الإعلان. عند الاتصال بالإنترنت يطلب التطبيق ملف العروض من موقعنا. فتح واتساب أو مشاركة برنامج ينقل التفاصيل للخدمة المختارة. احفظ نسخة احتياطية من تفضيلاتك قبل حذف التطبيق.</details><p class="sub">برامج العمرة · نسخة الويب</p>'
}
const PUBLIC_ROUTES=new Set('majlis106Main majlis106Questions welcome home companies national46 nationalCompany46 firm more media47 supplies47 draft47 official47 check47 guides phase2Travel academy118 travel103 hotel103 meeting103 bus103 steps103 bags103 report103 membership packing ritualCounter matcher settings09 trip09 money09 recent09 catalog100 sharedCatalog79 liveResults82 borg102 leavePage102 doorPage102 paymentPage102 hiddenPage102 umrah hajj verify faq summary filter ad custom contact compare fav details calc archive108 season108 advisor117Page market117Page explorer118Page'.split(' '));
function render(){if(document.getElementById('portalBootR27')&&!window.safirReady83&&(document.readyState==='loading'||window.SafirControl81))return;if(!PUBLIC_ROUTES.has(active))active='home';document.body.dataset.view=active;document.body.classList.toggle('shopHome110',active==='home');let a=data();lastIDs=a.map(o=>o.id).join('|');document.body.classList.toggle('intro',active==='welcome');drawTabs();$('nav').style.display=['filter','welcome'].includes(active)?'none':'grid';
const screens={explorer118Page,market117Page,advisor117Page,majlis106Main,majlis106Questions,welcome,home,companies,national46:national46Screen,nationalCompany46:national46DetailScreen,firm,more,media47,supplies47,draft47,official47,check47,guides,phase2Travel:travelPhase2Home,travel103:travel103Home,hotel103:travel103Hotel,meeting103:()=>travel103Place('meeting'),bus103:()=>travel103Place('bus'),steps103:travel103Steps,bags103:travel103Bags,report103:travel103Report,membership,packing,ritualCounter,matcher,settings09,trip09,money09,recent09,catalog100,sharedCatalog79:sharedCatalog79Screen,liveResults82:liveResults82Screen,borg102,leavePage102,doorPage102,paymentPage102,hiddenPage102,umrah:()=>guidePage('umrah'),hajj:()=>guidePage('hajj'),verify:()=>guidePage('verify'),faq:()=>guidePage('faq'),summary:()=>summary(a),filter,ad:()=>ad(a),custom,contact,compare:()=>compare(a),fav:()=>favoritePage105(a),details:()=>details(a.find(o=>o.id===detail)),calc:()=>calc(a)};
$('page').innerHTML=(screens[active]||home)();if(active==='explorer118Page')explorer118Draw();if(active==='market117Page')market117Draw();if(active==='filter')budgetSlider121();if(active==='companies')showFirms();if(active==='national46')national46Draw();if(active==='nationalCompany46'&&national46State.rows)national46DetailDraw();if(active==='home')showResults();if($('total'))total();if($('delta'))delta();if(active==='matcher'&&matchSubmitted)matchSearch({preventDefault(){}});badge()}
tabs.contact='تواصل'
paths.push('M4 3H8L10 8L8 10Q9 14 14 16L16 14L21 16V20Q21 22 17 21Q5 19 3 7Q2 3 4 3Z')
initReferences113()
recordPriceSnapshots()
applyPrefs()
pair=getCart()
active='home'
{const p=new URLSearchParams(location.search);if(p.has('trip')){const id=p.get('trip');active='details';prev='home';detail=p.getAll('trip').length===1&&/^[A-Za-z0-9_-]{1,120}$/.test(id||'')&&activeBooking112(id)?id:'';if(detail)trip72Read(detail,p)}else if(p.has('catalog')&&!p.has('compare')){readCatalog79(p);active='sharedCatalog79'}else if(p.has('results')&&!p.has('compare')){readLiveFilter82(p);active='liveResults82'}}
render()
setInterval(()=>{if(['home','details','calc','compare','fav','summary','companies','firm','sharedCatalog79','liveResults82'].includes(active)&&lastIDs!==data().map(o=>o.id).join('|')&&(!window.SafirControl81||!window.safirEditBusy50?.()&&!window.SafirControl81.renderPending()))render()},15000)
