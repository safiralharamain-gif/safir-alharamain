/* R221: synchronized directory map, verified points only. The plotted points are
 * local, not a road map. OSM is loaded only on a user's explicit request. */
(()=>{'use strict';
const D=document,W=window;if(!D.body?.dataset.directory||!D.getElementById('hotel-list')||new URLSearchParams(location.search).has('hotel'))return;
const list=D.getElementById('hotel-list'),svgNS='http://www.w3.org/2000/svg',CITY={hotel:'مكة المكرمة',madina:'المدينة المنورة'};
const pos=(x,lo,hi)=>Number.isFinite(x)&&x>=lo&&x<=hi;
const identity=/^(hotel|madina):[\p{L}\p{N}][\p{L}\p{N} ]{1,159}$/u;
const valid=q=>q&&!q.needsReview&&identity.test(q.identity||'')&&typeof q.source==='string'&&q.source.trim().length>0&&/^\d{4}-\d{2}-\d{2}$/.test(q.date||'')&&typeof q.address==='string'&&q.address.trim()&&((q.identity.startsWith('hotel:')&&pos(q.lat,21.2,21.7)&&pos(q.lon,39.5,40.1))||(q.identity.startsWith('madina:')&&pos(q.lat,24.2,24.8)&&pos(q.lon,39.3,40.1)));
function node(tag,text,parent,cls){const n=D.createElement(tag);if(text)n.textContent=text;if(cls)n.className=cls;if(parent)parent.append(n);return n}
function button(text,parent,action,cls){const b=node('button',text,parent,cls||'outline');b.type='button';b.onclick=action;return b}
function sn(tag,attrs,parent){const n=D.createElementNS(svgNS,tag);for(const [k,v]of Object.entries(attrs))n.setAttribute(k,String(v));if(parent)parent.append(n);return n}
const panel=node('details','',null,'hotelMap221 facts');panel.id='hotel-map221';node('summary','خريطة الفنادق الظاهرة',panel);
node('p','المخطط بيوضح المواضع المتحققة بالنسبة لبعضها، مش خريطة شوارع أو مسافة مشي. اضغط علامة أو كارت لتحديد نفس الفندق.',panel,'hotelMapHelp221');
const status=node('p','',panel,'status');status.setAttribute('aria-live','polite');
const plots=node('div','',panel,'hotelMapPlots221'),detail=node('section','',panel,'hotelMapDetail221');detail.setAttribute('aria-live','polite');
list.before(panel);
let selected='',records=[],signature='',scheduled=false;
function cards(){return [...list.querySelectorAll(':scope > .hotel-directory-item')]}
function points(){const arr=W.SafirHotelMedia115?.locations||[],m=new Map,dups=new Set,seen=new Set;for(const p of arr){if(!p||!identity.test(p.identity||''))continue;if(seen.has(p.identity)){dups.add(p.identity);continue}seen.add(p.identity);if(valid(p))m.set(p.identity,p)}for(const id of dups)m.delete(id);return m}
function rowFor(id){return records.find(r=>r.id===id)}
function select(id,fromCard=false){if(!rowFor(id))return;selected=id;updateSelection();if(fromCard){panel.open=true;panel.scrollIntoView({block:'start',behavior:'auto'})}}
function updateSelection(){
 for(const c of cards()){const chosen=!c.hidden&&c.dataset.id===selected;c.classList.toggle('hotelMapSelected221',chosen);c.querySelector('.hotelMapPick221')?.setAttribute('aria-pressed',String(chosen))}
 for(const x of plots.querySelectorAll('[data-map-point-221]')){const chosen=x.getAttribute('data-map-point-221')===selected;x.classList.toggle('selected221',chosen);x.setAttribute('aria-pressed',String(chosen))}
 const z=rowFor(selected);detail.replaceChildren();
 if(!z){if(records.length)node('p','اختار فندق من العلامات أو الكروت عشان تشوف موضعه.',detail);return}
 node('strong',z.name+' · '+z.city,detail);node('p',z.q.address,detail);
 node('small','موضع مراجع بتاريخ '+z.q.date+' · مش قياس لمسار المشي أو المدخل.',detail);
 const actions=node('div','',detail,'hotelMapActions221');
 button('اعرض الكارت',actions,()=>{const c=rowFor(selected)?.card;if(!c||c.hidden)return;const b=c.querySelector('.hotelMapPick221');b?.focus({preventScroll:true});c.scrollIntoView({block:'nearest',behavior:'auto'})});
 if(!/SafirLiveApp\//.test(navigator.userAgent||'')){button('افتح خريطة الشوارع هنا',actions,()=>{if(detail.querySelector('iframe')||!rowFor(selected))return;const q=rowFor(selected).q,u=new URL('https://www.openstreetmap.org/export/embed.html');
 u.searchParams.set('bbox',[q.lon-.006,q.lat-.004,q.lon+.006,q.lat+.004].join(','));u.searchParams.set('layer','mapnik');u.searchParams.set('marker',[q.lat,q.lon].join(','));
 const frame=node('iframe','',detail,'hotelMapFrame221');frame.title='خريطة موقع '+z.name+' عبر OpenStreetMap';frame.referrerPolicy='no-referrer';frame.loading='lazy';frame.setAttribute('sandbox','allow-scripts allow-same-origin');frame.src=u.href;
 const a=node('small','خريطة الشوارع: © مساهمو OpenStreetMap · فتح الخريطة اختياري.',detail);a.className='hotelMapHelp221';actions.lastElementChild.disabled=true;actions.lastElementChild.textContent='خريطة الشوارع معروضة';
 })}
}
function plot(group,city){
 const field=node('section','',plots,'hotelMapPlot221');node('h3',city,field);const svg=sn('svg',{viewBox:'0 0 360 220',role:'group','aria-label':'مخطط المواضع في '+city},field);
 const lats=group.map(x=>x.q.lat),lons=group.map(x=>x.q.lon),latMid=(Math.min(...lats)+Math.max(...lats))/2,lonMid=(Math.min(...lons)+Math.max(...lons))/2,cos=Math.cos(latMid*Math.PI/180);
 // Use a common geographic scale within each city, no invented streets or distance.
 const spread=Math.max((Math.max(...lats)-Math.min(...lats))/170,(Math.max(...lons)-Math.min(...lons))*cos/286,.000012);
 const x=q=>180+(q.lon-lonMid)*cos/spread,y=q=>110-(q.lat-latMid)/spread;
 sn('rect',{x:10,y:10,width:340,height:200,rx:12,class:'hotelMapBackdrop221'},svg);
 for(let i=30;i<350;i+=40)sn('path',{d:'M'+i+' 16V204',class:'hotelMapGrid221'},svg);
 for(let i=30;i<210;i+=40)sn('path',{d:'M16 '+i+'H344',class:'hotelMapGrid221'},svg);
 const north=sn('text',{x:335,y:23,class:'hotelMapNorth221','text-anchor':'middle'},svg);north.textContent='شمال ↑';
 const labels=[],choices=node('div','',field,'hotelMapLegend221');
 group.forEach((r,i)=>{
  const px=x(r.q),py=y(r.q),n=i+1;sn('circle',{cx:px,cy:py,r:3,class:'hotelMapAnchor221'},svg);
  // Numbered callouts use connecting lines if sites overlap. The small dot stays
  // at the real coordinate; the label is only an interactive callout.
  let lx=px,ly=py;const candidates=[[0,0],[0,-23],[22,0],[0,23],[-22,0],[22,-23],[22,23],[-22,-23],[-22,23],[0,-46],[0,46],[46,0],[-46,0]];
  for(const [dx,dy]of candidates){const tx=Math.max(22,Math.min(338,px+dx)),ty=Math.max(34,Math.min(198,py+dy));if(labels.every(p=>Math.hypot(p[0]-tx,p[1]-ty)>21)){lx=tx;ly=ty;break}}labels.push([lx,ly]);
  const g=sn('g',{tabindex:'0',role:'button','aria-label':'حدد '+r.name,'aria-pressed':'false','data-map-point-221':r.id,class:'hotelMapPoint221'},svg);
  if(Math.hypot(lx-px,ly-py)>5)sn('path',{d:'M'+px+' '+py+'L'+lx+' '+ly,class:'hotelMapConnector221'},g);
  sn('circle',{cx:lx,cy:ly,r:10,class:'hotelMapBubble221'},g);const t=sn('text',{x:lx,y:ly+4,'text-anchor':'middle','aria-hidden':'true'},g);t.textContent=String(n);
  g.addEventListener('click',()=>select(r.id));g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();select(r.id)}});
  const b=button(n+' · '+r.name,choices,()=>select(r.id),'outline hotelMapLegendButton221');b.setAttribute('data-map-point-221',r.id);b.setAttribute('aria-pressed','false')
 });
}
function refresh(){
 scheduled=false;if(!D.body.dataset.directory||!list.isConnected)return;
 const known=points(),all=cards(),visible=all.filter(c=>!c.hidden),next=[];
 for(const c of all){const q=known.get(c.dataset.id);let b=c.querySelector('.hotelMapPick221');if(!q){b?.remove();continue}
 if(!b){b=button('حدد على الخريطة',c,()=>select(c.dataset.id,true),'outline hotelMapPick221');b.setAttribute('aria-pressed','false')}
 if(!c.hidden)next.push({id:c.dataset.id,q,name:c.dataset.name||c.querySelector('h3')?.textContent||c.dataset.id,city:CITY[q.identity.split(':')[0]],card:c});
 }
 const sig=next.map(r=>[r.id,r.name,r.q.lat,r.q.lon,r.q.address,r.q.date].join('|')).join(';')+'#'+visible.length;
 const refsChanged=next.length!==records.length||next.some((r,i)=>r.card!==records[i]?.card);
 records=next;if(sig===signature&&!refsChanged)return;signature=sig;
 if(!rowFor(selected))selected='';
 status.textContent=records.length+' من '+visible.length+' فندق ظاهر له موضع متحقق من مصدر. باقي الفنادق مفتوحة في القائمة من غير خريطة غير مؤكدة.';
 plots.replaceChildren();for(const city of Object.values(CITY)){const group=records.filter(x=>x.city===city);if(group.length)plot(group,city)}
 if(!records.length)node('p','مفيش موضع متحقق للفنادق المطابقة للفلاتر دي.',plots);
 updateSelection();
}
function queue(){if(!scheduled){scheduled=true;requestAnimationFrame(refresh)}}
const observer=new MutationObserver(queue);observer.observe(list,{childList:true,subtree:true,attributes:true,attributeFilter:['hidden','data-id','data-name']});
D.addEventListener('load',e=>{if(e.target?.tagName==='SCRIPT'&&e.target.src.includes('hotel-media115.js'))queue()},true);
for(const id of ['hotel-city','hotel-search','room','duration'])D.getElementById(id)?.addEventListener('change',queue);
D.getElementById('hotel-search')?.addEventListener('input',queue);
panel.addEventListener('toggle',()=>{if(panel.open)queue()});queue();
})();
