// طريق المئة — طبقة الحسابات والحماية والتقدم والمرح (تُحمّل في آخر كل صفحة)
(function(){
"use strict";
if(window.TM)return;

/* ---------- أدوات أمان عامة ---------- */
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
// يزيل محارف التحكم واتجاه النص المخفية (تُستعمل للتلاعب بعرض النص) ويقص الطول
function clean(s,max){return String(s==null?"":s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F​-‏‪-‮⁦-⁩﻿]/g,"").trim().slice(0,max||500)}
var SCRIPT_BASE=(function(){var s=document.currentScript&&document.currentScript.src;return s?s.replace(/[^\/]*$/,""):""})();

/* ---------- الأدوات ---------- */
/* المواد وأقسامها: نفس الأقسام الأربعة في كل مادة */
var SUBJECTS={
 ar1:{t:"اللغة العربية (1)",home:"index.html#ar1",groups:[
  {k:"learn",t:"أفهم الدروس"},{k:"skill",t:"أتقن طريقة الإجابة"},{k:"memo",t:"أحفظ وأثبّت"},{k:"test",t:"أستعد للاختبار"},{k:"me",t:"حسابي"}],
  tools:[
  {f:"texts.html",k:"texts",t:"شرح النصوص الثمانية",e:"📜",g:"learn"},
  {f:"summaries.html",k:"summaries",t:"الملخصات",e:"🗺️",g:"learn"},
  {f:"people.html",k:"people",t:"الشخصيات وأدوارها",e:"👥",g:"learn"},
  {f:"schools.html",k:"schools",t:"المذاهب والمناهج",e:"🎭",g:"learn"},
  {f:"glossary.html",k:"glossary",t:"قاموس المصطلحات",e:"📚",g:"learn"},
  {f:"decoder.html",k:"decoder",t:"مفكك الأسئلة",e:"🔍",g:"skill"},
  {f:"relations.html",k:"relations",t:"العلاقات بين الجمل",e:"🔗",g:"skill"},
  {f:"reading.html",k:"reading",t:"النص الخارجي والقراءة",e:"📖",g:"skill"},
  {f:"memorize.html",k:"memorize",t:"الحفظ",e:"🧠",g:"memo"},
  {f:"cards.html",k:"cards",t:"بطاقات المراجعة",e:"🃏",g:"memo"},
  {f:"bank.html",k:"bank",t:"بنك الأسئلة",e:"🏦",g:"test"},
  {f:"exams.html",k:"exams",t:"اختبارات تجريبية",e:"⏱️",g:"test"}]},
 isl1:{t:"العلوم الإسلامية (1)",home:"index.html#isl1",groups:[
  {k:"learn",t:"أفهم الدروس"},{k:"skill",t:"أتقن طريقة الإجابة"},{k:"memo",t:"أحفظ وأثبّت"},{k:"test",t:"أستعد للاختبار"},{k:"me",t:"حسابي"}],
  tools:[
  {f:"isl-lessons.html",k:"isl-lessons",t:"بطاقات الدروس",e:"📗",g:"learn"},
  {f:"isl-keys.html",k:"isl-keys",t:"مفاتيح الأسئلة العليا",e:"🔍",g:"skill"},
  {f:"isl-situations.html",k:"isl-situations",t:"مدرّب المواقف",e:"🧭",g:"skill"},
  {f:"isl-memorize.html",k:"isl-memorize",t:"الحفظ: سورة النور والأحاديث",e:"🧠",g:"memo"},
  {f:"isl-people.html",k:"isl-people",t:"الشخصيات والأدوار",e:"👥",g:"memo"},
  {f:"isl-bank.html",k:"isl-bank",t:"تجميعة أسئلة الوزارة",e:"🗂️",g:"test"},
  {f:"isl-exam.html",k:"isl-exam",t:"اختبار تجريبي",e:"⏱️",g:"test"}]},
 isl2:{t:"العلوم الإسلامية (2)",home:"index.html#isl2",groups:[
  {k:"learn",t:"أفهم الدروس"},{k:"skill",t:"أتقن طريقة الإجابة"},{k:"memo",t:"أحفظ وأثبّت"},{k:"test",t:"أستعد للاختبار"},{k:"me",t:"حسابي"}],
  tools:[
  {f:"isl2-mirath.html",k:"isl2-mirath",t:"مختبر الميراث",e:"⚖️",g:"learn"},
  {f:"isl2-hajj.html",k:"isl2-hajj",t:"رحلة الحج",e:"🕋",g:"learn"},
  {f:"isl2-mizan.html",k:"isl2-mizan",t:"ميزان العقيدة",e:"🧭",g:"learn"},
  {f:"isl2-zakat.html",k:"isl2-zakat",t:"مدرّب الزكاة",e:"🌾",g:"skill"},
  {f:"isl2-lessons.html",k:"isl2-lessons",t:"بطاقات الدروس",e:"📕",g:"memo"},
  {f:"isl2-center.html",k:"isl2-center",t:"مركز الاختبارات",e:"📝",g:"test"}]},
 ar2:{t:"اللغة العربية (2)",home:"index.html#ar2",groups:[
  {k:"learn",t:"أتعلّم"},{k:"test",t:"أستعد للاختبار"},{k:"me",t:"حسابي"}],
  tools:[
  {f:"ar2-signs.html",k:"ar2-signs",t:"علامات الإعراب",e:"✏️",g:"learn"},
  {f:"ar2-center.html",k:"ar2-center",t:"أداة الاختبارات",e:"📘",g:"test"}]},
 it:{t:"تقنية المعلومات",home:"index.html#it",groups:[
  {k:"learn",t:"أفهم الدروس"},{k:"test",t:"أستعد للاختبار"},{k:"me",t:"حسابي"}],
  tools:[
  {f:"it-summaries.html",k:"it-summaries",t:"ملخصات الدروس",e:"📒",g:"learn"},
    {f:"it-maps.html",k:"it-maps",t:"الخرائط الذهنية",e:"🧠",g:"learn"},
  {f:"it-bank.html",k:"it-bank",t:"بنك الأسئلة",e:"💻",g:"test"}]},
 wat:{t:"هذا وطني",home:"index.html#wat",groups:[
  {k:"learn",t:"أفهم الدروس"},{k:"test",t:"أستعد للاختبار"},{k:"me",t:"حسابي"}],
  tools:[
  {f:"wat-summaries.html",k:"wat-summaries",t:"ملخصات الدروس",e:"📒",g:"learn"},
  {f:"wat-bank.html",k:"wat-bank",t:"بنك الأسئلة",e:"🏰",g:"test"}]}
};
var ME=[{f:"profile.html",k:"profile",t:"لوحتي وتقدّمي",e:"🏆",g:"me"},{f:"feedback.html",k:"feedback",t:"بلّغ عن خطأ",e:"🐞",g:"me"}];
function subjOf(f){return /^wat-/.test(f)?"wat":/^it-/.test(f)?"it":/^ar2-/.test(f)?"ar2":/^isl2-/.test(f)?"isl2":/^isl-/.test(f)?"isl1":"ar1"}
var SUBJ=subjOf(pageFile()),GROUPS=SUBJECTS[SUBJ].groups;
var TOOLS=[{f:"index.html",k:"index",t:"الرئيسية",e:"🏠",g:""}].concat(SUBJECTS.ar1.tools,SUBJECTS.isl1.tools,SUBJECTS.isl2.tools,SUBJECTS.ar2.tools,SUBJECTS.it.tools,SUBJECTS.wat.tools,ME);
function subjTools(){return SUBJECTS[SUBJ].tools.concat(ME)}
function pageFile(){var p=decodeURIComponent(location.pathname.split("/").pop()||"");if(/\.html$/.test(p))return p;var cur=document.querySelector('.topbar nav a[aria-current="page"]');if(cur)return cur.getAttribute("href");return "index.html";}
var FILE=pageFile();
var KEY=(document.body.dataset.tool)||(/^text-/.test(FILE)?"texts":FILE.replace(".html",""));
document.body.dataset.tool=KEY;

/* ---------- تخزين آمن ---------- */
function mkLS(store){return {get:function(k,d){try{var v=store().getItem(k);if(v==null)return d;var o=JSON.parse(v);return o==null?d:o}catch(e){return d}},set:function(k,v){try{store().setItem(k,JSON.stringify(v))}catch(e){}},del:function(k){try{store().removeItem(k)}catch(e){}}}}
var LS=mkLS(function(){return localStorage}),SS=mkLS(function(){return sessionStorage});

/* ---------- العبارات ---------- */
var FALLBACK={good:["أحسنت! 👏","بارك الله فيك! 💪"],bad:["لا بأس، ستصيبها في المرة القادمة 😅"],level:["ارتقيت مستوى! 🚀"],hi:["أهلًا وسهلًا"]};
function PH(){return window.TM_PHRASES||FALLBACK}
var LINES={get good(){return PH().good||FALLBACK.good},get bad(){return PH().bad||FALLBACK.bad},get level(){return PH().level||FALLBACK.level},get hi(){return PH().hi||FALLBACK.hi}};
function pick(a){return a[Math.floor(Math.random()*a.length)]}
// اختيار بدون تكرار قريب
// لا تتكرر العبارة حتى يرى الطالب كل عبارات نوعها، ويُحفظ ذلك على جهازه بين الزيارات
function pickFresh(cat,arr){var k="tm.seen."+cat,seen=LS.get(k,[]);if(!Array.isArray(seen))seen=[];var last=seen[seen.length-1],pool=[];arr.forEach(function(_,i){if(seen.indexOf(i)<0)pool.push(i)});if(!pool.length){seen=[];arr.forEach(function(_,i){if(i!==last||arr.length<2)pool.push(i)})}var i=pick(pool);seen.push(i);LS.set(k,seen);return arr[i]}

/* ---------- الأصوات (بدون ملفات) ---------- */
var AC=null,muted=LS.get("tm.muted",false);
function ac(){if(muted)return null;try{if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C();}if(AC.state==="suspended")AC.resume();return AC}catch(e){return null}}
function tone(f,t0,d,type,vol,f2){var a=ac();if(!a)return;var o=a.createOscillator(),g=a.createGain(),t=a.currentTime+t0;o.type=type||"sine";o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol||.18,t+.015);g.gain.exponentialRampToValueAtTime(0.0001,t+d);o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+d+.05);}
/* أصوات الإجابة: كل صوت نغمات [تردد، بداية، طول، نوع، علو، تردد النهاية]. لا يتكرر صوت حتى تُسمع بقية الأصوات */
var OK=[
 [[784,0,.16,"triangle"],[1175,.09,.22,"triangle"]],
 [[659,0,.12,"triangle",.16],[831,.07,.12,"triangle",.16],[988,.14,.26,"triangle",.17]],
 [[1319,0,.4,"sine",.13],[1976,.1,.5,"sine",.09]],
 [[523,0,.1,"sine",.17,784],[1047,.1,.24,"sine",.15]],
 [[988,0,.08,"square",.045],[1319,.08,.32,"square",.045]],
 [[587,0,.3,"triangle",.1],[740,0,.3,"triangle",.09],[880,.02,.36,"triangle",.1]],
 [[1568,0,.09,"sine",.11],[2093,.07,.09,"sine",.1],[2637,.14,.3,"sine",.07]],
 [[440,0,.09,"triangle",.17],[659,.08,.09,"triangle",.17],[880,.16,.28,"triangle",.16]],
 [[698,0,.35,"sine",.14],[1397,.02,.28,"sine",.06],[1047,.13,.4,"sine",.12]],
 [[880,0,.07,"triangle",.15],[880,.1,.07,"triangle",.15],[1175,.2,.26,"triangle",.17]]
],NO=[
 [[220,0,.18,"sawtooth",.07],[170,.12,.24,"sawtooth",.06]],
 [[392,0,.14,"triangle",.13],[311,.12,.26,"triangle",.12]],
 [[330,0,.32,"sine",.17,196]],
 [[262,0,.09,"square",.05],[247,.12,.2,"square",.045]],
 [[440,0,.1,"triangle",.11],[370,.1,.1,"triangle",.11],[294,.2,.26,"triangle",.11]],
 [[196,0,.12,"sine",.2],[196,.16,.2,"sine",.17]],
 [[523,0,.12,"sine",.1,392],[349,.13,.28,"sine",.13,277]]
],bag={},lastSnd={};
function play(k,set){var b=bag[k];if(!b||!b.length){b=bag[k]=set.map(function(_,i){return i});for(var i=b.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),x=b[i];b[i]=b[j];b[j]=x}if(b[b.length-1]===lastSnd[k])b.unshift(b.pop())}var n=lastSnd[k]=b.pop();set[n].forEach(function(a){tone.apply(null,a)})}
var SND={
 correct:function(){play("ok",OK)},
 wrong:function(){play("no",NO)},
 level:function(){[523,659,784,1047].forEach(function(f,i){tone(f,i*.09,.25,"triangle",.16)})},
 win:function(){[523,659,784,1047,1319].forEach(function(f,i){tone(f,i*.08,.3,"square",.06)});tone(1568,.45,.5,"triangle",.14)},
 click:function(){tone(1500,0,.045,"sine",.05)},
 tap:function(){tone(900,0,.05,"triangle",.06,1200)},
 open:function(){tone(520,0,.11,"sine",.08,880)},
 close:function(){tone(820,0,.1,"sine",.07,480)},
 nav:function(){tone(660,0,.07,"triangle",.06);tone(990,.05,.08,"triangle",.05)},
 toggle:function(){tone(700,0,.05,"square",.04);tone(1050,.04,.05,"square",.035)},
 chime:function(){tone(1319,0,.35,"sine",.08);tone(1760,.08,.4,"sine",.06)},
 whoosh:function(){tone(300,0,.25,"sine",.05,1400)}
};

