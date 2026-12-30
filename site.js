/* يُحمَّل في رأس كل صفحة قبل أي شيء آخر، ويقوم بثلاثة أعمال:
   1) الدخول بحساب: من ليس له حساب على هذا الجهاز يذهب مباشرة إلى صفحة الحساب، ثم يرجع لنفس الصفحة.
   2) يقرأ إعدادات المدير (config/site): الإعلان، ومواعيد الاختبارات، والمخفي، والصفحات والمواد المضافة، والصيانة.
   3) يطبّق تعديلات المدير (config/edits) على الكلمات والأسئلة قبل أن تُرسم الصفحة.
   كل ما يكتبه المدير من admin.html يُحفظ في قاعدة البيانات، وملفات الموقع الأصلية لا تتغير. */
(function(){"use strict";
var D=document,W=window,R=D.documentElement;
var API="https://firestore.googleapis.com/v1/projects/tariq-almiah-42a56/databases/(default)/documents/config/",KEY="?key=AIzaSyAK04KH52TdogDkR7p12CdKXseqg0mkmRI";
function get(s,k,d){try{var v=JSON.parse(W[s].getItem(k));return v==null?d:v}catch(e){return d}}
function set(s,k,v){try{W[s].setItem(k,JSON.stringify(v));return true}catch(e){return false}}
var L="localStorage",SS="sessionStorage";
var FILE=(location.pathname.split("/").pop()||"index.html").toLowerCase();if(FILE.indexOf(".")<0)FILE+=".html";
var LOGIN=FILE==="login.html",PANEL=FILE==="admin.html";
function obj(x){return x&&typeof x==="object"&&!Array.isArray(x)?x:{}}
function arr(x){return Array.isArray(x)?x:[]}

/* ---------- 1) الدخول بحساب ---------- */
function isAdmin(){var a=get(SS,"tm.admin",null);return !!(a&&a.exp>Date.now())}
function signed(){if(isAdmin())return true;var s=get(L,"tm.session",null);if(!s||!s.user||s.admin||(s.exp&&s.exp<Date.now()))return false;return !!(obj(get(L,"tm.accounts2",{}))["n:"+String(s.user).toLowerCase()]||get(L,"tm.accounts",null))}
var bot=/bot\b|crawl|spider|slurp|inspectiontool|lighthouse/i.test(navigator.userAgent||"");
var canStore=set(L,"tm.t",1)&&get(L,"tm.t",0)===1;
if(!LOGIN&&!PANEL&&/^https?:$/.test(location.protocol)&&!W.claude&&!bot&&canStore&&!signed()){
 R.style.visibility="hidden";location.replace("login.html?next="+encodeURIComponent(FILE+location.search+location.hash));return}

/* ---------- 2) الإعدادات ---------- */
var S=W.TM_SITE={file:FILE,cfg:obj(get(L,"tm.site",{})),edits:obj(get(L,"tm.edits",{})),isAdmin:isAdmin,signed:signed};
function rest(doc){return fetch(API+doc+KEY,{cache:"no-store"}).then(function(r){return r.status===404?null:r.ok?r.json().then(function(j){var f=j.fields&&j.fields.j;return f?JSON.parse(f.stringValue):{}}):undefined}).catch(function(){})}
S.rest=rest;
function ready(f){if(D.readyState==="loading")D.addEventListener("DOMContentLoaded",f);else f()}
function el(t,c,x){var e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
function safeUrl(u){u=String(u||"").trim();return /^https:\/\/[^\s"'<>]+$/i.test(u)||/^[a-z0-9-]+\.html([?#][^\s"'<>]*)?$/i.test(u)?u:""}
S.safeUrl=safeUrl;
var css=D.createElement("style");
css.textContent=".tm-note{display:flex;gap:10px;align-items:center;justify-content:center;flex-wrap:wrap;padding:9px 16px;background:var(--gold-soft,#fdf3d8);color:var(--ink,#1c1e26);border-bottom:1px solid var(--line,#e6e2d9);font-weight:700;line-height:1.7;text-align:center}.tm-note a{color:inherit;text-decoration:underline}.tm-note button{border:0;background:none;color:inherit;font:inherit;cursor:pointer;min-width:36px;min-height:36px}"+
 ".tm-days{display:flex;gap:8px;flex-wrap:wrap}.tm-days span{background:var(--paper,#fff);border:1px solid var(--line,#e6e2d9);border-radius:999px;padding:5px 14px;font-size:.92rem}.tm-days b{color:var(--accent,#3a47b5)}"+
 "html.tm-cover body>*:not(.tm-cbox){display:none!important}.tm-cbox{min-height:80vh;display:flex;flex-direction:column;gap:12px;align-items:center;justify-content:center;text-align:center;padding:24px;line-height:1.9;font-size:1.1rem}.tm-cbox b{font-size:1.5rem}.tm-cbox p{white-space:pre-line;max-width:34em;margin:0}";
D.head.appendChild(css);
var hideCss=D.createElement("style");D.head.appendChild(hideCss);
var MATS=["ar1","ar2","isl1","isl2","it","wat"];
function hides(){var h=obj(S.cfg.hide),o=[];
 Object.keys(obj(h.f)).forEach(function(f){if(/^[a-z0-9-]+\.html$/.test(f))o.push('a[href="'+f+'"]','a[href^="'+f+'?"]','a[href^="'+f+'#"]')});
 Object.keys(obj(h.s)).forEach(function(s){if(MATS.indexOf(s)>=0)o.push('a[href="#'+s+'"]','a[href="index.html#'+s+'"]')});
 hideCss.textContent=o.length&&!PANEL?o.join(",")+"{display:none!important}":""}
function cover(title,msg,link){R.classList.toggle("tm-cover",!!title);ready(function(){var o=D.querySelector(".tm-cbox");if(o)o.remove();if(!title)return;var b=el("div","tm-cbox");b.appendChild(el("b","",title));b.appendChild(el("p","",msg));if(link){var a=el("a","btn","ارجع للرئيسية");a.href="index.html";b.appendChild(a)}D.body.appendChild(b)})}
var covered=false;
function covers(){if(LOGIN||PANEL)return;var c=S.cfg,m=obj(c.maint),h=obj(obj(c.hide).f),on=true;
 if(isAdmin())on=false;else if(m.on)cover("الموقع في صيانة 🛠️",m.msg||"نرتّب شيئًا ونرجع لكم قريبًا.");else if(h[FILE]&&FILE!=="index.html")cover("هذه الصفحة مخفية حاليًا","بترجع لما يفتحها المشرف.",true);else on=false;
 if(!on&&covered)cover("");covered=on}
function note(){var o=D.querySelector(".tm-note"),n=obj(S.cfg.note);if(o)o.remove();if(LOGIN||PANEL||!n.on||!n.t||(n.exp&&n.exp<Date.now())||get(L,"tm.noteX","")===n.id)return;
 var d=el("div","tm-note"),u=safeUrl(n.url);d.setAttribute("role","status");
 if(u){var a=el("a","",n.t);a.href=u;if(/^https:/i.test(u)){a.target="_blank";a.rel="noopener"}d.appendChild(a)}else d.appendChild(el("span","",n.t));
 var x=el("button","","✕");x.type="button";x.setAttribute("aria-label","إخفاء الإعلان");x.onclick=function(){set(L,"tm.noteX",n.id);d.remove()};d.appendChild(x);
 var bar=D.querySelector(".topbar");if(bar&&bar.parentNode)bar.parentNode.insertBefore(d,bar.nextSibling);else D.body.insertBefore(d,D.body.firstChild)}
S.left=function(d){var t=new Date(),a=Date.UTC(t.getFullYear(),t.getMonth(),t.getDate()),p=String(d).split("-");return Math.round((Date.UTC(+p[0],p[1]-1,+p[2])-a)/864e5)};
S.leftTx=function(n){return n===0?"اليوم":n===1?"بكرة":n===2?"باقي يومان":n<=10?"باقي "+n+" أيام":"باقي "+n+" يومًا"};
function card(p){var a=el("a","tl"),u=p.k==="link"?safeUrl(p.url):"page.html?id="+encodeURIComponent(p.id);if(!u)return null;a.href=u;if(p.k==="link"&&/^https:/i.test(u)){a.target="_blank";a.rel="noopener"}
 a.appendChild(el("span","e",p.e||(p.k==="quiz"?"📝":p.k==="link"?"🔗":"📒")));var t=el("span","tx");t.appendChild(el("h3","",p.t));if(p.d)t.appendChild(el("p","",p.d));a.appendChild(t);return a}
S.card=card;S.pagesOf=function(s){return arr(S.cfg.pages).filter(function(p){return p&&p.s===s&&p.t&&!p.off})};
function home(){if(FILE!=="index.html")return;D.querySelectorAll("[data-adm]").forEach(function(e){e.remove()});
 var box=D.querySelector("#home .subjects");if(!box)return;
 arr(S.cfg.subs).forEach(function(s){if(!s||!s.id||!s.t||s.off)return;var a=el("a","subj ar");a.setAttribute("data-adm","");a.href="page.html?s="+encodeURIComponent(s.id);a.appendChild(el("span","e",s.e||"📚"));a.appendChild(el("b","",s.t));a.appendChild(el("span","",s.d||""));box.appendChild(a)});
 MATS.forEach(function(k){var sec=D.getElementById(k),ps=S.pagesOf(k);if(!sec||!ps.length)return;var b=el("div","block");b.setAttribute("data-adm","");var h=el("h2","","إضافات جديدة");h.style.fontSize="1.25rem";b.appendChild(h);var g=el("div","tools");ps.forEach(function(p){var c=card(p);if(c)g.appendChild(c)});b.appendChild(g);
  var after=sec.querySelector(".doors")||sec.querySelector(".tools");if(after)after.parentNode.insertBefore(b,after.nextSibling);else sec.appendChild(b)});
 var ex=arr(S.cfg.ex).filter(function(x){return x&&x.t&&S.left(x.d)>=0}).sort(function(a,b){return a.d<b.d?-1:1});
 if(ex.length){var d=el("div","block");d.setAttribute("data-adm","");var h2=el("h2","","⏳ مواعيد الاختبارات");h2.style.fontSize="1.25rem";d.appendChild(h2);var w=el("div","tm-days");ex.forEach(function(x){var s=el("span");s.appendChild(D.createTextNode(x.t+": "));s.appendChild(el("b","",S.leftTx(S.left(x.d))));w.appendChild(s)});d.appendChild(w);box.parentNode.insertBefore(d,box.nextSibling)}}
function applyCfg(){hides();covers();ready(function(){note();home()})}
S.applyCfg=applyCfg;

/* ---------- 3) التعديلات ---------- */
function norm(s){return String(s).replace(/\s+/g," ").trim()}
S.norm=norm;
var MAP=null,used=false,orig=new WeakMap();
S.origOf=function(n){return orig.has(n)?orig.get(n):n.nodeValue};
function buildMap(){MAP=null;var t=obj(S.edits.t);Object.keys(t).forEach(function(k){var x=t[k];if(x&&x.f&&(x.p===FILE||x.p==="*")){MAP=MAP||new Map();MAP.set(norm(x.f),String(x.t))}})}
function fixText(n){var had=orig.has(n),v=had?orig.get(n):n.nodeValue,k=norm(v),p=n.parentNode;if(!k)return;if(!MAP.has(k)){if(had){n.nodeValue=v;orig.delete(n)}return}
 if(p&&(/^(SCRIPT|STYLE|TEXTAREA)$/.test(p.nodeName)||p.closest(".tm-ed")))return;orig.set(n,v);used=true;n.nodeValue=v.match(/^\s*/)[0]+MAP.get(k)+v.match(/\s*$/)[0]}
function sweep(root){if(!MAP||!root)return;if(root.nodeType===3){fixText(root);return}if(root.nodeType!==1||root.closest&&root.closest(".tm-ed"))return;var w=D.createTreeWalker(root,4),n;while((n=w.nextNode()))fixText(n)}
var obs=null;
function texts(){buildMap();if(PANEL||!MAP&&!used)return;MAP=MAP||new Map();if(!obs){obs=new MutationObserver(function(ms){if(MAP)ms.forEach(function(m){for(var i=0;i<m.addedNodes.length;i++)sweep(m.addedNodes[i])})});obs.observe(R,{childList:true,subtree:true})}sweep(R)}
S.texts=texts;
// بنوك الأسئلة: الملف، والمتغير، واسمه للمدير
var BANKS=S.BANKS={
 bank:{f:"bank-data.js",v:"BANK",lv:"LESSONS",t:"عربي 1: بنك الأسئلة",page:"bank.html"},
 cards:{f:"cards-data.js",v:"CARDS",lv:"DECKS",t:"عربي 1: بطاقات المراجعة",page:"cards.html"},
 ar2:{f:"ar2-data.js",v:"AR2_Q",lv:"AR2_LESSONS",t:"عربي 2: بنك الأسئلة",page:"ar2-center.html"},
 isl:{f:"isl-bank-data.js",v:"ISL_BANK",lf:"isl-lessons-data.js",lv:"ISL_LESSONS",t:"إسلامية 1: بنك الأسئلة",page:"isl-bank.html"},
 isl2:{f:"isl2-exams-data.js",v:"ISL2_EXAMS",lf:"isl2-lessons-data.js",lv:"ISL2_LESSONS",t:"إسلامية 2: مركز الاختبارات",page:"isl2-center.html"},
 it:{f:"it-data.js",v:"IT_Q",lv:"IT_LESSONS",t:"تقنية المعلومات",page:"it-bank.html"},
 wat:{f:"wat-data.js",v:"WAT_Q",lv:"WAT_LESSONS",t:"هذا وطني",page:"wat-bank.html"}};
function hash(s){var a=5381,b=52711;for(var i=0;i<s.length;i++){var c=s.charCodeAt(i);a=(a*33^c)>>>0;b=(b*31^c)>>>0}return a.toString(36)+b.toString(36)}
S.qkey=function(bank,q,ex){return bank==="isl2"?ex.id+"/"+q.s+q.k:q.id?String(q.id):"h"+hash([q.q,q.a,(q.o||[]).join("/"),q.y||"",q.src||"",q.p||""].join("|"))};
// كل أسئلة البنك مع مفاتيحها: [{k,q,list}]
S.listQ=function(bank){var v=W[BANKS[bank].v],out=[];if(!Array.isArray(v))return out;if(bank==="isl2")v.forEach(function(e){e.q.forEach(function(q){out.push({k:S.qkey(bank,q,e),q:q,list:e.q,ex:e})})});else v.forEach(function(q){out.push({k:S.qkey(bank,q),q:q,list:v})});return out};
S.addedQ=function(bank,id,x){var q=Object.assign({},x,{id:"add-"+id,add:1,_i:"add-"+id});
 if(bank==="it"||bank==="wat"){q.s="us";q.k=q.k||"";q.m=q.m||1;q.pg=q.pg||"—"}
 if(bank==="ar2"||bank==="isl2"){q.ys=["إضافة"];q.m=q.m||1;q.x=1;q.s=0;q.k=q.k||""}
 if(bank==="isl2")q.sk=q.sk||"u";if(bank==="bank"){q.s="a";q.v=q.v||2}if(bank==="isl"){q.y=q.y||"إضافة";q.s=q.s||"r";q.src=q.src||"—";q.w=0}return q};
S.patchBank=function(bank){var B=BANKS[bank],v=W[B.v];if(!Array.isArray(v)||B.done)return false;B.done=1;var ed=obj(obj(S.edits.q)[bank]),ad=obj(obj(S.edits.a)[bank]),any=false;
 if(isAdmin())S.listQ(bank).forEach(function(r){r.q._k=r.k});if(bank==="bank"||bank==="cards"||bank==="isl")v.forEach(function(q,i){q._i=i});
 if(Object.keys(ed).length)S.listQ(bank).forEach(function(r){var e=ed[r.k];if(!e||e.f!==r.q.q)return;any=true;if(e.x){r.list.splice(r.list.indexOf(r.q),1);return}Object.assign(r.q,obj(e.s))});
 var add=Object.keys(ad).sort().map(function(id){var q=S.addedQ(bank,id,ad[id]);q._k="add-"+id;return q});if(bank==="isl2")W.ISL2_ADD=add;else add.forEach(function(q){v.push(q)});
 return any||add.length>0};
if(!PANEL)D.addEventListener("load",function(e){var t=e.target;if(!t||t.nodeName!=="SCRIPT"||!t.src)return;var f=t.src.split("/").pop().split("?")[0];for(var k in BANKS)if(BANKS[k].f===f)S.patchBank(k)},true);

applyCfg();texts();

/* ---------- الجديد من القاعدة (طلب واحد خفيف، ولا يُطلب ملف التعديلات إلا إذا تغيّر) ---------- */
var t0=Date.now();
S.refresh=function(){return rest("site").then(function(c){if(c===undefined)return;c=obj(c);S.cfg=c;set(L,"tm.site",c);set(SS,"tm.siteAt",Date.now());applyCfg();
 if((c.erev||0)===(S.edits.rev||0))return;return rest("edits").then(function(e){if(e===undefined)return;e=obj(e);e.rev=c.erev||0;var old=S.edits;S.edits=e;set(L,"tm.edits",e);texts();
  // أسئلة هذه الصفحة تغيّرت بعد أن رُسمت: تُعاد الصفحة مرة واحدة فقط، وفي أول ثوانيها
  var hit=Object.keys(BANKS).some(function(b){return BANKS[b].done&&JSON.stringify([obj(old.q)[b],obj(old.a)[b]])!==JSON.stringify([obj(e.q)[b],obj(e.a)[b]])});
  if(hit&&Date.now()-t0<6000&&get(SS,"tm.rl","")!==FILE+e.rev){set(SS,"tm.rl",FILE+e.rev);location.reload()}})})};
if(W.fetch&&W.Promise&&navigator.onLine!==false&&!W.claude&&!PANEL&&(isAdmin()||Date.now()-get(SS,"tm.siteAt",0)>6e4))S.refresh();

// شريط التعديل للمدير فقط
if(isAdmin()&&!PANEL&&!LOGIN)ready(function(){var s=D.createElement("script");s.src="admin-edit.js?v=1";D.body.appendChild(s)});
})();
