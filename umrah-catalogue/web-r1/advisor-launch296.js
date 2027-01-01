/* Lightweight shared entry into the existing Safir advisor; no catalogue or transcript loaded until opened. */
(()=>{'use strict';
const D=document,R='/umrah-catalogue/web-r1/';
if(window.SafirAdvisorLaunch296||!location.pathname.startsWith(R))return;
const labels={home:'مستشار سفير الحرمين',umrah:'مستشار العمرة',hajj:'مستشار الحج',domestic:'مستشار سفير الرحلات',hotel:'مستشار سفير الفنادق',flight:'مستشار سفير الطيران',transport:'مستشار سفير النقل',summer:'مستشار سفير المصيف',visa:'مستشار التأشيرات',store:'مستشار متجر سفير',guide:'مستشار الحرمين',company:'مستشار شركات السياحة'};
const paths={hajj:'hajj',travel:'domestic',hotels:'hotel',flights:'flight',transport:'transport','stay-preview':'summer',visa:'visa',store:'store',guides:'guide','haramain-guide':'guide',faq:'guide',about:'guide',blog:'guide','booking-conditions':'guide','how-we-work':'guide','umrah-enquiry':'umrah',archive:'domestic',index:'home',contact:'home'};
let routes300=new Map(),registryLoaded300=false;
function sectionOverride300(){return routes300.get(location.pathname.slice(R.length))||null}
async function syncSpecialties300(){if(registryLoaded300)return;registryLoaded300=true;const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),4500);try{
 const u=new URL(R+'advisor-registry300.json',location.origin),response=await fetch(u,{credentials:'omit',cache:'no-store',redirect:'error',signal:controller.signal});if(!response.ok||new URL(response.url||u.href).origin!==location.origin)return;const raw=await response.text();if(raw.length>300000)return;
 const obj=JSON.parse(raw);if(obj?.schema!==1||obj.reviewState!=='approved'||!Array.isArray(obj.sections)||obj.sections.length>40)return;const next=new Map();
 for(const x of obj.sections){if(x?.status!=='approved'||typeof x.id!=='string'||!/^[-a-z0-9]{1,60}$/.test(x.id)||!Object.hasOwn(labels,x.base)||typeof x.name!=='string'||x.name.length<2||x.name.length>90||typeof x.welcome!=='string'||x.welcome.length>160||!Array.isArray(x.paths)||x.paths.length>100)continue;
  for(const p of x.paths){if(typeof p!=='string'||! /^(?:services\/[a-z0-9][a-z0-9-]{0,90}\.html|guides\/[a-z0-9][a-z0-9-]{0,90}\/index\.html|hotels\/[a-z0-9][a-z0-9-]{0,100}\.html)$/.test(p)||/(?:^|\/)(?:account|admin|company-login|affiliate)/.test(p))continue;if(next.has(p)){next.set(p,null);continue}next.set(p,{base:x.base,id:x.id,label:x.name,prompt:x.welcome})}
 }routes300=next;queue()}catch(_){}finally{clearTimeout(timer)}}
function category(){const p=location.pathname.slice(R.length),specialty=sectionOverride300();if(specialty)return specialty.base;if(p.startsWith('hotels/'))return 'hotel';if(p.startsWith('guides/'))return 'guide';if(p.startsWith('services/')){const f=p.slice(9).replace(/\.html$/,'');return f.startsWith('blog-')?'guide':/^trip-(?:fb|legacy)-/.test(f)?'domestic':paths[f]||'home'}try{if(typeof active==='string'){if(['firm','companies','national46','nationalCompany46'].includes(active))return 'company';if(['details','compare','summary','fav','filter','matcher','advisor117Page','market117Page','liveResults82','sharedCatalog79','calc'].includes(active))return 'umrah';if(active==='home'&&window.safirCurrentSection218?.()==='programs')return 'umrah'}}catch(_){}return 'home'}
function trip(){try{return typeof active==='string'&&active==='details'&&/^[\w-]{1,120}$/.test(detail)?detail:''}catch(_){return ''}}
const suggestions={home:'نورت سفير، بتدور على رحلة معينة؟',umrah:'تحب أساعدك تختار عمرة تناسبك؟',hajj:'تحب تعرف الفرق بين مستويات الحج؟',domestic:'تحب أرشحلك رحلة تناسب ميزانيتك وأسرتك؟',hotel:'تحب تعرف مكان الفندق والمسافة المعلنة من الحرم؟',flight:'تحب أساعدك في اختيار الطيران؟',transport:'تحب أساعدك في اختيار وسيلة النقل؟',summer:'تحب أساعدك في اختيار مكان المصيف؟',visa:'تحب تعرف إجراءات التأشيرة؟',store:'تحب أساعدك تجهز مستلزمات السفر؟',guide:'تحب تعرف أكتر عن رحلتك؟',company:'تحب أساعدك تختار شركة السياحة؟'};
let btn,caption,coreLoading,queued=false,last='',lastTrip='',previousTrip='',position='left',drag=null;
function el(tag,cls,t){const x=D.createElement(tag);if(cls)x.className=cls;if(t)x.textContent=t;return x}
function context(){const service=category(),id=trip(),specialty=sectionOverride300();let prompt=id?'تحب أشرحلك تفاصيل البرنامج ده؟':specialty?.prompt||suggestions[service];if(id&&lastTrip&&lastTrip!==id)prompt='تحب أقارنلك البرنامجين وأوضحلك الفرق؟';return {service,specialty:specialty?.id||service,label:specialty?.label||labels[service],trip:id,previous:lastTrip&&lastTrip!==id?lastTrip:previousTrip,prompt}}
function blocked(){return !!D.querySelector('dialog[open],#bookingOverlay112,[aria-modal="true"]:not([hidden]),#stories121Overlay,#artworkOverlay119')||D.activeElement?.matches('textarea,input:not([type=button]):not([type=checkbox]):not([type=radio]),select')}
function conflict(){if(!D.elementsFromPoint)return false;const r=btn.getBoundingClientRect(),pts=[[r.left+5,r.top+5],[r.right-5,r.top+5],[r.left+5,r.bottom-5],[r.right-5,r.bottom-5],[r.left+r.width/2,r.top+r.height/2]];
 return pts.some(([x,y])=>D.elementsFromPoint(x,y).some(n=>!btn.contains(n)&&n!==btn&&n.closest('button,a,input,select,textarea,summary,[role=button]')))}