/* ---------- مؤثرات بصرية ---------- */
var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
function confetti(n){if(reduce)return;var c=document.createElement("canvas");c.className="tm-confetti";document.body.appendChild(c);var x=c.getContext("2d"),dp=window.devicePixelRatio||1,W=c.width=innerWidth*dp,H=c.height=innerHeight*dp;var cols=["#f4b860","#ec8f3c","#ffd98a","#fff3cf","#c46a12","#2f3b78","#8f9be0","#3f6e52"];var P=[];for(var i=0;i<(n||140);i++)P.push({x:W/2+(Math.random()-.5)*W*.3,y:H*.35,vx:(Math.random()-.5)*16*dp,vy:(-Math.random()*14-4)*dp,s:(4+Math.random()*6)*dp,r:Math.random()*6,vr:(Math.random()-.5)*.3,c:pick(cols)});var t=0;(function f(){t++;x.clearRect(0,0,W,H);P.forEach(function(p){p.vy+=.45*dp;p.x+=p.vx;p.y+=p.vy;p.r+=p.vr;x.save();x.translate(p.x,p.y);x.rotate(p.r);x.fillStyle=p.c;x.fillRect(-p.s/2,-p.s/3,p.s,p.s*.66);x.restore();});if(t<110)requestAnimationFrame(f);else c.remove();})();}
var toastT=null;
function toast(msg,kind,ms){var old=document.querySelector(".tm-toast");if(old)old.remove();var d=document.createElement("div");d.className="tm-toast"+(kind?" "+kind:"");d.setAttribute("role","status");d.textContent=msg;document.body.appendChild(d);clearTimeout(toastT);toastT=setTimeout(function(){d.remove()},ms||2600);}
function fly(text,el){if(reduce)return;var r=el&&el.getBoundingClientRect?el.getBoundingClientRect():{left:innerWidth/2,top:innerHeight/2,width:0};var d=document.createElement("div");d.className="tm-xpfly";d.textContent=text;d.style.left=(r.left+r.width/2-20)+"px";d.style.top=(r.top-10)+"px";document.body.appendChild(d);setTimeout(function(){d.remove()},1000);}
function fx(el,cls){if(!el||reduce)return;el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);setTimeout(function(){el.classList.remove(cls)},900);}

/* ---------- التشفير ---------- */
function hex(buf){return Array.prototype.map.call(new Uint8Array(buf),function(b){return("0"+b.toString(16)).slice(-2)}).join("")}
function hasCrypto(){return !!(window.crypto&&crypto.subtle&&crypto.getRandomValues)}
function sha(s){return crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)).then(hex)}
var ITER=210000;
function pbkdf2(pass,saltHex,it){var salt=new Uint8Array(saltHex.match(/../g).map(function(h){return parseInt(h,16)}));return crypto.subtle.importKey("raw",new TextEncoder().encode(pass),"PBKDF2",false,["deriveBits"]).then(function(k){return crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:salt,iterations:it||ITER},k,256)}).then(hex)}
function salt16(){var a=new Uint8Array(16);crypto.getRandomValues(a);return hex(a)}
// مقارنة لا تتأثر بالتوقيت
function same(a,b){a=String(a);b=String(b);if(a.length!==b.length)return false;var r=0;for(var i=0;i<a.length;i++)r|=a.charCodeAt(i)^b.charCodeAt(i);return r===0}
function verify(rec,pass){if(rec.it)return pbkdf2(pass,rec.salt,rec.it).then(function(h){return same(h,rec.hash)});return sha(rec.salt+":"+pass).then(function(h){return same(h,rec.hash)})}
function uid(name){return "u"+hex(new TextEncoder().encode(String(name).toLowerCase())).slice(0,120)}
var ADMIN={user:"zaid",salt:"bbaea0691163819ea2af1465fdabe1b3",it:210000,hash:""};

/* ---------- قاعدة البيانات ---------- */
var cloud={db:null,user:null,vid:null,write:null,admin:false,ready:null,fb:false};
/* Firebase: يعمل تلقائيًا إذا وُجد ملف fb-config.js بإعدادات المشروع (خارج claude.ai) */
var FB=null;
function loadJS(src){return new Promise(function(res,rej){var s=document.createElement("script");s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s)})}
function setFbUser(u){cloud.fbUser=u||null;cloud.vid=u?u.uid:null;cloud.write=!!u;var ae=FB&&FB.cfg.adminEmail;cloud.admin=!!(u&&ae&&u.email&&u.email.toLowerCase()===String(ae).toLowerCase())}
function fbEmail(name,v){var u=uid(name),d=(FB&&FB.cfg.userDomain)||"students.tariq-almiah.app";// الجزء قبل @ حده 64 حرفًا: الأسماء العربية الطويلة يُنقل باقيها إلى النطاق
 return u.slice(0,60)+"@"+(u.length>60?u.slice(60)+".":"")+(v>1?"r"+v+".":"")+d}
