/* Safir return-card display. No eligibility, issuance, redemption, booking or pricing logic. */
(function (global) {
 'use strict';
 const policy = Object.freeze([]); // No currently approved active campaign in the audited R226 source.
 const esc = s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[m]);
 const date = x=>typeof x==='string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(x) && Number.isFinite(Date.parse(x)) && new Date(x).toISOString().replace('.000Z','Z')===x ? Date.parse(x):NaN;
 const id = x=>typeof x==='string' && /^[A-Za-z0-9_-]{1,100}$/.test(x);
 function valid(p, offer, now) {
  if (!p || p.schema!==1 || p.kind!=='return-card' || p.state!=='approved' || !id(p.campaignId) || !id(p.approvalRef) || p.currency!=='EGP' || !Number.isSafeInteger(p.amountEGP) || p.amountEGP<=0) return false;
  if (p.validityYears!==1 || p.uses!==1 || p.scope!=='holder-and-first-degree-travelling-together' || p.holderMustBookPersonally!==true || p.originalCardRequired!==true || p.originalCardCollected!==true || p.settlement!=='manual-confirmation') return false;
  if (!offer || !id(offer.id) || !Array.isArray(p.offerIds) || !p.offerIds.length || !p.offerIds.every(id) || !p.offerIds.includes(offer.id)) return false;
  if (!Number.isFinite(now)) return false;
  const starts=date(p.startsAt),ends=date(p.endsAt),approved=date(p.approvedAt);
  return Number.isFinite(starts)&&Number.isFinite(ends)&&Number.isFinite(approved)&&approved<=starts&&starts<=now&&now<ends;
 }
 function renderApproved(records, offer, now) {
  if(!Array.isArray(records))return '';
  const matching=records.filter(p=>valid(p,offer,now));
  if(matching.length!==1)return ''; // ambiguity: no offer shown until reviewed
  const p=matching[0], amount=new Intl.NumberFormat('ar-EG').format(p.amountEGP);
  return '<section class="safirReturnCard227" aria-label="كارت العودة من سفير"><div class="returnCardMain227"><div class="returnCardMark227" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18M12 6v14M12 6c-5 0-6-4-3-4 2 0 3 4 3 4s1-4 3-4c3 0 2 4-3 4Z"/></svg></div><div><p class="returnCardEyebrow227">أصل المقام · سفير الحرمين</p><h3>كارت العودة من سفير</h3><p class="returnCardAmount227">'+esc(amount)+' <span>جنيه لكل مسافر مستحق</span></p><p>لو معاك كارت العودة الأصلي وبتسافر معانا تاني، اسأل المكتب عن استحقاقك واستحقاق أسرتك من الدرجة الأولى المسافرة معاك.</p></div></div><details class="returnCardTerms227"><summary>شروط استخدام الكارت</summary><ul><li>صاحب الكارت يحجز معنا بشخصه ويسافر في الرحلة.</li><li>الخصم نفسه لكل فرد مستحق من أسرته من الدرجة الأولى المسافرين معه.</li><li>الكارت صالح لمدة سنة من إصداره، ويُستخدم مرة واحدة فقط.</li><li>قدّم أصل الكارت للمكتب عند الحجز؛ يُستلم عند الاستخدام.</li><li>المكتب يراجع الاستحقاق قبل اعتماد الخصم؛ الأسعار والإجمالي المعروضان هنا لم يتغيرا.</li></ul></details><p class="returnCardFoot227">الاستحقاق والتطبيق بمراجعة المكتب، مش خصم تلقائي ولا تأكيد حجز.</p></section>';
 }
 // Production accepts only bundled, owner-reviewed policy; not a URL, localStorage, remote payload or user input.
 function render(offer){ if(global.SafirControl81?.fresh()!==true)return ''; return renderApproved(policy, offer, Date.now()); }
 global.SafirReturnCard227=Object.freeze({render});
 // Export pure renderer for isolated Node/fixture tests only; not attached to browser globals.
 if(typeof module==='object' && module.exports)module.exports=Object.freeze({render,renderApproved,valid});
})(typeof window==='object'?window:globalThis);
