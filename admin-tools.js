/* لوحة المدير: محرر الكلمات والأسئلة، والإضافات، والإعدادات، والطلاب، والنسخ الاحتياطي، والدليل.
   كل الحفظ يمر على TM_ED.save، فيُسجَّل للتراجع. */
(function(){"use strict";
var S=window.TM_SITE,E=window.TM_ED,D=document;
function $(i){return D.getElementById(i)}
function el(t,a,k){var e=D.createElement(t);a=a||{};Object.keys(a).forEach(function(n){if(n==="text")e.textContent=a[n];else if(n==="cls")e.className=a[n];else if(n==="on")Object.keys(a.on).forEach(function(v){e.addEventListener(v,a.on[v])});else if(n in e&&n!=="list")e[n]=a[n];else e.setAttribute(n,a[n])});(k||[]).forEach(function(c){if(c!=null)e.appendChild(typeof c==="string"?D.createTextNode(c):c)});return e}
function obj(x){return x&&typeof x==="object"&&!Array.isArray(x)?x:{}}
function arr(x){return Array.isArray(x)?x:[]}
function nid(){return Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36)}
function field(label,input,hint){return el("label",{cls:"af"},[el("span",{text:label}),input,hint?el("small",{text:hint}):null])}
function btn(t,fn,ghost){return el("button",{type:"button",cls:"btn"+(ghost?" ghost":""),text:t,on:{click:fn}})}
function row(k){return el("div",{cls:"row"},k)}
function ta(v,rows){return el("textarea",{value:v==null?"":String(v),rows:rows||2,maxLength:6000})}
function inp(v,ph){return el("input",{type:"text",value:v==null?"":String(v),placeholder:ph||"",maxLength:300})}
function sel(list,v){var s=el("select");list.forEach(function(o){var x=el("option",{value:String(o[0]),text:o[1]});s.appendChild(x)});if(v!=null)s.value=String(v);return s}
function clear(e){while(e.firstChild)e.removeChild(e.firstChild);return e}
function when(t){try{return new Date(t).toLocaleString("ar-OM",{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"})}catch(e){return ""}}
// حفظ مع زر معطّل ورسالة واضحة
function run(b,msg,job,ok){b.disabled=true;msg.className="st mid";msg.textContent="لحظة، أحفظ…";return job().then(function(r){if(r===null){msg.className="st mid";msg.textContent="ما فيه شيء تغيّر.";b.disabled=false;return r}msg.className="st ok";msg.textContent=ok||"انحفظ ✅ وبيظهر لكل الطلاب.";b.disabled=false;return r},function(e){msg.className="st bad";msg.textContent=typeof e==="string"?e:E.err(e);b.disabled=false;return Promise.reject(e)}).catch(function(){return undefined})}
function msgEl(){return el("p",{cls:"st",role:"status"})}
var MAT=[["ar1","اللغة العربية (1)"],["ar2","اللغة العربية (2)"],["isl1","العلوم الإسلامية (1)"],["isl2","العلوم الإسلامية (2)"],["it","تقنية المعلومات"],["wat","هذا وطني"]];
function subName(s){var m=MAT.concat(arr(S.cfg.subs).map(function(x){return [x.id,x.t]})).filter(function(x){return x[0]===s})[0];return m?m[1]:"—"}

/* ---------- التبويبات ---------- */
function tab(k){if(!D.querySelector('[data-pane="'+k+'"]'))k="home";D.querySelectorAll("[data-pane]").forEach(function(p){p.hidden=p.getAttribute("data-pane")!==k});D.querySelectorAll("#tabs button").forEach(function(b){b.setAttribute("aria-selected",b.dataset.tab===k)});if(DRAW[k]&&!done[k]){done[k]=1;DRAW[k]()}}
var done={},DRAW={edit:function(){drawWords();drawQ()},add:function(){drawSubs();drawPages()},set:drawSet,stu:loadStu,back:drawBack};
D.querySelectorAll("#tabs button").forEach(function(b){b.onclick=function(){tab(b.dataset.tab);history.replaceState(null,"","#"+b.dataset.tab)}});

/* ---------- تعديل الكلمات ---------- */
var PAGES=TM.TOOLS.map(function(t){return [t.f,t.t]});
function pageT(f){return f==="*"?"كل الصفحات":(PAGES.filter(function(p){return p[0]===f})[0]||[0,f])[1]}
function drawWords(){var h=clear($("words"));
 var ps=sel(PAGES,"index.html");
 h.appendChild(el("p",{cls:"srcnote",text:"اختر الصفحة وافتحها، ثم اضغط أي نص فيها وغيّره واحفظ. ما تحتاج أي برنامج."}));
 h.appendChild(row([ps,btn("افتح الصفحة وعدّلها ✏️",function(){try{sessionStorage.setItem("tm.editing","1")}catch(e){}location.href=ps.value})]));
 var a=inp("","النص الحالي بالضبط"),b=inp("","النص الجديد"),p2=sel([["*","كل الصفحات"]].concat(PAGES)),m=msgEl(),go=btn("استبدل",function(){var f=S.norm(a.value);if(!f||!S.norm(b.value)){m.className="st bad";m.textContent="اكتب النص الحالي والنص الجديد.";return}run(go,m,function(){return E.save("تعديل نص: "+f.slice(0,60),function(d){E.setText(d,p2.value,f,b.value)})}).then(function(r){if(r){a.value=b.value="";list()}})});
 h.appendChild(el("details",{cls:"ad"},[el("summary",{text:"أو اكتب التعديل من هنا مباشرة"}),el("div",{cls:"block"},[field("النص الحالي",a,"لازم يكون نفس العنوان أو الجملة كاملة كما تظهر في الصفحة."),field("النص الجديد",b),field("وين يتغير؟",p2),row([go]),m])]));
 var lh=el("div",{cls:"block"});h.appendChild(el("h3",{text:"الكلمات اللي غيّرتها"}));h.appendChild(lh);
 function list(){clear(lh);var t=obj(S.edits.t),ks=Object.keys(t).sort(function(x,y){return (t[y].at||0)-(t[x].at||0)});if(!ks.length){lh.appendChild(el("p",{cls:"srcnote",text:"ما غيّرت شيء للحين."}));return}
  ks.forEach(function(k){var x=t[k],mm=msgEl(),bb=btn("رجّع الأصل",function(){run(bb,mm,function(){return E.save("رجوع للأصل: "+x.f.slice(0,60),function(d){delete obj(d.edits.t)[k]})}).then(function(r){if(r)list()})},true);
   lh.appendChild(el("div",{cls:"rep"},[el("div",{cls:"meta"},[el("span",{text:pageT(x.p)}),el("span",{text:when(x.at)})]),el("p",{},[el("s",{text:x.f})," ← ",el("b",{text:x.t||"(محذوف)"})]),row([bb,mm])]))})}
 list();drawWords.list=list}

/* ---------- الأسئلة ---------- */
var loaded={};
function loadBank(b){var B=S.BANKS[b];if(loaded[b])return loaded[b];var v="?v="+Math.floor(Date.now()/6e5);
 return loaded[b]=(B.lf&&!window[B.lv]?TM.loadScript(B.lf+v):Promise.resolve()).then(function(){return TM.loadScript(B.f+v)}).then(function(){var rows=S.listQ(b);rows.forEach(function(r){r.o=JSON.parse(JSON.stringify(r.q))});return rows}).catch(function(){delete loaded[b];throw "ما قدرنا نحمّل الأسئلة. تأكد من الإنترنت."})}
function lessons(b){return arr(window[S.BANKS[b].lv]).map(function(l){return [l.n!=null?l.n:l.id,(l.n!=null?l.n+". ":"")+l.t]})}
function lesOf(b,q){return b==="cards"?q.d:q.l}
function edOf(b,k){return obj(obj(S.edits.q)[b])[k]}
var TY={mc:"اختيار من متعدد",tf:"صح وخطأ",es:"مقالي",tb:"جدول",f:"أكمل"};
function drawQ(){var h=clear($("qs")),bs=sel(Object.keys(S.BANKS).map(function(k){return [k,S.BANKS[k].t]})),ls=el("select"),q=inp("","ابحث بكلمة من السؤال أو الجواب"),st=sel([["","كل الأسئلة"],["e","المعدّلة"],["x","المخفية"],["a","المضافة"]]),out=el("div",{cls:"block"}),cnt=el("p",{cls:"srcnote"}),shown=20;
 q.type="search";
 h.appendChild(el("div",{cls:"evg"},[field("البنك",bs),field("الدرس",ls),field("الحالة",st),field("بحث",q)]));
 h.appendChild(row([btn("أضف سؤالًا جديدًا ➕",function(){loadBank(bs.value).then(function(){openAdd(bs.value,ls.value)}).catch(oops)}),btn("شوف الصفحة",function(){window.open(S.BANKS[bs.value].page,"_blank")},true)]));
 h.appendChild(cnt);h.appendChild(out);
 function oops(e){cnt.textContent=typeof e==="string"?e:"صار خطأ. حدّث الصفحة."}
 function fillL(){clear(ls);ls.appendChild(el("option",{value:"",text:"كل الدروس"}));lessons(bs.value).forEach(function(l){ls.appendChild(el("option",{value:String(l[0]),text:l[1]}))})}
 function rowsOf(b,rows){var add=obj(obj(S.edits.a)[b]);return Object.keys(add).sort().reverse().map(function(id){return {k:"add-"+id,add:id,o:add[id]}}).concat(rows)}
 function load(){cnt.textContent="أحمّل الأسئلة…";clear(out);var b=bs.value;return loadBank(b).then(function(){if(b===bs.value){fillL();shown=20;draw()}}).catch(oops)}
 function draw(){var b=bs.value;return loadBank(b).then(function(rows){var w=S.norm(q.value),L=ls.value;var f=rowsOf(b,rows).filter(function(r){var e=!r.add&&edOf(b,r.k),c=Object.assign({},r.o,e?obj(e.s):{});if(L&&String(lesOf(b,c))!==L)return false;if(st.value==="e"&&!(e&&!e.x)||st.value==="x"&&!(e&&e.x)||st.value==="a"&&!r.add)return false;return !w||[c.q,c.a,c.why].concat(c.o||[]).join(" ").indexOf(w)>=0});
  cnt.textContent="عدد الأسئلة: "+f.length;clear(out);f.slice(0,shown).forEach(function(r){out.appendChild(qRow(b,r,draw))});if(f.length>shown)out.appendChild(row([btn("اعرض المزيد",function(){shown+=30;draw()},true)]))}).catch(oops)}
 bs.onchange=load;ls.onchange=st.onchange=function(){shown=20;draw()};var tm;q.oninput=function(){clearTimeout(tm);tm=setTimeout(function(){shown=20;draw()},250)};
 drawQ.draw=draw;drawQ.show=function(b,k){bs.value=b;return load().then(function(){return loadBank(b)}).then(function(rows){var r=rowsOf(b,rows).filter(function(x){return x.k===k})[0];if(!r)return oops("ما لقيت هذا السؤال. ابحث عنه بكلمة منه.");openQ(b,r)})};
 return load()}
function qRow(b,r,redraw){var e=!r.add&&edOf(b,r.k),c=Object.assign({},r.o,e?obj(e.s):{}),m=msgEl(),tags=[TY[c.t]||(c.o?TY.mc:"سؤال وجواب"),(lessons(b).filter(function(l){return String(l[0])===String(lesOf(b,c))})[0]||["",""])[1]];
 if(r.add)tags.push("مضاف ➕");if(e)tags.push(e.x?"مخفي 🙈":"معدّل ✏️");
 var hb=btn(r.add?"احذف":e&&e.x?"أظهره":"أخفه",function(){if(r.add&&!hb.dataset.s){hb.dataset.s=1;hb.textContent="متأكد؟ اضغط مرة ثانية";return}
  run(hb,m,function(){return r.add?E.save("حذف سؤال مضاف: "+c.q.slice(0,50),function(d){delete d.edits.a[b][r.add]}):E.save((e&&e.x?"إظهار سؤال: ":"إخفاء سؤال: ")+c.q.slice(0,50),function(d){var Q=need(d.edits,"q",b);if(e&&e.x){delete Q[r.k].x;if(!Object.keys(obj(Q[r.k].s)).length)delete Q[r.k]}else{Q[r.k]=Q[r.k]||{f:r.o.q,s:{}};Q[r.k].x=1}})}).then(function(x){if(x)redraw()})},true);
 return el("div",{cls:"rep"},[el("div",{cls:"meta"},tags.filter(Boolean).map(function(t){return el("span",{text:t})})),el("p",{cls:"qtx",text:c.q}),row([btn("عدّل",function(){openQ(b,r)}),hb,m])])}
function need(o,a,b){o[a]=obj(o[a]);o[a][b]=obj(o[a][b]);return o[a][b]}
// نافذة موحّدة
function modal(title){var d=el("dialog",{cls:"adlg"}),w=el("div",{cls:"block"});d.appendChild(w);w.appendChild(el("h2",{text:title}));D.body.appendChild(d);d.addEventListener("close",function(){d.remove()});d.showModal();return {w:w,close:function(){d.close()}}}
function openQ(b,r){var e=!r.add&&edOf(b,r.k),o=r.o,c=Object.assign({},JSON.parse(JSON.stringify(o)),e?obj(e.s):{}),M=modal(r.add?"تعديل سؤال مضاف":"تعديل سؤال"),w=M.w,F={},m=msgEl();
 F.q=ta(c.q,3);w.appendChild(field("نص السؤال",F.q));var cur=c.c,name="c"+nid();
 if(c.o){F.o=c.o.map(function(x){return ta(x,1)});w.appendChild(el("div",{cls:"af"},[el("span",{text:"الخيارات، وعلّم على الصحيح"})].concat(F.o.map(function(t,i){return el("div",{cls:"opl"},[el("input",{type:"radio",name:name,checked:i===c.c,"aria-label":"الخيار الصحيح "+(i+1),on:{change:function(){cur=i}}}),t])}))))}
 else if(c.t==="tf"){w.appendChild(el("div",{cls:"af"},[el("span",{text:"الإجابة الصحيحة"})].concat(["صح","خطأ"].map(function(x,i){return el("label",{cls:"opl"},[el("input",{type:"radio",name:name,checked:i===c.c,on:{change:function(){cur=i}}}),x])}))))}
 if(c.t==="tb"&&c.r){F.h=c.h.map(function(x){return inp(x)});F.r=c.r.map(function(x){return x.map(function(y){return ta(y,1)})});w.appendChild(el("div",{cls:"af"},[el("span",{text:"الجدول"}),el("div",{cls:"evg"},F.h)].concat(F.r.map(function(x){return el("div",{cls:"evg"},x)}))))}
 var hasA=o.a!=null||c.a!=null,hasW=o.why!=null||c.why!=null||(b==="it"||b==="wat")&&c.o;
 if(hasA){F.a=ta(c.a,3);w.appendChild(field(c.o||c.t==="tf"?"نص الإجابة أو التوضيح":"الإجابة",F.a))}
 if(hasW){F.why=ta(c.why,3);w.appendChild(field("سبب الإجابة",F.why))}
 if(o.n!=null){F.n=ta(c.n,2);w.appendChild(field("تنبيه يظهر مع الإجابة",F.n))}
 var ls=sel(lessons(b),lesOf(b,c));w.appendChild(field("الدرس",ls));
 var save=btn("احفظ",function(){var n={},bad="";["q","a","why","n"].forEach(function(k){if(F[k])n[k]=F[k].value.trim()});if(!n.q)bad="نص السؤال فاضي.";
  if(F.o){n.o=F.o.map(function(t){return t.value.trim()});if(n.o.some(function(x){return !x}))bad="فيه خيار فاضي."}if(cur!=null)n.c=cur;if(F.h){n.h=F.h.map(function(x){return x.value.trim()});n.r=F.r.map(function(x){return x.map(function(y){return y.value.trim()})})}
  var L=lessons(b).filter(function(l){return String(l[0])===ls.value})[0];if(L)n[b==="cards"?"d":"l"]=L[0];
  // تغيّر الخيار الصحيح ولم يُعدَّل نص الإجابة: يتبعه نص الإجابة
  if(F.a&&n.a===String(c.a==null?"":c.a).trim()&&(F.o||c.t==="tf")){var tf=["صح","خطأ"],ow=F.o?c.o[c.c]:tf[c.c],nw=F.o?n.o[n.c]:tf[n.c];if(ow&&nw&&ow!==nw){if(F.o&&n.a.indexOf(ow)>=0||!F.o&&n.a.indexOf(ow)===0)n.a=n.a.replace(ow,function(){return nw});else if(!F.a.dataset.w){F.a.dataset.w=1;bad="غيّرت الإجابة الصحيحة. عدّل نص الإجابة عشان يطابقها، أو اضغط احفظ مرة ثانية."}}}
  if(bad){m.className="st bad";m.textContent=bad;return}
  run(save,m,function(){return r.add?E.save("تعديل سؤال مضاف: "+n.q.slice(0,50),function(d){Object.assign(need(d.edits,"a",b)[r.add],n)}):E.save("تعديل سؤال: "+n.q.slice(0,50),function(d){var Q=need(d.edits,"q",b),s={};Object.keys(n).forEach(function(k){var ov=o[k];if(typeof ov==="string")ov=ov.trim();if(JSON.stringify(ov)!==JSON.stringify(n[k])&&!(ov==null&&n[k]===""))s[k]=n[k]});var x=Q[r.k]&&Q[r.k].x;if(Object.keys(s).length||x){Q[r.k]={f:o.q,s:s};if(x)Q[r.k].x=1}else delete Q[r.k]})}).then(function(x){if(x){M.close();TM.toast("انحفظ السؤال ✅","good");if(drawQ.draw)drawQ.draw()}})});
 var acts=[save];if(e&&Object.keys(obj(e.s)).length){var bk=btn("رجّع السؤال الأصلي",function(){run(bk,m,function(){return E.save("رجوع سؤال للأصل: "+o.q.slice(0,50),function(d){var Q=need(d.edits,"q",b);if(Q[r.k]&&Q[r.k].x)Q[r.k].s={};else delete Q[r.k]})}).then(function(x){if(x){M.close();drawQ.draw()}})},true);acts.push(bk)}
 acts.push(btn("إلغاء",M.close,true));w.appendChild(row(acts));w.appendChild(m)}
function openAdd(b,les){var M=modal("سؤال جديد في: "+S.BANKS[b].t),w=M.w,simple=b==="bank"||b==="cards",ls=sel(lessons(b),les||null),ty=sel(simple?[["qa","سؤال وجواب"]]:[["mc","اختيار من متعدد"],["tf","صح وخطأ"],["es","مقالي"]]),q=ta("",3),box=el("div",{cls:"block"}),a=ta("",3),mk=el("input",{type:"number",min:1,max:20,step:1,value:1}),m=msgEl(),cur=0,ops=[];
 if(!ls.value&&ls.options.length)ls.selectedIndex=0;
 w.appendChild(el("div",{cls:"evg"},[field(b==="cards"?"المجموعة":"الدرس",ls),field("النوع",ty),simple||b==="isl"?null:field("الدرجة",mk)]));w.appendChild(field("نص السؤال",q));w.appendChild(box);w.appendChild(field("الإجابة أو توضيحها",a,"تظهر للطالب بعد ما يجاوب."));
 function opts(){clear(box);cur=0;ops=[];if(ty.value==="mc"){ops=[0,1,2,3].map(function(){return inp("")});box.appendChild(el("div",{cls:"af"},[el("span",{text:"الخيارات، وعلّم على الصحيح (خيارين على الأقل)"})].concat(ops.map(function(t,i){return el("div",{cls:"opl"},[el("input",{type:"radio",name:"nq",checked:i===0,"aria-label":"الخيار الصحيح "+(i+1),on:{change:function(){cur=i}}}),t])}))))}
  if(ty.value==="tf")box.appendChild(el("div",{cls:"af"},[el("span",{text:"الإجابة الصحيحة"})].concat(["صح","خطأ"].map(function(x,i){return el("label",{cls:"opl"},[el("input",{type:"radio",name:"nq",checked:i===0,on:{change:function(){cur=i}}}),x])}))))}
 ty.onchange=opts;opts();
 var go=btn("أضف السؤال",function(){var x={q:q.value.trim()},t=ty.value,A=a.value.trim(),bad="",L=lessons(b).filter(function(l){return String(l[0])===ls.value})[0];x[b==="cards"?"d":"l"]=L?L[0]:null;if(!L)bad="اختر الدرس.";if(!x.q)bad="اكتب نص السؤال.";
  if(t==="mc"){var full=ops.map(function(o,i){return {v:o.value.trim(),i:i}}).filter(function(o){return o.v});if(full.length<2)bad="اكتب خيارين على الأقل.";else if(!ops[cur].value.trim())bad="الخيار اللي علّمت عليه فاضي.";x.o=full.map(function(o){return o.v});x.c=full.map(function(o){return o.i}).indexOf(cur);A=A||ops[cur].value.trim()}
  if(t==="tf"){A=A||["صح","خطأ"][cur];x.c=cur;if(b==="it"||b==="wat"||b==="isl")x.o=["صح","خطأ"]}
  if((t==="es"||t==="qa")&&!A)bad="اكتب الإجابة.";
  if(!simple&&b!=="isl"){x.t=x.o?"mc":t;x.m=Math.max(1,Math.min(20,parseInt(mk.value,10)||1))}
  if((b==="it"||b==="wat")&&x.o)x.why=A;else x.a=A;
  if(bad){m.className="st bad";m.textContent=bad;return}
  run(go,m,function(){return E.save("إضافة سؤال: "+x.q.slice(0,50),function(d){need(d.edits,"a",b)[nid()]=x})}).then(function(r){if(r){M.close();TM.toast("انضاف السؤال ✅","good");drawQ.draw()}})});
 w.appendChild(row([go,btn("إلغاء",M.close,true)]));w.appendChild(m)}

/* ---------- المواد والصفحات المضافة ---------- */
function drawSubs(){var h=clear($("subs")),t=inp("","مثلًا: الرياضيات"),d=inp("","وصف قصير"),e=inp("📚"),m=msgEl();e.maxLength=8;
 var go=btn("أضف المادة",function(){var n=t.value.trim();if(!n){m.className="st bad";m.textContent="اكتب اسم المادة.";return}run(go,m,function(){return E.save("إضافة مادة: "+n,function(x){x.site.subs=arr(x.site.subs);x.site.subs.push({id:"s"+nid(),t:n,d:d.value.trim(),e:e.value.trim()||"📚"})})},"انضافت المادة ✅ الحين أضف لها ملخصات أو أسئلة من تحت.").then(function(r){if(r){drawSubs();drawPages()}})});
 h.appendChild(el("div",{cls:"evg"},[field("اسم المادة",t),field("الوصف",d),field("الرمز",e)]));h.appendChild(row([go]));h.appendChild(m);
 arr(S.cfg.subs).forEach(function(s,i){var mm=msgEl(),ne=inp(s.t),de=inp(s.d),ee=inp(s.e),sv=btn("احفظ",function(){if(!ne.value.trim())return;run(sv,mm,function(){return E.save("تعديل مادة: "+s.t,function(x){var y=x.site.subs.filter(function(z){return z.id===s.id})[0];if(y){y.t=ne.value.trim();y.d=de.value.trim();y.e=ee.value.trim()||"📚"}})}).then(function(r){if(r)drawPages()})});
  var hb=btn(s.off?"أظهرها":"أخفها",function(){run(hb,mm,function(){return E.save((s.off?"إظهار مادة: ":"إخفاء مادة: ")+s.t,function(x){x.site.subs.forEach(function(z){if(z.id===s.id){if(s.off)delete z.off;else z.off=1}})})}).then(function(r){if(r)drawSubs()})},true);
  var db=btn("احذف",function(){if(!db.dataset.s){db.dataset.s=1;db.textContent="بتنحذف مع صفحاتها. متأكد؟";return}run(db,mm,function(){return E.save("حذف مادة: "+s.t,function(x){x.site.subs=x.site.subs.filter(function(z){return z.id!==s.id});x.site.pages=arr(x.site.pages).filter(function(p){return p.s!==s.id})})}).then(function(r){if(r){drawSubs();drawPages()}})},true);
  h.appendChild(el("details",{cls:"ad"},[el("summary",{text:(s.e||"📚")+" "+s.t+(s.off?" (مخفية)":"")}),el("div",{cls:"block"},[el("div",{cls:"evg"},[field("الاسم",ne),field("الوصف",de),field("الرمز",ee)]),row([sv,hb,db]),mm])]))})}
var KN={text:"ملخص 📒",quiz:"أسئلة 📝",link:"رابط أو ملف 🔗"};
function drawPages(){var h=clear($("pages"));h.appendChild(row([btn("ملخص جديد 📒",function(){openPage({k:"text"})}),btn("أسئلة جديدة 📝",function(){openPage({k:"quiz"})}),btn("رابط أو ملف 🔗",function(){openPage({k:"link"})})]));
 var ps=arr(S.cfg.pages);if(!ps.length)h.appendChild(el("p",{cls:"srcnote",text:"ما أضفت صفحات للحين."}));
 ps.forEach(function(p,i){var m=msgEl();function act(b,l,fn){run(b,m,function(){return E.save(l+": "+p.t,function(d){fn(d.site.pages,d.site.pages.findIndex(function(z){return z.id===p.id}),d.site)})}).then(function(r){if(r)drawPages()})}
  var up=btn("⬆️ فوق",function(){act(up,"ترتيب",function(a,j){if(j>0){var x=a[j];a[j]=a[j-1];a[j-1]=x}})},true);up.disabled=!i;
  var hb=btn(p.off?"أظهرها":"أخفها",function(){act(hb,p.off?"إظهار صفحة":"إخفاء صفحة",function(a,j){if(j<0)return;if(p.off)delete a[j].off;else a[j].off=1})},true);
  var db=btn("احذف",function(){if(!db.dataset.s){db.dataset.s=1;db.textContent="متأكد؟ اضغط مرة ثانية";return}act(db,"حذف صفحة",function(a,j){if(j>=0)a.splice(j,1)})},true);
  h.appendChild(el("div",{cls:"rep"},[el("div",{cls:"meta"},[el("span",{text:KN[p.k]}),el("span",{text:subName(p.s)}),p.off?el("span",{text:"مخفية 🙈"}):null]),el("b",{text:p.t}),row([btn("عدّل",function(){openPage(p)}),p.k==="link"?null:el("a",{cls:"btn ghost",href:"page.html?id="+encodeURIComponent(p.id),target:"_blank",rel:"noopener",text:"شوفها"}),up,hb,db,m])]))})}
var HELP="# عنوان   ·   - نقطة   ·   **كلمة غامقة**   ·   ! تنبيه   ·   | عمود | عمود | للجدول   ·   صورة: https://رابط-الصورة";
function openPage(p){var isNew=!p.id,id=p.id||nid(),doc="page-"+id;(isNew||p.k==="link"?Promise.resolve({}):E.read(doc)).then(function(c){
 var M=modal((isNew?"إضافة ":"تعديل ")+KN[p.k]),w=M.w,m=msgEl(),t=inp(p.t,"عنوان الصفحة"),d=inp(p.d,"سطر قصير تحت العنوان"),e=inp(p.e,p.k==="quiz"?"📝":p.k==="link"?"🔗":"📒"),s=sel(MAT.concat(arr(S.cfg.subs).map(function(x){return [x.id,x.t]})),p.s),body,url,qs=arr(c.qs).slice(),qb;e.maxLength=8;
 w.appendChild(el("div",{cls:"evg"},[field("العنوان",t),field("المادة",s),field("الوصف",d),field("الرمز (اختياري)",e)]));
 if(p.k==="text"){body=ta(c.body,14);body.maxLength=200000;var pv=el("div",{cls:"rep pgx",hidden:true});w.appendChild(field("النص",body,HELP));w.appendChild(row([btn("شوف كيف بيطلع",function(){pv.hidden=false;clear(pv).appendChild(TM_PAGE.text(body.value))},true)]));w.appendChild(pv)}
 if(p.k==="link"){url=el("input",{type:"url",value:p.url||"",placeholder:"https://",dir:"ltr"});w.appendChild(field("الرابط",url,"للملفات: ارفع الملف في Google Drive، وخلّ المشاركة «أي شخص لديه الرابط»، وانسخ الرابط هنا."))}
 if(p.k==="quiz"){qb=el("div",{cls:"block"});w.appendChild(qb);dq()}
 function dq(open){clear(qb);qs.forEach(function(q,i){qb.appendChild(qForm(q,i,open===i))});qb.appendChild(row([btn("➕ اختيار من متعدد",function(){qs.push({t:"mc",q:"",o:["",""],c:0,a:""});dq(qs.length-1)},true),btn("➕ صح وخطأ",function(){qs.push({t:"tf",q:"",c:0,a:""});dq(qs.length-1)},true),btn("➕ مقالي",function(){qs.push({t:"es",q:"",a:""});dq(qs.length-1)},true)]))}
 function qForm(q,i,open){var b=el("div",{cls:"block"}),sm=el("summary",{text:(i+1)+". "+(q.q||"سؤال جديد").slice(0,70)}),n="pq"+i,qt=ta(q.q,2);qt.oninput=function(){q.q=qt.value;sm.textContent=(i+1)+". "+(q.q||"سؤال جديد").slice(0,70)};b.appendChild(field("السؤال ("+TY[q.t]+")",qt));
  if(q.t==="mc"){q.o.forEach(function(o,j){var x=inp(o);x.oninput=function(){q.o[j]=x.value};b.appendChild(el("div",{cls:"opl"},[el("input",{type:"radio",name:n,checked:q.c===j,"aria-label":"الخيار الصحيح "+(j+1),on:{change:function(){q.c=j}}}),x]))});if(q.o.length<6)b.appendChild(row([btn("خيار زيادة",function(){q.o.push("");dq(i)},true)]))}
  if(q.t==="tf")["صح","خطأ"].forEach(function(x,j){b.appendChild(el("label",{cls:"opl"},[el("input",{type:"radio",name:n,checked:q.c===j,on:{change:function(){q.c=j}}}),x]))});
  var at=ta(q.a,2);at.oninput=function(){q.a=at.value};b.appendChild(field(q.t==="es"?"الإجابة":"التوضيح (اختياري)",at));b.appendChild(row([btn("احذف السؤال",function(){qs.splice(i,1);dq()},true)]));return el("details",{cls:"ad",open:!!open},[sm,b])}
 var go=btn("احفظ وانشر",function(){var bad="",T=t.value.trim();if(!T)bad="اكتب العنوان.";if(url){url.value=url.value.trim();if(!/^https:\/\//i.test(url.value)||!S.safeUrl(url.value))bad="الرابط لازم يبدأ بـ https://"}if(body&&!body.value.trim())bad="اكتب نص الملخص.";
  var Q=qs.map(function(q){var x={t:q.t,q:String(q.q).trim(),a:String(q.a||"").trim()};if(q.t==="mc"){var f=q.o.map(function(o,j){return {v:String(o).trim(),j:j}}).filter(function(o){return o.v});x.o=f.map(function(o){return o.v});x.c=f.map(function(o){return o.j}).indexOf(q.c)}else if(q.t==="tf")x.c=q.c;return x});
  if(p.k==="quiz"){if(!Q.length)bad="أضف سؤالًا واحدًا على الأقل.";Q.forEach(function(x,i){if(!x.q)bad="السؤال "+(i+1)+" فاضي.";else if(x.t==="mc"&&(x.o.length<2||x.c<0))bad="السؤال "+(i+1)+": يحتاج خيارين على الأقل، وعلّم على الصحيح.";else if(x.t==="es"&&!x.a)bad="السؤال "+(i+1)+": اكتب الإجابة."})}
  if(bad){m.className="st bad";m.textContent=bad;return}
  run(go,m,function(){return E.save((isNew?"إضافة صفحة: ":"تعديل صفحة: ")+T,function(x){var a=x.site.pages=arr(x.site.pages),y=a.filter(function(z){return z.id===id})[0];if(!y){y={id:id,k:p.k};a.push(y)}y.s=s.value;y.t=T;y.d=d.value.trim();y.e=e.value.trim();if(url)y.url=url.value;if(p.k!=="link")x[doc]=p.k==="text"?{body:body.value}:{qs:Q}},p.k==="link"?[]:[doc])}).then(function(r){if(r){M.close();TM.toast("انحفظت الصفحة ✅","good");drawPages()}})});
 w.appendChild(row([go,btn("إلغاء",M.close,true)]));w.appendChild(m)}).catch(function(e){TM.toast(typeof e==="string"?e:E.err(e))})}

/* ---------- الإعدادات ---------- */
function drawSet(){var c=S.cfg,h=clear($("sets"));
 function box(t,note,k){h.appendChild(el("section",{cls:"block"},[el("h2",{text:t}),note?el("p",{cls:"srcnote",text:note}):null].concat(k)))}
 function simple(label,fn){var m=msgEl(),b=btn("احفظ",function(){var f=fn();if(typeof f==="string"){m.className="st bad";m.textContent=f;return}run(b,m,function(){return E.save(label,f)})});return {b:b,m:m}}
 // إعلان
 var n=obj(c.note),on=el("input",{type:"checkbox",checked:!!n.on}),nt=inp(n.t,"مثلًا: اختبار التقنية يوم الأحد، بالتوفيق"),nu=inp(n.url,"رابط (اختياري)"),nd=el("input",{type:"date",value:n.exp?new Date(n.exp-1).toLocaleDateString("en-CA"):""});nu.dir="ltr";
 var s1=simple("الإعلان",function(){if(on.checked&&!nt.value.trim())return "اكتب نص الإعلان.";if(nu.value.trim()&&!S.safeUrl(nu.value))return "الرابط لازم يبدأ بـ https:// أو يكون اسم صفحة من الموقع.";var ex=0;if(nd.value){var p=nd.value.split("-");ex=new Date(+p[0],p[1]-1,+p[2]+1).getTime()}return function(d){d.site.note={on:on.checked,t:nt.value.trim(),url:nu.value.trim(),exp:ex,id:nid()}}});
 box("إعلان فوق كل الصفحات 📣","شريط صغير يظهر لكل الطلاب، وكل طالب يقدر يخفيه بعد ما يقرأه.",[field("النص",nt),el("div",{cls:"evg"},[field("الرابط",nu),field("يختفي بعد يوم (اختياري)",nd)]),el("label",{cls:"opl"},[on,"الإعلان شغّال"]),row([s1.b]),s1.m]);
 // مواعيد
 var ex=arr(c.ex).map(function(x){return {t:x.t,d:x.d}}),eb=el("div",{cls:"block"});function dx(){clear(eb);ex.forEach(function(x,i){var a=inp(x.t,"اسم الاختبار"),b=el("input",{type:"date",value:x.d||""});a.oninput=function(){x.t=a.value};b.onchange=function(){x.d=b.value};eb.appendChild(row([a,b,btn("احذف",function(){ex.splice(i,1);dx()},true)]))});eb.appendChild(row([btn("➕ اختبار",function(){ex.push({t:"",d:""});dx()},true)]))}dx();
 var s2=simple("مواعيد الاختبارات",function(){if(ex.some(function(x){return !String(x.t).trim()||!/^\d{4}-\d\d-\d\d$/.test(x.d)}))return "كل اختبار يحتاج اسم وتاريخ.";return function(d){d.site.ex=ex.map(function(x){return {t:x.t.trim(),d:x.d}})}});
 box("مواعيد الاختبارات ⏳","تظهر في الصفحة الرئيسية مع عدد الأيام الباقية، وكل موعد يختفي لحاله بعد ما يمر.",[eb,row([s2.b]),s2.m]);
 // إخفاء
 var hd=obj(c.hide),hs=obj(hd.s),hf=obj(hd.f),ck=[];function chk(k,v,t,isOn){var i=el("input",{type:"checkbox",checked:!isOn});ck.push([k,v,i]);return el("label",{cls:"opl"},[i,t])}
 var groups=TM.TOOLS.filter(function(t){return ["index.html","profile.html","login.html","feedback.html"].indexOf(t.f)<0});
 var s3=simple("إخفاء وإظهار",function(){return function(d){var o={s:{},f:{}};ck.forEach(function(x){if(!x[2].checked)o[x[0]][x[1]]=1});d.site.hide=o}});
 box("المواد والأدوات الظاهرة 👁️","شيل العلامة عن أي مادة أو أداة ما تبغاها تظهر. ما ينحذف شيء، وتقدر ترجّعها في أي وقت.",[el("h3",{text:"المواد"}),el("div",{cls:"ckg"},MAT.map(function(x){return chk("s",x[0],x[1],hs[x[0]])})),el("details",{cls:"ad"},[el("summary",{text:"الأدوات والصفحات"}),el("div",{cls:"ckg"},groups.map(function(t){return chk("f",t.f,t.e+" "+t.t,hf[t.f])}))]),row([s3.b]),s3.m]);
 // التسجيل والصيانة
 var su=el("input",{type:"checkbox",checked:c.signup!==false}),mt=obj(c.maint),mo=el("input",{type:"checkbox",checked:!!mt.on}),mm=inp(mt.msg,"نرتّب شيئًا ونرجع لكم قريبًا."),s4=simple("التسجيل والصيانة",function(){return function(d){d.site.signup=su.checked;d.site.maint={on:mo.checked,msg:mm.value.trim()}}});
 box("التسجيل والصيانة 🛠️","لو قفلت التسجيل، اللي عنده حساب يدخل عادي، بس ما أحد يسوي حساب جديد. وضع الصيانة يقفل الموقع على الكل إلا المدير.",[el("label",{cls:"opl"},[su,"التسجيل مفتوح للطلاب الجدد"]),el("label",{cls:"opl"},[mo,"الموقع في صيانة"]),field("رسالة الصيانة",mm),row([s4.b]),s4.m]);
 // اسم المدير
 var an=inp(c.adminName||"","اسم دخول المدير");an.maxLength=20;an.dir="auto";var am=msgEl(),ab=btn("احفظ الاسم",function(){var v=an.value.trim();if(v&&!/^[A-Za-z0-9_.ء-ي٠-٩]{3,20}$/.test(v)){am.className="st bad";am.textContent="الاسم من 3 إلى 20 حرفًا، بدون مسافات.";return}
  run(ab,am,function(){return (v?TM.cloud.db.doc("names/"+TM.uid(v)).get():Promise.resolve(null)).then(function(s){if(s&&s.exists)throw "هذا الاسم مستخدم لطالب. اختر غيره.";return E.save("اسم دخول المدير",function(d){if(v)d.site.adminName=v;else delete d.site.adminName})})},"انحفظ ✅ الاسم القديم zaid يشتغل أيضًا.")});
 box("اسم دخول المدير 👤","لو تسلّم الموقع لغيرك، حط اسمه هنا، وبعدها يغيّر كلمة المرور من تحت. اسم zaid يبقى يشتغل احتياطًا بنفس كلمة المرور.",[field("الاسم الجديد",an),row([ab]),am])}

/* ---------- الطلاب ---------- */
var STU=[];
function loadStu(){var h=clear($("stuBox")),q=inp("","ابحث بالاسم"),so=sel([["xp","الأكثر نقاطًا"],["last","الأحدث نشاطًا"],["new","الأحدث تسجيلًا"],["n","حسب الاسم"]]),cnt=el("p",{cls:"srcnote",text:"أقرأ الحسابات…"}),tb=el("tbody"),shown=50,more=row([btn("اعرض المزيد",function(){shown+=100;draw()},true)]);q.type="search";
 h.appendChild(el("div",{cls:"evg"},[field("بحث",q),field("الترتيب",so)]));h.appendChild(row([btn("نزّل القائمة ملف Excel",csv,true)]));h.appendChild(cnt);
 h.appendChild(el("div",{cls:"tbl"},[el("table",{},[el("thead",{},[el("tr",{},["الاسم","النقاط","المستوى","أيام متتالية","آخر نشاط","سجّل في","أوسمة","إيميل",""].map(function(x){return el("th",{text:x})}))]),tb])]));h.appendChild(more);
 function draw(){var w=q.value.trim().toLowerCase(),l=STU.filter(function(x){return !w||x.n.toLowerCase().indexOf(w)>=0}),k=so.value;l.sort(function(a,b){return k==="n"?a.n.localeCompare(b.n,"ar"):k==="new"?b.cr-a.cr:k==="last"?b.up-a.up:b.xp-a.xp});cnt.textContent="عدد الحسابات: "+l.length;clear(tb);l.slice(0,shown).forEach(function(x){tb.appendChild(el("tr",{},[x.n,x.xp,TM.levelOf(x.xp).name,x.st,x.last||"—",x.cr?new Date(x.cr).toLocaleDateString("en-CA"):"—",x.b,x.e||"—"].map(function(v){return el("td",{text:String(v)})}).concat([el("td",{},[btn("كلمة مرور جديدة",function(){reset(x)},true)])])))});more.hidden=l.length<=shown}
 q.oninput=draw;so.onchange=draw;
 function csv(){var c=function(v){v=String(v);if(/^[=+\-@\t]/.test(v))v="'"+v;return '"'+v.replace(/"/g,'""')+'"'};var s="\ufeff"+[["الاسم","النقاط","المستوى","أيام متتالية","آخر نشاط","سجّل في","إيميل"]].concat(STU.map(function(x){return [x.n,x.xp,TM.levelOf(x.xp).name,x.st,x.last,x.cr?new Date(x.cr).toLocaleDateString("en-CA"):"",x.e]})).map(function(r){return r.map(c).join(",")}).join("\r\n");save("طلاب-طريق-المئة.csv",s,"text/csv")}
 return TM.cloud.ready.then(function(c){return Promise.all([c.db.collection("vault").get(),c.db.collection("names").get()])}).then(function(r){var own={};r[1].docs.forEach(function(d){own[d.id]=d.data()});STU=[];r[0].docs.forEach(function(d){var v=d.data()||{},A=obj(v.accounts),P=obj(v.progress);Object.keys(A).forEach(function(k){var a=obj(A[k]),p=obj(P[k]),n=String(a.name||k.replace(/^n:/,"")).slice(0,30),o=own[TM.uid(n)];if(o&&o.owner&&o.owner!==d.id)return;STU.push({n:n,uid:d.id,own:o||null,rec:a,xp:Number(p.xp)||0,st:Number(p.streak)||0,b:Object.keys(obj(p.badges)).length,last:String(p.last||"").slice(0,10),up:Number(p.updated)||0,cr:Number(a.created)||0,e:String(a.email||"").slice(0,120)})})});var wk=Date.now()-7*864e5;$("kAcc").textContent=STU.length;$("kAct").textContent=STU.filter(function(x){return x.up>wk}).length;draw()}).catch(function(e){cnt.textContent="ما قدرنا نقرأ الحسابات. تأكد من الإنترنت ومن دخولك بحساب المدير."})}
function genPass(){var a="abcdefghjkmnpqrstuvwxyz",r=new Uint32Array(10),o="";crypto.getRandomValues(r);for(var i=0;i<10;i++)o+=i<5?a[r[i]%a.length]:String(2+r[i]%8);return o}
function reset(x){var M=modal("كلمة مرور جديدة لـ "+x.n),w=M.w,m=msgEl(),p=inp(genPass());p.dir="ltr";p.maxLength=64;w.appendChild(el("p",{text:"الطالب يدخل بنفس الاسم وبهذه الكلمة، ونقاطه وتقدّمه تبقى. بعدها يغيّرها من لوحته."}));w.appendChild(field("كلمة المرور الجديدة",p));
 var go=btn("احفظ كلمة المرور",function(){var np=p.value,bad=TM.Auth.passProblem(np,x.n);if(bad){m.className="st bad";m.textContent=bad;return}
  run(go,m,function(){return doReset(x,np)},"تم ✅ أعطِ الطالب الكلمة الجديدة الحين، لأنها ما تظهر مرة ثانية.").then(function(r){if(r){go.hidden=true;p.readOnly=true;p.select();done.stu=0;loadStu()}})});
 w.appendChild(row([go,btn("انسخها",function(){p.select();if(navigator.clipboard)navigator.clipboard.writeText(p.value)},true),btn("إغلاق",M.close,true)]));w.appendChild(m)}
/* كلمة مرور الطالب لا يغيّرها غيره في Firebase، فيُنشأ له دخول جديد بنفس الاسم، ويُنقل إليه تقدّمه، ثم يُحوَّل الاسم إليه */
function doReset(x,np){var db=TM.cloud.db,nd=db.doc("names/"+TM.uid(x.n)),app=null;return Promise.all([nd.get(),db.doc("vault/"+x.uid).get(),TM.hashPass(np)]).then(function(r){var nm=r[0].exists?r[0].data():{},v=JSON.parse(JSON.stringify(r[1].data()||{})),ver=(nm.v||1)+1;if(nm.owner&&nm.owner!==x.uid)throw "تغيّر حساب هذا الطالب قبل شوي. حدّث الصفحة وحاول.";
  app=firebase.initializeApp(window.TM_FB,"reset"+Date.now());var auth=app.auth();return auth.setPersistence(firebase.auth.Auth.Persistence.NONE).then(function mk(){return auth.createUserWithEmailAndPassword(TM.fbEmail(x.n,ver),np).catch(function(e){if(e&&e.code==="auth/email-already-in-use"&&ver<40){ver++;return mk()}throw e})}).then(function(c){var id=c.user.uid,k="n:"+x.n.toLowerCase();v.accounts=obj(v.accounts);v.progress=obj(v.progress);v.accounts[k]=Object.assign({},obj(v.accounts[k]),{name:x.n},r[2],{tmp:1});v.updated=Date.now();
   return app.firestore().doc("vault/"+id).set(v).then(function(){return nd.set({owner:id,at:Date.now(),v:ver})})})}).then(function(){return true}).then(function(y){return end().then(function(){return y})},function(e){return end().then(function(){throw e})});
 function end(){return app?app.auth().signOut().catch(function(){}).then(function(){return app.delete()}).catch(function(){}):Promise.resolve()}}

/* ---------- النسخ الاحتياطي والسجل ---------- */
function save(name,text,type){var a=el("a",{href:URL.createObjectURL(new Blob([text],{type:type})),download:name});D.body.appendChild(a);a.click();a.remove();setTimeout(function(){URL.revokeObjectURL(a.href)},5000)}
function drawBack(){var h=clear($("back")),m=msgEl(),m2=msgEl();
 var ex=btn("نزّل نسخة احتياطية 💾",function(){run(ex,m,function(){return Promise.all([E.read("site"),E.read("edits")]).then(function(r){var ids=arr(r[0].pages).filter(function(p){return p.k!=="link"}).map(function(p){return "page-"+p.id});return Promise.all(ids.map(E.read)).then(function(d){var o={app:"tariq-almiah",at:Date.now(),site:r[0],edits:r[1],pages:{}};ids.forEach(function(k,i){o.pages[k]=d[i]});save("نسخة-طريق-المئة-"+new Date().toLocaleDateString("en-CA")+".json",JSON.stringify(o),"application/json")})})},"نزلت النسخة ✅ احفظها في مكان آمن.")});
 var f=el("input",{type:"file",accept:".json,application/json"}),im=btn("رجّع هذه النسخة",function(){var file=f.files[0];if(!file){m2.className="st bad";m2.textContent="اختر ملف النسخة أول.";return}if(!im.dataset.s){im.dataset.s=1;im.textContent="بتحل مكان التعديلات الحالية. متأكد؟";return}delete im.dataset.s;im.textContent="رجّع هذه النسخة";
  run(im,m2,function(){return file.text().then(function(t){var o;try{o=JSON.parse(t)}catch(e){o=null}if(!o||o.app!=="tariq-almiah"||typeof o.site!=="object"||typeof o.edits!=="object")throw "هذا الملف مب نسخة من هذا الموقع.";var ks=Object.keys(obj(o.pages)).filter(function(k){return /^page-[a-z0-9]+$/.test(k)});return E.save("استرجاع نسخة احتياطية",function(d){var er=d.site.erev;d.site=obj(o.site);d.site.erev=er||0;d.edits=obj(o.edits);ks.forEach(function(k){d[k]=obj(o.pages[k])})},ks)})},"رجعت النسخة ✅").then(function(r){if(r){done={back:1};log()}})},true);
 h.appendChild(el("section",{cls:"block"},[el("h2",{text:"نسخة احتياطية"}),el("p",{cls:"srcnote",text:"ملف واحد فيه كل تعديلاتك: الكلمات والأسئلة والصفحات والإعدادات. ما فيه حسابات الطلاب ولا كلمات المرور."}),row([ex]),m,el("h3",{text:"استرجاع نسخة"}),row([f,im]),m2]));
 var lh=el("div",{cls:"block"});h.appendChild(el("section",{cls:"block"},[el("h2",{text:"آخر التغييرات"}),el("p",{cls:"srcnote",text:"غلطت في شيء؟ تراجع عن آخر تغيير، وبعده اللي قبله، وهكذا."}),lh]));
 function log(){clear(lh).appendChild(el("p",{cls:"srcnote",text:"أقرأ السجل…"}));E.read("undo").then(function(u){var l=arr(u.list).slice().reverse();clear(lh);if(!l.length){lh.appendChild(el("p",{cls:"srcnote",text:"ما فيه تغييرات للحين."}));return}
  l.forEach(function(x,i){var mm=msgEl(),b=i?null:btn("تراجع عن هذا التغيير ↩️",function(){run(b,mm,function(){return E.undo(x.at)},"تراجعنا عنه ✅").then(function(r){if(r!==undefined){done={back:1};log()}})},true);lh.appendChild(el("div",{cls:"rep"},[el("div",{cls:"meta"},[el("span",{text:when(x.at)})]),el("span",{text:x.l}),b?row([b,mm]):null]))})}).catch(function(e){clear(lh).appendChild(el("p",{cls:"st bad",text:typeof e==="string"?e:E.err(e)}))})}
 log();drawBack.log=log}
E.onsave=function(){if(done.back&&drawBack.log&&!$("back").closest("[data-pane]").hidden)return;done.back=0};

window.TM_ADMIN_START=function(){done.stu=1;loadStu();return S.refresh().then(function(){return Promise.resolve()},function(){}).then(function(){$("tabs").hidden=false;var hsh=location.hash.slice(1),q=/^q=(.+)$/.exec(hsh);if(q){done.edit=1;tab("edit");drawWords();drawQ();var v=decodeURIComponent(q[1]),i=v.indexOf("|");return drawQ.show(v.slice(0,i),v.slice(i+1))}tab(hsh||"home")})};
})();
