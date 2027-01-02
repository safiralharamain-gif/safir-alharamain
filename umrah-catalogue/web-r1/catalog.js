demo.push({id:'demo3',title:'عمرة ١٥ يوم',hotel:'برج الخير',area:'مكة المكرمة',period:'٢٦ أكتوبر',days:15,prices:[37500,39500,43500]})
demo.forEach((o,i)=>o.company=i%2?'شركة تجريبية ب':'شركة تجريبية أ')
let chosenFirm='',firmQuery='',lastFirmTab='companies',officeFilter=''
const companyName=o=>canonicalFirmName100(o.company,o.license)
const groupKey=n=>n.trim().replace(/\s+/g,' ').toLowerCase()
const searchNorm=s=>norm(s).replace(/[\u0640\u064b-\u0652]/g,'').replace(/\s+/g,' ')
function directory(a,extras=[]){
 let groups=new Map()
 for(let raw of extras.concat(a.filter(o=>!offerFirmConflict100(o)).map(companyName))){
  const name=canonicalFirmName100(raw);const key=groupKey(name)
  if(!groups.has(key))groups.set(key,{key,name,offers:[]})
 }
 for(let o of a){const k=groupKey(companyName(o));if(!groups.has(k))groups.set(k,{key:k,name:companyName(o),offers:[]});groups.get(k).offers.push(o)}
 return Array.from(groups.values()).sort((a,b)=>a.name.localeCompare(b.name,'ar'))
}
function companies(){
 return '<h1 class="companyMainHeading187">الشركات اللي عندها برامج حالية</h1><a class="companyLogin205" href="services/company-login.html">دخول الشركات</a><p class="sub">'+firmCount105()+' جهة لديها برامج منشورة حاليًا في سفير الحرمين، منها '+homeMetrics135()[1]+' شركة مرتبطة بترخيص في الدليل. بقية الجهات تُعرض بحسب دورها المعلن، وليس باعتبارها شركات منفذة مؤكدة. دليل غرفة السياحة يضم '+directoryRegisteredTotal68+' شركة مسجلة (27 ديسمبر 2026). الدليل لا يعني توافر برامج لكل الشركات.</p>'+companyBadgeLegend349()+firmGeo45()+'<div class="webCompanyFiltersR2"><select id="firmGovSelect45" class="byGov" aria-label="محافظة الشركة" onchange="firmGov45(this.value)">'+govOptions(firmRegion,'كل المحافظات')+'</select><input id="findFirm" type="search" aria-label="بحث عن شركة أو ترخيص" placeholder="اسم الشركة أو رقم الترخيص" value="'+esc(firmQuery)+'" oninput="firmQuery=this.value;firmPage=1;showFirms()"><label><input type="checkbox" '+(onlyCompanyFavorites?'checked':'')+' onchange="onlyCompanyFavorites=this.checked;firmPage=1;showFirms()"> الشركات المفضلة</label><div id="firmExtra45">'+firmExtraControls45()+'</div></div><div id="firms"></div>'+partner45()+firmNext45();
}
function openFirm(el){companyTripBack112=null;chosenFirm=el.dataset.key;lastFirmTab=['companies','national46'].includes(active)?active:'home';go('firm')}
function firmSearchMatches72(g,query){const normalized=normalize091(query),license=normalize091(companyLicense(g.name));return /^\d+$/.test(normalized)?license===normalized:normalize091(g.name+' '+license).includes(normalized)}
function showFirms(){
 let a=publicFirms105();
 let rows=a.filter(g=>(!firmRegion||profile(g.name).gov===firmRegion)&&(!onlyCompanyFavorites||isFavoriteFirm100(g.key))&&(firmSearchMatches72(g,firmQuery))&&firmExtraMatch45(g)).sort(firmCompare45);
 const size=20,max=Math.max(1,Math.ceil(rows.length/size));firmPage=Math.min(max,Math.max(1,firmPage));
 $('firms').innerHTML=firmStatusChips45()+'<p class="sub space">عدد النتائج · '+rows.length+'</p>'+(onlyCompanyFavorites?savedUnavailableNotice105(companyFavorites.filter(k=>!a.some(g=>groupKey(canonicalFirmName100(k))===g.key)).length):'')+ (rows.slice((firmPage-1)*size,firmPage*size).map(g=>{
 let prices=g.offers.flatMap(o=>o.prices.filter((_,r)=>eligiblePrice95(o,r))).filter(Boolean),r=alexProfile(g.name);
 return '<button class="firmRow" data-key="'+esc(g.key)+'" onclick="openFirm(this)">'+companyLogo(g.name)+'<span><strong>'+esc(g.name)+firmBadge115(g.name)+'</strong><small>'+esc('المقر: '+(profile(g.name).gov||'غير محدد'))+' · '+(g.offers.length?'البرامج '+g.offers.length:'لا عروض حالية')+'</small>'+(companyVerified115(g.name,r?.license)?'<span class="licensed">ترخيص '+esc(r.license)+' · فئة '+'أ</span>':isAslBrand105(g.name)?'<small>التسويق والمتابعة</small>':'')+(r?.directoryScope111==='HBEOutside'?'<small>من خارج الإسكندرية · رحلات برج العرب</small>':'')+(prices.length?'<b>من '+fmt(Math.min(...prices))+' للفرد</b>':g.offers.some(o=>o.estimateOnly106)?'<small>سعر يبدأ من · يحتاج تأكيدًا</small>':'')+'</span><span class="chev">‹</span></button>'
 }).join('')||'<p class="empty">لا توجد شركات مطابقة حاليًا</p>')+(max>1?'<div class="dirPager">'+btn('السابق',"firmPage--;showFirms()")+'<span>'+firmPage+' / '+max+'</span>'+btn('التالي',"firmPage++;showFirms()")+'</div>':'');
}
function publicBank(f){return f&&Array.isArray(f.companies)?f.companies.filter(x=>typeof x==='string'&&x.trim()&&x.length<=180):[]}
function companyLink(o){
 return `<button class="brandLink" data-key="${esc(groupKey(companyName(o)))}" onclick="openFirm(this)">${esc(companyName(o))}${tripBadge115(o)}${areaFor(o)?' · '+esc(areaFor(o)):''} ‹</button>`
}
function firm(){
 const g=publicFirms105().find(x=>x.key===chosenFirm)||window.SafirCompanyPage200?.byKey(chosenFirm)
 if(!g)return head('الشركة غير متاحة')+navigate('companies','كل الشركات','primary')
 return head(esc(g.name))+btn(isFavoriteFirm100(g.key)?'♥ محفوظة في مفضلة الشركات':'♡ احفظ الشركة','companyFavToggle(chosenFirm)','full')+profileCard(g)+'<div class="row space"><b>عدد البرامج · '+g.offers.length+'</b>'+btn('كل الشركات','allCompanies()','minor')+'</div>'+roomSelect('render()')+(g.offers.length?btn('معاينة كتالوج الشركة','openFirmCatalog100()','full minor'):'') +(window.SafirCompanyPage200?.markup(g)||'')+group66Summary(g)+group66Checkbox()+'<div class="space">'+(group66Rows(g.offers)||'<p>لم نتحقق من عرض منشور حديثًا لهذه الشركة؛ لا يعني ذلك عدم وجود رحلات.</p>')+'</div>'
}
const mainTabs=['home','companies','compare','fav','more']
const labels=['البرامج','الشركات','المقارنة','المفضلة','خدماتك']
const art=[paths[0],'M3 21H21M5 21V3H15V21M15 10H20V21M8 7H9M11 7H12M8 11H9M11 11H12M9 21V16H11V21','M4.5 4h4a1.5 1.5 0 0 1 1.5 1.5v13a1.5 1.5 0 0 1-1.5 1.5h-4A1.5 1.5 0 0 1 3 18.5v-13A1.5 1.5 0 0 1 4.5 4Zm11 0h4A1.5 1.5 0 0 1 21 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-4a1.5 1.5 0 0 1-1.5-1.5v-13A1.5 1.5 0 0 1 15.5 4ZM5.5 8h2m-2 4h2m-2 4h2m9-8h2m-2 4h2m-2 4h2',paths[2],'M4 6H20M4 12H20M4 18H20']
function icon(i){return `<svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="${art[i]}"/></svg>`}
function navAccessibility220(){const nav=$('nav');if(!nav)return;nav.setAttribute('aria-label','التنقل الرئيسي');nav.querySelectorAll('button').forEach(b=>{const native235=/SafirLiveApp\/|; wv\)|\bwv\b/i.test(navigator.userAgent||'');const duplicate235=!native235&&["go('compare')","go('fav')"].includes(b.getAttribute('onclick'));if(duplicate235){b.hidden=true;b.style.setProperty('display','none','important')}else if(!native235){b.hidden=false}if(!native235)nav.style.setProperty('grid-template-columns','repeat(4,minmax(0,1fr))','important');let name=b.lastElementChild?.textContent?.trim()||b.textContent.trim();b.setAttribute('aria-label',name);b.title=name;const count=b.querySelector('.counter')?.textContent?.trim();if(count)b.setAttribute('aria-label',name+'، '+count);const action=b.getAttribute('onclick');const current=active==='home'&&!SAFIR_LIVE42?(typeof homeTab!=='undefined'&&homeTab==='programs'?action==='goProgramsWebR2()':action==='goHomeWebR2()'):b.classList.contains('sel');if(current)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')})}
function drawTabs(){
 let selected=['firm','national46','nationalCompany46'].includes(active)?'companies':active==='summary'?'compare':active==='details'?prev:active
 if(SAFIR_LIVE42){$('nav').innerHTML=mainTabs.map((t,i)=>navigate(t==='companies'?'national46':t,`<span class="symbol">${icon(i)}${t==='compare'&&availableCart105().length?'<b class="counter">'+availableCart105().length+'</b>':''}${t==='fav'?(window.SafirFavorites128?.badge()||''):''}</span><span>${i===0?'الرئيسية':labels[i]}</span>`,(mainTabs.includes(selected)?selected:'more')===t?'sel':'')).join('');const homeTab=$('nav').querySelector('button');if(homeTab)homeTab.setAttribute('onclick','goHomeWebR2()');const menu=$('nav').querySelector('button:last-child');if(menu)menu.setAttribute('onclick','openPortal47()');navAccessibility220();return}
 $('nav').innerHTML='<button onclick="goHomeWebR2()"><span class="symbol"><svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M3 10l9-7 9 7v10h-6v-6H9v6H3z"/></svg></span><span>الرئيسية</span></button>'+mainTabs.map((t,i)=>navigate(t==='companies'?'national46':t,`<span class="symbol">${icon(i)}${t==='compare'&&availableCart105().length?'<b class="counter">'+availableCart105().length+'</b>':''}${t==='fav'?(window.SafirFavorites128?.badge()||''):''}</span><span>${labels[i]}</span>`,(mainTabs.includes(selected)?selected:'more')===t?'sel':'')).join('');const programTab=$('nav').querySelectorAll('button')[1];if(programTab)programTab.setAttribute('onclick','goProgramsWebR2()');const menu=$('nav').querySelector('button:last-child');if(menu)menu.setAttribute('onclick','openPortal47()');navAccessibility220()
}
function more(){if(!window.SafirServicesHub200)return moreLegacy200();requestAnimationFrame(()=>window.SafirServicesHub200?.restore('page'));return head('خدماتك')+window.SafirServicesHub200.markup('page')}
function moreLegacy200(){
 const groups=[
 ['اختيار ومقارنة','اختر اللي يناسبك وقارن البرامج',[['market117Page','مؤشر الأسعار وصياد الفرص'],['explorer118Page','دليل الفنادق والرحلات القريبة ومخطط المجموعة'],['advisor117Page','مش عارف تختار؟ خلينا نساعدك'],['matcher','اختار عمرتك بالميزانية'],['borg102','برامج من مطار برج العرب'],['leavePage102','عمرتي في إجازتي'],['ad','قارن بصورة إعلان'],['recent09','عروض راجعناها مؤخرًا'],['custom','اطلب برنامج يناسبك']]],
 ['حاسبات','خطط للتكلفة قبل الحجز',[['calc','حاسبة تكلفة الأسرة'],['doorPage102','التكلفة من باب البيت'],['paymentPage102','المقدم والقسط'],['money09','ميزانية المصروفات']]],
 ['رحلة المعتمر','كل أدوات رحلتك في مكان واحد',[['travel103','أدواتي أثناء العمرة'],['trip09','رحلتي الخاصة'],['guides','رفيق المعتمر والحاج']]],
 ['المجلس والتعلم','اللقاءات والأسئلة والإرشاد',[['majlis106Main','مجلس سفير الحرمين']]],
 ['المواسم','العروض السابقة والاستعداد',[['archive108','الأرشيف الموسمي'],['season108','استعد للموسم القادم']]],
 ['الإعدادات والتواصل','القراءة، البيانات، والمساعدة',[['settings09','راحة القراءة'],['hiddenPage102','البرامج المخفية واستعادتها'],['membership','العضوية وبيانات الشركات'],['contact','تواصل مع سفير الحرمين'],['welcome','شاشة الترحيب']]]
 ];
 return head('كل الخدمات')+safirLocalTools42()+'<section class="card firmNext45"><h3>اختصاراتك</h3><small>المفضلة والمقارنات محفوظة محليًا على الجهاز.</small><div class="actions">'+navigate('fav','المفضلة','minor')+navigate('compare','المقارنة','minor')+navigate('trip09','رحلتي','minor')+navigate('custom','صمّم رحلتك','minor')+navigate('explorer118Page','الفنادق','minor')+'</div></section>'+'<p class="shopHubLead110">اختار القسم اللي تحتاجه، وباقي الأدوات هتفضل في مكانها.</p><section class="legacyHub36" aria-label="خدمات السفر"><div><b>خدمات سفير الحرمين السياحية</b><small>الحج، الرحلات الداخلية، حجز الفنادق والطيران، والتأشيرات والباركود والنقل.</small></div><div class="legacyHub36links"><a href="services/">كل الخدمات السياحية</a><a href="services/travel.html">الرحلات الداخلية</a><a href="services/gallery.html">صور رحلاتنا</a><a href="services/guides.html">دليل المناسك</a><a href="services/faq.html">الأسئلة الشائعة</a><a href="services/about.html">من نحن</a></div></section><div class="webServicesGridR2">'+groups.map(([title,desc,items],i)=>'<details class="shopGroup110" '+(i===0||window.innerWidth>=900?'open':'')+'><summary><b>'+title+'</b><small>'+desc+'</small></summary><div class="shopHubLinks110">'+items.map(([t,l])=>navigate(t,l+' <span aria-hidden="true">‹</span>')).join('')+'</div></details>').join('')+'</div><section class="card shopHubFoot110">'+btn('الشركات المفضلة','showSavedCompanies()','full')+'<small>تصفّح البرامج والشركات والخدمات من مكان واحد.</small></section>'
}
function cartKey(){return viewLocal?'localCart':isDemo()?'demoCart':'liveCart'}
function getCart(){return read(cartKey(),read('pair',[]))}
function persistCart(){save(cartKey(),pair);save('pair',pair)}
// The existing cart keys stay unchanged. Undo is ephemeral, scoped to that exact
// cart/account instance, and cannot overwrite new choices or a different account.
let compareClearUndo234=null;
function invalidateCompareClear234(){compareClearUndo234=null}
function compareCartWrite234(next){
 const old=pair.slice(),key=cartKey(),expected=JSON.stringify(next);
 try{for(const k of new Set([key,'pair'])){save(k,next);if(JSON.stringify(read(k,[]))!==expected||(!window.safirAccountStore65?.active()&&typeof WEB_PREFIX!=='undefined'&&localStorage.getItem(WEB_PREFIX+k)!==expected))throw Error('cart write')}}
 catch(_){try{save(key,old);save('pair',old)}catch(_){}notice('تعذر حفظ التغيير؛ اختياراتك ما زالت زي ما هي.');return false}
 pair.splice(0,pair.length,...next);return true
}
function clearCart(){
 if(!pair.length||!confirm('تفريغ سلة المقارنة؟'))return;
 const old=pair.slice(),ref=pair,key=cartKey(),accountRef=typeof accountStore65!=='undefined'?accountStore65:null;
 if(!compareCartWrite234([]))return;
 compareClearUndo234={old,ref,key,accountRef};go('compare');
}
function canUndoCompareClear234(){
 const u=compareClearUndo234;return !!u&&active==='compare'&&pair===u.ref&&!pair.length&&cartKey()===u.key&&(typeof accountStore65!=='undefined'?accountStore65:null)===u.accountRef&&JSON.stringify(read(u.key,[]))==='[]'&&JSON.stringify(read('pair',[]))==='[]'
}
function undoCompareClear234(){
 if(!canUndoCompareClear234()){invalidateCompareClear234();render();return notice('الاختيارات اتغيرت؛ مش هنستبدل السلة الحالية.')}
 const old=compareClearUndo234.old.slice();if(!compareCartWrite234(old))return;invalidateCompareClear234();render();notice('رجعنا اختيارات المقارنة السابقة.')
}
function comparisonPrice234(o,r){
 const n=o?.prices?.[r],currency=DurationPrice119.currency(o);
 if(!Number.isFinite(n)||n<=0)return 'السعر عند الطلب';
 if(currency==='EGP')return priceDisplay106(o,r);
 if(!/^[A-Z]{3}$/.test(currency))return 'السعر أو العملة تحتاج تأكيدًا';
 return (startPrice95(o)?'يبدأ من ':'')+n.toLocaleString('ar-EG',{maximumFractionDigits:2})+' '+currency
}
function compareTone310(o){if(typeof window.SafirProgramTone238==="function")return window.SafirProgramTone238(o);let h=2166136261;for(const c of String(o?.id||""))h=Math.imul(h^c.charCodeAt(0),16777619);return (h>>>0)%5}
function compare(a){
 const rows=compareOrder102(pair.map(id=>a.find(o=>o.id===id)).filter(Boolean))
 let top=head('المقارنة')+savedUnavailableNotice105(unavailableSaved105(pair,a))
 if(!rows.length)return top+(canUndoCompareClear234()?'<section class="card" role="status"><p>فرّغنا سلة المقارنة.</p><button type="button" class="minor" onclick="undoCompareClear234()">تراجع عن التفريغ</button></section>':'')+'<section class="card empty"><h3>لسه ما اخترتش برامج للمقارنة</h3><p class="sub space">اضغط «قارن» في أي برنامج لتضيفه للمقارنة، حتى لو من شركة تانية.</p>'+navigate('companies','شوف الشركات','primary')+navigate('home','كل البرامج','full')+'</section>'+(pair.length?btn('تفريغ السلة','clearCart()','full danger'):'')+navigate('ad','قارن بصورة إعلان','full')
 return top+companyBadgeLegend349()+roomSelect('render()')+compareOriginMarkup122()+'<label>عدد البالغين في المقارنة<input type="number" min="1" max="50" value="'+compareCount+'" onchange="setCompareCount(this.value)"></label><div class="actions space">'+(rows.length>1?navigate('summary','قارن الآن ('+rows.length+')','primary'):navigate('home','أضف برنامجًا','primary'))+navigate('companies','شركات أخرى','minor')+'</div>'+
 '<div class="webCompareGridR2">'+rows.map(o=>`<section class="card picked" data-safir-tone238="${compareTone310(o)}" data-program-tone-id310="${esc(o.id)}"><span class="sub">${esc(companyName(o))}${tripBadge115(o)}</span><h3>${esc(durationCopy122(o.title))}</h3><p class="sub">${esc(durationCopy122(o.period))} · ${esc(hotelCompare122(o,"hotel").display)}</p><strong class="price">${comparisonPrice234(o,room)}</strong><small> ${esc(roomPriceLabel114(room))}</small>${priceCaution95(o)?'<p class="sub">'+esc(priceCaution95(o))+'</p>':''}<div class="actions"><button onclick="go('details','${o.id}')">التفاصيل</button><button class="danger" onclick="toggle('${o.id}')">إزالة</button></div><button class="full" onclick="pinCompare102('${o.id}')">${pin102===o.id?'إلغاء تثبيت المرجع':'ثبّت كمرجع للمقارنة'}</button></section>`).join('')+'</div>'+btn('تفريغ السلة','clearCart()','full danger')+navigate('ad','قارن بصورة إعلان','full')
}
function webCompareTableR2(rows){
 const cols=[[roomPriceLabel114(room),o=>priceDisplay106(o,room)],['موعد السفر',o=>o.period],['مدة الرحلة',o=>o.days?daysLabel122(o.days):'غير معلن'],['مطار السفر',o=>o.airport],['شركة الطيران',o=>o.flight],['فندق مكة',o=>o.hotel],['فندق المدينة',o=>o.madina],['طريقة السداد',o=>o.installments?'تقسيط معلن':'لم يُعلن تقسيط']];
 return '<div class="webCompareScrollR2" role="region" aria-label="جدول مقارنة البرامج" tabindex="0"><table class="webCompareTableR2"><thead><tr><th>التفاصيل</th>'+rows.map(o=>'<th data-safir-tone238="'+compareTone310(o)+'" data-program-tone-id310="'+esc(o.id)+'">'+esc(companyName(o))+tripBadge115(o)+'<br><small>'+esc(o.title)+'</small></th>').join('')+'</tr></thead><tbody>'+cols.map(([name,get])=>'<tr><th scope="row">'+name+'</th>'+rows.map(o=>'<td>'+esc(get(o)||'غير معلن')+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
}
function comparisonDecision240(rows,r=room,adults=compareCount,personal=true){
 const api=window.UmrahComparison103,groups=api?.groups79(rows,r)||[],lines=[];
 const names=rs=>rs.map(o=>esc((window.SafirProgramReference173?.display?.(o)||o.id)+' · '+durationCopy122(o.title))).join(' / ');
 // The lowest advertised amount is a useful fact distinct from a fair
 // same-duration/same-basis package ranking. Exclude variable, starting,
 // incomplete-flight and changed prices; never call the amount a total.
 const control=window.SafirControl81;
 const candidates=(!control||control.fresh())&&validRoom139(r,Number(adults))?rows.filter(o=>{
  const n=o?.prices?.[r],risk=fareRisk95(o);
  return Number.isFinite(n)&&n>0&&DurationPrice119.currency(o)==='EGP'&&!o.paused&&!o.demo&&!partialCost106(o)&&!risk.air&&!risk.fx&&!risk.fees&&!risk.starting&&(!control||!control.hasChanged(o));
 }):[];
 if(candidates.length){
  const min=Math.min(...candidates.map(o=>o.prices[r])),hits=candidates.filter(o=>o.prices[r]===min);
  lines.push(['أقل سعر معلن للفرد (بدون الأسعار المتغيرة)',names(hits)+' · '+esc(fmt(min))+' · '+esc(rooms[r])+'<small>للخدمات المعلنة؛ المدة والفنادق والشامل ممكن يختلفوا. ده مش ترتيب للتكلفة الإجمالية.'+(rows.length>candidates.length?' استبعدنا الأسعار غير القابلة للاعتماد من الملخص.':'')+'</small>']);
 }else if(validRoom139(r,Number(adults)))lines.push(['السعر المعلن','مفيش سعر معلن ثابت يمكن عرضه كأقل سعر بالمعايير دي. راجع جدول الأسعار والتنبيهات.']);

 for(const g of groups.filter(g=>g.rows.length>=2)){
   const first=g.rows[0],lowest=g.rows.filter(o=>o.prices[r]===first.prices[r]);
   lines.push(['الأوفر لنفس المدة والشروط ('+daysLabel122(DurationPrice119.duration(first))+')',names(lowest)+' · '+esc(fmt(first.prices[r]))+' للفرد']);
 }
 if(!groups.some(g=>g.rows.length>=2))lines.push(['مقارنة تكلفة عادلة','الأسعار مش على نفس المدة والشروط، أو فيه تفاصيل ناقصة؛ مفيش ترتيب سعر عادل.']);
 // Only compare direct, source-backed distances of the same kind for exact, non-alternative Makkah properties.
 const verifiedDistance=o=>{const matches=window.HotelSearch135?.records?.(o)?.filter(h=>h.city==='hotel')||[];if(matches.length!==1||matches[0].conditional||matches[0].group)return null;const facts=window.SafirHotelMedia115?.officialFacts143?.[matches[0].identity];if(!facts?.source||!Array.isArray(facts.rows))return null;for(const row of facts.rows){const m=row.match(/المشغّل يذكر (\d+(?:\.\d+)?) (كم|متر(?:ًا)?) خطًا مستقيمًا/);if(m)return Number(m[1])*(m[2]==='كم'?1000:1)}return null};
 const distances=rows.map(o=>({o,d:verifiedDistance(o)}));
 if(distances.every(x=>Number.isFinite(x.d)&&x.d>0)){
  const min=Math.min(...distances.map(x=>x.d));lines.push(['أقرب مسافة للحرم حسب المصدر',names(distances.filter(x=>x.d===min).map(x=>x.o))+' · '+min+' متر خط مستقيم (مش مسافة مشي)']);
 }else{
  const known=distances.filter(x=>Number.isFinite(x.d)&&x.d>0);
  const detail=known.map(x=>names([x.o])+' · '+x.d+' متر خط مستقيم (مش مسافة مشي)').join('<br>');
  lines.push(['القرب من الحرم',detail+(detail?'<small>':'')+'المسافات المتوثقة بنفس طريقة القياس مش متاحة لكل البرامج؛ مش هنختار الأقرب من غير بيانات كاملة.'+(detail?'</small>':'')]);
 }
 if(personal){
  const lo=Number(durationMin)||0,hi=Number(durationMax)||0;
  if(lo||hi){const match=rows.filter(o=>{const d=DurationPrice119.duration(o);return Number.isInteger(d)&&d>0&&(!lo||d>=lo)&&(!hi||d<=hi)});lines.push(['المدة اللي طلبتها',match.length?names(match):'مفيش مدة موثقة مطابقة للاختيار.'])}
  // A total budget belongs to the party, not to the old per-person search limit.
  // The room in comparison may differ from the original search; keep the actual total.
  const ceiling=Number(limit)||0,g=typeof group180!=='undefined'?group180:null;
  const group=!!g&&Number.isInteger(g.count)&&g.count>=1&&g.count<=100&&validRoom139(g.room,g.count)&&Number.isSafeInteger(+g.total)&&+g.total>0&&+g.total<=50000000&&g.limit===String(Math.floor(+g.total*100/g.count)/100)&&g.limit===String(limit);
  if(ceiling>0){
   const n=Number(adults),valid=Number.isInteger(n)&&n>=1&&n<=50&&validRoom139(r,n);
   const label=group?'في حدود ميزانية المجموعة ('+fmt(+g.total)+')':'في حدود ميزانيتك للفرد ('+fmt(ceiling)+')';
   if(!valid)lines.push([label,'عدّل عدد البالغين أو نوع الغرفة الأول، عشان نحسب التكلفة بشكل صحيح.']);
   else{
    const match=rows.filter(o=>eligiblePrice95(o,r)&&DurationPrice119.currency(o)==='EGP'&&(group?o.prices[r]*n<=+g.total:o.prices[r]<=ceiling));
    lines.push([label,(group?esc(adultsLabel122(n))+': ':'')+(match.length?match.map(o=>names([o])+(group?' · '+esc(fmt(o.prices[r]*n)):'')).join(' / '):'مفيش سعر مكتمل داخل الحد؛ راجع البدائل المعلنة.')]);
   }
  }
 }
 return '<section class="card compareDecision240" aria-label="ملخص يساعدك تختار"><h2>خلّينا نسهّل عليك الاختيار</h2>'+lines.map(([k,v])=>'<div><strong>'+esc(k)+'</strong><span>'+v+'</span></div>').join('')+(personal?'<button type="button" class="minor full" onclick="comparisonHelp240()">أحمد شريف وفريق سفير يساعدوك تختار</button>':'')+'</section>';
}
function comparisonHelp240(){const rows=compareOrder102(pair.map(id=>activeBooking112(id)).filter(Boolean));if(rows.length<2)return notice('اختار برنامجين الأول');const text='السلام عليكم، محتاج مساعدتكم أختار من البرامج دي:\n'+rows.map(o=>durationCopy122(o.title)+' · '+publicTripURL49(o)).join('\n');openBooking112('',text)}
function summary(a){
 const rows=compareOrder102(pair.map(id=>a.find(o=>o.id===id)).filter(Boolean))
 if(rows.length<2)return compare(a)
 
 const breakdown=(title,keys)=>{const kept=keys.filter(k=>rows.some(o=>o[k])&&(['hotel','madina'].includes(k)?(!onlyDifferences102||new Set(rows.map(o=>hotelCompare122(o,k).key)).size>1):differenceField102(rows,k)));return kept.length?'<details><summary>'+title+'</summary>'+kept.map(k=>'<div class="wide">'+esc(fields[k])+'</div>'+rows.map((o,i)=>line((i+1)+' · '+o.title+' / '+companyName(o),['hotel','madina'].includes(k)?hotelCompare122(o,k).display:k==='days'&&+o[k]>0?daysLabel122(+o[k]):fareCopy79(o[k]||'غير معلن'))).join('')).join('')+'</details>':''};
 const roomRows=rooms.map((r,i)=>[r,i]).filter(([r,i])=>!onlyDifferences102||new Set(rows.map(o=>compareValue102(o.prices?.[i]))).size>1);

 return head('مقارنة البرامج')+roomSelect('render()')+compareOriginMarkup122()+'<label><input type="checkbox" '+(onlyDifferences102?'checked':'')+' onchange="toggleDiff102(this.checked)"> اعرض اختلافات التفاصيل فقط</label>'+comparisonDecision240(rows)+compareNotice119(rows)+
 webCompareTableR2(rows)+'<div class="webCompareGridR2">'+rows.map((o,i)=>`<section class="card" data-safir-tone238="${compareTone310(o)}" data-program-tone-id310="${esc(o.id)}"><span class="sub">${i+1} · ${esc(companyName(o))}${tripBadge115(o)}</span><h3>${esc(durationCopy122(o.title))}</h3><div class="sub">${esc(hotelCompare122(o,"hotel").display)} · ${esc(durationCopy122(o.period))}</div><strong class="price">${comparisonPrice234(o,room)}</strong> ${compareBadge119(o,rows)}${priceCaution95(o)?'<p class="sub">'+esc(priceCaution95(o))+'</p>':''}${pin102===o.id?'<span class="pill">مرجع مثبت</span>':pinDifference102(o,rows)}</section>`).join('')+'</div>'+
 (roomRows.length?'<details><summary>أسعار التسكين للفرد</summary>'+rows.map(o=>'<div class="wide">'+esc(o.title)+' · '+esc(companyName(o))+'</div>'+roomRows.map(([r,i])=>line(r,comparisonPrice234(o,i))).join('')).join('')+'</details>':'')+
 familyCompareRows(rows)+breakdown('المواعيد والسفر',['period','days','airport','flight','first'])+breakdown('الفنادق والإقامة',['hotel','area','distance','mekkaDays','madina','madinaDays','meals'])+breakdown('السداد والخدمات',['plan','deposit','months','included','excluded'])+breakdown('ملاحظات الإعلانات',['notes'])+btn('شارك المقارنة','compare71OpenLocal()','primary')+navigate('compare','تعديل السلة','full')
}
