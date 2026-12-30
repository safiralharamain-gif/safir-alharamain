/* Public service appearance and compact navigation, using the existing catalogue preference. */
(()=>{'use strict';
const D=document,ROOT='/umrah-catalogue/web-r1/',KEY='safir-umrah-web-r1:prefs09';
if(!location.pathname.startsWith(ROOT)||location.pathname===ROOT||location.pathname===ROOT+'index.html'||window.SafirServiceComfort207)return;
window.SafirServiceComfort207=true;
const header=D.querySelector('.serviceHeader37,.site-head,.guide-head,header');if(!header)return;
const mk=(t,c,txt)=>{const e=D.createElement(t);if(c)e.className=c;if(txt!=null)e.textContent=txt;return e};
const media=matchMedia('(min-width:801px)');let themeBtn,status,volatile=null;
function loadPrefs(){try{const v=JSON.parse(localStorage.getItem(KEY)||'{}');return v&&typeof v==='object'&&!Array.isArray(v)?v:null}catch(_){return null}}
function isDark(){return volatile!==null?volatile:loadPrefs()?.dark===true}
function apply(){const dark=isDark();D.documentElement.classList.add('safirServiceTheme207');D.documentElement.classList.toggle('darkType',dark);D.body.classList.toggle('darkType',dark);
 if(themeBtn){themeBtn.textContent=dark?'☀':'☾';themeBtn.setAttribute('aria-pressed',String(dark));themeBtn.setAttribute('aria-label',dark?'الوضع الليلي مفعل؛ العودة للنهاري':'تشغيل الوضع الليلي');themeBtn.title=dark?'الوضع النهاري':'الوضع الليلي'}
}
function toggle(){const next=!isDark(),p=loadPrefs();try{if(!p)throw Error('invalid preferences');localStorage.setItem(KEY,JSON.stringify({...p,dark:next}));volatile=null}catch(_){volatile=next}
 apply();if(status)status.textContent=volatile===null?'تم حفظ وضع القراءة.':'تعذر حفظ الاختيار؛ تم تغيير المظهر مؤقتًا.'}
const link=mk('link');link.rel='stylesheet';link.href=ROOT+'services/service-comfort207.css?v=1';D.head.append(link);apply();
const utility=header.querySelector('.serviceUtility37')||header;
themeBtn=mk('button','serviceTheme207');themeBtn.type='button';themeBtn.addEventListener('click',toggle);utility.append(themeBtn);
status=mk('span','serviceThemeStatus207');status.setAttribute('role','status');utility.append(status);apply();
addEventListener('storage',e=>{if(e.key===KEY||e.key===null){volatile=null;apply()}});addEventListener('pageshow',()=>{volatile=null;apply()});
function wrapDetails(node,label,cls){if(!node)return null;const wrap=mk('details',cls),summary=mk('summary','',label);wrap.append(summary);node.before(wrap);wrap.append(node);return wrap}
if(header.classList.contains('serviceHeader37')){
 const primary=header.querySelector('.primaryNav37');
 if(primary){const label=primary.querySelector('[aria-current="page"]')?.textContent.trim();
  const wrap=wrapDetails(primary,'أقسام الموقع'+(label?' · '+label:''),'servicePrimaryWrap207');
  const sync=()=>{wrap.open=media.matches};sync();media.addEventListener?.('change',sync)
 }
 const switcher=D.getElementById('safir-service-switch-151'),selections=D.getElementById('safir-selection-nav-190');
 if(switcher||selections){
  const hub=mk('div','serviceHub207');hub.setAttribute('aria-label','خدماتك واختياراتك');
  (switcher||selections).before(hub);
  if(switcher){const panel=wrapDetails(switcher,'خدمات أخرى','serviceExtra207');hub.append(panel)}
  if(selections){const panel=wrapDetails(selections,'اختياراتي المحفوظة','serviceExtra207');hub.append(panel)}
 }
}
})();