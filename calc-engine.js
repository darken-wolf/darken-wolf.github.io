(function(root){
var DEF={kerf:0.4,sheetW:130,sheetL:280,barL:600};
var SHAPES=[{
 id:"upper_box",name:"علبة علوية درفتين",
 params:{frameDed:5,doorWDed:2.5,infillDed:0.5,clDed:5.5,shelfWDed:5.2,shelfDDed:0.5,shelfInfillDed:0.5},
 doors:2,
 options:{
  handle:{label:"المقبض",values:{"مقبض بلت إن":{handleDed:4,handleProf:1},"مقبض ماسورة":{handleDed:2,handleProf:0}}},
  back:{label:"الضهر",values:{"لطش":{backDed:1},"تشقيط":{backDed:5.5}}}
 },
 extras:[{key:"shelves",label:"عدد الرفوف",def:0}],
 derived:{dw:"(W-doorWDed)/doors",dh:"H-handleDed"},
 al:[
  {name:"عمودي الهيكل",len:"H-frameDed",n:"4",sec:"قطاع 2.5"},
  {name:"عرض الهيكل",len:"W-frameDed",n:"4",sec:"قطاع 2.5"},
  {name:"عمق الهيكل",len:"D-frameDed",n:"4",sec:"قطاع 2.5"},
  {name:"عرض إطار الرف",len:"W-shelfWDed",n:"2*shelves",sec:"قطاع رف"},
  {name:"عمق إطار الرف",len:"D-shelfDDed",n:"2*shelves",sec:"قطاع رف"},
  {name:"ارتفاع الدرفة (45°)",len:"dh",n:"2*doors",sec:"قطاع الدرفة"},
  {name:"عرض الدرفة (45°)",len:"dw",n:"2*doors",sec:"قطاع الدرفة"},
  {name:"مقبض بلت إن (90°)",len:"dw",n:"doors*handleProf",sec:"قطاع مقبض بلت إن"}],
 cl:[
  {name:"جنب",w:"H-clDed",h:"D-clDed",n:"2"},
  {name:"سقف/أرضية",w:"W-clDed",h:"D-clDed",n:"2"},
  {name:"حشو رف",w:"W-shelfWDed-shelfInfillDed",h:"D-shelfDDed-shelfInfillDed",n:"shelves"},
  {name:"ضهر",w:"H-backDed",h:"W-backDed",n:"1"},
  {name:"حشو درفة",w:"dh-infillDed",h:"dw-infillDed",n:"doors"}],
 acc:[{name:"كونكتر تجميع الهيكل",n:"8"},{name:"عضم دبل",n:"4*doors"},{name:"مفصلة عادية",n:"2*doors"},{name:"مقبض",n:"doors*handleProf"},{name:"مقبض ماسورة",n:"doors*(1-handleProf)"}]
}];
(function(){var b=SHAPES[0];var o={};o.handle=b.options.handle;o.door={label:"الضلفة",values:{"ضلفة عادية":{glassF:0},"درفة زجاج":{glassF:1}}};o.back=b.options.back;b.options=o;
b.al=b.al.filter(function(p){return !/الدرفة/.test(p.name)}).concat([
 {name:"ارتفاع الدرفة (45°)",len:"dh",n:"2*doors*(1-glassF)",sec:"قطاع الدرفة"},
 {name:"عرض الدرفة (45°)",len:"dw",n:"2*doors*(1-glassF)",sec:"قطاع الدرفة"},
 {name:"ارتفاع إطار دريسنج (45°)",len:"dh",n:"2*doors*glassF",sec:"قطاع دريسنج"},
 {name:"عرض إطار دريسنج (45°)",len:"dw",n:"2*doors*glassF",sec:"قطاع دريسنج"}]);
b.cl=b.cl.map(function(p){return p.name==="حشو درفة"?{name:"حشو درفة",w:"dh-infillDed",h:"dw-infillDed",n:"doors*(1-glassF)"}:p});
b.gl=[{name:"زجاج",w:"dh-infillDed",h:"dw-infillDed",n:"doors*glassF"}];
b.acc=[{name:"كونكتر تجميع الهيكل",n:"8"},{name:"عضم دبل",n:"4*doors*(1-glassF)"},{name:"عضم دريسنج",n:"4*doors*glassF"},{name:"مفصلة عادية",n:"2*doors"},{name:"مقبض",n:"doors*handleProf"},{name:"مقبض ماسورة",n:"doors*(1-handleProf)"}];
})();
(function(){var c=JSON.parse(JSON.stringify(SHAPES[0]));c.id="upper_box_1";c.name="علبة علوية درفة واحدة";c.doors=1;c.params.doorWDed=2;SHAPES.push(c);var f=JSON.parse(JSON.stringify(c));f.id="upper_box_flip";f.name="علبة علوية درفة قلاب";var o2={};o2.handle=f.options.handle;o2.door={label:"الضلفة",values:{"ضلفة كاملة":{splitF:0,glassF:0},"ضلفة مقسومة":{splitF:1,glassF:0},"درفة زجاج":{splitF:0,glassF:1}}};o2.back=f.options.back;f.options=o2;
f.derived.dhT="splitF*(dh*2/3)+(1-splitF)*dh";f.derived.dhB="splitF*(dh-dhT)";
var keep=f.al.filter(function(p){return !/الدرفة|دريسنج/.test(p.name)});
f.al=keep.concat([
 {name:"ارتفاع الدرفة (45°)",len:"dhT",n:"2*(1-glassF)",sec:"قطاع الدرفة"},
 {name:"عرض الدرفة (45°)",len:"dw",n:"2*(1-glassF)",sec:"قطاع الدرفة"},
 {name:"ارتفاع الدرفة السفلية (45°)",len:"dhB",n:"2*splitF*(1-glassF)",sec:"قطاع الدرفة"},
 {name:"عرض الدرفة السفلية (45°)",len:"dw",n:"2*splitF*(1-glassF)",sec:"قطاع الدرفة"},
 {name:"ارتفاع إطار دريسنج (45°)",len:"dhT",n:"2*glassF",sec:"قطاع دريسنج"},
 {name:"عرض إطار دريسنج (45°)",len:"dw",n:"2*glassF",sec:"قطاع دريسنج"}]);
f.cl=f.cl.filter(function(p){return p.name!=="حشو درفة"}).concat([
 {name:"حشو درفة",w:"dhT-infillDed",h:"dw-infillDed",n:"1-glassF"},
 {name:"حشو درفة سفلية",w:"dhB-infillDed",h:"dw-infillDed",n:"splitF*(1-glassF)"}]);
f.gl=[{name:"زجاج",w:"dhT-infillDed",h:"dw-infillDed",n:"glassF"}];
f.acc=[{name:"كونكتر تجميع الهيكل",n:"8"},{name:"عضم دبل",n:"4*(1+splitF)*(1-glassF)"},{name:"عضم دريسنج",n:"4*glassF"},{name:"مفصلة عادية",n:"2"},{name:"مفصلة شريط",n:"2*splitF"},{name:"مقبض",n:"doors*handleProf"},{name:"مقبض ماسورة",n:"doors*(1-handleProf)"},{name:"دراع قلاب",n:"2"}];
SHAPES.push(f)})();
function r2(x){return Math.round(x*100)/100}
var SAFE=/^[\w\s+\-*\/().,<>?:=!&|]*$/;
function ev(expr,vars){
 expr=String(expr);
 if(!SAFE.test(expr))throw new Error("معادلة غير مسموحة: "+expr);
 var names=Object.keys(vars).concat(["ceil","floor","max","min","round"]);
 var vals=Object.keys(vars).map(function(k){return vars[k]}).concat([Math.ceil,Math.floor,Math.max,Math.min,Math.round]);
 var v=Function.apply(null,names.concat(["return ("+expr+")"])).apply(null,vals);
 if(typeof v!=="number"||!isFinite(v))throw new Error("نتيجة غير صالحة: "+expr);
 return v;
}
function findShape(shapes,id){for(var i=0;i<shapes.length;i++)if(shapes[i].id===id)return shapes[i];return null}
function cabinetPieces(u,shape){
 var q=+u.qty||1,vars={H:+u.H,W:+u.W,D:+u.D,qty:q,doors:shape.doors||0};
 for(var k in shape.params)vars[k]=+shape.params[k];
 (shape.extras||[]).forEach(function(e){vars[e.key]=(u.extra&&u.extra[e.key]!==undefined&&u.extra[e.key]!==""&&u.extra[e.key]!==null)?+u.extra[e.key]:(typeof e.def==="string"?ev(e.def,vars):+e.def)});
 for(var o in shape.options||{}){var vals=shape.options[o].values,ch=(u.opt&&u.opt[o]&&vals[u.opt[o]]?u.opt[o]:Object.keys(vals)[0]),ov=vals[ch]||{};
  for(var kk in ov)vars[kk]=+ov[kk];
  if(u.over&&u.over[o]!==undefined&&u.over[o]!==""&&Object.keys(ov).length===1)vars[Object.keys(ov)[0]]=+u.over[o];}
 for(var d in shape.derived||{})vars[d]=r2(ev(shape.derived[d],vars));
 var al=[],cl=[],gl=[],acc={};
 (shape.al||[]).forEach(function(p){var n=ev(p.n,vars)*q;if(n>0)al.push({name:p.name,len:r2(ev(p.len,vars)),n:n,sec:p.sec})});
 (shape.cl||[]).forEach(function(p){var n=ev(p.n,vars)*q;if(n>0)cl.push({name:p.name,w:r2(ev(p.w,vars)),h:r2(ev(p.h,vars)),n:n})});
 (shape.gl||[]).forEach(function(p){var n=ev(p.n,vars)*q;if(n>0)gl.push({name:p.name,w:r2(ev(p.w,vars)),h:r2(ev(p.h,vars)),n:n})});
 (shape.acc||[]).forEach(function(p){var n=ev(p.n,vars)*q;if(n>0)acc[p.name]=(acc[p.name]||0)+n});
 return {al:al,cl:cl,gl:gl,acc:acc,vars:vars};
}
function packBars(items,S){ // items {len,label}
 var bars=[],L=S.barL,k=S.kerf;
 items.slice().sort(function(a,b){return b.len-a.len}).forEach(function(it){
  var need=it.len+k,b=null;
  for(var i=0;i<bars.length;i++){if(bars[i].used+need<=L+k+1e-9){b=bars[i];break}}
  if(!b){b={used:0,pieces:[]};bars.push(b)}
  b.pieces.push(it);b.used+=need;
 });
 bars.forEach(function(b){b.cutLen=b.pieces.reduce(function(s,p){return s+p.len},0);b.waste=r2(L-b.cutLen-(b.pieces.length-1)*k)});
 return bars;
}
function packSheetsVariant(pieces,S,tallAlong,sortKey){
 var W=S.sheetW,L=S.sheetL,k=S.kerf,sheets=[];
 var items=pieces.map(function(p){
  var a=Math.max(p.w,p.h),b=Math.min(p.w,p.h);
  // strip runs across sheet width W; strip height along L
  var st=tallAlong?a:b, ac=tallAlong?b:a; // st: strip height (along L), ac: across (along W)
  if(ac>W||st>L){var t=st;st=ac;ac=t}
  if(ac>W||st>L)return null;
  return {name:p.name,st:st,ac:ac};
 });
 if(items.indexOf(null)>=0)return null;
 items.sort(function(x,y){return sortKey==0?(y.st-x.st||y.ac-x.ac):(y.ac-x.ac||y.st-x.st)});
 items.forEach(function(it){
  var done=false;
  for(var s=0;s<sheets.length&&!done;s++){
   var sh=sheets[s];
   for(var t=0;t<sh.strips.length;t++){var sp=sh.strips[t];
    if(it.st<=sp.h+1e-9&&sp.used+it.ac+k<=W+k+1e-9){sp.pieces.push({name:it.name,x:sp.used,w:it.ac,h:it.st});sp.used+=it.ac+k;done=true;break}}
   if(!done&&sh.usedL+it.st+k<=L+k+1e-9){var ns={y:sh.usedL,h:it.st,used:0,pieces:[]};ns.pieces.push({name:it.name,x:0,w:it.ac,h:it.st});ns.used=it.ac+k;sh.strips.push(ns);sh.usedL+=it.st+k;done=true}
  }
  if(!done){var sh={usedL:0,strips:[]};var ns={y:0,h:it.st,used:it.ac+k,pieces:[{name:it.name,x:0,w:it.ac,h:it.st}]};sh.strips.push(ns);sh.usedL=it.st+k;sheets.push(sh)}
 });
 sheets.forEach(function(sh){sh.area=0;sh.strips.forEach(function(sp){sp.pieces.forEach(function(p){sh.area+=p.w*p.h})})});
 return sheets;
}
function packSheets(pieces,S){
 var best=null;
 [true,false].forEach(function(t){[0,1].forEach(function(sk){
  var r=packSheetsVariant(pieces,S,t,sk);if(!r)return;
  var lastUsed=r.length?r[r.length-1].usedL:0;
  var score=r.length*10000+lastUsed;
  if(!best||score<best.score)best={score:score,sheets:r};
 })});
 return best?best.sheets:null;
}
function calc(units,S,shapes){
 shapes=shapes||SHAPES;
 var al=[],cl=[],gl=[],acc={};
 units.forEach(function(u){
  var sh=findShape(shapes,u.shape)||shapes[0];var c=cabinetPieces(u,sh);
  c.al.forEach(function(p){al.push(p)});c.cl.forEach(function(p){cl.push(p)});c.gl.forEach(function(p){gl.push(p)});
  for(var k in c.acc)acc[k]=(acc[k]||0)+c.acc[k];
 });
 // aluminum: merge identical lines for the cut list
 var alList={};
 al.forEach(function(p){var key=p.sec+"|"+p.name+"|"+p.len;if(!alList[key])alList[key]={sec:p.sec,name:p.name,len:p.len,n:0};alList[key].n+=p.n});
 var bySec={};
 al.forEach(function(p){for(var i=0;i<p.n;i++){(bySec[p.sec]=bySec[p.sec]||[]).push({len:p.len,label:p.name})}});
 var barGroups=Object.keys(bySec).map(function(sec){return {sec:sec,bars:packBars(bySec[sec],S)}});
 var clList={};
 cl.forEach(function(p){var key=p.name+"|"+p.w+"|"+p.h;if(!clList[key])clList[key]={name:p.name,w:p.w,h:p.h,n:0};clList[key].n+=p.n});
 var flat=[];cl.forEach(function(p){for(var i=0;i<p.n;i++)flat.push({name:p.name,w:p.w,h:p.h})});
 var sheets=packSheets(flat,S);
 var glList={};gl.forEach(function(p){var key=p.name+"|"+p.w+"|"+p.h;if(!glList[key])glList[key]={name:p.name,w:p.w,h:p.h,n:0};glList[key].n+=p.n});
 return {glList:Object.keys(glList).map(function(k){return glList[k]}),alList:Object.keys(alList).map(function(k){return alList[k]}),clList:Object.keys(clList).map(function(k){return clList[k]}),acc:acc,barGroups:barGroups,sheets:sheets,
  barCount:barGroups.reduce(function(s,g){return s+g.bars.length},0),oversize:sheets===null};
}
function suggest(u,shape,key){var vars={H:+u.H,W:+u.W,D:+u.D};var e=(shape.extras||[]).filter(function(x){return x.key===key})[0];if(!e)return"";return typeof e.def==="string"?ev(e.def,vars):e.def}
var API={suggest:suggest,DEF:DEF,SHAPES:SHAPES,calc:calc,cabinetPieces:cabinetPieces,findShape:findShape};
if(typeof module!=="undefined")module.exports=API;else root.DWCalc=API;
})(this);