var NET="ما قدرنا نوصل لقاعدة البيانات. تأكد من الإنترنت وحاول مرة ثانية.";
function isNet(e){return !!e&&/network-request-failed|unavailable|deadline-exceeded|timeout/.test(e.code||"")}
// قراءة صارمة: null يعني غير موجود فعلًا، والخطأ يُرمى ولا يُعامل كأنه فراغ
function sGet(path){return cloud.db.doc(path).get().then(function(s){return s.exists?JSON.parse(JSON.stringify(s.data())):null})}
function fbStart(){return loadJS(SCRIPT_BASE+"fb-config.js?v="+Math.floor(Date.now()/6e4)).then(function(){var c=window.TM_FB;if(!c||!c.apiKey||/PASTE|ضع/.test(c.apiKey))return null;var b="https://www.gstatic.com/firebasejs/10.12.2/";
 return loadJS(b+"firebase-app-compat.js").then(function(){return Promise.all([loadJS(b+"firebase-auth-compat.js"),loadJS(b+"firebase-firestore-compat.js")])}).then(function(){var app=firebase.apps.length?firebase.app():firebase.initializeApp(c);FB={app:app,auth:firebase.auth(),db:firebase.firestore(),cfg:c};cloud.fb=true;cloud.db=FB.db;
  return new Promise(function(res){var un=FB.auth.onAuthStateChanged(function(u){un();setFbUser(u);res(cloud)})})})}).catch(function(){return null})}
function fbMsg(e){var c=e&&e.code||"";if(c==="auth/email-already-in-use")return "هذا الاسم محجوز لطالب ثاني. اختر اسمًا ثانيًا.";if(c==="auth/network-request-failed")return "تأكد من اتصالك بالإنترنت وحاول مرة ثانية.";if(c==="auth/too-many-requests")return "محاولات كثيرة 🔒 انتظر قليلًا وحاول مرة ثانية.";return "اسم المستخدم أو كلمة المرور غلط 🙈"}
cloud.ready=(function(){if(!window.claude||!claude.use)return fbStart().then(function(c){return c||cloud});return Promise.all([claude.use("db").catch(function(){return null}),claude.use("user").catch(function(){return null})]).then(function(r){cloud.db=r[0];cloud.user=r[1];if(!cloud.user)return cloud;var w=null,ad=false;try{w=cloud.user.can("data.write")}catch(e){}try{ad=cloud.user.canEdit()}catch(e){}return Promise.all([w,ad]).then(function(v){cloud.write=v[0];cloud.admin=!!v[1];return cloud.user.id?cloud.user.id():null}).then(function(id){cloud.vid=id&&/^[A-Za-z0-9_\-.~:@+]{1,200}$/.test(id)?id:null;return cloud}).catch(function(){return cloud})}).catch(function(){return cloud})})();
function canWrite(){return !!cloud.db&&cloud.write!==false&&!!cloud.vid}
function cGet(path){return cloud.ready.then(function(){if(!cloud.db)return null;return cloud.db.doc(path).get().then(function(s){return s.exists?JSON.parse(JSON.stringify(s.data())):null}).catch(function(){return null})})}
function cSet(path,data){return cloud.ready.then(function(){if(!canWrite())return false;return cloud.db.doc(path).set(data).then(function(){return true}).catch(function(e){if(e&&e.code==="invalid_argument")cloud.write=false;return false})})}
// خزنة المستخدم: مستند واحد خاص بكل حساب claude (لا يقرؤه غيره إلا المشرف)
var vaultQ=Promise.resolve();
function vaultUpdate(fn){vaultQ=vaultQ.then(function(){return cloud.ready}).then(function(){if(!canWrite()||!mine())return false;var p="vault/"+cloud.vid;return sGet(p).then(function(v){v=v||{accounts:{},progress:{}};v.accounts=v.accounts||{};v.progress=v.progress||{};fn(v);v.updated=Date.now();return cSet(p,v)})}).catch(function(){return false});return vaultQ}
// هل حساب Firebase المفتوح على هذا الجهاز هو حساب الطالب نفسه؟
function mine(){if(!FB)return true;var u=cloud.fbUser,n=session&&!session.admin?session.user:null;if(!u||!u.email||cloud.admin)return false;return !n||u.email.toLowerCase().split("@")[0]===uid(n).slice(0,60).toLowerCase()}
function vaultGet(){return cloud.ready.then(function(){if(!cloud.vid)return null;return cGet("vault/"+cloud.vid)})}

/* ---------- الحسابات ---------- */
var RESERVED=/^(zaid|mudeer|admin|administrator|root|system|null|undefined|guest|ضيف|مدير|المدير|مشرف|المشرف|__proto__|prototype|constructor)$/i;
var WEAK=["123456","1234567","12345678","123456789","1234567890","111111","000000","654321","abc123","abcdef","password","passw0rd","qwerty","qwerty123","123123","112233","121212","696969","iloveyou","oman123","oman2026","asdfgh"];
function validName(u){return /^[A-Za-z0-9_.ء-ي٠-٩]{3,20}$/.test(u)&&!RESERVED.test(u)&&!/^[._]|[._]$/.test(u)}
// لوحة الجوال العربية تكتب ٤٨٢١ والإنجليزية 4821: نحفظها بصيغة واحدة
function ascii(p){return String(p||"").replace(/[٠-٩]/g,function(c){return "٠١٢٣٤٥٦٧٨٩".indexOf(c)})}
function fbIn(em,p){return FB.auth.signInWithEmailAndPassword(em,p).then(function(c){return {user:c.user,pass:p}},function(e){var q=ascii(p);if(q===p||isNet(e)||e&&e.code==="auth/too-many-requests")throw e;return FB.auth.signInWithEmailAndPassword(em,q).then(function(c){return {user:c.user,pass:q}},function(e2){throw isNet(e2)?e2:e})})}
function passProblem(p,user){p=ascii(p);if(p.length<8)return "كلمة المرور 8 أحرف على الأقل.";if(p.length>64)return "كلمة المرور طويلة جدًا (64 حرفًا كحد أقصى).";if(WEAK.indexOf(p.toLowerCase())>=0||/^(.)\1+$/.test(p))return "كلمة المرور سهلة جدًا ويمكن تخمينها 😅 اختر غيرها.";if(user&&p.toLowerCase().indexOf(String(user).toLowerCase())>=0)return "لا تحط اسم المستخدم داخل كلمة المرور.";if(!/[0-9]/.test(p)||!/[^0-9]/.test(p))return "خلّ كلمة المرور فيها حروف وأرقام مع بعض.";return ""}
function strength(p){p=String(p||"");var s=0;if(p.length>=8)s++;if(p.length>=12)s++;if(/[0-9]/.test(p)&&/[^0-9]/.test(p))s++;if(/[A-Z]/.test(p)&&/[a-z]/.test(p)||/[ء-ي]/.test(p)&&/[A-Za-z]/.test(p))s++;if(/[^A-Za-z0-9ء-ي]/.test(p))s++;if(WEAK.indexOf(p.toLowerCase())>=0)s=0;return Math.min(4,s)}
function key(u){return "n:"+String(u).toLowerCase()}
function accounts(){var a=LS.get("tm.accounts2",null);if(a&&typeof a==="object")return a;// ترحيل الصيغة القديمة
 var old=LS.get("tm.accounts",{}),n={};Object.keys(old||{}).forEach(function(k){var r=old[k];if(r&&r.name&&validName(r.name))n[key(r.name)]={name:r.name,salt:r.salt,hash:r.hash,email:r.email||"",created:r.created||Date.now()}});LS.set("tm.accounts2",n);LS.del("tm.accounts");return n}
function getAcc(u){var a=accounts(),k=key(u);return Object.prototype.hasOwnProperty.call(a,k)?a[k]:null}
function putAcc(rec){var a=accounts();a[key(rec.name)]=rec;LS.set("tm.accounts2",a)}
// الجلسة
var SESSION_DAYS=365;
function loadSession(){var adm=SS.get("tm.admin",null);if(adm&&adm.exp>Date.now())return {user:ADMIN.user,admin:true,exp:adm.exp};var s=LS.get("tm.session",null);if(!s||!s.user||s.admin)return null;if(!s.exp)s.exp=Date.now()+SESSION_DAYS*864e5;if(s.exp<Date.now()){LS.del("tm.session");return null}if(!getAcc(s.user)){LS.del("tm.session");return null}
 // نفس الجهاز يبقى على نفس الحساب: تتجدد الجلسة مع كل يوم يدخل فيه
 if(!s.short&&s.exp-Date.now()>864e5&&s.exp-Date.now()<(SESSION_DAYS-1)*864e5){s.exp=Date.now()+SESSION_DAYS*864e5;LS.set("tm.session",s)}return s}
