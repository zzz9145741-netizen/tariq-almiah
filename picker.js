// أزرار اختيار بدل القائمة المنسدلة. القائمة الأصلية تبقى مخفية وتتزامن معها،
// فكل الكود الذي يقرأ .value أو يستمع لـ change يعمل كما هو.
// الاستعمال: Pick(selectEl)  — المجموعات (optgroup) تظهر زرًّا يفتح دروسها تحته.
window.Pick=(function(){
"use strict";
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function lab(t){var m=String(t).match(/^(.*?)\s*\((\d+)\)\s*$/);return m?esc(m[1])+' <small>'+m[2]+'</small>':esc(t)}
function chip(o,cls){return '<button type="button" class="ch'+(cls?" "+cls:"")+'" role="radio" aria-checked="false" data-v="'+esc(o.value)+'">'+lab(o.textContent)+'</button>'}
return function(sel,opt){opt=opt||{};if(sel._pick)return sel._pick;
 var box=document.createElement("div");box.className="chs";box.setAttribute("role","radiogroup");
 if(opt.label)box.setAttribute("aria-label",opt.label);
 sel.hidden=true;sel.setAttribute("aria-hidden","true");sel.tabIndex=-1;
 sel.insertAdjacentElement("afterend",box);
 var openG=null;
 function draw(){var v=sel.value,top='<div class="pg">',sub="";
  [].forEach.call(sel.children,function(c,gi){
   if(c.tagName==="OPTGROUP"){var has=[].some.call(c.children,function(o){return o.value===v}),isOpen=openG===gi||(openG==null&&has);
    top+='<button type="button" class="ch grp'+(has?'" aria-pressed="true':isOpen?' open':'')+'" aria-expanded="'+isOpen+'" data-g="'+gi+'">'+esc(c.label)+(has?' · '+esc(sel.options[sel.selectedIndex].textContent.replace(/\s*\(\d+\)\s*$/,"").replace(/^\d+\.\s*/,"")):' <small>'+c.children.length+'</small>')+' ▾</button>';
    if(isOpen)sub='<div class="sub">'+[].map.call(c.children,function(o){return chip(o)}).join("")+'</div>'}
   else top+=chip(c)});
  box.innerHTML=top+'</div>'+sub;
  box.querySelectorAll(".ch[data-v]").forEach(function(b){b.setAttribute("aria-checked",b.dataset.v===v?"true":"false")})}
 box.addEventListener("click",function(e){var b=e.target.closest(".ch");if(!b)return;
  if(b.dataset.g!=null){var g=+b.dataset.g;openG=(openG===g||(openG==null&&b.getAttribute("aria-expanded")==="true"))?-1:g;draw();return}
  if(sel.value!==b.dataset.v){sel.value=b.dataset.v;openG=null;draw();sel.dispatchEvent(new Event("change",{bubbles:true}));if(opt.on)opt.on(sel.value)}});
 var mo=new MutationObserver(function(){draw()});mo.observe(sel,{childList:true,subtree:true});
 var api={refresh:draw,el:box};sel._pick=api;draw();return api}
})();
