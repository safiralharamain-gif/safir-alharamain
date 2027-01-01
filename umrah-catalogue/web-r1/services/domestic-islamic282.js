/* R282: public, release-reviewed approvals only. Never derived from a trip
 * title, company, guest preference, URL, browser storage or a past offer.
 * An edited or expired offer cannot inherit the badge. No private evidence
 * or account data belongs here. Approval records are exported by the owner
 * and published only after explicit review. */
(()=>{'use strict';
const approved=Object.freeze(/* APPROVALS_BEGIN */{}/* APPROVALS_END */);
const fields=Object.freeze({music:'الموسيقى والأغاني',prayer:'أوقات الصلاة',privacy:'خصوصية الأسر',activities:'طبيعة الأنشطة',swimming:'الشواطئ وحمامات السباحة',groups:'برامج الأسر والمجموعات'});
const label='بالضوابط الإسلامية';
function validDate(s){if(typeof s!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;try{return new Date(s+'T12:00:00Z').toISOString().slice(0,10)===s}catch{return false}}
function today(){return new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date())}
function same(a,b){if(a===b)return true;if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false;const ak=Object.keys(a).sort(),bk=Object.keys(b).sort();return ak.length===bk.length&&ak.every((k,i)=>k===bk[i]&&same(a[k],b[k]))}
function get(r){if(!r||typeof r.id!=='string'||!Object.hasOwn(approved,r.id)||!validDate(r.departureDate)||r.departureDate<today())return null;const a=approved[r.id];
 if(!a||a.status!=='approved'||!validDate(a.verifiedOn)||a.verifiedOn>today()||a.verifiedOn>r.departureDate||!same(a.record,r)||!a.details||Object.keys(a.details).length!==Object.keys(fields).length)return null;
 const rows=Object.entries(fields).map(([key,title])=>({title,value:a.details[key]}));if(rows.some(x=>typeof x.value!=='string'||!x.value.trim()||x.value.length>300))return null;return {label,verifiedOn:a.verifiedOn,rows}}
function badge(){const e=document.createElement('span');e.className='dxIslamicBadge282';e.textContent=label;return e}
function details(r){const el=document.createElement('details');el.className='dxIslamicDetails282';const s=document.createElement('summary');s.textContent='طبيعة الرحلة والضوابط';el.append(s);const a=get(r);
 if(!a){const p=document.createElement('p');p.textContent='لسه مفيش تفاصيل معتمدة للضوابط دي. تقدر تسألنا قبل الحجز.';el.append(p);return el}
 el.append(badge());const ul=document.createElement('ul');for(const row of a.rows){const li=document.createElement('li'),b=document.createElement('b');b.textContent=row.title+': ';li.append(b,document.createTextNode(row.value));ul.append(li)}el.append(ul);const p=document.createElement('p');p.textContent='اتراجع مع إدارة سفير يوم '+a.verifiedOn;el.append(p);return el}
function paint(ctx,x,y,w,h){ctx.save();ctx.fillStyle='#287A50';ctx.fillRect(x,y,w,h);ctx.fillStyle='#fff';ctx.font='bold '+Math.min(31,Math.floor(h*.62))+'px Shamel';ctx.direction='rtl';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(label,x+w/2,y+h/2,w-16);ctx.restore()}
window.SafirDomesticIslamic282=Object.freeze({get,badge,details,paint,label});
})();
