/* Official Safir Android distribution banner. No download on load or inside installed app. */
'use strict';
function safirDownload62Home(){
 const ua=navigator.userAgent||'';
 if(ua.split(/\s+/).includes('SafirLiveApp/40'))return '';
 const ios=/iPhone|iPad|iPod/i.test(ua)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
 const download='downloads/Safir-1.0.33.apk';
 return '<section class="safirDownload62" aria-label="تطبيق سفير للموبايل"><div class="sd62Brand"><span class="sd62Icon"><img src="downloads/safir-icon.png" width="72" height="72" alt="أيقونة سفير"></span><div class="sd62Copy"><span class="sd62Tag">✦ تطبيق سفير المجاني</span><h2>خلي سفير معاك دايمًا</h2><p>'+ (ios?'تقدر تتصفح الموقع من الآيفون؛ التطبيق المتاح حاليًا لأندرويد.':'كل رحلات العمرة والشركات والمقارنات على موبايلك، بتحديثات من الموقع. سفير لسه مش على Google Play؛ شوف طريقة التثبيت لو ظهر تنبيه من أندرويد.') +'</p></div></div><div class="sd62Actions">'+(ios?'<a class="sd62More" href="services/download.html">معلومات التطبيق</a>':'<a class="sd62Button" href="'+download+'" download="Safir-1.0.33.apk"><span aria-hidden="true">↓</span> حمّل تطبيق سفير لأندرويد</a><a class="sd62More" href="services/download.html">طريقة التثبيت والتنبيه الأمني · ٤٫٧ م.ب</a>')+'</div></section>';
}
