/* Public knowledge adapter. Read current published FAQ/policy pages only, never
   private pages, scripts, forms or unreviewed customer content. No model/API. */
(()=>{'use strict';
const R='/umrah-catalogue/web-r1/';
const sources=Object.freeze({
 faq:'services/faq.html',booking:'services/booking-conditions.html'
});
const norm=s=>String(s??'').normalize('NFKC').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/[\u0640\u064b-\u065f]/g,'').replace(/[^\p{L}\p{N}]+/gu,' ').trim().toLowerCase();
// Aliases establish intent, never an authoritative answer. Content always comes
// from the matching current, published heading. Do not infer eligibility or price.
const topics=Object.freeze([
 ['about','faq','من نحن؟',/^(?:مين (?:انتو|انتم|سفير)|من نحن|ايه سفير|سفير عباره عن ايه|ايه هو سفير|ايه شركه سفير)$/],
 ['services','faq','إيه الخدمات؟',/^(?:ايه (?:هي )?الخدمات(?: اللي عندكم)?|عندكم خدمات ايه|(?:انتو )?بتقدموا ايه|بتعملوا ايه|خدمات سفير ايه)$/],
 ['extras','faq','إيه الخدمات الإضافية؟',/^(?:ايه الخدمات الاضافيه|فيه خدمات تانيه|الاضافات ايه)$/],
 ['booking','faq','إزاي أحجز؟',/^(?:ازاي احجز(?: الرحله| العمره)?|احجز ازاي|الحجز ازاي|ايه خطوات الحجز|طريقه الحجز|اعمل حجز ازاي)$/],
 ['cancellation','faq','هل ينفع تغيير أو إلغاء الحجز؟',/^(?:(?:هل )?(?:ينفع|اقدر) (?:الغي|اغير) (?:الحجز|الرحله|حجزي)|الغاء الحجز ازاي|ازاي الغي الحجز|ممكن الغي الحجز)$/],
 ['installment','faq','هل فيه تقسيط؟',/^(?:(?:هل )?في(?:ه)? تقسيط|بتقسطوا|عندكم تقسيط|ينفع التقسيط|ممكن اقسط)$/],
 ['family','faq','هل فيه برامج للعائلات؟',/^(?:(?:هل )?في(?:ه)? برامج للعائلات|عندكم رحلات عائليه|في رحلات للاسر)$/],
 ['group','faq','هل فيه عروض للمجموعات؟',/^(?:(?:هل )?في(?:ه)? عروض للمجموعات|عندكم عروض للمجموعات|في خصم للمجموعات)$/],
 ['visa','faq','إيه خطوات التأشيرة؟',/^(?:ايه خطوات التاشيره|التاشيره بتتعمل ازاي|ازاي اقدم على التاشيره)$/],
 ['passport','faq','إيه مستندات استخراج الجواز؟',/^(?:ايه (?:مستندات|اوراق) (?:استخراج )?(?:الباسبور|الجواز|جواز السفر)|محتاج ايه عشان اعمل جواز سفر|اطلع باسبور ازاي)$/],
 ['payment','faq','إيه وسائل الدفع؟',/^(?:ايه (?:وسائل|طرق) الدفع|هدفع ازاي|ادفع ازاي|ممكن ادفع بالفيزا|الدفع ازاي|طريقه الدفع)$/],
 ['refund','booking','هستردّ فلوسي إزاي؟',/^(?:هسترد فلوسي ازاي|استرد فلوسي ازاي|ازاي ارجع فلوسي|فلوسي هترجع ازاي|ارجع المبلغ ازاي|شروط الاسترداد)$/],
 ['discount','booking','كارت خصم أو عرض خاص',/^(?:استخدم كارت الخصم ازاي|ازاي استخدم كارت الخصم|كارت الخصم بيشتغل ازاي|شروط كارت الخصم)$/],
 ['receipt','booking','السداد والإيصال',/^(?:هل فتح الواتساب معناه الحجز اتاكد|الواتساب مش معناه حجز|استلم ايصال ازاي|ايه اثبات الدفع|اثبات الحجز ايه)$/],
 ['change','booking','أغيّر الاسم أو الموعد؟',/^(?:ازاي اغير الاسم|ممكن اغير الموعد|ينفع اغير المعاد|اغير موعد السفر ازاي)$/],
 ['cancelled','booking','الرحلة اتغيّرت أو اتلغت',/^(?:الرحله اتلغت اعمل ايه|الرحله اتغيرت اعمل ايه|لو الرحله اتلغت|ماذا لو اتلغت الرحله)$/]
]);
function topic(raw){const n=norm(raw).replace(/^(?:لو سمحت|ممكن اعرف|عايز اعرف|عاوز اعرف|من فضلك) /,'').replace(/ (?:لو سمحت|من فضلك)$/,'');return topics.find(x=>norm(x[2])===n||x[3].test(n))||null}
async function read(id,signal){const entry=topics.find(x=>x[0]===id);if(!entry)return null;const path=sources[entry[1]],url=new URL(R+path,location.origin);
 const response=await fetch(url,{credentials:'omit',cache:'no-store',redirect:'error',referrerPolicy:'no-referrer',signal});if(!response.ok||new URL(response.url||url.href).origin!==location.origin)throw Error('source');const body=await response.text();if(body.length>600000)throw Error('source size');
 const d=new DOMParser().parseFromString(body,'text/html'),canonical=d.querySelector('link[rel=canonical]')?.getAttribute('href');if(!canonical||new URL(canonical,url).pathname!==url.pathname||new URL(canonical,url).origin!==url.origin)throw Error('canonical');
 const found=[...d.querySelectorAll('main details')].filter(x=>!x.closest('[hidden],[aria-hidden=true]')&&norm(x.querySelector(':scope > summary')?.textContent)===norm(entry[2]));
 if(found.length!==1)return null;
 const clone=found[0].cloneNode(true);clone.querySelectorAll('summary,script,style,form,iframe,[hidden],[aria-hidden=true]').forEach(x=>x.remove());
 const answer=clone.textContent.replace(/\s+/g,' ').trim();if(answer.length<8||answer.length>1200)return null;
 return {id,path,question:entry[2],answer};
}
window.SafirAdvisorKnowledge298=Object.freeze({topic:raw=>topic(raw)?.[0]||null,read,path:id=>sources[topics.find(x=>x[0]===id)?.[1]]||null,topics:topics.map(x=>x[0])});
})();
