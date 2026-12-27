/* One synchronous public catalogue render snapshot; never persists across event handlers, feed refreshes or expiry checks. */
(function(g){'use strict';
const originalData=g.data,originalFirms=g.publicFirms105;
let scope=null;
function eligibleScope(){return !viewLocal&&['home','companies'].includes(active)}
function scoped(fn,ctx,args){if(scope||!eligibleScope())return fn.apply(ctx,args);scope={rows:null,groups:null};try{return fn.apply(ctx,args)}finally{scope=null}}
g.data=function(){if(!scope)return originalData.apply(this,arguments);if(scope.rows===null)scope.rows=originalData.apply(this,arguments);return scope.rows.slice()};
g.publicFirms105=function(){if(!scope)return originalFirms.apply(this,arguments);if(scope.groups===null)scope.groups=originalFirms.apply(this,arguments);return scope.groups.map(x=>({...x,offers:x.offers.slice()}))};
for(const k of ['render','showResults','showFirms']){const fn=g[k];if(typeof fn==='function')g[k]=function(){return scoped(fn,this,arguments)}}
})(window);
