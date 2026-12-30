/* أدوات المدير المشتركة:
   1) TM_ED.save: حفظ التعديلات في قاعدة البيانات مع سجل للتراجع (config/site وconfig/edits وconfig/undo وconfig/page-*).
   2) وضع التعديل على أي صفحة: اضغط النص، غيّره، احفظ.
   يُحمَّل لحساب المدير فقط، والقاعدة نفسها ترفض الكتابة من أي حساب غيره. */
(function(){"use strict";
var S=window.TM_SITE,D=document;if(!S||!window.TM||window.TM_ED)return;
var E=window.TM_ED={},LSs=function(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
function plain(x){return !!x&&typeof x==="object"&&!Array.isArray(x)}
function copy(x){return x===undefined?undefined:JSON.parse(JSON.stringify(x))}
function diff(a,b,path,out,deep){if(JSON.stringify(a)===JSON.stringify(b))return;if(deep>0&&plain(a)&&plain(b)){Object.keys(Object.assign({},a,b)).forEach(function(k){diff(a[k],b[k],path.concat(k),out,deep-1)});return}out.push(a===undefined?{p:path}:{p:path,v:a})}
function put(root,path,has,v){var o=root;for(var i=0;i<path.length-1;i++){if(!plain(o[path[i]]))o[path[i]]={};o=o[path[i]]}var k=path[path.length-1];if(has)o[k]=v;else delete o[k]}
function parse(s){if(!s.exists)return {};var j=s.data().j;if(j===undefined)return {};return JSON.parse(j)}
E.err=function(e){if(typeof e==="string")return e;var c=e&&e.code||"";if(/permission|unauth/.test(c))return "انتهت جلسة المدير. سجّل خروج وادخل مرة ثانية، وبعدها احفظ.";if(/unavailable|network|deadline/.test(c))return "ما انحفظ: تأكد من الإنترنت وحاول مرة ثانية.";return "ما انحفظ التعديل. حدّث الصفحة وحاول مرة ثانية."};
function commit(label,fn,docs,undo){return TM.cloud.ready.then(function(c){if(!c.db)throw "قاعدة البيانات غير متصلة. تأكد من الإنترنت.";if(!c.admin)throw {code:"permission"};
 var names=["site","edits","undo"].concat(docs||[]),ref=function(n){return c.db.doc("config/"+n)};
 return c.db.runTransaction(function(t){return Promise.all(names.map(function(n){return t.get(ref(n))})).then(function(ss){
  var old={},now={};names.forEach(function(n,i){old[n]=parse(ss[i]);now[n]=copy(old[n])});var log=now.undo.list=now.undo.list||[];
  var out=fn(now,log);if(out===false)return null;var ch=[];names.forEach(function(n){if(n!=="undo")diff(old[n],now[n],[n],ch,4)});if(!ch.length)return now;
  if(ch.some(function(x){return x.p[0]==="edits"}))now.site.erev=Math.max(Date.now(),(old.site.erev||0)+1);
  if(!undo)log.push({at:Date.now(),l:String(label).slice(0,120),c:ch});
  while(log.length>40||log.length>1&&JSON.stringify(log).length>250000)log.shift();
  names.forEach(function(n){if(JSON.stringify(old[n])===JSON.stringify(now[n]))return;var j=JSON.stringify(now[n]);if(new Blob([j]).size>950000)throw "وصلت التعديلات للحد الأقصى في هذا القسم. احذف شيئًا قديمًا ثم حاول.";t.set(ref(n),{j:j,at:Date.now()})});
  return now})}).then(function(now){if(!now)return null;S.cfg=now.site;S.edits=now.edits;S.edits.rev=now.site.erev||0;LSs("tm.site",S.cfg);LSs("tm.edits",S.edits);S.applyCfg();S.texts();if(E.onsave)E.onsave(now);return now})}).catch(function(e){throw E.err(e)})}
// fn تأخذ نسخة من المستندات وتغيّرها: {site, edits, ...}
E.save=function(label,fn,docs){return commit(label,fn,docs,false)};
// التراجع عن آخر تغيير محفوظ
E.undo=function(at){var label="",pages=[];return TM.cloud.ready.then(function(c){if(!c.db||!c.admin)throw E.err({code:"permission"});return c.db.doc("config/undo").get()}).then(function(s){var l=parse(s).list||[],x=l[l.length-1];if(!x)throw "ما فيه تغيير تتراجع عنه.";if(at&&x.at!==at)throw "انحفظ تغيير جديد قبل شوي. حدّث الصفحة أول.";label=x.l;x.c.forEach(function(d){if(/^page-/.test(d.p[0])&&pages.indexOf(d.p[0])<0)pages.push(d.p[0])});
 return commit("",function(now,log){var y=log[log.length-1];if(!y||y.at!==x.at)throw "انحفظ تغيير جديد قبل شوي. حدّث الصفحة أول.";log.pop();y.c.slice().reverse().forEach(function(d){if(d.p.length===1)now[d.p[0]]="v" in d?d.v:{};else put(now,d.p,"v" in d,d.v)})},pages,true)}).then(function(){return label}).catch(function(e){throw E.err(e)})};
E.read=function(doc){return TM.cloud.ready.then(function(c){if(!c.db)throw "قاعدة البيانات غير متصلة.";return c.db.doc("config/"+doc).get()}).then(parse)};
// تعديل كلمة: النص الأصلي ← النص الجديد، في صفحة أو في كل الصفحات
E.tkey=function(p,f){var a=5381,s=p+"|"+f;for(var i=0;i<s.length;i++)a=(a*33^s.charCodeAt(i))>>>0;return "t"+a.toString(36)+f.length.toString(36)};
E.setText=function(docs,p,from,to){var t=docs.edits.t=docs.edits.t||{},k=E.tkey(p,from);if(S.norm(to)===from)delete t[k];else t[k]={p:p,f:from,t:S.norm(to),at:Date.now()}};
if(S.file==="admin.html")return;

/* ---------- وضع التعديل على الصفحة ---------- */
var css=D.createElement("style");css.textContent="@media(max-width:640px){.tm-ed.tm-edbar{bottom:calc(68px + env(safe-area-inset-bottom,0px))}}.tm-ed{font-family:inherit;direction:rtl}.tm-ed *{box-sizing:border-box}.tm-edbar{position:fixed;bottom:calc(14px + env(safe-area-inset-bottom,0px));right:14px;z-index:140;display:flex;gap:6px;flex-wrap:wrap;align-items:center;background:var(--ink,#1c1e26);color:var(--paper,#fff);border-radius:999px;padding:6px 8px;box-shadow:0 6px 22px rgba(0,0,0,.28);font-size:.92rem;max-width:calc(100vw - 28px)}.tm-edbar button,.tm-edbar a{font:inherit;font-weight:700;border:0;border-radius:999px;padding:8px 14px;min-height:40px;cursor:pointer;background:transparent;color:inherit;text-decoration:none;display:inline-flex;align-items:center}.tm-edbar .on{background:var(--gold,#c98a12);color:#14161c}"+
 "html.tm-editing body *:hover{cursor:text}html.tm-editing .tm-hot{outline:2px dashed var(--gold,#c98a12)!important;outline-offset:2px}"+
 ".tm-edbox{position:fixed;inset:0;z-index:150;background:rgba(10,12,24,.5);display:grid;place-items:end center;padding:14px}.tm-edbox>div{background:var(--paper,#fff);color:var(--ink,#1c1e26);border-radius:18px;padding:16px;width:min(100%,620px);max-height:86vh;overflow:auto;display:flex;flex-direction:column;gap:10px;line-height:1.8}.tm-edbox textarea{font:inherit;width:100%;padding:9px 12px;border-radius:10px;border:2px solid var(--line,#ddd);background:var(--bg,#faf9f6);color:inherit;resize:vertical;line-height:1.8}.tm-edbox p{margin:0}.tm-edbox small{color:var(--muted,#667)}.tm-edbox .r{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.tm-edbox .m{font-weight:700;color:var(--bad,#b3261e)}@media print{.tm-ed{display:none!important}}";D.head.appendChild(css);
var bar=D.createElement("div");bar.className="tm-ed tm-edbar";bar.innerHTML='<button type="button" id="tmEdT" aria-pressed="false">✏️ عدّل هذه الصفحة</button><a href="admin.html">لوحة المدير</a>';D.body.appendChild(bar);
var on=false,hot=null,btn=bar.firstChild;
function setOn(v){on=v;D.documentElement.classList.toggle("tm-editing",v);btn.classList.toggle("on",v);btn.setAttribute("aria-pressed",v);btn.textContent=v?"✓ خلصت التعديل":"✏️ عدّل هذه الصفحة";unhot();try{sessionStorage.setItem("tm.editing",v?"1":"0")}catch(e){}if(v)TM.toast("اضغط أي نص تبغى تغيّره ✏️","good")}
btn.onclick=function(){setOn(!on)};
function unhot(){if(hot){hot.classList.remove("tm-hot");hot=null}}
var BLOCK="p,li,td,th,h1,h2,h3,h4,h5,h6,summary,button,a,label,legend,figcaption,dt,dd,blockquote,option";
function nodesOf(b){var w=D.createTreeWalker(b,4),n,o=[];while((n=w.nextNode()))if(S.norm(n.nodeValue)&&!/^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.nodeName))o.push(n);return o}
function pickBlock(t){if(!t||t.nodeType!==1||t.closest(".tm-ed"))return null;var b=t.closest(BLOCK);if(b&&nodesOf(b).length&&nodesOf(b).length<=12)return b;var e=t;while(e&&e!==D.body){var n=nodesOf(e).length;if(n>12)return null;if(n)return e;e=e.parentElement}return null}
D.addEventListener("mouseover",function(e){if(!on)return;var b=pickBlock(e.target);if(b===hot)return;unhot();if(b){hot=b;b.classList.add("tm-hot")}});
D.addEventListener("click",function(e){if(!on||e.target.closest&&e.target.closest(".tm-ed"))return;var b=pickBlock(e.target);e.preventDefault();e.stopPropagation();if(b)openBox(b,e.target);else TM.toast("اضغط على النص نفسه، مب على الفراغ.")},true);
// هل النص المضغوط سؤال من أحد البنوك؟
function letters(s){return String(s||"").replace(/[^ء-يA-Za-z0-9]/g,"")}
function findQ(t){var box=t.closest(".qx,.quiz,.card,.flash,details")||t,tx=letters(box.textContent),best=null;Object.keys(S.BANKS).forEach(function(b){if(!S.BANKS[b].done)return;var list=S.listQ(b).map(function(r){return r.q});if(b==="isl2")list=list.concat(window.ISL2_ADD||[]);list.forEach(function(q){var l=letters(q.q);if(l.length>=6&&q._k&&tx.indexOf(l)>=0&&(!best||l.length>best.n))best={b:b,k:q._k,n:l.length}})});return best&&tx.length<best.n*14+600?best:null}
function openBox(b,t){var ns=nodesOf(b),q=findQ(t),d=D.createElement("div");d.className="tm-ed tm-edbox";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-label","تعديل النص");
 var w=D.createElement("div");d.appendChild(w);var h=D.createElement("b");h.textContent="تعديل النص";w.appendChild(h);
 function close(){d.remove();D.removeEventListener("keydown",esc)}function esc(e){if(e.key==="Escape")close()}D.addEventListener("keydown",esc);d.addEventListener("click",function(e){if(e.target===d)close()});
 if(q){var p=D.createElement("p");p.textContent="هذا سؤال من «"+S.BANKS[q.b].t+"». عدّله من محرر الأسئلة، عشان يتغير في كل مكان يظهر فيه، حتى في الطباعة.";w.appendChild(p);var a=D.createElement("a");a.className="btn";a.textContent="افتح محرر هذا السؤال";a.href="admin.html#q="+encodeURIComponent(q.b+"|"+q.k);w.appendChild(a)}
 else{
  var all=nodesOf(D.body),items=ns.map(function(n){var f=S.norm(S.origOf(n)),c=all.filter(function(x){return S.norm(S.origOf(x))===f}).length,ta=D.createElement("textarea");ta.rows=Math.min(6,Math.ceil(f.length/55)+1);ta.value=S.norm(n.nodeValue);ta.maxLength=4000;w.appendChild(ta);if(c>1||S.norm(n.nodeValue)!==f){var s=D.createElement("small");s.textContent=(S.norm(n.nodeValue)!==f?"الأصل: "+f+"  ":"")+(c>1?"مكرر "+c+" مرات في الصفحة، وبيتغير فيها كلها.":"");w.appendChild(s)}return {f:f,was:ta.value,ta:ta}});
  if(ns.length>1){var i=D.createElement("small");i.textContent="النص مقسوم لأن أجزاء منه بلون أو خط مختلف. غيّر الجزء اللي تبغاه بس.";w.insertBefore(i,h.nextSibling)}
  var l=D.createElement("label");l.className="r";l.innerHTML='<input type="checkbox"> غيّره في كل صفحات الموقع';w.appendChild(l);
  var m=D.createElement("p");m.className="m";m.setAttribute("role","alert");w.appendChild(m);
  var r=D.createElement("div");r.className="r";r.innerHTML='<button type="button" class="btn">احفظ</button><button type="button" class="btn ghost">إلغاء</button>'+(items.some(function(x){return x.was!==x.f})?'<button type="button" class="btn ghost">رجّع الأصل</button>':'');w.appendChild(r);var bs=r.querySelectorAll("button");
  var go=function(back){var ch=items.filter(function(x){return back?x.was!==x.f:S.norm(x.ta.value)!==x.was});if(!ch.length)return close();bs[0].disabled=true;m.textContent="";var every=l.firstChild.checked;
   E.save((back?"رجوع للأصل: ":"تعديل نص: ")+ch[0].f.slice(0,60),function(docs){ch.forEach(function(x){if(back){E.setText(docs,"*",x.f,x.f);E.setText(docs,S.file,x.f,x.f)}else{if(every)E.setText(docs,S.file,x.f,x.f);E.setText(docs,every?"*":S.file,x.f,x.ta.value)}})}).then(function(){close();TM.toast("انحفظ ✅ وبيظهر لكل الطلاب.","good")}).catch(function(e){m.textContent=e;bs[0].disabled=false})};
  bs[0].onclick=function(){go(false)};bs[1].onclick=close;if(bs[2])bs[2].onclick=function(){go(true)};setTimeout(function(){items[0].ta.focus()},30)}
 if(q){var c=D.createElement("button");c.type="button";c.className="btn ghost";c.textContent="إلغاء";c.onclick=close;w.appendChild(c)}
 D.body.appendChild(d)}
try{if(sessionStorage.getItem("tm.editing")==="1")setOn(true)}catch(e){}
})();