var session=loadSession();
function who(){return session&&!session.admin?session.user:"guest"}
function isAdmin(){return !!(session&&session.admin)}
function siteCfg(){return window.TM_SITE&&TM_SITE.cfg||{}}
function isAdminName(u){u=String(u).toLowerCase();return u===ADMIN.user||(!!siteCfg().adminName&&u===String(siteCfg().adminName).toLowerCase())}
// قفل المحاولات الفاشلة
function lockState(){var l=LS.get("tm.lock",{n:0,until:0});return l}
function lockLeft(){var l=lockState();return Math.max(0,Math.ceil((l.until-Date.now())/1000))}
function failed(){var l=lockState();l.n=(l.n||0)+1;if(l.n>=5){var secs=Math.min(900,30*Math.pow(2,l.n-5));l.until=Date.now()+secs*1000}LS.set("tm.lock",l);return l}
function okLogin(){LS.del("tm.lock")}
function lockedMsg(){var s=lockLeft();return s>0?("محاولات كثيرة غلط 🔒 انتظر "+(s>=60?Math.ceil(s/60)+" دقيقة":s+" ثانية")+" وجرب مرة ثانية."):""}
function err(e){return typeof e==="string"?e:"صار خطأ غير متوقع. حاول مرة ثانية."}
var Auth={
 current:function(){return session},
 isAdmin:isAdmin,
 strength:strength,passProblem:passProblem,validName:validName,
 register:function(user,pass,email,remember){pass=ascii(pass);user=clean(user,20);email=clean(email,120);
  if(!hasCrypto())return Promise.reject("متصفحك قديم وما يدعم التشفير. حدّثه أو جرّب متصفح ثاني.");
  if(siteCfg().signup===false)return Promise.reject("التسجيل مقفل حاليًا 🔒 كلّم المشرف عشان يفتحه لك.");
  if(isAdminName(user))return Promise.reject("هذا الاسم محجوز. اختر اسمًا ثانيًا.");
  if(!validName(user))return Promise.reject("اسم المستخدم من 3 إلى 20 حرفًا: عربي أو إنجليزي أو أرقام أو _ . (بدون مسافات).");
  var pp=passProblem(pass,user);if(pp)return Promise.reject(pp);
  if(email&&!/^[^\s@<>"']{1,64}@[^\s@<>"']{1,100}\.[A-Za-zء-ي]{2,20}$/.test(email))return Promise.reject("الإيميل مكتوب بشكل غير صحيح، أو اتركه فاضي.");
  if(getAcc(user))return Promise.reject("هذا الاسم مستخدم على هذا الجهاز. جرّب اسمًا ثانيًا أو سجّل دخول.");
  var nameDoc="names/"+uid(user);
  return cloud.ready.then(function(){if(!cloud.db)throw NET;return FB?sGet(nameDoc):null}).then(function(ex){if(ex)throw "هذا الاسم محجوز لطالب ثاني. اختر اسمًا ثانيًا.";if(!FB)return;
   return FB.auth.createUserWithEmailAndPassword(fbEmail(user),pass).catch(function(e){if(!e||e.code!=="auth/email-already-in-use")throw e;
    // محاولة سابقة انقطع فيها الإنترنت قبل حفظ الاسم: نفس كلمة المرور تكمل التسجيل
    return FB.auth.signInWithEmailAndPassword(fbEmail(user),pass).catch(function(e2){throw isNet(e2)?e2:e})}).then(function(cr){setFbUser(cr.user)})
  }).then(function(){var s=salt16();return pbkdf2(pass,s,ITER).then(function(h){
   var rec={name:user,salt:s,it:ITER,hash:h,email:email,created:Date.now()},v={accounts:{},progress:{},updated:Date.now()};v.accounts[key(user)]=rec;
   var save;if(FB){var b=cloud.db.batch();b.set(cloud.db.doc(nameDoc),{owner:cloud.vid,at:Date.now()});b.set(cloud.db.doc("vault/"+cloud.vid),v);save=b.commit()}
   else save=canWrite()?cSet(nameDoc,{owner:cloud.vid,at:Date.now()}).then(function(){return vaultUpdate(function(x){x.accounts[key(user)]=rec})}):Promise.resolve();
   return save.then(function(){putAcc(rec);var guest=Prog.load("guest");setSession(user,remember);Prog.adopt(guest);badge("join");return session})})}).catch(function(e){throw typeof e==="string"?e:isNet(e)?NET:e&&/^auth\//.test(e.code||"")?fbMsg(e):"ما انحفظ الحساب في قاعدة البيانات. تأكد من الإنترنت وحاول مرة ثانية."})},
 login:function(user,pass,remember){user=clean(user,40);var lm=lockedMsg();if(lm)return Promise.reject(lm);
  if(!hasCrypto())return Promise.reject("متصفحك قديم وما يدعم التشفير. حدّثه أو جرّب متصفح ثاني.");
  if(isAdminName(user)){return cloud.ready.then(function(){if(!FB||!FB.cfg.adminEmail)throw {code:"no-firebase"};return FB.auth.signInWithEmailAndPassword(FB.cfg.adminEmail,String(pass||""))}).then(function(c){setFbUser(c.user);if(!cloud.admin)throw {code:"not-admin"};okLogin();var exp=Date.now()+2*36e5;SS.set("tm.admin",{exp:exp});session={user:ADMIN.user,admin:true,exp:exp};return session}).catch(function(e){var c=e&&e.code||"";if(c==="auth/network-request-failed"||c==="no-firebase")throw "ما قدرت أتصل بقاعدة البيانات. تأكد من الإنترنت وحدّث الصفحة.";failed();var lm=lockedMsg();if(lm)throw lm;if(c==="auth/too-many-requests")throw "Firebase وقّف المحاولات مؤقتًا 🔒 انتظر شوي وجرّب.";if(c==="auth/user-disabled")throw "حساب المدير موقوف في Firebase.";throw "اسم المستخدم أو كلمة المرور غلط 🙈 ("+(c||"x")+")"})}
  var BAD="اسم المستخدم أو كلمة المرور غلط 🙈",local=getAcc(user);pass=String(pass||"");
  function wrong(m){failed();throw lockedMsg()||m||BAD}
  function fresh(old){var s=salt16();return pbkdf2(pass,s,ITER).then(function(h){return {name:old&&old.name||user,salt:s,it:ITER,hash:h,email:old&&old.email||"",created:old&&old.created||Date.now()}})}
  function enter(rec){okLogin();putAcc(rec);setSession(rec.name,remember);return Prog.pull().then(function(){return session})}
  // بلا اتصال: الحساب الموجود على هذا الجهاز يدخل بكلمة مروره المحفوظة عليه
  function offline(){if(!local)throw NET;return verify(local,pass).then(function(ok){return ok||ascii(pass)!==pass&&verify(local,ascii(pass))}).then(function(ok){return ok?enter(local):wrong()})}
  return cloud.ready.then(function(){
   if(!FB){if(!cloud.db)return offline();return Promise.resolve(local||vaultGet().then(function(v){return v&&v.accounts&&Object.prototype.hasOwnProperty.call(v.accounts,key(user))?v.accounts[key(user)]:null})).then(function(r){return r&&r.salt&&r.hash?verify(r,pass).then(function(ok){return ok?enter(r):wrong()}):wrong()})}
   var nm=null;return sGet("names/"+uid(user)).then(function(x){nm=x||false}).catch(function(){}).then(function(){return fbIn(fbEmail(user,nm&&nm.v),pass)}).then(function(c){pass=c.pass;return c},function(e){
    if(isNet(e))return null;if(e&&e.code==="auth/too-many-requests")throw fbMsg(e);if(!local||!pass)return wrong();
    return verify(local,pass).then(function(ok){if(!ok)return wrong();if(nm)throw "كلمة مرور هذا الحساب تغيّرت، أو الاسم محجوز لطالب ثاني. جرّب كلمة المرور الجديدة أو كلّم المشرف.";
     // حساب قديم محفوظ على هذا الجهاز فقط: نسجّله في قاعدة البيانات بنفس الاسم وكلمة المرور
     return FB.auth.createUserWithEmailAndPassword(fbEmail(user),pass).catch(function(e2){if(isNet(e2))return null;throw e2&&e2.code==="auth/email-already-in-use"?"هذا الاسم مسجّل بكلمة مرور ثانية. جرّبها أو كلّم المشرف.":fbMsg(e2)})})
   }).then(function(c){if(!c)return offline();setFbUser(c.user);var vp="vault/"+cloud.vid,read=true;
    return sGet(vp).catch(function(){read=false;return null}).then(function(v){var r=v&&v.accounts&&Object.prototype.hasOwnProperty.call(v.accounts,key(user))?v.accounts[key(user)]:null,base=r||local;
     // Firebase قبل كلمة المرور، فهي الصحيحة: نحدّث نسخة هذا الجهاز بها
     return (base&&base.it&&base.salt?verify(base,pass):Promise.resolve(false)).then(function(ok){return ok?base:fresh(base)}).then(function(rec){
      var jobs=[];if(read&&(!r||r.hash!==rec.hash))jobs.push(vaultUpdate(function(x){x.accounts[key(rec.name)]=rec}));
      if(nm===false)jobs.push(cSet("names/"+uid(user),{owner:cloud.vid,at:Date.now()}));
      return Promise.all(jobs).then(function(){return enter(rec)}).then(function(s){var p=Prog.load();if(p.xp)Prog.push(p);return s})})})})
  }).catch(function(e){throw err(e)})},
 logout:function(){if(FB)FB.auth.signOut().then(function(){setFbUser(null)}).catch(function(){});session=null;LS.del("tm.session");SS.del("tm.admin");LS.set("tm.noauto",1);try{navigator.credentials.preventSilentAccess().catch(function(){})}catch(e){}},
 // الدخول التلقائي: لو ضاعت الجلسة من الجهاز نرجّع آخر حساب دخل منه، من غير كتابة شيء.
 // لا يعمل بعد الخروج باليد، ولا لمن ألغى «تذكّرني»، ولا لحساب المدير.
 auto:function(busy){if(session)return Promise.resolve(session);if(LS.get("tm.noauto",0)||navigator.onLine===false)return Promise.resolve(null);
  return cloud.ready.then(function(){var u=cloud.fbUser;if(!FB||cloud.admin||busy&&busy())return null;if(!u||!u.email)return null;
   return sGet("vault/"+cloud.vid).then(function(v){var a=v&&v.accounts||{},lp=u.email.toLowerCase().split("@")[0],rec=null;Object.keys(a).forEach(function(k){var r=a[k];if(r&&r.name&&r.salt&&r.hash&&validName(r.name)&&uid(r.name).slice(0,60).toLowerCase()===lp)rec=r});
    if(!rec||busy&&busy())return null;putAcc(rec);setSession(rec.name,true);return Prog.pull().then(function(){return session})})}).catch(function(){return null}).then(function(s){if(s||!FB||cloud.admin||busy&&busy())return s;
   // كلمة المرور التي حفظها الطالب في المتصفح نفسه (كروم وأمثاله)، مرة واحدة في كل تبويب
   if(!window.PasswordCredential||!navigator.credentials||SS.get("tm.cred",0))return null;SS.set("tm.cred",1);
   return navigator.credentials.get({password:true,mediation:"optional"}).then(function(c){if(!c||!c.password||isAdminName(c.id)||busy&&busy())return null;return Auth.login(c.id,c.password,true)}).catch(function(){return null})})},
 // بعد دخول ناجح: المتصفح يحفظ كلمة المرور، ونطلب منه ألا يمسح بيانات الموقع من نفسه
 keep:function(user,pass){try{if(navigator.storage&&navigator.storage.persist&&!/firefox/i.test(navigator.userAgent))navigator.storage.persist().catch(function(){})}catch(e){}
  try{if(window.PasswordCredential&&session&&!session.admin&&!session.short)navigator.credentials.store(new PasswordCredential({id:session.user,name:session.user,password:ascii(pass)})).catch(function(){})}catch(e){}},
 // هل الاسم متاح؟ null = ما قدرنا نعرف (بلا إنترنت)
 nameFree:function(u){u=clean(u,20);if(!validName(u)||isAdminName(u))return Promise.resolve({ok:false,bad:true,sug:[]});
  return cloud.ready.then(function(){if(!FB)return null;return sGet("names/"+uid(u)).then(function(x){if(!x&&!getAcc(u))return {ok:true,sug:[]};
   var n=function(){return 10+crypto.getRandomValues(new Uint8Array(1))[0]%90},c=[u.slice(0,17)+"_"+n(),u.slice(0,18)+n()].filter(validName);
   return Promise.all(c.map(function(k){return sGet("names/"+uid(k)).then(function(y){return y?null:k})})).then(function(r){return {ok:false,sug:r.filter(Boolean)}})})}).catch(function(){return null})},
 changePassword:function(oldp,newp){if(!session||session.admin)return Promise.reject("هذا الخيار للطلاب فقط.");var rec=getAcc(session.user);if(!rec)return Promise.reject("الحساب غير موجود على هذا الجهاز.");newp=ascii(newp);var pp=passProblem(newp,session.user);if(pp)return Promise.reject(pp);
  oldp=String(oldp||"");return cloud.ready.then(function(){if(!FB){if(cloud.db)return verify(rec,oldp).then(function(ok){if(!ok)throw "كلمة المرور الحالية غلط."});throw NET}
   return sGet("names/"+uid(session.user)).then(function(nm){return fbIn(fbEmail(session.user,nm&&nm.v),oldp)}).then(function(c){setFbUser(c.user);return c.user.updatePassword(newp)}).catch(function(e){throw isNet(e)?NET:e&&e.code==="auth/too-many-requests"?fbMsg(e):e&&/^auth\/(invalid-credential|wrong-password|user-not-found|invalid-login-credentials)$/.test(e.code)?"كلمة المرور الحالية غلط.":"ما تغيّرت كلمة المرور. تأكد من الإنترنت وحاول مرة ثانية."})
  }).then(function(){var s=salt16();return pbkdf2(newp,s,ITER).then(function(h){rec.salt=s;rec.it=ITER;rec.hash=h;delete rec.tmp;putAcc(rec);if(canWrite())vaultUpdate(function(v){v.accounts[key(rec.name)]=rec});return true})})},
 setEmail:function(email){if(!session||session.admin)return Promise.reject("هذا الخيار للطلاب فقط.");email=clean(email,120);if(email&&!/^[^\s@<>"']{1,64}@[^\s@<>"']{1,100}\.[A-Za-zء-ي]{2,20}$/.test(email))return Promise.reject("الإيميل مكتوب بشكل غير صحيح.");var rec=getAcc(session.user);if(!rec)return Promise.reject("الحساب غير موجود على هذا الجهاز.");rec.email=email;putAcc(rec);if(canWrite())vaultUpdate(function(v){v.accounts[key(rec.name)]=rec});return Promise.resolve(true)},
 email:function(){if(!session||session.admin)return"";var r=getAcc(session.user);return r?r.email||"":""},
 deleteLocal:function(){if(!session||session.admin)return;var a=accounts();delete a[key(session.user)];LS.set("tm.accounts2",a);LS.del(Prog.key());Auth.logout()},
 lockLeft:lockLeft
};
function setSession(user,remember){session={user:user,exp:Date.now()+(remember===false?1:SESSION_DAYS)*864e5};if(remember===false){session.short=1;LS.set("tm.noauto",1)}else LS.del("tm.noauto");LS.set("tm.session",session)}

/* ---------- التقدم ---------- */
function ymd(d){return d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2)}
function today(){return ymd(new Date())}
function blank(){return {xp:0,days:{},streak:0,last:"",done:{},best:{},badges:{},visits:{},daily:60}}
function num(n,max){n=Number(n);return isFinite(n)&&n>=0?Math.min(n,max||1e7):0}
var Prog={
 key:function(u){return "tm.p."+String(u||who()).toLowerCase()},
 load:function(u){var p=LS.get(Prog.key(u),null);if(!p||typeof p!=="object")p=blank();var b=blank();for(var k in b)if(!(k in p)||typeof p[k]!==typeof b[k])p[k]=b[k];p.xp=num(p.xp);return p},
 save:function(p){LS.set(Prog.key(),p);Prog.push(p)},
 adopt:function(g){if(!g||!g.xp)return;var p=Prog.load();p.xp+=g.xp;for(var k in g.done)p.done[k]=g.done[k];for(var k2 in g.best)p.best[k2]=Math.max(p.best[k2]||0,g.best[k2]);for(var k3 in g.badges)p.badges[k3]=p.badges[k3]||g.badges[k3];for(var d in g.days)p.days[d]=(p.days[d]||0)+g.days[d];p.streak=Math.max(p.streak,g.streak);p.last=p.last>g.last?p.last:g.last;Prog.save(p);LS.del(Prog.key("guest"))},
 pushT:null,
 push:function(p){if(!session||session.admin)return;clearTimeout(Prog.pushT);var u=session.user;Prog.pushT=setTimeout(function(){vaultUpdate(function(v){v.progress[key(u)]={name:u,xp:p.xp,streak:p.streak,last:p.last,done:p.done,best:p.best,badges:p.badges,days:p.days,updated:Date.now()}})},2000)},
 pull:function(){if(!session||session.admin)return Promise.resolve();var u=session.user;if(!mine())return Promise.resolve();return vaultGet().then(function(v){var r=v&&v.progress&&v.progress[key(u)];if(!r)return;var p=Prog.load();if(num(r.xp)>p.xp){p.xp=num(r.xp);p.streak=num(r.streak,999)||p.streak;p.last=typeof r.last==="string"?r.last:p.last;["done","best","badges","days"].forEach(function(f){if(r[f]&&typeof r[f]==="object")p[f]=Object.assign({},r[f],p[f])});LS.set(Prog.key(),p)}}).catch(function(){})}
};
var LEVELS=[[0,"مبتدئ متحمس 🐣"],[100,"طالب نشيط 📘"],[250,"شاطر الفصل ✏️"],[450,"فنان العربي 🎨"],[700,"نجم المادة ⭐"],[1000,"خبير النصوص 🧠"],[1400,"أسطورة المئة 🦅"],[2000,"المتنبي الصغير 👑"]];
function levelOf(xp){var i=0;for(var j=0;j<LEVELS.length;j++)if(xp>=LEVELS[j][0])i=j;var nx=LEVELS[i+1]?LEVELS[i+1][0]:null;return {n:i+1,name:LEVELS[i][1],from:LEVELS[i][0],to:nx}}
var BADGES={
 join:["🎟️","انضممت لطريق المئة"],first:["🌱","أول نقاط لك"],streak3:["🔥","3 أيام متتالية"],streak7:["🌋","أسبوع كامل بدون انقطاع"],
 text1:["📜","أنهيت أول نص"],text8:["🏛️","أنهيت النصوص الثمانية"],card25:["🃏","أتقنت 25 بطاقة"],cardall:["💎","أتقنت كل البطاقات"],
 memo:["🧠","مقطع حفظ بدون أخطاء"],memoall:["🗣️","كل مقاطع الحفظ بدون أخطاء"],schools:["🎭","12 من 12 في المذاهب والمناهج"],quiz:["🏦","10 من 10 في الاختبار السريع"],
 exam60:["📝","60 أو أكثر في اختبار تجريبي"],exam67:["🏆","67 أو أكثر في اختبار تجريبي"],xp500:["⚡","500 نقطة"],xp1000:["🚀","1000 نقطة"],
 report:["🐞","بلّغت عن خطأ وساعدت زملاءك"],download:["📥","نزّلت ملخصًا للمراجعة"]
};
function badge(id){var p=Prog.load();if(p.badges[id]||!BADGES[id])return false;p.badges[id]=today();Prog.save(p);setTimeout(function(){toast("وسام جديد "+BADGES[id][0]+" "+BADGES[id][1],"lvl");SND.level();confetti(90)},400);return true}
function addXP(n,el){var p=Prog.load(),before=levelOf(p.xp).n,d=today();
 if(p.last!==d){var yd=ymd(new Date(Date.now()-864e5));p.streak=(p.last===yd)?p.streak+1:1;p.last=d;}
 p.xp+=num(n,500);p.days[d]=(p.days[d]||0)+num(n,500);
 var ks=Object.keys(p.days).sort();while(ks.length>60){delete p.days[ks.shift()]}
 Prog.save(p);if(el)fly("+"+n+" ✨",el);chip();
 if(!p.badges.first)badge("first");if(p.streak>=3)badge("streak3");if(p.streak>=7)badge("streak7");if(p.xp>=500)badge("xp500");if(p.xp>=1000)badge("xp1000");
 var after=levelOf(p.xp);if(after.n>before){setTimeout(function(){toast(pickFresh("level",LINES.level)+" · "+after.name,"lvl");SND.level();confetti(160)},300)}
 return p}
// حد للتكرار السريع (مثل إرسال البلاغات)
function rate(k,ms){var t=LS.get("tm.rate."+k,0);if(Date.now()-t<ms)return Math.ceil((ms-(Date.now()-t))/1000);LS.set("tm.rate."+k,Date.now());return 0}

/* ---------- عبارات التشجيع: تُختار حسب حال الطالب، لا عشوائيًّا فقط ---------- */
function say(cat,fb){var a=PH()[cat];return a&&a.length?pickFresh(cat,a):pickFresh(fb,LINES[fb])}
// العبارات المعتادة: نصفها جاهز، ونصفها توليفة «بداية + خاتمة» لا تتكرر حتى تنفد كل التوليفات
function mix(cat){var a=PH()[cat+"A"],b=PH()[cat+"B"],one=PH()[cat]||[];if(!a||!b)return say(cat,cat);var all=[];a.forEach(function(x){b.forEach(function(y){all.push(x+" "+y)})});
 var n1=LS.get("tm.seen."+cat,[]).length,n2=LS.get("tm.seen."+cat+"Mix",[]).length;if(n1>=one.length&&n2>=all.length){LS.del("tm.seen."+cat);LS.del("tm.seen."+cat+"Mix");n1=n2=0}
 return n1<one.length&&(n2>=all.length||Math.random()<.65)?say(cat,cat):pickFresh(cat+"Mix",all)}
function sayMs(m){return Math.min(5500,Math.max(2600,1400+m.length*55))}
// cat: مجموعة خاصة بدل المعتادة (selfGood للمقالي، memo للخرائط وهي حفظ لا إجابة فلا تدخل في سلسلة الإجابات)
function own(cat,fb){return PH()[cat]?say(cat,fb):mix(fb)}
function cheer(goal,cat){if(cat==="memo"){var w=goal?say("goal","good"):own("memo","good");toast(w,"good",sayMs(w));return}var run=num(SS.get("tm.run",0))+1,miss=num(SS.get("tm.miss",0)),d=today(),first=LS.get("tm.first","")!==d,m;SS.set("tm.run",run);SS.set("tm.miss",0);if(first)LS.set("tm.first",d);
 if(goal)m=say("goal","good");
 else if(run===3||run===5||run===10)m=say("run"+run,"good");
 else if(run>=20&&run%10===0)m=run+" متتالية! "+say("run20","good");
 else if(miss>=2)m=say("back","good");
 else if(first)m=say("first","good");
 else m=cat?own(cat,"good"):mix("good");
 toast(m,"good",sayMs(m));if(run>=10&&run%10===0)confetti(90)}
function soothe(cat){var miss=num(SS.get("tm.miss",0))+1,m;SS.set("tm.run",0);SS.set("tm.miss",miss);m=miss%3===0?say("bad3","bad"):cat?own(cat,"bad"):mix("bad");toast(m,"bad",sayMs(m))}

/* ---------- واجهة برمجية للصفحات ---------- */
var TM={
 TOOLS:TOOLS,LS:LS,SS:SS,Auth:Auth,Prog:Prog,levelOf:levelOf,LEVELS:LEVELS,BADGES:BADGES,badge:badge,cloud:cloud,uid:uid,today:today,esc:esc,clean:clean,rate:rate,
 sound:SND,confetti:confetti,toast:toast,letterCard:letterCard,reportBox:reportBox,lines:LINES,pick:pick,phrase:function(cat){var a=PH()[cat];return a?pickFresh(cat,a):null},
 isMuted:function(){return muted},
 setMuted:function(v){muted=!!v;LS.set("tm.muted",muted);chip()},
 correct:function(key,xp,el,cat){SND.correct();fx(el,"tm-glow");var p=Prog.load();if(key&&p.done[key]){cheer(false,cat);return}if(key){p.done[key]=1;Prog.save(p)}var d=today(),aim=p.daily||60,was=p.days[d]||0,now=addXP(xp||5,el).days[d]||0;cheer(was<aim&&now>=aim,cat)},
 wrong:function(el,cat){SND.wrong();fx(el,"tm-shake");soothe(cat)},
 complete:function(key,xp,msg,el){var p=Prog.load();if(p.done[key]){toast(msg||pick(LINES.good),"good");SND.correct();return false}p.done[key]=1;Prog.save(p);addXP(xp||20,el);SND.win();confetti(120);toast(msg||pick(LINES.good),"good");return true},
 isDone:function(key){return !!Prog.load().done[key]},
 best:function(key,score){var p=Prog.load();if(num(score)>(p.best[key]||0)){p.best[key]=num(score);Prog.save(p);return true}return false},
 getBest:function(key){return Prog.load().best[key]||0},
 xp:function(n,el){return addXP(n,el)},
 click:function(){SND.click()},
 fbEmail:fbEmail,hashPass:function(p){var s=salt16();return pbkdf2(p,s,ITER).then(function(h){return {salt:s,it:ITER,hash:h}})},
 loadScript:function(src){return new Promise(function(res,rej){var s=document.createElement("script");s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s)})}
};
window.TM=TM;

/* ---------- الشريط العلوي والقائمة ---------- */
function chip(){var c=document.querySelector(".tm-chip");if(!c)return;var p=Prog.load(),l=levelOf(p.xp);var nm=session?session.user:"دخول";c.innerHTML='<span class="av"></span><span class="nm"></span><span class="xp"></span>';c.querySelector(".av").textContent=session&&session.admin?"⚙":(nm.charAt(0)||"؟");c.querySelector(".nm").textContent=nm;c.querySelector(".xp").textContent=session&&session.admin?"المدير":(p.xp+" ✨ · م"+l.n);c.title=l.name;var s=document.querySelector(".tm-sound");if(s){s.textContent=muted?"🔇":"🔊";s.setAttribute("aria-label",muted?"تشغيل الأصوات":"كتم الأصوات")}}
function buildBar(){var bar=document.querySelector(".topbar .wrap");if(!bar)return;
 var brand=bar.querySelector(".brand");if(brand&&!brand.querySelector("i"))brand.innerHTML='<i>100</i>طريق المئة';
 var nav=bar.querySelector("nav");if(nav)nav.remove();
 var sp=document.createElement("span");sp.className="tm-spacer";bar.appendChild(sp);
 var mb=document.createElement("button");mb.type="button";mb.className="tm-menu-btn";mb.innerHTML='☰ <span class="tx">القائمة</span>';mb.setAttribute("aria-label","القائمة");mb.setAttribute("data-snd","none");mb.onclick=openDrawer;bar.appendChild(mb);
 var sd=document.createElement("button");sd.type="button";sd.className="tm-sound";sd.setAttribute("data-snd","none");sd.onclick=function(){TM.setMuted(!muted);if(!muted)SND.toggle()};bar.appendChild(sd);
 var a=document.createElement("a");a.className="tm-chip";a.href=session?(session.admin?"admin.html":"profile.html"):"login.html";bar.appendChild(a);chip();}
function openDrawer(){if(document.querySelector(".tm-drawer"))return;SND.open();var d=document.createElement("div");d.className="tm-drawer";d.setAttribute("role","dialog");d.setAttribute("aria-label","القائمة");
 var cur=function(t){return t.f===FILE||(t.k==="texts"&&/^text-/.test(FILE))?' aria-current="page"':''};
 var inHome=FILE==="index.html",hs=(location.hash||"").slice(1),curS=inHome?(/^wat/.test(hs)?"wat":/^it/.test(hs)?"it":/^ar2/.test(hs)?"ar2":/^isl2/.test(hs)?"isl2":/^isl1/.test(hs)?"isl1":/^ar1/.test(hs)?"ar1":""):SUBJ;
 var html='<div class="shade"></div><div class="panel"><button type="button" class="close" data-snd="none">إغلاق ✕</button><h2>القائمة</h2><a href="index.html#home" class="tm-home"><span class="e">🏠</span>الرئيسية</a><p class="tm-group">المواد</p><div class="tm-list">';
 [["ar1","✒️"],["ar2","📘"],["isl1","📗"],["isl2","📕"],["it","💻"],["wat","🏰"]].forEach(function(s){html+='<a href="'+SUBJECTS[s[0]].home+'"'+(s[0]===curS?' aria-current="page"':'')+'><span class="e">'+s[1]+'</span>'+esc(SUBJECTS[s[0]].t)+'</a>'});
 (siteCfg().subs||[]).forEach(function(s){if(s&&s.id&&s.t&&!s.off)html+='<a href="page.html?s='+encodeURIComponent(s.id)+'"><span class="e">'+esc(s.e||"📚")+'</span>'+esc(s.t)+'</a>'});
 html+='</div><p class="tm-group">التواصل والملاحظات</p><div class="tm-list"><a href="feedback.html"'+(FILE==="feedback.html"?' aria-current="page"':'')+'><span class="e">✉️</span>أرسل ملاحظة أو بلّغ عن خطأ</a></div><p class="tm-group">حسابي</p>';
 html+=''+(session?'<p class="srcnote">مسجّل باسم <b class="who"></b> · <a href="'+(session.admin?"admin.html":"profile.html")+'">'+(session.admin?"لوحة المدير":"لوحتي")+'</a></p>':'<a class="btn" href="login.html">سجّل دخولك واحفظ تقدّمك 🎟️</a>')+'</div>';
 d.innerHTML=html;document.body.appendChild(d);var w=d.querySelector(".who");if(w)w.textContent=session.user;
 function close(){SND.close();d.remove();document.removeEventListener("keydown",onk)}function onk(e){if(e.key==="Escape")close()}
 d.querySelector(".shade").onclick=close;d.querySelector(".close").onclick=close;document.addEventListener("keydown",onk);d.querySelector(".close").focus();}
function toTop(){var b=document.createElement("button");b.type="button";b.className="tm-top";b.setAttribute("aria-label","إلى أعلى الصفحة");b.title="إلى أعلى الصفحة";b.innerHTML="↑";b.onclick=function(){window.scrollTo({top:0,behavior:"smooth"})};document.body.appendChild(b);var on=false,t=0;function chk(){t=0;var v=window.scrollY>700;if(v!==on){on=v;b.classList.toggle("on",v)}}window.addEventListener("scroll",function(){if(!t)t=requestAnimationFrame(chk)},{passive:true});chk()}
function fab(){if(KEY==="feedback"||KEY==="login")return;var a=document.createElement("a");a.className="tm-fab";a.href="feedback.html";a.innerHTML="🐞 <span>بلّغ عن خطأ</span>";a.onclick=function(){LS.set("tm.from",{file:FILE,at:Date.now()})};document.body.appendChild(a);}

/* ---------- العبارات في أماكنها ---------- */
function timeCat(){var h=new Date().getHours();return h>=4&&h<12?"morning":h>=12&&h<17?"noon":h>=17&&h<22?"evening":"night"}
function render(el,m,cls){if(!m)return;var pair=Array.isArray(m)?m:[m,""];el.innerHTML="<p></p>";var p=el.querySelector("p");p.textContent=pair[0];if(pair[1]){var s=document.createElement("small");s.textContent=pair[1];p.appendChild(s)}if(cls)el.classList.add(cls)}
function mottos(){var ph=PH();if(!ph.dhikr)return;var toolTips=(ph.tool||{})[KEY];
 // خانة نصيحة في منتصف الصفحة إن لم توجد
 var main=document.querySelector("main"),have=document.querySelectorAll("[data-motto]").length;
 if(main&&have<2&&toolTips&&KEY!=="login"&&KEY!=="admin"){var secs=main.querySelectorAll(":scope > section");var anchor=secs[Math.min(1,secs.length-1)];if(anchor&&anchor.nextSibling){var d=document.createElement("div");d.className="motto";d.setAttribute("data-motto","tooltip");main.insertBefore(d,anchor.nextSibling)}}
 var els=document.querySelectorAll("[data-motto]");if(!els.length)return;
 els.forEach(function(el,i){var want=el.getAttribute("data-motto");var cat,m;
  if(want==="tooltip"&&toolTips){cat="tooltip"}
  else if(want&&ph[want]){cat=want}
  else if(i===0){cat=KEY==="exams"?"dhikr":(Math.random()<.55?"dhikr":"motivation")}
  else if(i===els.length-1){cat=pick(["funny","motivation","proverb","challenge","funny"])}
  else{cat=toolTips&&Math.random()<.6?"tooltip":pick(["tips","exam","proverb"])}
  if(cat==="tooltip"){m=[pick(toolTips),"نصيحة لهذه الأداة"]}else{m=pickFresh(cat,ph[cat])}
  render(el,m,"m-"+cat)});}
function greet(){var d=today();if(LS.get("tm.greeted","")===d)return;LS.set("tm.greeted",d);var ph=PH();if(!ph.morning)return;var p=Prog.load(),gap=p.last?Math.round((new Date(d)-new Date(p.last))/864e5):0,cat=gap>=4&&ph.missed?"missed":gap===1&&p.streak>=2&&ph.days&&Math.random()<.5?"days":timeCat(),m=pick(ph[cat]);setTimeout(function(){var nm=session&&!session.admin?" يا "+session.user:"";toast(m+(nm?" ·"+nm:""),"",Math.max(4200,sayMs(m)));SND.chime()},900)}
// تذكير بالاستراحة كل 25 دقيقة من المذاكرة الفعلية
function breaks(){var t=SS.get("tm.active",0),last=Date.now();setInterval(function(){if(document.hidden)return;t+=30;SS.set("tm.active",t);if(t>0&&t%(25*60)===0){var w=TM.phrase("wellbeing");if(w){toast(w[0],"",6000);SND.chime()}}},30000)}

/* ---------- أصوات الأزرار ---------- */
function clickSounds(){document.addEventListener("click",function(e){var el=e.target.closest&&e.target.closest('button,a,summary,[role="tab"],label,input[type="checkbox"],input[type="radio"]');if(!el||el.getAttribute("data-snd")==="none"||el.disabled)return;
 if(el.tagName==="SUMMARY"){var det=el.parentElement;setTimeout(function(){det&&det.open?SND.open():SND.close()},0);return}
 if(el.getAttribute("role")==="tab"||el.closest(".seg,.modes,.chips,.decks,.tabs,.roundpick,.pickx,.pick"))return SND.toggle();
 if(el.tagName==="A"){var h=el.getAttribute("href")||"";if(h.charAt(0)==="#")return SND.tap();return SND.nav()}
 if(el.tagName==="LABEL"||el.tagName==="INPUT")return SND.toggle();
 SND.click()},true);}

/* ---------- ربط تلقائي ---------- */
function autoHooks(){
 var h1=document.querySelector(".hero h1");var tool=TOOLS.filter(function(t){return t.k===KEY})[0];if(h1&&tool&&!h1.querySelector(".emo")){var em=document.createElement("span");em.className="emo";em.setAttribute("aria-hidden","true");em.textContent=tool.e;h1.insertBefore(em,h1.firstChild)}
 document.querySelectorAll('[data-done^="text:"]').forEach(function(b){var k=b.getAttribute("data-done");b.setAttribute("data-snd","none");var mark=function(){b.textContent="✔ أنهيته، أحسنت";b.classList.add("ghost")};if(Prog.load().done[k])mark();b.addEventListener("click",function(){TM.complete(k,parseInt(b.getAttribute("data-xp"),10)||30,"نص كامل صار في جيبك! 📜🔥",b);mark();var p=Prog.load(),n=0;for(var x in p.done)if(x.indexOf("text:")===0)n++;if(n>=1)badge("text1");if(n>=8)badge("text8")})});
 document.querySelectorAll("details.try").forEach(function(d,i){d.addEventListener("toggle",function(){if(d.open){var k="try:"+FILE+":"+i;var p=Prog.load();if(!p.done[k]){p.done[k]=1;Prog.save(p);addXP(2,d.querySelector("summary"))}}})});
 // كل الروابط الخارجية تفتح بأمان
 document.querySelectorAll('a[target="_blank"]').forEach(function(a){a.setAttribute("rel","noopener noreferrer")});}

/* ---------- التشغيل ---------- */
function visit(){var p=Prog.load();p.visits[KEY]=(p.visits[KEY]||0)+1;LS.set(Prog.key(),p)}
/* عدّاد الزيارات: أرقام مجمّعة لكل يوم في stats/{اليوم} بدون أي معلومة عن الزائر.
   v كتابات العدّاد (صفحات + أجهزة) · s زيارات (زيارة جديدة بعد 30 دقيقة توقف) · u أجهزة اليوم · p لكل صفحة
   p["x-device"] عدد الأجهزة: كل جهاز مرة واحدة. أما n فعدّ قديم كان يكرر الأجهزة، ولم نعد نزيده.
   العلامة تُحفظ على الجهاز قبل الإرسال لا بعد الرد، حتى لا يُحسب مرتين من ينتقل بسرعة بين الصفحات */
var DEV="x-device";
function devSeen(){return LS.get("tm.dev",0)===1||/(?:^|; )tm_dev=1/.test(document.cookie)}
function devMark(on){if(on)LS.set("tm.dev",1);else LS.del("tm.dev");try{document.cookie="tm_dev=1; path=/; max-age="+(on?34e6:0)+"; SameSite=Lax; Secure"}catch(e){}}
function countVisit(){if(KEY==="admin"||KEY==="review"||!/\.github\.io$/.test(location.hostname))return;
 cloud.ready.then(function(){if(!FB)return;
  if(cloud.admin||isAdmin()){LS.set("tm.nostat",1);return}
  if(LS.get("tm.nostat",0)||navigator.onLine===false)return;
  var pg=FILE.replace(".html","").toLowerCase();if(!/^[a-z0-9-]{1,40}$/.test(pg))return;
  return tally(FB.db,firebase.firestore.FieldValue.increment,pg)}).catch(function(){})}
function tally(db,inc,pg){var now=Date.now(),day=new Date(now+4*36e5).toISOString().slice(0,10),m=LS.get("tm.stat",null)||{};
 function send(k,s,u){var p={};p[k]=inc(1);return db.doc("stats/"+day).set({v:inc(1),s:inc(s?1:0),u:inc(u?1:0),n:inc(0),k:k,p:p},{merge:true})}
 LS.set("tm.stat",{at:now,day:day});var kept=(LS.get("tm.stat",null)||{}).at===now; // متصفح يمنع الحفظ: نعدّ الصفحة فقط
 return send(pg,kept&&now-(m.at||0)>18e5,kept&&m.day!==day).then(function(){
  if(devSeen())return;devMark(true);if(!devSeen())return;
  return send(DEV,0,0).catch(function(){devMark(false)})},function(){LS.set("tm.stat",m)})}
/* رسائل صاحب البلاغ: من feedback/{uid} ولا يقرؤها غيره. thanks رسالة شكر من المدير، وfixedAt على البلاغ = رسالة «تم الحل». كل رسالة تظهر مرة واحدة */
function letterCard(m,onClose){var d=document.createElement("div");d.className="tm-letter";d.setAttribute("role","dialog");d.setAttribute("aria-label","رسالة لك");d.innerHTML='<b class="t"></b><p></p><button type="button" class="btn">تمام</button>';d.querySelector(".t").textContent=m.title||"رسالة لك";d.querySelector("p").textContent=m.text;d.querySelector("button").onclick=function(){d.remove();if(onClose)onClose()};document.body.appendChild(d);return d}
/* الضيف: حساب مخفي خاص بهذا الجهاز في تطبيق Firebase ثانٍ، للبلاغات فقط، ولا يمس دخول الطالب */
function guestBox(create){return cloud.ready.then(function(){if(!FB)return null;var app=firebase.apps.filter(function(a){return a.name==="guest"})[0]||firebase.initializeApp(FB.cfg,"guest"),au=app.auth();
 return new Promise(function(res){var un=au.onAuthStateChanged(function(u){un();res(u)})}).then(function(u){if(u||!create)return u;var r=function(){return Array.prototype.map.call(crypto.getRandomValues(new Uint8Array(16)),function(b){return ("0"+b.toString(16)).slice(-2)}).join("")};
  return au.createUserWithEmailAndPassword("guest-"+r()+"@"+(FB.cfg.userDomain||"students.tariq-almiah.app"),r()).then(function(c){return c.user})}).then(function(u){if(!u)return null;LS.set("tm.guest",1);return {db:app.firestore(),vid:u.uid}})})}
// صندوق البلاغات: حساب الطالب إن كان مسجّلًا، وإلا هوية الجهاز
function reportBox(){return cloud.ready.then(function(){return canWrite()?{db:cloud.db,vid:cloud.vid}:FB?guestBox(true):null})}
function stamp(n){n=Number(n);return isFinite(n)&&n>0?n:0}
function lettersOf(v,vid){var out=[],patch={},m=v&&v.thanks;if(!v)return null;
 if(m&&m.text&&!m.seen&&LS.get("tm.thx."+vid,0)!==m.at){out.push(m);patch["thanks.seen"]=Date.now();LS.set("tm.thx."+vid,m.at)}
 var told=Math.max(stamp(v.toldAt),stamp(LS.get("tm.told."+vid,0))),fx=(v.reports||[]).filter(function(r){return r.status==="done"&&stamp(r.fixedAt)>told});
 if(fx.length){var top=Math.max.apply(null,fx.map(function(r){return stamp(r.fixedAt)})),names=[];fx.forEach(function(r){var w=String(r.where||r.lesson||r.subject||"").trim();if(w&&names.indexOf(w)<0)names.push(w)});
  var rep=fx.map(function(r){return String(r.reply||"").trim().slice(0,300)}).filter(Boolean).join("\n");
  if(rep&&fx.length===1)out.push({title:"وصلك رد على بلاغك ✅",text:rep+"\nشكرًا لك، ملاحظتك أفادت كل الطلاب 🤍"});
  else out.push({title:fx.length>1?"تم حل ملاحظاتك ✅":"تم حل ملاحظتك ✅",text:(rep?rep+"\n":"")+(fx.length>1?"راجعنا بلاغاتك وحليناها":"راجعنا بلاغك وحليناه")+(names.length?":\n"+names.slice(0,4).map(function(w){return "• "+w}).join("\n"):".")+"\nشكرًا لك، ملاحظتك أفادت كل الطلاب 🤍"});patch.toldAt=top;LS.set("tm.told."+vid,top)}
 return out.length?{list:out,patch:patch}:null}
function whenSeen(){return new Promise(function(res){if(!document.hidden)return res();document.addEventListener("visibilitychange",function f(){if(!document.hidden){document.removeEventListener("visibilitychange",f);res()}})})}
function letter(){if(KEY==="login"||KEY==="admin")return;
 cloud.ready.then(function(){if(!FB||cloud.admin||isAdmin())return;var b=[];if(cloud.vid)b.push(Promise.resolve({db:cloud.db,vid:cloud.vid}));if(LS.get("tm.guest",0))b.push(guestBox(false));if(!b.length)return;
  return whenSeen().then(function(){return Promise.all(b)}).then(function(bs){var q=[];return Promise.all(bs.map(function(x){if(!x||SS.get("tm.ltr."+x.vid,0))return;var ref=x.db.doc("feedback/"+x.vid);
   return ref.get().then(function(s){SS.set("tm.ltr."+x.vid,1);var l=s.exists?lettersOf(s.data(),x.vid):null;if(!l)return;q=q.concat(l.list);ref.update(l.patch).catch(function(){})}).catch(function(){})})).then(function(){(function next(){var m=q.shift();if(m)letterCard(m,next)})()})})}).catch(function(){})}
// شاشة حدث عامة تظهر مرة واحدة لكل زائر، ويطلقها المدير من لوحته (event.js)، وتنتظرها التحية ورسائل البلاغات
function bigEvent(){if(KEY==="login"||KEY==="admin"||KEY==="review")return Promise.resolve();return TM.loadScript(SCRIPT_BASE+"event.js?v=6").then(function(){return window.TM_EVENT.start()}).catch(function(){})}
// كلمة مرور أعطاها المدير: يُذكَّر الطالب بتغييرها مرة كل جلسة
function tmpPass(){if(!session||session.admin||KEY==="login"||SS.get("tm.tp"))return;var r=getAcc(session.user);if(r&&r.tmp){SS.set("tm.tp",1);toast("غيّر كلمة المرور اللي أعطاك إياها المدير من لوحتي 🔑","good",7000)}}
function confirmAcc(){if(!FB||!session||session.admin||KEY==="login"||navigator.onLine===false||SS.get("tm.cf",0)||LS.get("tm.cfl",0)>Date.now())return;
 var u=session.user,ask=function(t){SS.set("tm.cf",1);if(document.querySelector(".tm-cf"))return;var d=document.createElement("div");d.className="tm-cf";d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-label","تأكيد الحساب");
  d.innerHTML='<style>.tm-cf{position:fixed;inset:0;z-index:150;background:rgba(10,12,24,.55);display:grid;place-items:center;padding:16px}.tm-cf form{background:var(--paper);color:var(--ink);border-radius:18px;padding:20px;max-width:380px;width:100%;box-sizing:border-box;display:flex;flex-direction:column;gap:10px;line-height:1.8}.tm-cf p{margin:0}.tm-cf input{font:inherit;padding:10px 12px;border-radius:10px;border:2px solid var(--line);background:var(--bg);color:var(--ink)}.tm-cf .r{display:flex;gap:8px;flex-wrap:wrap}.tm-cf .m{color:var(--bad);font-weight:700}</style><form><b>أهلًا <span class="n"></span> 👋</b><p class="t"></p><input class="u" type="text" autocomplete="username" hidden><label>كلمة المرور<br><input class="p" type="password" autocomplete="current-password" maxlength="64" style="width:100%;box-sizing:border-box"></label><p class="m" role="alert"></p><div class="r"><button class="btn" type="submit">أكّد</button><button class="btn ghost l" type="button">بعدين</button></div></form>';
  var q=function(c){return d.querySelector(c)};q(".n").textContent=u;q(".t").textContent=t;q(".u").value=u;document.body.appendChild(d);q(".p").focus();q(".l").onclick=function(){LS.set("tm.cfl",Date.now()+3*864e5);d.remove()};
  q("form").onsubmit=function(e){e.preventDefault();var b=q(".btn");b.disabled=true;q(".m").textContent="";Auth.login(u,q(".p").value,true).then(function(){if(!mine())throw NET;d.remove();chip();toast("تم ✅ حسابك محفوظ في قاعدة البيانات، وتقدر تدخل به من أي جهاز.","good")}).catch(function(m){q(".m").textContent=err(m)}).then(function(){b.disabled=false})}};
 if(!mine())return ask("أكّد كلمة مرورك مرة وحدة، عشان ينحفظ حسابك وتقدّمك في قاعدة البيانات وتدخل من أي جهاز.");
 if(SS.get("tm.own",0))return;sGet("names/"+uid(u)).then(function(x){SS.set("tm.own",1);if(x&&x.owner&&x.owner!==cloud.vid)ask("كلمة مرور حسابك تغيّرت. اكتب الجديدة عشان يستمر حفظ تقدّمك.")}).catch(function(){})}
function start(){var ev=bigEvent();buildBar();fab();toTop();autoHooks();visit();countVisit();clickSounds();breaks();
 var go=function(){mottos();if(KEY!=="login")ev.then(greet)};
 if(window.TM_PHRASES)go();else TM.loadScript(SCRIPT_BASE+"phrases.js").then(go).catch(go);
 var un=function(){ac();document.removeEventListener("pointerdown",un)};document.addEventListener("pointerdown",un);
 cloud.ready.then(function(){chip()});ev.then(letter);Promise.all([cloud.ready,ev]).then(function(){setTimeout(confirmAcc,1500);setTimeout(tmpPass,2500)});}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
})();
