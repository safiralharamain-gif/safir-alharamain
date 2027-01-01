/* Shared Safir programme-art copy. Presentation only; retain the original advertised title and data. */
(()=>{'use strict';
const asciiDigits238=x=>String(x).replace(/[٠-٩۰-۹]/g,c=>String(c.charCodeAt(0)-(c.charCodeAt(0)>=1776?1776:1632)));
const normTitle238=x=>asciiDigits238(x).normalize('NFKC').replace(/[أإآٱ]/g,'ا').replace(/ى/g,'ي').replace(/[\u064b-\u065f\u0670\u0640]/g,'').replace(/\s+/g,' ').trim();
const escRE238=s=>String(s).replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function splitTitle313(value){
 const parts=[],re=/\s*[·–—|]\s*|\s+-\s+/g;let start=0,match;
 while((match=re.exec(value))){
  if(/[–—-]/.test(match[0])&&/[0-9٠-٩۰-۹]\s*$/.test(value.slice(0,match.index))&&/^\s*[0-9٠-٩۰-۹]/.test(value.slice(match.index+match[0].length)))continue;
  parts.push(value.slice(start,match.index));start=match.index+match[0].length;
 }
 parts.push(value.slice(start));return parts;
}
function cleanTitle238(o,m){
 const original=String(m.title||'برنامج عمرة').trim();let trip=original;
 const hotel=String(m.makkah||'').trim(),hotelKnown=hotel&&!/^(?:الفندق\s+)?(?:غير محدد|غير معلن|غير معروف|لم يُ?علن|بدون مبيت)$/.test(hotel);
 // Match only an explicitly published identical date; never erase a conflicting date or a date range.
 function stripExact(pattern,range=false){
  const normalized=asciiDigits238(trip),re=new RegExp('(?:^|[\\s·،–—|:])('+pattern+')(?=$|[\\s·،–—|:])','g');let match,spans=[];
  while((match=re.exec(normalized))){const at=match.index+match[0].indexOf(match[1]),before=normalized.slice(0,at),after=normalized.slice(at+match[1].length);
   if(range&&(/(?:\d\s*[-–—]\s*|(?:من|إلى|لغاية|حتى)\s+)$/u.test(before)||/^(?:\s*[-–—]\s*\d{1,2}(?:\s*[-/]\s*\d|\s+(?:يناير|فبراير|مارس|أبريل|ابريل|مايو|يونيو|يوليو|أغسطس|اغسطس|سبتمبر|أكتوبر|اكتوبر|نوفمبر|ديسمبر))|\s+(?:إلى|لغاية|حتى)\s+\d)/u.test(after)))continue;
   spans.push([at,at+match[1].length])
  }
  for(const [a,b] of spans.reverse())trip=trip.slice(0,a)+' '+trip.slice(b);
 }
 if(typeof o.start==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(o.start)&&m.date){
  const d=new Date(o.start+'T00:00:00Z');
  if(Number.isFinite(+d)&&d.toISOString().slice(0,10)===o.start){
   const year=d.getUTCFullYear(),day=d.getUTCDate(),month=d.getUTCMonth()+1,monthWord=new Intl.DateTimeFormat('ar-EG',{month:'long',timeZone:'UTC'}).format(d);
   const dd='0?'+day,mm='0?'+month,y=''+year;
   stripExact('(?:'+y+'[-/]'+mm+'[-/]'+dd+'|'+dd+'[-/]'+mm+'(?:[-/]'+y+'|(?![-/]\\d))|'+dd+'\\s+'+escRE238(monthWord)+'(?:\\s+'+y+'|(?!\\s+\\d{4})))',true);
  }
 }
 if(Number.isInteger(o.days)&&o.days>0){stripExact(String(o.days)+'\\s*(?:أيام|ايام|يوم(?:ًا|ا)?)(?!\\s*وليل)',false)}
 if(hotelKnown){
  const key=normTitle238(hotel);
  // Replace whole hotel suffix, including a short explicit suffix such as "أبراج" when the
  // authoritative hotel field contains the full matching name. Never infer a different hotel.
  const split=splitTitle313(trip);
  if(split.length>1){
   const last=normTitle238(split.at(-1));if(last&&last.length>=4&&key.startsWith(last+' '))split.pop();
   const madina=String(o?.madina||'').trim(),madinaKey=normTitle238(madina),madinaKnown=madina&&!/^(?:الفندق\s+)?(?:غير محدد|غير معلن|غير معروف|لم يُ?علن|بدون مبيت|المنطقة المركزية)$/u.test(madina);
   trip=split.flatMap((part,i)=>{
    if(i===0)return [part];
    if(normTitle238(part)===key)return [];
    // Exact known hotel followed by a meaningful qualifier: retain the qualifier.
    const suffix=part.trim().match(/^(.+?)\s*(\([^()]+\))$/u);
    if(suffix&&normTitle238(suffix[1])===key)return [suffix[2]];
    // Remove a pair only if both names exactly match the two authoritative hotel fields.
    const pair=part.split(/\s*\/\s*/);
    if(madinaKnown&&pair.length===2&&normTitle238(pair[0])===key&&normTitle238(pair[1])===madinaKey)return [];
    return [part]
   }).join(' · ')
  }
  if(normTitle238(trip).endsWith(key)){for(let i=0;i<trip.length;i++)if((i===0||/[\s·–—|:]/.test(trip[i-1]))&&normTitle238(trip.slice(i))===key){trip=trip.slice(0,i);break}}
 }
 trip=trip.replace(/\s*([·–—|])\s*(?=[·–—|])/g,' ').replace(/\s*·\s*(?=\()/g,' ').replace(/^[\s·–—|:-]+|[\s·–—|:-]+$/g,'').replace(/\s+/g,' ').trim()||'برنامج عمرة';
 return {original,trip,hotel:hotelKnown?hotel:''}
}

window.SafirCleanProgramTitle313=cleanTitle238;
})();
