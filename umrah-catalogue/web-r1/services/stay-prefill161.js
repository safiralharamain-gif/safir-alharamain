'use strict';
(()=>{const form=document.getElementById('hotel-request72');if(!form)return;
const p=new URLSearchParams(location.search),allowedTypes=["شقة مصيفية","فيلا خاصة","منتجع","شقة فندقية","فندق"],allowedAreas=["الإسكندرية","الساحل الشمالي","مرسى مطروح","العين السخنة","شرم الشيخ","دهب","الغردقة","مرسى علم"];
const type=p.getAll('stayType'),area=p.getAll('stayArea');if(type.length!==1||!allowedTypes.includes(type[0])||area.length>1||area.length===1&&!allowedAreas.includes(area[0]))return;
const kind=document.getElementById('hotel-kind72'),dest=document.getElementById('hotel-destination72'),city=form.querySelector('[name="المدينة / المنطقة"]');if(!kind||!dest||!city||![...kind.options].some(o=>o.value===type[0]))return;
dest.value='مصر';dest.dispatchEvent(new Event('change',{bubbles:true}));kind.value=type[0];kind.dispatchEvent(new Event('change',{bubbles:true}));if(area.length===1&&!city.disabled){city.value=area[0];city.dispatchEvent(new Event('input',{bubbles:true}))}
const hint=document.getElementById('stayPrefill161');if(hint){hint.hidden=false;hint.textContent='تم تحديد '+type[0]+(area.length?' في '+area[0]:' داخل مصر')+' من قسم المصيف. راجع الاختيارات وكمّل باقي التفاصيل.'}
})();