function choosePosition(){const sides=[position,position==='left'?'right':'left'],spots=['bottom','mid','upper','lower','top'];
 if(!btn.classList.contains('advisor296-mini')&&!conflict())return;
 for(let mini of [false,true]){btn.classList.toggle('advisor296-mini',mini);for(const side of sides){btn.classList.toggle('advisor296-left',side==='left');btn.classList.toggle('advisor296-right',side==='right');for(const spot of spots){for(const v of spots)btn.classList.toggle('advisor296-'+v,spot===v);if(!conflict())return}}}
 btn.hidden=true;
}
function update(){queued=false;if(!btn)return;const c=context();if(c.label!==last){caption.textContent=c.label;last=c.label}btn.hidden=!!blocked();
 if(!btn.hidden)choosePosition();
 if(c.trip&&c.trip!==lastTrip){const old=lastTrip;previousTrip=old;lastTrip=c.trip;window.SafirAdvisorChat296?.context({...c,previous:old})}else window.SafirAdvisorChat296?.context(c);
}
function queue(){if(!queued){queued=true;requestAnimationFrame(update)}}
function loadCore(){if(window.SafirAdvisorChat296)return Promise.resolve();if(coreLoading)return coreLoading;coreLoading=new Promise((resolve,reject)=>{const s=el('script');s.src=R+'advisor-chat296.js?site=advisor302';s.async=true;s.onload=resolve;s.onerror=()=>{s.remove();coreLoading=null;reject(Error('load'))};D.head.append(s)});return coreLoading}
function open(){if(!btn||btn.disabled)return;const c=context();btn.disabled=true;loadCore().then(()=>{if(!window.SafirAdvisorChat296)throw Error('no chat');window.SafirAdvisorChat296.open(c);}).catch(()=>{caption.textContent='حاول تاني';last='';}).finally(()=>{btn.disabled=false;queue()})}
function mount(){if(btn||D.getElementById('advisor296Launcher'))return;if(location.pathname===R+'services/travel.html'&&new URLSearchParams(location.search).get('advisor296islamic')==='1'){const f=D.getElementById('dx-islamic282');if(f&&Array.from(f.options).some(o=>o.value==='approved')){f.value='approved';f.dispatchEvent(new Event('input',{bubbles:true}))}}const style=el('link');style.rel='stylesheet';style.href=R+'advisor296.css?site=advisor302';style.addEventListener('load',queue,{once:true});D.head.append(style);btn=el('button','advisor296-launch advisor296-left');btn.id='advisor296Launcher';btn.type='button';btn.setAttribute('aria-label','مستشار سفير الحرمين، اطلب مساعدته');btn.append(el('span','advisor296-symbol','✦'));const copy=el('span','advisor296-launch-copy');caption=el('strong','',labels[category()]);copy.append(caption,el('small','','اطلب مساعدته'));btn.append(copy);D.body.append(btn);
 btn.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY};});
 btn.addEventListener('pointerup',e=>{if(drag&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>28){position=e.clientX>innerWidth/2?'right':'left';btn.classList.toggle('advisor296-right',position==='right');btn.classList.toggle('advisor296-left',position==='left');drag.moved=true;queue()}});
 btn.addEventListener('click',()=>{if(drag?.moved){drag=null;return}drag=null;open()});
 addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue,{passive:true});addEventListener('popstate',queue);D.addEventListener('focusin',queue);D.addEventListener('focusout',queue);addEventListener('safir-entry-state206',queue);
 const mo=new MutationObserver(queue);mo.observe(D.body,{attributes:true,attributeFilter:['data-view']});const page=D.getElementById('page');if(page)mo.observe(page,{childList:true});
 queue();if(typeof requestIdleCallback==='function')requestIdleCallback(syncSpecialties300,{timeout:3500});else setTimeout(syncSpecialties300,1200)
}
window.SafirAdvisorLaunch296=Object.freeze({context,labels,open,refresh:queue});
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',mount,{once:true});else mount();
})();
