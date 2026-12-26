/* أحداث الموقع: شاشة كاملة أو شريط يظهر لكل زائر مرة واحدة على جهازه.
   المدير يطلقها من admin.html فتُحفظ في config/event، وتصل مباشرة لكل صفحة مفتوحة.
   إن لم يطلق المدير شيئًا بعد، يظهر الحدث الافتراضي BASE. تستدعيها tm.js. */
(function(){"use strict";
var BASE={id:"finals-2026-12",type:"dawn",head:"إلى كل طالب في طريق المئة: بدأت الاختبارات النهائية",text:"حافظ على صلاتك،\nوابذل كل ما عندك،\nثم توكّل على الله؛\nفما ضاع تعبٌ بدأ بسجدة، وخُتم بدعاء.",btn:"بسم الله، نبدأ",
 days:[["2026-12-27","الأحد","أول اختبار لطلبة التقنية"],["2026-12-28","الاثنين","أول اختبار لكل الطلاب"]]};
var TYPES={dawn:"شروق عالمي",night:"ليلة روحانية",fire:"ألعاب نارية",ember:"جمر الهمّة",rain:"غيث",strip:"شريط إعلان"};
var CSS='.tm-ev{--ac:#ffd98a;--on:#241503;position:fixed;inset:0;z-index:200;overflow:auto;background:#050b18;color:#f6f1e4;font-family:"IBM Plex Sans Arabic","Segoe UI",Tahoma,sans-serif;text-align:center;direction:rtl;outline:0;animation:evIn .6s ease both}'+
'.tm-ev.night{--ac:#f3e2a4;--on:#0c2419}.tm-ev.ember{--ac:#ffbd7a;--on:#2a0d02}.tm-ev.rain{--ac:#b5e6ff;--on:#04203a}'+
'.tm-ev.out{opacity:0;transition:opacity .5s}'+
'.tm-ev .sky{position:fixed;inset:0;overflow:hidden;pointer-events:none;background:radial-gradient(120% 70% at 50% 108%,#8a4a1c 0,#3b2a3a 34%,#0d1a33 64%,#050b18 100%)}'+
'.tm-ev.night .sky{background:linear-gradient(#04110f,#0a2b27 62%,#1d5547)}'+
'.tm-ev.fire .sky{background:linear-gradient(#070818,#151238 60%,#33205a)}'+
'.tm-ev.ember .sky{background:radial-gradient(110% 60% at 50% 112%,#a3380f 0,#4a1710 40%,#170a0c 78%)}'+
'.tm-ev.rain .sky{background:linear-gradient(#04101f,#0a2a4a 60%,#14517a)}'+
'.tm-ev canvas,.tm-ev .city{position:absolute;inset:0;width:100%;height:100%}'+
'.tm-ev .sun{position:absolute;left:50%;bottom:9vh;width:min(900px,150vw);height:46vh;transform:translate(-50%,30%);background:radial-gradient(closest-side,rgba(255,205,120,.62),rgba(255,160,70,.2) 48%,transparent);animation:evSun 4.2s cubic-bezier(.2,.7,.2,1) both}'+
'.tm-ev .earth{position:absolute;left:50%;top:87%;width:max(1500px,190vw);aspect-ratio:1;transform:translateX(-50%);border-radius:50%;background:#040811;box-shadow:0 -2px 0 #ffe2a6,0 -8px 34px rgba(255,190,95,.75),0 -30px 110px rgba(255,150,60,.38);animation:evEarth 3.6s cubic-bezier(.2,.7,.2,1) both}'+
'.tm-ev .city{top:auto;height:max(min(24vh,210px),17.6vw);fill:#03100d;animation:evEarth 2.6s cubic-bezier(.2,.7,.2,1) both;--x:0}'+
'.tm-ev .moon{position:absolute;top:7vh;left:9vw;width:clamp(54px,9vw,104px);filter:drop-shadow(0 0 26px rgba(255,236,170,.55));animation:evIn 2.4s ease both}'+
'.tm-ev .in{position:relative;box-sizing:border-box;min-height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(18px,3.4vh,34px);padding:calc(24px + env(safe-area-inset-top,0px)) 22px calc(26px + env(safe-area-inset-bottom,0px))}'+
'.tm-ev .k{margin:0;font-size:clamp(1rem,2.2vw,1.3rem);font-weight:700;color:var(--ac)}'+
'.tm-ev .s{margin:0;max-width:24em;font-weight:700;line-height:1.6;font-size:clamp(1.65rem,4.6vw,3.3rem);text-shadow:0 2px 22px rgba(3,7,16,.85);overflow-wrap:anywhere}'+
'.tm-ev .s.long{font-size:clamp(1.35rem,3.3vw,2.3rem)}'+
'.tm-ev .s span{display:block;text-wrap:balance}'+
'.tm-ev .s .pk{margin-top:.35em;font-size:1.22em;line-height:1.5;color:var(--ac)}.tm-ev .s .pk:first-child{margin-top:0}'+
'.tm-ev .a{animation:evUp .9s cubic-bezier(.2,.8,.2,1) both;animation-delay:var(--d,0s)}'+
'.tm-ev .evd{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:center;gap:12px;margin:0;padding:0;list-style:none}'+
'.tm-ev .evd li{background:rgba(5,11,24,.72);border:1px solid rgba(255,226,170,.4);border-radius:14px;padding:9px 18px;line-height:1.7;min-width:190px}'+
'.tm-ev .evd b{display:block;color:var(--ac)}'+
'.tm-ev .cd li{min-width:64px;padding:8px 12px}.tm-ev .cd b{font-size:clamp(1.5rem,5vw,2.3rem);line-height:1.3;font-variant-numeric:tabular-nums}'+
'.tm-ev button{font:inherit;font-weight:700;font-size:1.15rem;border:0;border-radius:14px;padding:13px 38px;background:var(--ac);color:var(--on);cursor:pointer;box-shadow:0 8px 34px rgba(0,0,0,.35)}'+
'.tm-ev button:hover{filter:brightness(1.08)}.tm-ev button:focus-visible{outline:3px solid #fff;outline-offset:3px}'+
'.tm-evs{position:fixed;left:50%;transform:translateX(-50%);z-index:44;box-sizing:border-box;width:min(860px,calc(100% - 24px));display:flex;align-items:center;gap:12px;direction:rtl;background:#10233f;color:#fff;border:1px solid #ffd98a;border-radius:16px;padding:12px 16px;box-shadow:0 12px 34px rgba(0,0,0,.3);font-family:"IBM Plex Sans Arabic","Segoe UI",Tahoma,sans-serif;line-height:1.75;animation:evIn .6s ease both}'+
'.tm-evs div{flex:1;min-width:0;overflow-wrap:anywhere;white-space:pre-line}.tm-evs b{display:block;color:#ffd98a}.tm-evs i{font-style:normal;display:block;color:#ffd98a;font-variant-numeric:tabular-nums}'+
'.tm-evs button{font:inherit;font-weight:700;flex:none;border:0;border-radius:10px;padding:8px 14px;background:#ffd98a;color:#241503;cursor:pointer}'+
'@keyframes evIn{from{opacity:0}}@keyframes evUp{from{opacity:0;transform:translateY(22px);filter:blur(7px)}}@keyframes evSun{from{opacity:0;transform:translate(-50%,75%) scale(.6)}}@keyframes evEarth{from{translate:0 16%}}'+
'@media (max-height:620px){.tm-ev .s,.tm-ev .s.long{font-size:clamp(1.2rem,6vh,2.1rem)}.tm-ev .evd li{padding:5px 14px}}'+
'@media (prefers-reduced-motion:reduce){.tm-ev,.tm-ev *,.tm-evs{animation:none!important}}';
var NIGHT='<svg class="moon" viewBox="0 0 100 100"><path fill="#ffefb8" d="M66 8a44 44 0 1 0 26 58A36 36 0 0 1 66 8z"/></svg><svg class="city" viewBox="0 0 1200 210" preserveAspectRatio="xMidYMax slice"><path d="M0 210v-46h70v-20q35-44 70 0v20h70V62h-7V52h7l12-34 12 34h7v10h-7v102h60v-26h48q-8-66 100-104V18h4v16q108 38 100 104h48v26h60V62h-7V52h7l12-34 12 34h7v10h-7v102h70v-20q35-44 70 0v20h120v-30h60q0-34 40-50 40 16 40 50h60v30h94v46z"/></svg>';
function css(){if(document.getElementById("tm-ev-css"))return;var st=document.createElement("style");st.id="tm-ev-css";st.textContent=CSS;document.head.appendChild(st)}
function el(tag,cls,txt,d){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;if(d!=null)e.style.setProperty("--d",d+"s");return e}
function dayList(D){var n=new Date(),t=new Date(n.getFullYear(),n.getMonth(),n.getDate()),u=el("ul","evd a");
 D.forEach(function(d){var p=d[0].split("-"),g=Math.round((new Date(+p[0],p[1]-1,+p[2])-t)/864e5);if(g<0)return;var li=el("li");li.appendChild(el("b","",(g===0?"اليوم ":g===1?"غدًا ":"")+d[1]));li.appendChild(document.createTextNode(d[2]));u.appendChild(li)});return u.children.length?u:null}
function left(ms){var s=Math.max(0,Math.floor((ms-Date.now())/1e3));return [["يوم",Math.floor(s/86400)],["ساعة",Math.floor(s/3600)%24],["دقيقة",Math.floor(s/60)%60],["ثانية",s%60]]}
function tick(node,fn){fn();var t=setInterval(function(){if(!node.isConnected)return clearInterval(t);fn()},1000)}
function countdown(ms){var u=el("ul","evd cd a"),b=left(ms).map(function(x){var li=el("li"),v=el("b");li.appendChild(v);li.appendChild(document.createTextNode(x[0]));u.appendChild(li);return v});u.setAttribute("aria-label","الوقت الباقي");
 setTimeout(function(){tick(u,function(){left(ms).forEach(function(x,i){b[i].textContent=x[1]})})},0);left(ms).forEach(function(x,i){b[i].textContent=x[1]});return u}
/* حركة الخلفية حسب نوع الحدث */
function paint(c,type){var x=c.getContext("2d"),dp=Math.min(2,window.devicePixelRatio||1),W,H,P=[],B=[],last=0,next=500,still=matchMedia("(prefers-reduced-motion:reduce)").matches,R=Math.random;
 function size(){W=c.width=innerWidth*dp;H=c.height=innerHeight*dp;P=[];var n=Math.min(170,Math.round(innerWidth*innerHeight/5200));if(type==="rain")n=Math.round(n*.75);for(var i=0;i<n;i++)P.push({x:R()*W,y:R()*H,r:(R()*1.1+.35)*dp,k:R()*6.3,v:.4+R()})}
 function star(t){x.fillStyle="#fff3d6";P.forEach(function(p){if(p.y>H*.8)return;x.globalAlpha=(.3+.45*Math.abs(Math.sin(t/1700+p.k)))*(1-p.y/H);dot(p.x,p.y,p.r)})}
 function dot(a,b,r){x.beginPath();x.arc(a,b,r,0,6.3);x.fill()}
 function ember(t,s){P.forEach(function(p){p.y-=p.v*1.5*dp*s;p.x+=Math.sin(t/900+p.k)*.5*dp*s;if(p.y<0){p.y=H+9;p.x=R()*W}x.globalAlpha=Math.min(1,p.y/H+.08)*.85;x.fillStyle=p.k>3?"#ffb35c":"#ff7a35";dot(p.x,p.y,p.r*1.7)})}
 function rain(t,s){x.lineCap="round";P.forEach(function(p){p.y+=(3.4+p.v*3.6)*dp*s;if(p.y>H+40*dp){p.y=-40*dp;p.x=R()*W}var l=(12+p.v*20)*dp;x.globalAlpha=.16+p.v*.2;x.strokeStyle="#bfe9ff";x.lineWidth=p.r;x.beginPath();x.moveTo(p.x,p.y-l);x.lineTo(p.x,p.y);x.stroke()})}
 function burst(){var a=W*(.1+R()*.8),b=H*(.1+R()*.34),col=["#ffd98a","#ff9f7a","#9fd8ff","#c9b2ff","#a8f0c0"][Math.floor(R()*5)],n=46;for(var i=0;i<n;i++){var g=i/n*6.283,f=(2.1+R()*2.2)*dp;B.push({x:a,y:b,a:Math.cos(g)*f,b:Math.sin(g)*f,l:1,c:col})}}
 function fire(t,s){star(t);if(t>next){burst();next=t+650+R()*750}B=B.filter(function(p){p.x+=p.a*s;p.y+=p.b*s;p.a*=1-.018*s;p.b=p.b*(1-.018*s)+.028*dp*s;p.l-=.0125*s;if(p.l<=0)return false;x.globalAlpha=p.l;x.fillStyle=p.c;dot(p.x,p.y,1.9*dp);return true})}
 var draw={ember:ember,rain:rain,fire:fire}[type]||star;size();addEventListener("resize",size);if(still&&type==="fire"){burst();burst();B.forEach(function(p){p.x+=p.a*28;p.y+=p.b*28})}
 (function f(t){if(!c.isConnected){removeEventListener("resize",size);return}t=t||0;var s=Math.min(3,(t-last)/16.7||0);last=t;x.clearRect(0,0,W,H);draw(t,s);if(!still)requestAnimationFrame(f)})(0)}
function cheer(){var t=window.TM;if(!t)return;t.sound.level();t.confetti(180)}
function strip(e,onClose){css();document.querySelectorAll(".tm-evs").forEach(function(o){o.remove()});var d=el("div","tm-evs"),m=el("div"),bar=document.querySelector(".topbar");d.setAttribute("role","status");
 if(e.head)m.appendChild(el("b","",e.head));m.appendChild(document.createTextNode(e.text));
 if(e.until>Date.now()){var i=el("i");m.appendChild(i)}var b=el("button","",e.btn||"تمام");b.type="button";b.setAttribute("data-snd","none");b.onclick=function(){d.remove();onClose()};d.appendChild(m);d.appendChild(b);
 d.style.top=((bar?Math.max(0,bar.offsetHeight):0)+10)+"px";document.body.appendChild(d);if(i)tick(i,function(){i.textContent="باقي "+left(e.until).filter(function(x,k){return x[1]||k===3}).map(function(x){return x[1]+" "+x[0]}).join(" · ")})}
/* يعرض الحدث، ويعيد وعدًا ينتهي عند إغلاقه (الشريط لا يوقف شيئًا) */
function show(e,mark){mark=mark||function(){};if(e.type==="strip"){strip(e,mark);return Promise.resolve()}
 return new Promise(function(done){css();
 var d=el("div","tm-ev "+e.type),sky=el("div","sky"),c=document.createElement("canvas"),box=el("div","in"),lines=e.text.split("\n").map(function(l){return l.trim()}).filter(Boolean).slice(0,6),at=.5,s=el("p","s"+(e.text.length>130?" long":""));
 d.setAttribute("role","dialog");d.setAttribute("aria-modal","true");d.setAttribute("aria-label",e.head||"رسالة من طريق المئة");d.tabIndex=-1;sky.setAttribute("aria-hidden","true");
 sky.innerHTML=e.type==="dawn"?'<div class="sun"></div><div class="earth"></div>':e.type==="night"?NIGHT:"";sky.insertBefore(c,sky.firstChild);d.appendChild(sky);d.appendChild(box);
 if(e.head)box.appendChild(el("p","k a",e.head,.2));
 lines.forEach(function(l,i){var top=i===lines.length-1;at+=top&&i?.75:.55;s.appendChild(el("span","a"+(top?" pk":""),l+" ",at.toFixed(2)))});box.appendChild(s);
 var u=e.days&&dayList(e.days);if(u){u.style.setProperty("--d",(at+=.7)+"s");box.appendChild(u)}
 if(e.until>Date.now()){var k=countdown(e.until);k.style.setProperty("--d",(at+=.5)+"s");box.appendChild(k)}
 var b=el("button","a",e.btn||"بسم الله",at+.3);b.type="button";b.setAttribute("data-snd","none");box.appendChild(b);
 document.body.appendChild(d);var root=document.documentElement,ov=root.style.overflow,back=document.activeElement,shut=false;root.style.overflow="hidden";paint(c,e.type);d.focus({preventScroll:true});
 if(window.TM&&navigator.userActivation&&navigator.userActivation.hasBeenActive)TM.sound.chime();
 function key(v){if(v.key==="Escape")close();else if(v.key==="Tab"){v.preventDefault();b.focus()}}
 function close(){if(shut)return;shut=true;mark();document.removeEventListener("keydown",key);root.style.overflow=ov;d.classList.add("out");cheer();setTimeout(function(){d.remove();if(back&&back.focus)back.focus({preventScroll:true});done()},520)}
 b.onclick=close;document.addEventListener("keydown",key)})}
function clean(v){if(!v||v.on!==true||!v.id)return null;var n=function(k){k=Number(k);return isFinite(k)&&k>0?k:0},t=function(k,m){return String(k||"").trim().slice(0,m)};
 var e={id:t(v.id,40),type:TYPES.hasOwnProperty(v.type)?v.type:"dawn",head:t(v.head,90),text:t(v.text,300),btn:t(v.btn,30),until:n(v.until),exp:n(v.exp)};return e.text?e:null}
/* ---- المتابعة: ما الحدث الحالي؟ وهل شاهده هذا الجهاز؟ ---- */
var LS=function(){return window.TM.LS},cur=null,queue=Promise.resolve();
function seen(id){var a=LS().get("tm.events",[]);return Array.isArray(a)&&a.indexOf(id)>=0}
function mark(id){var a=LS().get("tm.events",[]);if(!Array.isArray(a))a=[];if(a.indexOf(id)<0)a.push(id);LS().set("tm.events",a.slice(-30))}
function visible(){return new Promise(function(r){if(!document.hidden)return r();document.addEventListener("visibilitychange",function f(){if(!document.hidden){document.removeEventListener("visibilitychange",f);r()}})})}
function offer(){queue=queue.then(visible).then(function(){var e=cur;if(!e||seen(e.id)||(e.exp&&e.exp<Date.now()))return;return show(e,function(){mark(e.id)})}).catch(function(){});return queue}
function start(){return new Promise(function(res){var first=true;
 function take(v){clearTimeout(t);if(v)LS().set("tm.evc",1);cur=v?clean(v):BASE;if(!cur||cur.type!=="strip")document.querySelectorAll(".tm-evs").forEach(function(o){o.remove()});var p=offer();if(first){first=false;p.then(res)}}
 // إن تأخرت القاعدة: نعرض الافتراضي فقط لمن لم يصله أي حدث من المدير من قبل
 var t=setTimeout(function(){if(first){if(LS().get("tm.evc",0)){first=false;res()}else take(null)}},4000);
 TM.cloud.ready.then(function(c){if(!c||!c.fb||!c.db)return take(null);c.db.doc("config/event").onSnapshot(function(s){take(s.exists?s.data():null)},function(){if(first)take(null)})}).catch(function(){if(first)take(null)})})}
window.TM_EVENT={start:start,show:show,clean:clean,types:TYPES,base:BASE};
})();
