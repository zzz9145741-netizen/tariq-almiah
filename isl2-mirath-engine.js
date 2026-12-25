// محرّك الميراث: وفق قواعد كتاب العلوم الإسلامية (2)، دروس 27–31 (الفروض، التعصيب، الحجب، التأصيل، التصحيح)
// لا يعالج العول والردّ (خارج مقرر الفصل الأول) بل ينبّه عليهما.
(function(root){
"use strict";
// الترتيب مهم: به تُعرض المسألة
var H={
 h:{t:"زوج",m:1,max:1},w:{t:"زوجة",p:"زوجات",d:"زوجتان",max:4},
 f:{t:"أب",m:1,max:1},mo:{t:"أم",max:1},gf:{t:"جد",m:1,max:1},gm:{t:"جدة",d:"جدتان",p:"جدات",max:3},
 s:{t:"ابن",m:1,d:"ابنان",p:"أبناء",max:9},da:{t:"بنت",d:"بنتان",p:"بنات",max:9},
 ss:{t:"ابن ابن",m:1,d:"ابنا ابن",p:"أبناء ابن",max:9},sd:{t:"بنت ابن",d:"بنتا ابن",p:"بنات ابن",max:9},
 sss:{t:"ابن ابن ابن",m:1,d:"ابنا ابن ابن",p:"أبناء ابن ابن",max:9},ssd:{t:"بنت ابن ابن",d:"بنتا ابن ابن",p:"بنات ابن ابن",max:9},
 fb:{t:"أخ شقيق",m:1,d:"أخوان شقيقان",p:"إخوة أشقاء",max:12},fs:{t:"أخت شقيقة",d:"أختان شقيقتان",p:"أخوات شقيقات",max:12},
 pb:{t:"أخ لأب",m:1,d:"أخوان لأب",p:"إخوة لأب",max:12},ps:{t:"أخت لأب",d:"أختان لأب",p:"أخوات لأب",max:12},
 mb:{t:"أخ لأم",m:1,d:"أخوان لأم",p:"إخوة لأم",max:9},ms:{t:"أخت لأم",d:"أختان لأم",p:"أخوات لأم",max:9},
 fn:{t:"ابن أخ شقيق",m:1,d:"ابنا أخ شقيق",p:"أبناء أخ شقيق",max:9},pn:{t:"ابن أخ لأب",m:1,d:"ابنا أخ لأب",p:"أبناء أخ لأب",max:9},
 fu:{t:"عم شقيق",m:1,d:"عمان شقيقان",p:"أعمام أشقاء",max:12},pu:{t:"عم لأب",m:1,d:"عمان لأب",p:"أعمام لأب",max:12},
 fc:{t:"ابن عم شقيق",m:1,d:"ابنا عم شقيق",p:"أبناء عم شقيق",max:9},pc:{t:"ابن عم لأب",m:1,d:"ابنا عم لأب",p:"أبناء عم لأب",max:9}
};
var ORD=Object.keys(H);
var AR=["","","","ثلاث","أربع","خمس","ست","سبع","ثماني","تسع","عشر","11","12"];
function name(k,n){var x=H[k];if(n<=1)return x.t;if(n===2)return x.d||("2 "+x.t);return n+" "+(x.p||x.t)}
function gcd(a,b){while(b){var t=a%b;a=b;b=t}return a}
function lcm(a,b){return a/gcd(a,b)*b}
function F(n,d){var g=gcd(Math.abs(n),d)||1;return {n:n/g,d:d/g}}
function add(a,b){return F(a.n*b.d+b.n*a.d,a.d*b.d)}
var FN={"1/2":"النصف","1/4":"الربع","1/8":"الثمن","2/3":"الثلثان","1/3":"الثلث","1/6":"السدس"};
function fs(f){return f.n+"/"+f.d}
function fname(f){return FN[fs(f)]||fs(f)}
// العلاقة بين عددين
function rel(a,b){if(a===b)return "تماثل";if(a%b===0||b%a===0)return "تداخل";return gcd(a,b)>1?"توافق":"تباين"}

function solve(inp){
 var c={};ORD.forEach(function(k){c[k]=Math.max(0,+inp[k]||0)});
 var R={},has=function(k){return c[k]>0};
 ORD.forEach(function(k){if(has(k))R[k]={k:k,n:c[k],name:name(k,c[k]),blocked:null,fard:null,asab:null,why:"",sh:null}});
 function block(k,by,why){if(R[k]&&!R[k].blocked){R[k].blocked=by;R[k].why=why}}
 var maleFar=has("s")||has("ss")||has("sss"),femFar=has("da")||has("sd")||has("ssd"),far=maleFar||femFar;
 var farMaleName=has("s")?"الابن":has("ss")?"ابن الابن":"ابن ابن الابن";
 var sibs=c.fb+c.fs+c.pb+c.ps+c.mb+c.ms;
 /* ===== الحجب (حرمان) ===== */
 if(has("f"))block("gf","f","الأصل الأقرب يحجب الأبعد: الأب يحجب الجد");
 if(has("mo"))block("gm","mo","الأصل الأقرب يحجب الأبعد: الأم تحجب الجدة من أي جهة");
 if(has("s"))["ss","sd","sss","ssd"].forEach(function(k){block(k,"s","الفرع الأعلى يحجب الأدنى: الابن أقرب إلى الميت")});
 if(has("ss"))["sss","ssd"].forEach(function(k){block(k,"ss","الفرع الأعلى يحجب الأدنى: ابن الابن أقرب")});
 // بنت الابن مع بنتين فأكثر ولا معصب
 var lowMale=function(levels){return levels.some(function(k){return has(k)&&!R[k].blocked})};
 if(c.da>=2&&!lowMale(["ss","sss"]))block("sd","da","استكملت البنات الثلثين، ولا يوجد ابن ابن يعصب بنت الابن");
 var two=c.da>=2||(c.da>=1&&c.sd>=1)||c.sd>=2;
 if(has("ssd")&&!lowMale(["sss"])&&two)block("ssd",has("da")?"da":"sd","استكملت الفروع الأعلى الثلثين، ولا معصب لها");
 // الحواشي
 var sibAll=["fb","fs","pb","ps","mb","ms","fn","pn","fu","pu","fc","pc"];
 if(maleFar)sibAll.forEach(function(k){var by=has("s")?"s":has("ss")?"ss":"sss";block(k,by,farMaleName+" يحجب الحواشي كلهم (ذكر الفروع يحجب جميع الحواشي)")});
 if(has("f"))sibAll.forEach(function(k){block(k,"f","ذكر الأصول (الأب) يحجب كل الحواشي")});
 if(has("gf")&&!R.gf.blocked)sibAll.forEach(function(k){block(k,"gf","ذكر الأصول (الجد) يحجب كل الحواشي")});
 if(femFar)["mb","ms"].forEach(function(k){block(k,has("da")?"da":has("sd")?"sd":"ssd","أنثى الفروع تحجب أولاد الأم فقط من الحواشي")});
 // الشقيقة عصبة مع الغير؟
 var fsWith=has("fs")&&!R.fs.blocked&&!has("fb")&&femFar;
 if(has("fb")&&!R.fb.blocked)["pb","ps","fn","pn","fu","pu","fc","pc"].forEach(function(k){block(k,"fb",k==="pb"||k==="ps"?"الأخ الشقيق أقوى قرابة من الإخوة لأب":"الأخ الشقيق أقرب جهة أو درجة")});
 if(fsWith)["pb","ps","fn","pn","fu","pu","fc","pc"].forEach(function(k){block(k,"fs","الأخت الشقيقة صارت عصبة مع الغير فنزلت منزلة الأخ الشقيق")});
 if(c.fs>=2&&!fsWith&&!has("pb")&&!has("fb"))block("ps","fs","استكملت الشقيقتان الثلثين، ولا أخ لأب يعصب الأخت لأب");
 var psWith=has("ps")&&!R.ps.blocked&&!has("pb")&&femFar;
 if(has("pb")&&!R.pb.blocked)["fn","pn","fu","pu","fc","pc"].forEach(function(k){block(k,"pb","الأخ لأب أقرب جهة أو درجة")});
 if(psWith)["fn","pn","fu","pu","fc","pc"].forEach(function(k){block(k,"ps","الأخت لأب صارت عصبة مع الغير فنزلت منزلة الأخ لأب")});
 [["fn","ابن الأخ الشقيق"],["pn","ابن الأخ لأب"],["fu","العم الشقيق"],["pu","العم لأب"],["fc","ابن العم الشقيق"]].forEach(function(x){if(has(x[0])&&!R[x[0]].blocked){var i=ORD.indexOf(x[0]);ORD.slice(i+1).forEach(function(k){if(["pn","fu","pu","fc","pc"].indexOf(k)>=0)block(k,x[0],x[1]+" مقدم عليه في ترتيب العصبة بالنفس")})}});
 function live(k){return R[k]&&!R[k].blocked}
 function setF(k,n,d,why){R[k].fard=F(n,d);R[k].why=why}
 /* ===== الفروض والتعصيب ===== */
 if(live("h"))far?setF("h",1,4,"لوجود الفرع الوارث"):setF("h",1,2,"لعدم وجود الفرع الوارث");
 if(live("w"))far?setF("w",1,8,"لوجود الفرع الوارث"):setF("w",1,4,"لعدم وجود الفرع الوارث");
 var umar=has("f")&&has("mo")&&!far&&sibs<2&&(has("h")||has("w"));
 if(live("mo")){
  if(far)setF("mo",1,6,"لوجود الفرع الوارث");
  else if(sibs>=2)setF("mo",1,6,"لتعدد الإخوة"+(sibAll.slice(0,6).some(function(k){return R[k]&&R[k].blocked})?" (ولو كانوا محجوبين)":""));
  else if(umar){setF("mo",1,3,"ثلث الباقي بعد فرض "+(has("h")?"الزوج":"الزوجة")+"؛ لوجود الأب مع أحد الزوجين، ولا فرع ولا جمع من الإخوة");R.mo.rem=1}
  else setF("mo",1,3,"لعدم وجود الفرع الوارث، وعدم تعدد الإخوة");
 }
 if(live("gm"))setF("gm",1,6,"لعدم وجود الأم"+(c.gm>1?"؛ ويشتركن فيه":""));
 ["f","gf"].forEach(function(k){if(!live(k))return;var nm=k==="f"?"الأب":"الجد";
  if(maleFar)setF(k,1,6,"لوجود الفرع الوارث الذكر"+(k==="gf"?" وعدم الأب":""));
  else if(femFar){setF(k,1,6,"السدس فرضًا والباقي تعصيبًا؛ لوجود الفرع الوارث الأنثى فقط");R[k].asab="self"}
  else{R[k].asab="self";R[k].why="يأخذ الباقي تعصيبًا؛ لعدم وجود الفرع الوارث"+(k==="gf"?" وعدم الأب":"")}});
 // الفروع
 if(live("da")){if(has("s")){R.da.asab="other";R.da.why="يعصبها الابن: للذكر مثل حظ الأنثيين"}
  else if(c.da===1)setF("da",1,2,"لانفرادها وعدم المعصب");else setF("da",2,3,"للتعدد وعدم المعصب")}
 if(live("s")){R.s.asab="self";R.s.why="أقرب العصبة بالنفس (جهة البنوة)"}
 if(live("sd")){
  if(live("ss")){R.sd.asab="other";R.sd.why="يعصبها ابن الابن الذي في درجتها"}
  else if(c.da>=2&&live("sss")){R.sd.asab="other";R.sd.why="احتاجت إلى ابن ابن الابن الأنزل منها فعصبها"}
  else if(c.da===1)setF("sd",1,6,"مع البنت المنفردة تكملةً للثلثين");
  else if(c.da===0)c.sd===1?setF("sd",1,2,"لانفرادها وعدم المعصب وعدم البنت"):setF("sd",2,3,"للتعدد وعدم المعصب وعدم البنت");
 }
 if(live("ss")){R.ss.asab="self";R.ss.why="عصبة بالنفس (جهة البنوة)، ولا ابن فوقه"}
 if(live("ssd")){
  if(live("sss")){R.ssd.asab="other";R.ssd.why="يعصبها ابن ابن الابن الذي في درجتها"}
  else if(!has("da")&&!has("sd"))c.ssd===1?setF("ssd",1,2,"لانفرادها وعدم المعصب وعدم من هو أعلى منها"):setF("ssd",2,3,"للتعدد وعدم المعصب");
  else setF("ssd",1,6,"مع الأنثى الواحدة الأعلى منها تكملةً للثلثين");
 }
 if(live("sss")){R.sss.asab="self";R.sss.why="عصبة بالنفس (جهة البنوة)"}
 // أولاد الأم
 var mt=(live("mb")?c.mb:0)+(live("ms")?c.ms:0);
 ["mb","ms"].forEach(function(k){if(live(k)){if(mt>1){setF(k,1,3,"للتعدد وعدم وجود الفرع والأصل الذكر؛ يشتركون في الثلث بالسوية");R[k].grp="mat"}else setF(k,1,6,"للانفراد وعدم وجود الفرع الوارث والأصل الذكر")}});
 // الأشقاء
 if(live("fs")){if(live("fb")){R.fs.asab="other";R.fs.why="يعصبها الأخ الشقيق"}
  else if(femFar){R.fs.asab="with";R.fs.why="عصبة مع الغير؛ لوجود الفرع الوارث الأنثى وعدم الأخ الشقيق"}
  else if(c.fs===1)setF("fs",1,2,"لانفرادها وعدم وجود الأصل الذكر والفرع الوارث والمعصب");else setF("fs",2,3,"للتعدد وعدم وجود الأصل الذكر والفرع الوارث والمعصب")}
 if(live("fb")){R.fb.asab="self";R.fb.why="عصبة بالنفس (جهة الأخوة)؛ لعدم الفرع الذكر والأصل الذكر"}
 if(live("ps")){if(live("pb")){R.ps.asab="other";R.ps.why="يعصبها الأخ لأب"}
  else if(femFar){R.ps.asab="with";R.ps.why="عصبة مع الغير؛ لوجود الفرع الوارث الأنثى وعدم الشقيقة والأخ لأب"}
  else if(c.fs===1&&live("fs"))setF("ps",1,6,"مع الشقيقة المنفردة تكملةً للثلثين");
  else if(c.ps===1)setF("ps",1,2,"لانفرادها وعدم الشقيقة والأصل الذكر والفرع والمعصب");else setF("ps",2,3,"للتعدد وعدم الشقيقة والأصل الذكر والفرع والمعصب")}
 if(live("pb")){R.pb.asab="self";R.pb.why="عصبة بالنفس (جهة الأخوة)"}
 ["fn","pn","fu","pu","fc","pc"].forEach(function(k){if(live(k)){R[k].asab="self";R[k].why="عصبة بالنفس ("+(k==="fn"||k==="pn"?"جهة الأخوة":"جهة العمومة")+")؛ لعدم من هو أولى منه"}});
 /* ===== نوع العصبة ===== */
 var types=[];ORD.forEach(function(k){var r=R[k];if(r&&!r.blocked&&r.asab&&types.indexOf(r.asab)<0)types.push(r.asab)});
 var at=types.indexOf("other")>=0?"other":types.indexOf("with")>=0?"with":types.indexOf("self")>=0?"self":null;
 var AT={self:"عصبة بالنفس",other:"عصبة بالغير",with:"عصبة مع الغير"};
 /* ===== التأصيل ===== */
 var liveK=ORD.filter(function(k){return live(k)}),fk=[],seenMat=false;
 liveK.forEach(function(k){if(R[k].fard){if(R[k].grp){if(seenMat)return;seenMat=true}fk.push(k)}});
 var sum=F(0,1),dens=[],base,asK=liveK.filter(function(k){return R[k].asab}),remMo=R.mo&&R.mo.rem;
 fk.forEach(function(k){if(k==="mo"&&remMo)return;sum=add(sum,R[k].fard);dens.push(R[k].fard.d)});
 var headsOf=function(ks){return ks.reduce(function(a,k){return a+c[k]*(H[k].m&&ks.some(function(j){return !H[j].m})?2:1)},0)};
 var out={R:R,live:liveK,types:types,atype:at?AT[at]:null,AT:AT,dens:dens,rels:[],flag:null,umar:umar,far:far};
 if(remMo){base=has("h")?6:4;out.baseWhy="الباقي بعد فرض "+(has("h")?"الزوج":"الزوجة")+" يُقسم أثلاثًا: ثلثه للأم وثلثاه للأب، فأقل عدد صحيح هو "+base}
 else if(!fk.length){base=headsOf(asK);out.baseWhy="لا يوجد صاحب فرض، فأصل المسألة عدد رؤوس العصبة"+(asK.some(function(k){return !H[k].m})?" (الذكر برأسين)":"")}
 else{var u=[];dens.forEach(function(d){if(u.indexOf(d)<0)u.push(d)});u.sort(function(a,b){return a-b});base=u[0];
  if(dens.length===1)out.baseWhy="صاحب فرض واحد، فأصل المسألة مقام فرضه";
  else if(u.length===1){out.rels.push([u[0],u[0],"تماثل",u[0]]);out.baseWhy="المقامات متماثلة، فيُكتفى بأحدها"}
  else{var cur=u[u.length-1];for(var i=u.length-2;i>=0;i--){var r=rel(cur,u[i]),nx=lcm(cur,u[i]);out.rels.push([u[i],cur,r,nx]);cur=nx}base=cur;
   out.baseWhy=out.rels.map(function(x){return "بين "+x[0]+" و"+x[1]+" "+x[2]+" ← "+x[3]}).join("، ثم ")}}
 out.base=base;
 if(sum.n>sum.d){out.flag="awl";return out}
 var used=0;
 if(remMo){var wh=has("h")?"h":"w";R[wh].sh=base*R[wh].fard.n/R[wh].fard.d;var rm=base-R[wh].sh;R.mo.sh=rm/3;R.f.sh=rm-R.mo.sh;used=base}
 else{fk.forEach(function(k){var v=base*R[k].fard.n/R[k].fard.d;R[k].sh=v;used+=v})}
 var rest=base-used;
 if(!remMo){
  if(rest>0&&!asK.length)out.flag="radd";
  if(asK.length){ // الأب/الجد بفرض وتعصيب
   var dual=asK.filter(function(k){return R[k].fard});
   if(dual.length){R[dual[0]].sh+=rest;R[dual[0]].fardSh=R[dual[0]].sh-rest}
   else asK.forEach(function(k){R[k].sh=null})
  }}
 out.rest=rest;
 if(out.flag)return out;
 /* ===== التصحيح ===== */
 var groups=[];
 fk.forEach(function(k){var ks=R[k].grp?liveK.filter(function(j){return R[j].grp}):[k];var h=ks.reduce(function(a,j){return a+c[j]},0);groups.push({ks:ks,heads:h,sh:R[k].sh,asab:false})});
 var pure=asK.filter(function(k){return !R[k].fard});
 if(pure.length&&!remMo)groups.push({ks:pure,heads:headsOf(pure),sh:rest,asab:true});
 if(remMo)groups.push({ks:["f"],heads:1,sh:R.f.sh,asab:true});
 var mult=1,broken=[];
 groups.forEach(function(g){if(g.sh>0&&g.sh%g.heads!==0){g.broken=true;g.rel=gcd(g.sh,g.heads)>1?"توافق":"تباين";g.need=g.heads/gcd(g.sh,g.heads);broken.push(g)}});
 if(broken.length){mult=broken[0].need;out.headRel=[];for(var j=1;j<broken.length;j++){out.headRel.push([mult,broken[j].need,rel(mult,broken[j].need),lcm(mult,broken[j].need)]);mult=lcm(mult,broken[j].need)}}
 out.groups=groups;out.broken=broken;out.mult=mult;out.final=base*mult;
 groups.forEach(function(g){g.fsh=g.sh*mult;g.each={};var mixed=g.asab&&g.ks.some(function(k){return H[k].m})&&g.ks.some(function(k){return !H[k].m});
  g.ks.forEach(function(k){var one=g.fsh/g.heads*(mixed&&H[k].m?2:1);g.each[k]=one;R[k].one=one;R[k].fsh=one*c[k];if(R[k].sh==null||R[k].grp||g.ks.length>1)R[k].sh=g.ks.length>1?null:g.sh})});
 return out}
var API={H:H,ORD:ORD,name:name,solve:solve,fname:fname,fs:fs,rel:rel,gcd:gcd,lcm:lcm,F:F};
if(typeof module!=="undefined"&&module.exports)module.exports=API;else root.MIR=API;
})(this);
