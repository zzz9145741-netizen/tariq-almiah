// أدوات مشتركة لصفحات اللغة العربية (2) — نسخة من isl2.js بمفاتيح تخزين خاصة
window.I2=(function(){
"use strict";
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function rnd(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function $(id){return document.getElementById(id)}
function get(k,d){try{var v=localStorage.getItem("ar2."+k);return v==null?d:JSON.parse(v)}catch(e){return d}}
function set(k,v){try{localStorage.setItem("ar2."+k,JSON.stringify(v))}catch(e){}}
function snd(n){if(window.TM&&TM.sound&&TM.sound[n])TM.sound[n]()}
function good(key,xp,el){if(window.TM&&TM.correct)TM.correct(key?"ar2:"+key:null,xp||3,el)}
function bad(el){if(window.TM&&TM.wrong)TM.wrong(el)}
function done(key,xp,msg){if(window.TM&&TM.complete)TM.complete("ar2:"+key,xp,msg)}
// تبويبات: عناصر [data-pane]
function tabs(host,onShow){var bs=[].slice.call(host.querySelectorAll("button")),ps=[].slice.call(document.querySelectorAll("[data-pane]"));
 function show(k,nohash){if(!bs.some(function(b){return b.dataset.t===k}))k=bs[0].dataset.t;bs.forEach(function(b){b.setAttribute("aria-selected",b.dataset.t===k?"true":"false")});ps.forEach(function(p){p.hidden=p.dataset.pane!==k});if(!nohash)try{history.replaceState(null,"","#"+k)}catch(e){}if(onShow)onShow(k)}
 host.setAttribute("role","tablist");bs.forEach(function(b){b.setAttribute("role","tab");b.type="button";b.onclick=function(){show(b.dataset.t);window.scrollTo(0,Math.max(0,host.offsetTop-60))}});
 show((location.hash||"").slice(1).split("/")[0],true);return {show:show}}
// سؤال اختيار: يعيد عنصرًا. o=[خيارات] c=فهرس الصحيح  why=شرح
function mcq(q,opt){opt=opt||{};var d=document.createElement("div");d.className="mc";
 var order=opt.keep?q.o.map(function(_,i){return i}):shuffle(q.o.map(function(_,i){return i}));
 d.innerHTML=(q.q?'<p class="qt" style="font-weight:600">'+(q.html?q.q:esc(q.q))+'</p>':'')+(q.tag?'<span class="tags"><span class="sw y">'+esc(q.tag)+'</span></span>':'')+'<div class="opts'+(opt.one?' optc':'')+'">'+order.map(function(i){return '<button type="button" class="opt" data-snd="none" data-i="'+i+'">'+esc(q.o[i])+'</button>'}).join("")+'</div><div class="fbx" aria-live="polite"></div>';
 var fin=false;d.addEventListener("click",function(e){var b=e.target.closest(".opt");if(!b||fin)return;fin=true;var i=+b.dataset.i,ok=i===q.c;
  d.querySelectorAll(".opt").forEach(function(o){o.disabled=true;if(+o.dataset.i===q.c)o.classList.add("ok");else if(o===b)o.classList.add("no")});
  if(q.why)d.querySelector(".fbx").innerHTML='<div class="fb '+(ok?"ok":"no")+'">'+(ok?"✓ ":"✗ ")+(q.whyHtml?q.why:esc(q.why))+'</div>';
  if(ok)good(opt.key||null,opt.xp||2,null);else bad(null);if(opt.on)opt.on(ok,i)});
 return d}
// ما تحته خط: «...» الأخيرة في عبارة صح/خطأ
function under(q){var i=q.lastIndexOf("«"),j=q.lastIndexOf("»");if(i<0||j<i)return esc(q);return esc(q.slice(0,i))+'<u class="q">'+esc(q.slice(i+1,j))+'</u>'+esc(q.slice(j+1))}
return {esc:esc,shuffle:shuffle,pick:pick,rnd:rnd,$:$,get:get,set:set,snd:snd,good:good,bad:bad,done:done,tabs:tabs,mcq:mcq,under:under};
})();
