/* R67 legacy route adapter — public company browsing is restricted to current eligible programmes.
   National reference data is retained in protected administration, not requested from public clients. */
'use strict';
const national46State={pending:null,error:false,gov:'',q:'',district:'',sort:'near',offers:true,page:1,selected:'',y:0,
 get rows(){return publicFirms105().map(g=>{const p=profile(g.name),license=String(p.license||'');return {license,name:g.name,gov:p.gov||'',district:'',search:normalize091(g.name+' '+license)}}).filter(r=>/^\d{1,8}$/.test(r.license))}};
function national46Load(){return null}
function national46Screen(){return companies()}
function national46Draw(){if(active==='national46'&&$('firms'))showFirms()}
function national46Open(id){
 const r=national46State.rows.find(x=>x.license===String(id));
 if(!r)return;
 const g=publicFirms105().find(x=>x.name===r.name&&companyLicense(x.name)===r.license);
 if(!g)return;
 national46State.selected=r.license;national46State.y=scrollY;
 companyTripBack112=null;chosenFirm=g.key;lastFirmTab='national46';go('firm')
}
function national46DetailScreen(){
 const r=national46State.rows.find(x=>x.license===national46State.selected);
 const g=r&&publicFirms105().find(x=>x.name===r.name&&companyLicense(x.name)===r.license);
 if(!g)return head('لا توجد عروض حالية لهذه الشركة')+navigate('national46','شركات لديها برامج حالية','primary');
 return head('شركة لديها برامج حالية')+'<section class="card"><b>'+esc(g.name)+firmBadge115(g.name)+'</b>'+line('رقم الترخيص المسجل',r.license)+'<button class="primary full" type="button" onclick="national46Open(&quot;'+esc(r.license)+'&quot;)">عرض برامج الشركة</button></section>'
}
function national46DetailDraw(){}
function national46Back(){go('national46')}
function national46Ask(id){national46Open(id)}
function national46Snapshot(){return {gov:firmRegion,q:firmQuery,district:'',sort:firmSort45,offers:true,page:firmPage,selected:national46State.selected,y:scrollY}}
function national46Restore(v){if(!v)return;firmRegion=govs.includes(v.gov)?v.gov:'';firmQuery=typeof v.q==='string'?v.q.slice(0,160):'';firmDistrict45='';firmPart45='any';firmSort45=['recommended','offers','alpha','license'].includes(v.sort)?v.sort:'recommended';firmPage=Number.isSafeInteger(v.page)?Math.max(1,Math.min(200,v.page)):1;national46State.selected=/^\d{1,8}$/.test(String(v.selected||''))?String(v.selected):''}
