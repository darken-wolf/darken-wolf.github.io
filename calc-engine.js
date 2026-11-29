(function(root){
var DEF={kerf:0.4,sheetW:130,sheetL:280,barL:600};
var SHAPES=[];
var SECS={"قطاع 2.5":{s:2.5,mx:0,sK:2.5,shelfX:5.2,shelfY:0.5,secName:"قطاع 2.5",secK:"قطاع 2.5"},
 "قطاع 3":{s:3,mx:0,sK:3,shelfX:6.2,shelfY:0.5,secName:"قطاع 3",secK:"قطاع 3"},
 "مكسيم 1.8":{s:1.8,mx:1,sK:2.5,shelfX:3.6,shelfY:0,secName:"قطاع مكسيم 1.8",secK:"قطاع 2.5"}};
function mkOpts(doorOpt){var o={};
 o.sec={label:"القطاع",values:JSON.parse(JSON.stringify(SECS))};
 o.asm={label:"التجميع",values:{"كونكتر":{raw:0},"زوايا خام":{raw:1}}};
 o.handle={label:"المقبض",values:{"مقبض بلت إن":{belt:1},"مقبض ماسورة":{belt:0}}};
 if(doorOpt)o.door=doorOpt;
 o.depth={label:"نوع الأعماق",values:{"متباعد":{depthSec:"متباعد"},"متقارب":{depthSec:"متقارب"}}};
 o.back={label:"الضهر",values:{"لطش":{backT:0,backSec:"مفرد"},"تشقيط":{backT:1,backSec:"متقارب"}}};return o}
var GLASSOPT={label:"الضلفة",values:{"ضلفة عادية":{glassF:0},"درفة زجاج":{glassF:1}}};
function body(){return {
 al:[{name:"عمودي الهيكل",len:"H-e",n:"2",sec:"مفرد",ang:"raw?45:90"},
  {name:"عمودي الهيكل",len:"H-e",n:"2",sec:"@backSec",ang:"raw?45:90"},
  {name:"عرض الهيكل",len:"W-e",n:"2",sec:"مفرد",ang:"90"},
  {name:"عرض الهيكل",len:"W-e",n:"2",sec:"@backSec",ang:"90"},
  {name:"عمق الهيكل",len:"D-e",n:"4",sec:"@depthSec",ang:"90"},
  {name:"عرض إطار الرف",len:"W-shelfX",n:"2*shelves",sec:"قطاع رف",ang:"90"},
  {name:"عمق إطار الرف",len:"D-shelfY",n:"2*shelves",sec:"قطاع رف",ang:"90"}],
 cl:[{name:"جنب",w:"H-c",h:"D-c",n:"2"},{name:"سقف/أرضية",w:"W-c",h:"D-c",n:"2"},
  {name:"حشو رف",w:"W-shelfX-shelfInfillDed",h:"D-shelfY-shelfInfillDed",n:"shelves"},
  {name:"ضهر",w:"H-backDed",h:"W-backDed",n:"1"}],
 gl:[],
 acc:[{name:"كونكتر تجميع الهيكل",n:"8*(1-raw)"},{name:"زاوية خام",n:"8*raw"},{name:"عضم رف",n:"4*shelves"}]}}
function G(tag,cnt,h,w,o){o=o||{};var c="("+cnt+")",hh="("+h+")",ww="("+w+")";
 var r={al:[
  {name:"ارتفاع الضلفة"+tag,len:h,n:"2*"+c+"*(1-glassF)",sec:"قطاع مفصلة عدلة",ang:"45"},
  {name:"عرض الضلفة"+tag,len:w,n:"2*"+c+"*(1-glassF)",sec:"قطاع مفصلة عدلة",ang:"45"},
  {name:"ارتفاع إطار دريسنج"+tag,len:h,n:"2*"+c+"*glassF",sec:"قطاع دريسنج",ang:"45"},
  {name:"عرض إطار دريسنج"+tag,len:w,n:"2*"+c+"*glassF",sec:"قطاع دريسنج",ang:"45"}],
  cl:[{name:"حشو ضلفة"+tag,w:hh+"-infillDed",h:ww+"-infillDed",n:c+"*(1-glassF)"}],
  gl:[{name:"زجاج"+tag,w:hh+"-infillDed",h:ww+"-infillDed",n:c+"*glassF"}],
  acc:[{name:"عضم دبل",n:"4*"+c+"*(1-glassF)"},{name:"عضم دريسنج",n:"4*"+c+"*glassF"},{name:o.hinge||"مفصلة عادية",n:"2*"+c}]};
 if(o.handle!==false){r.al.push({name:"مقبض بلت إن"+tag,len:w,n:c+"*belt",sec:"قطاع مقبض بلت إن",ang:"90"});r.acc.push({name:"مقبض ماسورة",n:c+"*(1-belt)"})}
 if(o.flip&&o.arm!==0)r.acc.push({name:"دراع قلاب",n:"2*"+c});
 return r}
function floorSep(){return {al:[
  {name:"إطار أرضية فاصلة - عرض",len:"W-2*sK",n:"2",sec:"@secK",ang:"90"},
  {name:"إطار أرضية فاصلة - عمق",len:"D-2*sK",n:"2",sec:"@secK",ang:"90"},
  {name:"U أرضية فاصلة - عرض",len:"W-c",n:"2",sec:"قطاع U",ang:"90"},
  {name:"U أرضية فاصلة - عمق",len:"D-c",n:"2",sec:"قطاع U",ang:"90"}],
  cl:[{name:"حشو أرضية فاصلة",w:"W-c",h:"D-c",n:"1"}],gl:[],acc:[]}}
function fixedPart(){return {al:[
  {name:"U الثابت - عرض",len:"F-c",n:"2",sec:"قطاع U",ang:"90"},
  {name:"U الثابت - ارتفاع",len:"H-c",n:"2",sec:"قطاع U",ang:"90"},
  {name:"قائم فاصل",len:"H-2*sK",n:"1",sec:"علبة بدون يو",ang:"90"}],
  cl:[{name:"حشو ثابت",w:"F-c",h:"H-c",n:"1"}],gl:[],acc:[{name:"كونكتر تجميع الهيكل",n:"2"}]}}
function divider(){return {al:[{name:"فاصل عرضي",len:"W-2*sK",n:"1",sec:"علبة بدون يو",ang:"90"}],cl:[],gl:[],acc:[]}}
function merge(){var r={al:[],cl:[],gl:[],acc:[]};[].slice.call(arguments).forEach(function(p){["al","cl","gl","acc"].forEach(function(k){r[k]=r[k].concat(p[k]||[])})});return r}
var BASEDER={e:"2*s*(1-raw)",c:"2*s+0.5",hD:"belt?(mx?3.7:5.5):(mx?0.2:2)",backDed:"backT?c:1"};
function der(x){var o=JSON.parse(JSON.stringify(BASEDER));for(var k in x)o[k]=x[k];return o}
function shelfX(def){return [{key:"shelves",label:"عدد الرفوف",def:def||"H>=90?2:(H>=60?1:0)"}]}
function mk(id,name,extras,derived,parts,doorOpt,optsOverride){var m=merge.apply(null,[body()].concat(parts));
 var sh={id:id,name:name,cat:"علوي",params:{infillDed:0.5,shelfInfillDed:0.5},options:optsOverride||mkOpts(doorOpt===null?null:(doorOpt||GLASSOPT)),extras:extras,derived:der(derived),al:m.al,cl:m.cl,gl:m.gl,acc:m.acc};SHAPES.push(sh)}
var DW2="(W-2*s+2.5)/2",DW1="W-2*s+3";
mk("upper_box","علبة علوية درفتين",shelfX(),{dh:"H-hD"},[G("","2","dh",DW2)]);
mk("upper_box_1","علبة علوية درفة واحدة",shelfX(),{dh:"H-hD"},[G("","1","dh",DW1)]);
(function(){var fo={label:"الضلفة",values:{"ضلفة كاملة":{splitF:0,glassF:0},"ضلفة مقسومة":{splitF:1,glassF:0},"درفة زجاج":{splitF:0,glassF:1}}};
 mk("upper_box_flip","علبة علوية درفة قلاب",shelfX(),{dh:"H-hD",dhT:"splitF*(dh*2/3)+(1-splitF)*dh",dhB:"splitF*(dh-dhT)",dw:DW1},
  [G(" (علوية)","1","dhT","dw",{flip:1}),G(" (سفلية)","splitF","dhB","dw",{hinge:"مفصلة شريط",handle:false})],fo)})();
mk("fix2","درفتين وثابت",shelfX().concat([{key:"F",label:"عرض الثابت",def:20}]),{Wz:"W-F",dh:"H-hD",dw:"(Wz-2*s+2.5)/2"},[G("","2","dh","dw"),fixedPart()]);
mk("fix1","درفة وثابت",shelfX().concat([{key:"F",label:"عرض الثابت",def:20}]),{Wz:"W-F",dh:"H-hD",dw:"Wz-2*s+3"},[G("","1","dh","dw"),fixedPart()]);
mk("flip2","درفتين قلاب (فوق وتحت)",shelfX(),{inner:"H-2*s",tot:"inner-sK",lo:"(tot-1)/2",up:"(tot+1)/2",hU:"up+2",hL:"lo+3",dw:DW1},
 [G(" (علوية)","1","hU","dw",{flip:1}),G(" (سفلية)","1","hL","dw",{flip:1}),divider()]);
mk("gap2","درفتين وفراغ",shelfX().concat([{key:"o",label:"ارتفاع الفراغ",def:25}]),{Hz:"H-o",dh:"Hz-hD",dw:DW2},[G("","2","dh","dw"),floorSep()]);
mk("gap1","درفة وفراغ",shelfX().concat([{key:"o",label:"ارتفاع الفراغ",def:25}]),{Hz:"H-o",dh:"Hz-hD",dw:DW1},[G("","1","dh","dw"),floorSep()]);
mk("micro","ميكرويف",shelfX("0").concat([{key:"m",label:"ارتفاع فتحة الميكرويف",def:38}]),{Hz:"H-m",dh:"Hz-hD",dw:DW1},[G("","1","dh","dw",{flip:1}),floorSep()]);
mk("openshelves","أرفف مفتوحة",[{key:"shelves",label:"عدد الأرفف",def:3}],{},[],null);
mk("flip_doors","قلاب ودرفتين",shelfX("0").concat([{key:"ob",label:"ارتفاع الفتحة السفلية",def:38}]),{tot:"(H-2*s)-sK",upo:"tot-ob",hT:"upo+2",hB:"ob+3",dwF:DW1,dw2:DW2},
 [G(" (قلاب)","1","hT","dwF",{flip:1}),G(" (درفتين)","2","hB","dw2"),divider()]);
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
 var strs={};var q=+u.qty||1,vars={H:+u.H,W:+u.W,D:+u.D,qty:q,doors:shape.doors||0};
 for(var k in shape.params)vars[k]=+shape.params[k];
 (shape.extras||[]).forEach(function(e){vars[e.key]=(u.extra&&u.extra[e.key]!==undefined&&u.extra[e.key]!==""&&u.extra[e.key]!==null)?+u.extra[e.key]:(typeof e.def==="string"?ev(e.def,vars):+e.def)});
 for(var o in shape.options||{}){var vals=shape.options[o].values,ch=(u.opt&&u.opt[o]&&vals[u.opt[o]]?u.opt[o]:Object.keys(vals)[0]),ov=vals[ch]||{};
  for(var kk in ov){if(typeof ov[kk]==="string")strs[kk]=ov[kk];else vars[kk]=+ov[kk]}
  if(u.over&&u.over[o]!==undefined&&u.over[o]!==""&&Object.keys(ov).length===1)vars[Object.keys(ov)[0]]=+u.over[o];}
 for(var d in shape.derived||{})vars[d]=r2(ev(shape.derived[d],vars));
 var al=[],cl=[],gl=[],acc={};
 (shape.al||[]).forEach(function(p){var n=ev(p.n,vars)*q;if(n>0)al.push({name:p.name,len:r2(ev(p.len,vars)),n:n,sec:(p.sec.charAt(0)==="@"?strs[p.sec.slice(1)]||p.sec:p.sec),ang:p.ang?ev(p.ang,vars):90})});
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
var BARW={"مفرد":1.8,"متقارب":1.8,"متباعد":1.8,"قطاع مفصلة عدلة":1.8,"قطاع مقبض بلت إن":1.8,"قطاع U":0.8,"قطاع رف":0.8,"علبة 2×8":2.5};
var PRICE={alKg:295,sheet:800,labourM:500,
 acc:{"عضم رف":1,"عضم دبل":2,"عضم دريسنج":2.5,"مفصلة عادية":18,"مفصلة شريط":18,"دراع قلاب":45,"كونكتر تجميع الهيكل":3,"كونكتر تجميع الهيكل (مكسيم)":6}};
function costOf(bySecLen,sheetCount,acc,widthM,S){
 var al=0,rows=[],unk=[];
 Object.keys(bySecLen).forEach(function(sec){var w=BARW[sec],len=bySecLen[sec];
  if(w===undefined){unk.push("وزن العود غير معروف: "+sec);rows.push({sec:sec,len:r2(len),kg:null,cost:null});return}
  var kg=len/S.barL*w,c=kg*PRICE.alKg;al+=c;rows.push({sec:sec,len:r2(len),kg:r2(kg),cost:r2(c)})});
 var cl=sheetCount*PRICE.sheet,ac=0,accRows=[];
 Object.keys(acc).forEach(function(k){var pr=PRICE.acc[k];if(pr===undefined){unk.push("سعر غير معروف: "+k);accRows.push({name:k,n:acc[k],cost:null});return}
  ac+=pr*acc[k];accRows.push({name:k,n:acc[k],cost:pr*acc[k]})});
 var lab=widthM*PRICE.labourM,tot=al+cl+ac+lab;
 return {alRows:rows,al:r2(al),cl:cl,acc:r2(ac),accRows:accRows,labour:r2(lab),total:r2(tot),perM:widthM?r2(tot/widthM):0,
  totalR:Math.round(tot/10)*10,perMR:widthM?Math.round(tot/widthM/10)*10:0,widthM:r2(widthM),unknown:unk}}
function calc(units,S,shapes){
 shapes=shapes||SHAPES;
 var al=[],cl=[],gl=[],acc={},widthCm=0;
 units.forEach(function(u){
  var sh=findShape(shapes,u.shape)||shapes[0];var c=cabinetPieces(u,sh);
  c.al.forEach(function(p){al.push(p)});c.cl.forEach(function(p){cl.push(p)});c.gl.forEach(function(p){gl.push(p)});
  for(var k in c.acc){var kk=(k==="كونكتر تجميع الهيكل"&&c.vars.mx)?k+" (مكسيم)":k;acc[kk]=(acc[kk]||0)+c.acc[k]}
  widthCm+=(+u.W)*(+u.qty||1);
 });
 // aluminum: merge identical lines for the cut list
 var alList={};
 al.forEach(function(p){var key=p.sec+"|"+p.name+"|"+p.len+"|"+p.ang;if(!alList[key])alList[key]={sec:p.sec,name:p.name,len:p.len,ang:p.ang,n:0};alList[key].n+=p.n});
 var bySec={};
 al.forEach(function(p){for(var i=0;i<p.n;i++){(bySec[p.sec]=bySec[p.sec]||[]).push({len:p.len,label:p.name,ang:p.ang})}});
 var barGroups=Object.keys(bySec).map(function(sec){return {sec:sec,bars:packBars(bySec[sec],S)}});
 var clList={};
 cl.forEach(function(p){var key=p.name+"|"+p.w+"|"+p.h;if(!clList[key])clList[key]={name:p.name,w:p.w,h:p.h,n:0};clList[key].n+=p.n});
 var flat=[];cl.forEach(function(p){for(var i=0;i<p.n;i++)flat.push({name:p.name,w:p.w,h:p.h})});
 var sheets=packSheets(flat,S);
 var glList={};gl.forEach(function(p){var key=p.name+"|"+p.w+"|"+p.h;if(!glList[key])glList[key]={name:p.name,w:p.w,h:p.h,n:0};glList[key].n+=p.n});
 var secLen={};al.forEach(function(p){secLen[p.sec]=(secLen[p.sec]||0)+p.len*p.n});
 var cost=costOf(secLen,sheets?sheets.length:0,acc,widthCm/100,S);
 return {cost:cost,glList:Object.keys(glList).map(function(k){return glList[k]}),alList:Object.keys(alList).map(function(k){return alList[k]}),clList:Object.keys(clList).map(function(k){return clList[k]}),acc:acc,barGroups:barGroups,sheets:sheets,
  barCount:barGroups.reduce(function(s,g){return s+g.bars.length},0),oversize:sheets===null};
}
function suggest(u,shape,key){var vars={H:+u.H,W:+u.W,D:+u.D};var e=(shape.extras||[]).filter(function(x){return x.key===key})[0];if(!e)return"";return typeof e.def==="string"?ev(e.def,vars):e.def}
var CATS=["علوي","سفلي","ركن","دواليب"];
var API={CATS:CATS,suggest:suggest,DEF:DEF,SHAPES:SHAPES,calc:calc,cabinetPieces:cabinetPieces,findShape:findShape};
if(typeof module!=="undefined")module.exports=API;else root.DWCalc=API;
})(this);
