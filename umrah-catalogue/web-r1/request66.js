/* R66: improve the existing custom enquiry route and empty results. No auto
   message, no public intake, and no new customer-record schema. */
(()=>{'use strict';
const D=document,E=(tag,cls,t)=>{const e=D.createElement(tag);if(cls)e.className=cls;if(t!==undefined)e.textContent=t;return e};
const seasons=['رجب','شعبان','رمضان','شوال','الحج','أخرى'],rooms66=['غير محدد','رباعي','ثلاثي','ثنائي','خماسي أو أكثر'];
const clean=(v,max=120)=>String(v??'').trim().slice(0,max),sel=(items,value)=>items.map(x=>'<option value="'+esc(x)+'" '+(x===value?'selected':'')+'>'+esc(x)+'</option>').join('');
let context=null;
function capture(){return{q:clean(q),season:seasons.includes(chip)?chip:'أخرى',chip:clean(chip),room:rooms66.includes(rooms[room])?rooms[room]:'غير محدد',airport:clean(airport),area:clean(area),region:clean(region),from:clean(dateFrom),to:clean(dateTo),min:clean(durationMin),max:clean(durationMax),maxPerson:clean(limit),company:clean(searchCompany)}}
function notes(c){return [c.q&&'بحثت عن: '+c.q,c.chip&&c.chip!=='الكل'&&c.chip!==c.season?'نوع البرنامج: '+c.chip:'',c.airport&&'مطار السفر: '+c.airport,c.area&&'المنطقة: '+c.area,c.region&&'محافظة الشركة: '+c.region,(c.from||c.to)&&'الفترة: '+[c.from,c.to].filter(Boolean).join(' إلى '),(c.min||c.max)&&'المدة: '+[c.min,c.max].filter(Boolean).join(' إلى ')+' يوم',c.maxPerson&&'أقصى سعر للفرد: '+c.maxPerson+' جنيه',c.company&&'الشركة: '+c.company].filter(Boolean).join('\n')}
function start(){context=capture();go('custom')}
function attach(){
 const results=D.getElementById('results');if(!results||D.body.dataset.view!=='home'||window.safirStatus60?.().mode==='closed')return;
 const empty=results.querySelector('.card.empty');if(!empty||empty.querySelector('#request66Empty'))return;
 const box=E('div','request66-empty');box.id='request66Empty';
 box.append(E('strong','','مش لاقي رحلتك؟ ولا يهمك ❤️'),E('p','','قول لنا اللي بتدور عليه، وهنساعدك تلاقي أنسب بديل مجانًا. هنحتفظ باختيارات البحث في طلبك.'));
 const b=E('button','primary full','اطلب رحلة تناسبني');b.type='button';b.addEventListener('click',start);box.append(b);empty.prepend(box)
}
const origShow=window.showResults;if(typeof origShow==='function')window.showResults=function(){const out=origShow.apply(this,arguments);attach();return out};
const origCustom=window.custom;
window.custom=function(){
 const o=context?null:data().find(x=>x.id===detail),c=context||{season:'أخرى',room:rooms[room],q:'',chip:'',airport:'',area:'',region:'',from:'',to:'',min:'',max:'',maxPerson:'',company:''};context=null;
 if(o){c.season=seasons.includes(o.season)?o.season:'أخرى';c.room=rooms[room];c.airport=o.airport||''}
 const prefill=[notes(c),o&&('البرنامج المرغوب: '+o.title+'\nالفندق: '+(o.hotel||'غير معلن')+'\nالشركة: '+companyName(o)+'\nكود البرنامج: '+o.id)].filter(Boolean).join('\n');
 const date=o?.period||[c.from,c.to].filter(Boolean).join(' إلى ');
 return head('خلّينا نلاقي الرحلة المناسبة')+'<section class="card request66"><p class="request66-intro">مش لازم تختار من الموجود بس. قول لنا عايز تسافر إمتى ومع مين، وفريق سفير يساعدك مجانًا من غير أي رسوم إضافية على المعتمر.</p><form id="request66Form" onsubmit="window.SafirRequest66.whatsapp(event)"><div class="request66-pair"><label>الموسم<select id="reqSeason66">'+sel(seasons,c.season)+'</select></label><label>موعد السفر (اختياري)<input id="when" value="'+esc(date)+'" maxlength="100" placeholder="مثلاً أول شعبان"></label></div><div class="request66-pair"><label>عدد البالغين<input type="number" min="1" max="100" step="1" id="reqAdults66" value="'+Math.max(1,Math.min(100,Number.isInteger(persons)?persons:1))+'" required></label><label>نوع الغرفة<select id="stay">'+sel(rooms66,c.room)+'</select></label></div><div class="request66-pair"><label>أطفال (اختياري)<input type="number" id="reqKids66" min="0" max="99" step="1" value="'+Math.max(0,Math.min(99,Number.isInteger(kids)?kids:0))+'"></label><label>رضّع (اختياري)<input type="number" id="reqBabies66" min="0" max="99" step="1" value="'+Math.max(0,Math.min(99,Number.isInteger(babies)?babies:0))+'"></label></div><label>ميزانية المجموعة بالجنيه (اختياري)<input id="budget" type="number" min="0" max="100000000" step="1" inputmode="numeric" placeholder="مثلاً ١٠٠ ألف"></label><label>تفاصيل تساعدنا نختار ليك<textarea id="notes" maxlength="550" placeholder="المطار، التقسيط، الفندق، أعمار الأطفال…">'+esc(prefill.slice(0,550))+'</textarea></label><p class="sub">تقدر تراجع كل تفاصيل طلبك في واتساب قبل الإرسال. مفيش إرسال تلقائي، ومفيش حجز أو سعر مؤكد قبل مراجعة الشركة.</p><button class="primary full">جهّز استفساري على واتساب</button></form><details class="request66-account"><summary>أو احفظ طلبًا في حسابك على سفير</summary><p class="sub">هنحفظ الموسم وعدد المسافرين والتسكين والميزانية فقط، من غير الملاحظات أو رقم الهاتف. الاستفسار ينتظر مراجعة فريق سفير؛ مفيش حجز مؤكد أو إرسال تلقائي لإدارة الحجز.</p><label class="request66-consent"><input type="checkbox" id="reqConsent66"> موافق إن فريق سفير يراجع طلب العمرة ده.</label><button type="button" class="full" id="reqSave66" onclick="window.SafirRequest66.account()">احفظ الاستفسار في حسابي</button><p id="reqStatus66" role="status"></p><a href="https://safir-accounts.web.app/?mode=customer">افتح حسابك لمتابعة طلباتك</a></details></section>'
};
function readForm(){
 const val=k=>D.getElementById(k)?.value||'',adults=Number(val('reqAdults66')),children=Number(val('reqKids66')),infants=Number(val('reqBabies66')),budget=val('budget')===''?0:Number(val('budget')),season=val('reqSeason66'),stay=val('stay');
 if(![adults,children,infants,budget].every(Number.isSafeInteger)||adults<1||children<0||infants<0||adults+children+infants>100||budget<0||budget>1e8||!seasons.includes(season)||!rooms66.includes(stay))return null;
 return {adults,children,infants,partySize:adults+children+infants,budget,season,room:stay,when:clean(val('when'),100),notes:clean(val('notes'),550)}
}
window.SafirRequest66={
 whatsapp(e){e?.preventDefault();const r=readForm();if(!r)return notice('راجع عدد المسافرين والميزانية (من ١ إلى ١٠٠ مسافر).');const msg=['السلام عليكم، محتاج مساعدة سفير الحرمين في اختيار رحلة عمرة.','الموسم: '+r.season,r.when&&'الموعد المفضل: '+r.when,'عدد المسافرين: '+r.adults+' بالغ'+(r.children?'، '+r.children+' طفل':'')+(r.infants?'، '+r.infants+' رضيع':''),'نوع التسكين: '+r.room,r.budget?'ميزانية المجموعة: '+r.budget.toLocaleString('ar-EG')+' جنيه':'',r.notes&&'التفاصيل: '+r.notes,'من فضلكم ساعدوني أتأكد من البرنامج المناسب وتوفره وسعره.'].filter(Boolean).join('\n');openBooking112('',msg)},
 async account(){const r=readForm(),out=D.getElementById('reqStatus66'),b=D.getElementById('reqSave66');if(!r){out.textContent='راجع عدد المسافرين والميزانية.';return}if(r.partySize>20){out.textContent='للأعداد الأكبر من ٢٠ مسافر، جهّز استفسار واتساب للفريق مباشرة.';return}if(!D.getElementById('reqConsent66')?.checked){out.textContent='فعّل الموافقة لو حابب تحفظ الطلب في حسابك.';return}
  const a=window.SafirAccountRequest66;if(!a?.available()){out.textContent='سجّل دخولك من فوق على الموقع، أو افتح بوابة الحساب في المتصفح. طلبك لسه ما اتحفظش.';return}
  b.disabled=true;out.textContent='بنحفظ طلبك في حسابك…';try{const res=await a.submit({season:r.season,partySize:r.partySize,room:r.room,budget:r.budget,consentSafir:true});out.textContent=res==='saved'?'طلبك اتحفظ في حسابك ✓ تقدر تتابعه من بوابة الحساب.':res==='active'?'عندك طلب حالي بالفعل. تابعه أو اسحبه أولًا من بوابة الحساب؛ ما استبدلناهوش.':'ما قدرناش نأكد حفظ الطلب. جرّب تاني.'}catch{out.textContent='ما قدرناش نأكد حفظ الطلب. جرّب تاني.'}finally{b.disabled=false}}
};
attach();
})();
