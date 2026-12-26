/* ستارة الحدث: تُحمَّل في رأس كل صفحة قبل أن يُرسم أي شيء.
   إن كان الزائر لم يشاهد حدث المدير في هذه الزيارة، تغطي الصفحة وتسأل القاعدة مباشرة (طلب واحد خفيف)،
   فيظهر الحدث أولًا ثم الموقع. لا حدث، أو تأخر الرد: تُرفع الستارة ويظهر الموقع. تكملها event.js. */
(function(){"use strict";
var URL_="https://firestore.googleapis.com/v1/projects/tariq-almiah-42a56/databases/(default)/documents/config/event?key=AIzaSyAK04KH52TdogDkR7p12CdKXseqg0mkmRI";
function get(s,k,d){try{var v=JSON.parse(window[s].getItem(k));return v==null?d:v}catch(e){return d}}
function set(s,k,v){try{window[s].setItem(k,JSON.stringify(v))}catch(e){}}
var S="sessionStorage",seen=get(S,"tm.events",[]),last=get(S,"tm.evt",0),q=get(S,"tm.evq",""),same=last>0&&Date.now()-last<36e5;
if(!Array.isArray(seen)||!same)seen=[];
if(navigator.onLine===false||!window.fetch||!window.Promise||(same&&q&&(q==="none"||seen.indexOf(q)>=0)))return;
var root=document.documentElement,st=document.createElement("style"),timer,G=window.TM_GATE={};
// آخر حدث معروف شاشة كاملة (أو لا نعرف): لون سماء الحدث، وإلا لون الموقع نفسه
st.textContent='html.tm-gate{overflow:hidden}html.tm-gate::before{content:"";position:fixed;inset:0;z-index:199;background:'+(get("localStorage","tm.evl","full")==="full"?"#050b18":"var(--bg,#f7f6f2)")+'}';
document.head.appendChild(st);root.classList.add("tm-gate");
G.lift=function(){clearTimeout(timer);root.classList.remove("tm-gate")};
timer=setTimeout(G.lift,3500);
var pre=document.createElement("link");pre.rel="preload";pre.as="script";pre.href="event.js?v=5";document.head.appendChild(pre);
function plain(f){var o={};Object.keys(f||{}).forEach(function(k){var v=f[k],t=Object.keys(v)[0];o[k]=t==="integerValue"||t==="doubleValue"?Number(v[t]):v[t]});return o}
// data: بيانات الحدث، أو null إن لم يطلق المدير شيئًا، أو undefined إن تعذر السؤال
G.data=fetch(URL_,{cache:"no-store"}).then(function(r){return r.status===404?null:r.ok?r.json().then(function(j){return plain(j.fields)}):undefined}).catch(function(){}).then(function(v){
 if(v===undefined)return v;
 var full=v===null||(v.on===true&&v.id&&v.text&&!(v.exp>0&&v.exp<Date.now())&&v.type!=="strip"),id=v===null?"finals-2026-12":String(v.id||"").trim().slice(0,40);
 set(S,"tm.evq",full?id:"none");set("localStorage","tm.evl",full?"full":"none");
 if(!full||seen.indexOf(id)>=0)G.lift();else if(root.classList.contains("tm-gate")){clearTimeout(timer);timer=setTimeout(G.lift,8000)}
 return v});
})();
