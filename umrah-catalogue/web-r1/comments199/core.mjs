// Shared, deterministic validation for a moderated comment feature.
// No comment is ever automatically published based on this heuristic.
export const services = new Set(['travel','hotels','stay-preview','store','flights','visa','transport','hajj','contact','advertise','affiliate','haramain-guide','video','umrah','gift','barcode']);
export function subject(type,id) {
  if(!['trip','domestic','hotel','service','product','guide'].includes(type) || typeof id!=='string' || !/^[A-Za-z0-9_-]{1,120}$/.test(id) || (type==='service'&&!services.has(id))) return null;
  return type+'_'+id;
}
export function reason(text) {
  let s=String(text).normalize('NFKC').replace(/[\u064B-\u065F\u0670\u0640\u200B-\u200F\u202A-\u202E\u2066-\u2069]/g,'').replace(/[أإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').toLowerCase();
  if(/(?:https?:|www\.|wa\.me|t\.me|[\w.+-]+@[\w.-]+\.[a-z]{2,})/i.test(s))return 'رابط أو بيانات تواصل';
  let digits=s.replace(/[٠-٩]/g,c=>String(c.charCodeAt(0)-1632)).replace(/[۰-۹]/g,c=>String(c.charCodeAt(0)-1776));
  if(/(?:\d[\s()+.-]*){7,}/.test(digits))return 'رقم أو بيانات شخصية محتملة';
  if(/(?:^|[^\p{L}])(?:يا\s+حمار|يا\s+كلب|ابن\s+الكلب|كس\s*امك|يلعن\s+ابوك|شرموط[هة]?|متناك|fuck\s+you|bitch)(?:$|[^\p{L}])/iu.test(s))return 'إساءة محتملة';
  return '';
}
export function validate(raw) {
 const text=typeof raw==='string'?raw.normalize('NFC').trim():'';
 if(text.length<3||text.length>600||/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(text))return {ok:false};
 return {ok:true,text,reason:reason(text),status:'pending'};
}
export function displayName(raw,member) {
 const n=typeof raw==='string'?raw.normalize('NFC').trim().replace(/\s+/g,' '):'';
 return member&&n.length<=40&&/^[\p{L}\p{M}][\p{L}\p{M} .’'-]*$/u.test(n)&&!reason(n)?n:'زائر';
}

// R206: obvious contact information only; ordinary numbers/dates and critical
// opinions remain permitted. This mirrors the narrowly scoped Rules predicate.
const c206email=/^[\s\S]*[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+[.][A-Za-z]{2,}[\s\S]*$/;
const c206egy=/^(?:[\s\S]*[^0-9٠-٩۰-۹])?(?:[0٠۰][1١۱][0125٠١٢٥۰۱۲۵]|(?:[+]?[2٢۲][0٠۰]|[0٠۰][0٠۰][2٢۲][0٠۰])[ .()-]*[1١۱][0125٠١٢٥۰۱۲۵])(?:[ .()-]*[0-9٠-٩۰-۹]){8}(?:[^0-9٠-٩۰-۹][\s\S]*)?$/;
const c206intl=/^(?:[\s\S]*[^0-9٠-٩۰-۹])?[+][0-9٠-٩۰-۹](?:[ .()-]*[0-9٠-٩۰-۹]){9,14}(?:[^0-9٠-٩۰-۹][\s\S]*)?$/;
export function publicContact206(text){return typeof text==='string'&&(c206email.test(text)||c206egy.test(text)||c206intl.test(text));}
