/* Stable marketing nicknames; original catalogue title, program ID, price and operator never change. */
(()=>{'use strict';
const N=Object.freeze(["الحنين","اللقاء","الشوق","السكينة","النور","التوبة","الطمأنينة","الرحمة","الصفاء","الوفاء","الرجاء","الإحسان","الخير","البركة","الرضا","الأمل","الوفرة","الهدى","الإخلاص","اليقين","الهدوء","السلام","البشرى","الأمنية","الرحاب","الأنوار","الروضة","الوداد","الوصال","المحبة","البهجة","النسائم","الرحلة المباركة","نور الحرمين","شوق الحرمين","حنين الحرمين","نور مكة","نسائم مكة","رحاب مكة","شوق مكة","حنين مكة","رحلة العمر","رحاب السكينة","نداء الروح","وجهة القلوب","سكينة الروح","طمأنينة القلب","نسائم الحرم","عبق الحرمين","شوق اللقاء","أمنية العمر","نور القلب","رحاب الإيمان","رحاب الطمأنينة","نسمات الخير","فيض السكينة","وقت الرجاء","نور الطريق","قلب مطمئن","زاد الروح","نبض القلوب","روح السكينة","رحلة إيمانية","مقام من نور","لقاء الحرمين","موعد السكينة","شوق متجدد","العودة للحرمين","رحلة اشتياق","نور وسكينة"]);
function hash(s){let x=2166136261;for(const ch of String(s||'')){x^=ch.codePointAt(0);x=Math.imul(x,16777619)}return x>>>0}
function name(o){return o?.id?'عمرة '+N[hash(o.id+'-safir-name')%N.length]:''}
function search(o){if(!o?.id)return '';const base=name(o),season=String(o.season||o.period||''),airport=String(o.airport||'');return [base,[base,season,airport?'من '+airport:''].filter(Boolean).join(' '),[base,o.title,season,airport].filter(Boolean).join(' ')].join(' ')}
function normalize(s){return String(s||'').normalize('NFKC').replace(/[\u064b-\u065f\u0670\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/\s+/g,' ').trim().toLowerCase()}
function matches(o,q){const b=normalize(name(o)),x=normalize(q);if(!b||!x)return false;if(b.includes(x)&&x.length>=3)return true;if(!x.startsWith(b+' '))return false;const hay=normalize([name(o),o.title,o.period,o.season,o.airport,o.company,o.hotel,o.madina].join(' '));return x.slice(b.length).trim().split(' ').filter(Boolean).every(t=>['من','في','عمرة','رحلة'].map(normalize).includes(t)||hay.includes(t))}
// Label both the stable Safir marketing name and the original advertised name.
function label(o,original=o?.title){const alias=name(o),source=String(original||'').trim();return alias&&source&&normalize(alias)!==normalize(source)?alias+' · '+source:alias||source}
window.SafirMarketingName338=Object.freeze({name,search,matches,label});
})();
