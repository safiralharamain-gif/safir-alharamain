/* Safir original vector illustrations, not photographs or claims about named accommodation. */
(()=>{'use strict';
const caption='رسم توضيحي لنوع الرحلة — ليس صورة مكان الإقامة';
function kind(destination='',property=''){
 const s=String(destination)+' '+String(property);
 if(/فيلا|فلل|منازل عطلات/.test(s))return 'villa';
 if(/شاليهات|شقق مصيفية|شاليه|مصيف|مطروح|الساحل|دهب|شرم|الغردقة|مرسى علم|قرى سياحية|منتجعات/.test(s))return 'sea';
 if(/مركب|نايل|كروز|الأقصر وأسوان/.test(s))return 'nile';
 if(/النوبة|نوبي|أسوان/.test(s))return 'nubia';
 if(/سيوة/.test(s))return 'oasis';
 if(/الأقصر/.test(s))return 'temple';
 return 'travel'
}
function paint(ctx,k,x,y,w,h){ctx.save();ctx.translate(x,y);ctx.scale(w/400,h/220);ctx.beginPath();ctx.rect(0,0,400,220);ctx.clip();
 const rect=(a,b,c,d,col)=>{ctx.fillStyle=col;ctx.fillRect(a,b,c,d)},poly=(pts,col)=>{ctx.fillStyle=col;ctx.beginPath();pts.forEach(([a,b],i)=>i?ctx.lineTo(a,b):ctx.moveTo(a,b));ctx.closePath();ctx.fill()},oval=(a,b,c,d,col)=>{ctx.fillStyle=col;ctx.beginPath();ctx.ellipse(a,b,c,d,0,0,Math.PI*2);ctx.fill()},line=(pts,col,width=3)=>{ctx.strokeStyle=col;ctx.lineWidth=width;ctx.lineCap='round';ctx.lineJoin='round';ctx.beginPath();pts.forEach(([a,b],i)=>i?ctx.lineTo(a,b):ctx.moveTo(a,b));ctx.stroke()};
 let g=ctx.createLinearGradient(0,0,0,220);g.addColorStop(0,'#abd9dd');g.addColorStop(1,'#fff1c8');rect(0,0,400,220,g);oval(317,42,25,25,'#f7d078');
 const waves=(y0,col)=>{for(let i=0;i<4;i++)for(let j=0;j<6;j++){let a=j*70-(i%2)*24,b=y0+i*12;line([[a,b],[a+20,b-3],[a+42,b]],col,2)}};
 const palm=(a,b,h)=>{line([[a,b],[a-4,b-h/2],[a+4,b-h]],'#8e6240',8);for(let i=0;i<5;i++){let dx=[-46,-26,0,28,48][i],dy=[7,-20,-29,-20,7][i];line([[a+4,b-h],[a+dx/2,b-h+dy/1.6],[a+dx,b-h+dy]],'#326d4f',7)}};
 const house=(a,b,s,nubian=false)=>{ctx.save();ctx.translate(a,b);ctx.scale(s,s);rect(0,0,120,70,'#f9e9c4');poly([[-5,2],[58,-26],[125,2]],nubian?'#168d8d':'#ab5d43');rect(48,35,24,35,'#80513c');rect(13,15,23,21,'#326b72');rect(84,15,23,21,'#326b72');if(nubian){oval(60,8,21,9,'#f5c35e');rect(0,56,120,5,'#169d9d')};ctx.restore()};
 if(k==='sea'||k==='villa'){rect(0,90,400,75,'#379cb2');waves(104,'#c3edf0');poly([[0,141],[400,156],[400,220],[0,220]],'#efd3a0');if(k==='villa'){house(119,100,1.25);rect(75,186,250,12,'#63a9aa');palm(45,188,104);palm(354,188,90)}else{palm(48,185,112);poly([[248,156],[275,105],[302,156]],'#b78347');line([[275,108],[275,181]],'#675442',4);oval(275,150,47,12,'#f7e7bd')}}
 else if(k==='oasis'){poly([[0,115],[83,67],[168,117],[255,58],[400,121],[400,220],[0,220]],'#ceaa65');poly([[0,145],[134,117],[244,143],[400,103],[400,220],[0,220]],'#ebc78b');oval(197,185,114,25,'#4c9fa5');palm(67,197,100);palm(312,187,90);palm(350,180,80)}
 else if(k==='nile'){poly([[0,102],[83,87],[153,117],[244,82],[400,96],[400,220],[0,220]],'#adbc89');rect(0,127,400,93,'#469fac');waves(167,'#bce5e2');poly([[77,150],[323,150],[285,177],[112,177]],'#183f50');rect(116,113,171,36,'#fff5dd');rect(146,90,113,24,'#faf1d5');for(let i=0;i<6;i++)rect(131+i*25,123,16,14,'#497e91');rect(187,83,9,7,'#30565a')}
 else if(k==='temple'){poly([[0,130],[110,84],[242,118],[400,90],[400,220],[0,220]],'#d5bb80');rect(0,178,400,42,'#ddbd82');rect(63,75,274,28,'#b28a58');rect(55,169,290,16,'#b28a58');for(let i=0;i<5;i++){rect(78+i*52,102,32,68,'#cfab73');rect(76+i*52,102,36,9,'#b28a58');rect(77+i*52,161,34,9,'#b28a58')}poly([[50,76],[199,43],[350,76]],'#a57f55')}
 else if(k==='nubia'){rect(0,130,400,90,'#e7c78f');rect(0,178,400,42,'#4ca8b5');house(35,99,.8,true);house(140,76,1.05,true);house(278,110,.8,true);waves(184,'#d5edef')}
 else{poly([[0,126],[80,79],[175,129],[263,56],[400,130],[400,220],[0,220]],'#729c86');poly([[0,150],[125,104],[250,154],[400,107],[400,220],[0,220]],'#aac097');line([[20,213],[150,169],[267,171],[390,125]],'#f5e2a2',15)}
 ctx.restore();
}
function figure(destination,property){const el=document.createElement('figure');el.className='dxVisual190';const c=document.createElement('canvas');c.width=400;c.height=220;c.setAttribute('role','img');c.setAttribute('aria-label','رسم توضيحي لنوع الرحلة');const ctx=c.getContext('2d');if(ctx)paint(ctx,kind(destination,property),0,0,c.width,c.height);const label=document.createElement('figcaption');label.textContent=caption;el.append(c,label);return el}
window.SafirDomesticVisual190=Object.freeze({kind,paint,figure,caption});
for(const e of document.querySelectorAll('[data-dx-visual190]'))e.prepend(figure(e.dataset.dxVisual190,''));
})();

