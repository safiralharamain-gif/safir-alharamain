/* R237 discount PREPARATION only. No active financial approvals here.
 * All amounts integer EGP piastres; server must verify eligibility and code
 * independently before any booking, payment, or commission. Never accept URL,
 * localStorage or arbitrary caller data as an authority for a commercial offer.
 * Default value exists only for explicitly reviewed admin draft/QA, not offer pricing. */
(function(root,factory){
  'use strict';
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.SafirDiscount237=api;
})(typeof window!=='undefined'?window:globalThis,function(){
  'use strict';
  const DEFAULT_DRAFT_ADULT_PIAS=100000;
  const VALID_ID=/^[A-Za-z0-9_-]{1,120}$/;
  const VALID_LICENSE=/^\d{1,10}$/;
  const ownName=s=>String(s||'').normalize('NFKC').replace(/[\u064b-\u065f\u0670\u0640]/g,'').replace(/[أإآ]/g,'ا').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
  function ownerOffer(o){
    const name=ownName(o?.company);
    return /^(?:asl|safir)(?:\d|_|-)/i.test(String(o?.id||''))||/(?:اصل المقام|سفير الحرمين)/.test(name)||name==='سفير'||/\b(?:asl al maqam|safir al haramain)\b/i.test(name);
  }
  function money(n){return typeof n==='number'&&Number.isSafeInteger(n)&&n>=0;}
  function fromEGP(n){if(typeof n!=='number'||!Number.isFinite(n)||n<0)return null;const p=Math.round(n*100);return money(p)&&Math.abs(p/100-n)<1e-7?p:null;}
  function timestamp(v){return typeof v==='string'&&/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.\d{3})?(?:Z|[+-]\d\d:\d\d)$/.test(v)?Date.parse(v):NaN;}
  function nowValid(now){return typeof now==='number'&&Number.isFinite(now);}
  // No private commercial amounts (allowance, marketer rate, or deposit) enter
  // this public projection. Owner accounting and settlement stay untouched.
  function eligibilityFor(o,policy,now=Date.now()){
    const no=reason=>Object.freeze({eligible:false,reason});
    if(!o||ownerOffer(o))return no('own-programme');
    if(!VALID_ID.test(String(o.id||''))||!VALID_LICENSE.test(String(o.license||'')))return no('identity-unverified');
    if(o.paused||o.demo||!nowValid(now)||!(timestamp(o.until)>now))return no('not-current');
    if(!policy||policy.state!=='approved'||policy.currency!=='EGP'||policy.programmeId!==o.id||String(policy.companyLicense)!==String(o.license)||!VALID_ID.test(policy.version||'')||!VALID_ID.test(policy.approvalRef||''))return no('no-approved-policy');
    const from=timestamp(policy.validFrom),to=timestamp(policy.validUntil);
    if(!(from<=now&&now<to))return no('policy-not-current');
    if(!money(policy.adultDiscountPias)||policy.adultDiscountPias<1)return no('invalid-approved-amount');
    if(policy.codeRequired!==true)return no('code-workflow-unapproved');
    // Price may be published yet not confirmed, partial or variable. Production
    // adapter must additionally supply fixedPublishedFare119(o) to quote below.
    return Object.freeze({eligible:true,adultDiscountPias:policy.adultDiscountPias,codeRequired:true,version:policy.version,ribbon:'يوجد خصم'});
  }
  function previewQuote(o,policy,input,validation,now=Date.now()){
    const q=input||{}, adults=q.adults, room=q.room;
    const originalUnit=Number.isInteger(room)&&room>=0&&room<3?fromEGP(o?.prices?.[room]):null;
    const adultGross=originalUnit!==null&&originalUnit>0&&Number.isInteger(adults)&&adults>=1&&adults<=100&&money(originalUnit*adults)?originalUnit*adults:null;
    const minorKnown=money(q.knownMinorPias)?q.knownMinorPias:null;
    const totalKnown=q.minorsComplete===true&&minorKnown!==null&&adultGross!==null&&money(adultGross+minorKnown);
    const result=(reason,discount=0)=>Object.freeze({applied:discount>0,reason,adultGrossPias:adultGross,adultDiscountPias:discount,adultNetPias:adultGross===null?null:adultGross-discount,knownMinorPias:minorKnown,knownSubtotalPias:adultGross===null||minorKnown===null||!money(adultGross-discount+minorKnown)?null:adultGross-discount+minorKnown,totalPias:totalKnown?adultGross-discount+minorKnown:null,installmentScheduleChanged:false,requiresServerRecheck:true});
    const offer=eligibilityFor(o,policy,now);
    if(!offer.eligible)return result(offer.reason);
    if(adultGross===null||q.validRoom!==true||q.fixedPublishedFare!==true)return result('price-or-room-unverified');
    if(q.pay==='installment'&&policy.allowInstallment!==true)return result('installment-policy-unapproved');
    if(q.pay==='installment'&&q.installmentTermsVerified!==true)return result('installment-terms-unverified');
    if(!['cash','installment'].includes(q.pay))return result('payment-choice-unverified');
    // validation is an already-verified server response, never a code string.
    // The preview itself cannot authenticate a response or authorize a booking.
    if(!validation||validation.state!=='validated'||validation.programmeId!==o.id||String(validation.companyLicense)!==String(o.license)||validation.policyVersion!==policy.version||validation.adults!==adults||validation.room!==room||validation.pay!==q.pay||!VALID_ID.test(validation.verificationRef||'')||!(timestamp(validation.validUntil)>now)||validation.approvedDiscountPias!==offer.adultDiscountPias)return result('code-not-validated');
    const discount=offer.adultDiscountPias*adults;
    if(!money(discount)||discount>=adultGross||offer.adultDiscountPias>=originalUnit)return result('discount-exceeds-price');
    return result('preview-only',discount);
  }
  // Public production is deliberately disabled until the server participates.
  // Call these functions from cards/calculator; no hidden global switches.
  const publicStatus=o=>eligibilityFor(o,null);
  const publicQuote=(o,input)=>previewQuote(o,null,input,null);
  return Object.freeze({DEFAULT_DRAFT_ADULT_PIAS,ownerOffer,publicStatus,publicQuote,previewQuote,eligibilityFor});
});

