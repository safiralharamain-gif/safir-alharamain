// مجلس سفير الحرمين: local-only schedule, authorized recording directory, personal drafts.
const majlis106UserKey='majlisUser106';
const majlis106Kinds=['درس','لقاء','ندوة','أسئلة وأجوبة','راديو'];
const majlis106Modes=['حضوري','أونلاين','حضوري وأونلاين'];
const majlis106Statuses=['موعد مُعلن','مباشر (تأكيد يدوي)','انتهى','ملغى'];
const majlis106Zones=['Africa/Cairo','Asia/Riyadh','UTC'];
const majlis106ZoneLabel={'Africa/Cairo':'توقيت القاهرة','Asia/Riyadh':'توقيت مكة','UTC':'UTC'};
const majlis106Categories=['مناسك العمرة','مناسك الحج','السفر والاستعداد','الفنادق والبرامج','أسئلة عامة'];
// Intentionally empty: only add developer-vetted, user-owned/licensed recordings with local data URI.
// A URL alone is never treated as playable audio. Native WebView blocks remote media and image chooser cannot select audio.
const majlis106LocalAudio=[];
let majlis106View='all',majlis106Edit='',majlis106ActionRows=[];
function majlis106Read(key,defaults){
 try{const o=read(key,{});return o&&typeof o==='object'&&!Array.isArray(o)?{...defaults,...o}:defaults}catch(e){return defaults}
}
function majlis106State(){return {events:[],records:[]}}
function majlis106User(){const x=majlis106Read(majlis106UserKey,{favorites:[],questions:[],positions:{}});return {favorites:Array.isArray(x.favorites)?x.favorites:[],questions:Array.isArray(x.questions)?x.questions:[],positions:x.positions&&typeof x.positions==='object'&&!Array.isArray(x.positions)?x.positions:{}}}
function majlis106Save(key,x,msg='تم الحفظ على جهازك'){try{save(key,x);if(msg)notice(msg);return true}catch(e){notice('تعذر الحفظ على هذا الجهاز؛ لم تتغير البيانات السابقة');return false}}
function majlis106Link(raw){
 const text=String(raw||'').trim();if(!text)return '';
 if(text.length>400||/[\s\u0000-\u001f]/.test(text))return null;
 try{const u=new URL(text);if(u.protocol!=='https:'||u.username||u.password||u.port)return null;
 const h=u.hostname.toLowerCase();
 // Avoid redirects and unsupported custom hosts. The viewer chooses where to open the shared plain text.
 if(['youtube.com','www.youtube.com','m.youtube.com'].includes(h)){
   if(u.pathname==='/watch'&&/^[A-Za-z0-9_-]{11}$/.test(u.searchParams.get('v')||''))return 'https://www.youtube.com/watch?v='+u.searchParams.get('v');
   const live=u.pathname.match(/^\/(live|shorts|embed)\/([A-Za-z0-9_-]{11})\/?$/);if(live)return 'https://www.youtube.com/'+live[1]+'/'+live[2];
   return null
 }
 if(h==='youtu.be'&&/^\/[A-Za-z0-9_-]{11}\/?$/.test(u.pathname))return 'https://youtu.be'+u.pathname.replace(/\/$/,'');
 if(h==='meet.google.com'&&/^\/[a-z]{3}-[a-z]{4}-[a-z]{3}\/?$/.test(u.pathname)&&!u.search&&!u.hash)return u.origin+u.pathname;
 if(['safiralharamain.com','www.safiralharamain.com'].includes(h)&&!u.search&&!u.hash&&/^\/[A-Za-z0-9_./%-]*$/.test(u.pathname)&&!/(?:redirect|out|proxy|forward|login|api)/i.test(u.pathname))return u.origin+u.pathname;
 return null
 }catch(e){return null}
}
function majlis106Date(value){
 if(!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(value||''))return false;
 const d=new Date(value+'Z');return !isNaN(+d)&&d.toISOString().slice(0,16)===value&&Number(value.slice(0,4))>=2020&&Number(value.slice(0,4))<=2100
}
function majlis106TextTime(x){return x.time.replace('T',' · ')+' · '+(majlis106ZoneLabel[x.zone]||'توقيت غير محدد')}
function majlis106Status(x){return x.status==='مباشر (تأكيد يدوي)'?'آخر تحديث يدوي: مباشر · '+(x.statusAt||'غير مؤرخ'):x.status+' · حالة يدوية'}
function majlis106Input(id,label,value,max,kind='text'){return '<label>'+esc(label)+'<input id="'+id+'" type="'+kind+'" maxlength="'+max+'" value="'+esc(value||'')+'"></label>'}
function majlis106Select(id,label,opts,value){return '<label>'+esc(label)+'<select id="'+id+'">'+opts.map(x=>'<option value="'+esc(x)+'" '+(value===x?'selected':'')+'>'+esc(majlis106ZoneLabel[x]||x)+'</option>').join('')+'</select></label>'}
function majlis106SetView(v){if(['all','favorites','recordings'].includes(v)){majlis106View=v;render()}}
function majlis106Main(){
 const s=majlis106State(),u=majlis106User();
 const rows=s.events.filter(e=>e&&typeof e.id==='string'&&majlis106Date(e.time)&&majlis106Statuses.includes(e.status)).sort((a,b)=>a.time.localeCompare(b.time)).filter(e=>majlis106View!=='favorites'||u.favorites.includes(e.id));
 const records=[...new Map(s.records.concat(s.events.filter(e=>e.authorized===true&&e.recording).map(e=>({...e,link:e.recording,authorizedAt:e.statusAt}))).filter(r=>r&&r.authorized===true&&majlis106Link(r.link)&&!r.link.includes('meet.google.com')).map(r=>[majlis106Link(r.link),r])).values()];
 majlis106ActionRows=majlis106View==='recordings'?records:rows;
 return head('مجلس سفير الحرمين')+'<section class="card majlisHero106"><h3>لقاء وعلم وصحبة طيبة</h3><p>مواعيد الندوات والدروس والجلسات، ومكتبة تسجيلات مأذون بها، وأسئلتك الشخصية.</p><small>لم تُنشر مواعيد أو تسجيلات معتمدة حاليًا. لا يوجد بث آلي أو حجز مقاعد.</small></section><section class="card"><h3>قناة سفير الحرمين على YouTube</h3><small>رابط القناة الرسمية؛ لا يعني أن هناك بثًا الآن. اختر مشاركة الرابط لفتحه في تطبيق مناسب.</small><button class="primary" onclick="majlis107Channel()">مشاركة رابط قناة سفير الحرمين</button></section><div class="actions">'+btn('المواعيد واللقاءات',"majlis106SetView('all')",majlis106View==='all'?'primary':'')+btn('المفضلة',"majlis106SetView('favorites')",majlis106View==='favorites'?'primary':'')+btn('مكتبة / راديو',"majlis106SetView('recordings')",majlis106View==='recordings'?'primary':'')+'</div>'+navigate('majlis106Questions','أسئلتي المحلية (غير مرسلة)','full service')+(majlis106View==='recordings'?majlis106Library(records):rows.length?rows.map((x,i)=>majlis106EventCard(x,i,u)).join(''):'<section class="card empty"><h3>مفيش لقاءات '+(majlis106View==='favorites'?'في مفضلتك':'مسجلة')+' لسه</h3><p class="sub">لا يوجد بث أو موعد معلن الآن على الموقع.</p></section>')
}
function majlis106EventCard(x,i,u){
 const link=majlis106Link(x.link),recording=x.authorized===true?majlis106Link(x.recording):null,isFav=u.favorites.includes(x.id);
 return '<section class="card"><span class="tag">'+esc(x.kind)+'</span><h3>'+esc(x.title)+'</h3><p class="sub">'+esc(x.speaker||'المحاضر غير مدخل')+' · '+esc(x.mode)+'</p><p><b>'+esc(majlis106TextTime(x))+'</b></p><p class="notice">'+esc(majlis106Status(x))+'</p>'+(x.status==='مباشر (تأكيد يدوي)'?'<small>لا يوجد تحقق حي أو تحديث تلقائي؛ أعد التأكد من الرابط.</small>':'')+'<p>'+esc(x.description||'')+'</p>'+ (link?btn('مشاركة رابط اللقاء','majlis106ShareLink('+i+',false)','full'):'<small>لم يُضف رابط البث.</small>')+(recording?btn('مشاركة رابط التسجيل السابق','majlis106ShareLink('+i+',true)','full'):'')+'<div class="actions">'+btn(isFav?'♥ محفوظ في مفضلتي':'♡ حفظ اهتمام محلي','majlis106Favorite('+i+')')+btn('مشاركة مسودة الموعد','majlis106ShareEvent('+i+')')+'</div></section>'
}
function majlis106Favorite(i){const x=majlis106ActionRows[i];if(!x||majlis106View==='recordings')return;const u=majlis106User(),has=u.favorites.includes(x.id);u.favorites=has?u.favorites.filter(v=>v!==x.id):u.favorites.concat(x.id);if(majlis106Save(majlis106UserKey,u,has?'أزيل من مفضلتك':'اهتمام محفوظ على جهازك فقط؛ لا يعتبر حجزًا أو تسجيل حضور'))render()}
function majlis106Share(text){photoShare116.text('مجلس سفير الحرمين',text,undefined)}
function majlis106ShareLink(i,recording){const x=majlis106ActionRows[i];if(!x)return;if(majlis106View==='recordings'&&x.authorized!==true||recording&&x.authorized!==true)return notice('الرابط غير مأذون به');const url=majlis106Link(recording?x.recording:x.link);if(!url)return notice('لا يوجد رابط مسموح');majlis106Share([x.title,x.speaker||'',url].filter(Boolean).join('\n'))}
function majlis106ShareEvent(i){const x=majlis106ActionRows[i];if(!x||majlis106View==='recordings')return;const link=majlis106Link(x.link);majlis106Share(['مسودة موعد · مجلس سفير الحرمين',x.title,x.speaker||'',majlis106TextTime(x),x.mode,majlis106Status(x),x.description||'',link||'','الموعد في نسخة محلية؛ التأكيد مع المنظم قبل الحضور.'].filter(Boolean).join('\n'))}
function majlis106Library(records){return '<p class="notice">رابط التسجيل لا يعني أنه يعمل داخل التطبيق. اختر المشاركة لفتحه في تطبيق مناسب. لا يوجد بث راديو حي أو تنزيل تلقائي.</p>'+records.map((r,i)=>'<section class="card"><h3>'+esc(r.title)+'</h3><p class="sub">'+esc(r.speaker||'')+'</p><small>المالك أقر بحق استخدامه · '+esc(r.authorizedAt||'')+'</small>'+btn('مشاركة رابط التسجيل','majlis106ShareLink('+i+',false)','full')+'</section>').join('')+majlis106LocalAudio.filter(r=>r&&r.authorized===true&&/^[A-Za-z0-9_-]{1,60}$/.test(r.id)&&/^data:audio\/(?:mpeg|mp4|wav|ogg);base64,[A-Za-z0-9+/=]+$/.test(r.src)).map(majlis106AudioCard).join('')+(!records.length&&!majlis106LocalAudio.length?'<section class="card empty"><h3>مفيش تسجيلات مأذون بها لسه</h3><p>المالك يقدر يضيف رابط تسجيل يملك حق استخدامه من الإدارة. لا توجد ملفات صوت مضمّنة حاليًا.</p></section>':'')}
function majlis106AudioCard(r){return '<section class="card"><h3>'+esc(r.title)+'</h3><audio id="majlisAudio'+esc(r.id)+'" controls preload="metadata" src="'+esc(r.src)+'" onloadedmetadata="majlis106Resume(this,\''+r.id+'\')" ontimeupdate="majlis106Position(this,\''+r.id+'\')"></audio><div class="actions"><label>السرعة<select onchange="$(\'majlisAudio'+r.id+'\').playbackRate=Number(this.value)"><option>1</option><option>0.75</option><option>1.25</option><option>1.5</option><option>2</option></select></label>'+btn('إيقاف',"$('majlisAudio"+r.id+"').pause();$('majlisAudio"+r.id+"').currentTime=0")+'</div><small>الاستماع في الشاشة فقط؛ لا ضمان للتشغيل في الخلفية.</small></section>'}
function majlis106Resume(player,id){const pos=majlis106User().positions[id];if(Number.isFinite(pos)&&pos>0&&Number.isFinite(player.duration)&&pos<player.duration)try{player.currentTime=pos}catch(e){}}
function majlis106Position(player,id){const n=player.currentTime;if(!Number.isFinite(n))return;const u=majlis106User(),prior=u.positions[id]||0;if(Math.abs(prior-n)<5&&n!==0)return;u.positions[id]=n;majlis106Save(majlis106UserKey,u,'')}
function majlis106Questions(){const u=majlis106User();return head('أسئلتي المحلية')+'<p class="notice">مسودات شخصية غير مرسلة. لا يطلع عليها المحاضر أو أي جهة تلقائيًا، ولا توجد إجابات دينية مولدة هنا.</p><form class="card" onsubmit="majlis106AddQuestion(event)">'+majlis106Select('majlisQCat','فئة السؤال',majlis106Categories,'أسئلة عامة')+'<label>السؤال<textarea id="majlisQText" maxlength="500" required></textarea></label><button class="primary">احفظ المسودة على جهازك</button></form>'+u.questions.map((q,i)=>'<section class="card"><b>'+esc(q.category)+'</b><p>'+esc(q.text)+'</p><small>غير مرسل · '+esc(q.date)+'</small>'+btn('حذف المسودة','majlis106DeleteQuestion('+i+')','minor')+'</section>').join('')}
function majlis106AddQuestion(e){e.preventDefault();const category=$('majlisQCat').value,text=$('majlisQText').value.trim(),u=majlis106User();if(!majlis106Categories.includes(category)||!text||text.length>500)return notice('راجع السؤال والفئة');if(u.questions.length>=60)return notice('الحد 60 مسودة. احذف مسودة قديمة.');u.questions.push({category,text,date:new Date().toLocaleDateString('ar-EG')});if(majlis106Save(majlis106UserKey,u,'المسودة محفوظة وغير مرسلة'))render()}
function majlis106DeleteQuestion(i){const u=majlis106User();if(!u.questions[i]||!confirm('حذف المسودة المحلية؟'))return;u.questions.splice(i,1);if(majlis106Save(majlis106UserKey,u,'حُذفت المسودة'))render()}
function majlis107Channel(){majlis106Share("القناة الرسمية لسفير الحرمين\nhttps://www.youtube.com/channel/UCHRvheVvv-hCppAmU7jQNOQ")}
