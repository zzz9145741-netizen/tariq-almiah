// القيم المختارة من قائمة أول خيار فيها هو «الكل»؛ القائمة الفارغة تعني الكل.
window.PickVals=function(sel){return [].filter.call(sel.options,function(o,i){return i>0&&o.selected}).map(function(o){return o.value})};
// تبديل قيمة داخل قائمة مختارات؛ إذا اكتملت كل القيم (n) رجعت فارغة، أي الكل.
window.PickToggle=function(a,v,n){var r=a.indexOf(v)>=0?a.filter(function(x){return x!==v}):a.concat([v]);return r.length>=n?[]:r};
// ترتيب الأسئلة عند جمع أكثر من درس: مخلوطة مثل الاختبار (الأصل)، أو مرتبة حسب الدرس.
// show(false) يخفي الأزرار (درس واحد أو اختبار سريع)، وarrange(a) يعيد القائمة بالترتيب المطلوب، وmixed() هل العرض مخلوط الآن.
window.MixCtl=function(host,cb){var on=true;
 function chip(v,t){return '<button type="button" class="ch" role="radio" aria-checked="'+(on===v)+'" data-m="'+(v?1:0)+'">'+t+'</button>'}
 function draw(){host.innerHTML='<span class="flabel">ترتيب الأسئلة</span><div class="chs"><div class="pg"><span role="radiogroup" aria-label="ترتيب الأسئلة" style="display:contents">'+chip(true,"مخلوطة مثل الاختبار")+chip(false,"مرتبة حسب الدرس")+'</span>'+(on?'<button type="button" class="tagx clr" data-again="1">اخلطها من جديد</button>':'')+'</div></div>'}
 host.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var ag=b.dataset.again;if(!ag){var v=b.dataset.m==="1";if(v===on)return;on=v;draw()}cb();var f=host.querySelector(ag?"[data-again]":'[aria-checked="true"]');if(f)f.focus({preventScroll:true})});
 draw();
 var api={show:function(v){host.hidden=!v;host.style.display=v?"":"none"},mixed:function(){return on&&!host.hidden},arrange:function(a){return api.mixed()?api.spread(a):a},
  // خلط موزّع: أسئلة كل درس (q.l) تتوزع على طول القائمة، فلا تتجمع أسئلة درس واحد وراء بعضها
  spread:function(a){var n={},k={};a.forEach(function(q){n[q.l]=(n[q.l]||0)+1});return api.shuffle(a).map(function(q){k[q.l]=(k[q.l]||0)+1;return {q:q,p:(k[q.l]-1+Math.random())/n[q.l]}}).sort(function(x,y){return x.p-y.p}).map(function(x){return x.q})},
  shuffle:function(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1)),t=a[i];a[i]=a[j];a[j]=t}return a}};return api};
// اسم الدرس داخل الإجابة فقط، حتى لا ينكشف قبل الحل
window.lesOf=function(t){return '<p class="lesof" style="font-size:.86rem;color:var(--muted)">هذا السؤال من درس: <b>'+String(t).replace(/&/g,"&amp;").replace(/</g,"&lt;")+'</b></p>'};
// أزرار اختيار بدل القائمة المنسدلة. القائمة الأصلية تبقى مخفية وتتزامن معها،
// فكل الكود الذي يقرأ .value أو يستمع لـ change يعمل كما هو.
// الاستعمال: Pick(selectEl)  — المجموعات (optgroup) تظهر زرًّا يفتح دروسها تحته.
// اختيار متعدد: Pick(selectEl,{multi:true}) — أول خيار في القائمة هو «الكل»، ويبقى وحده. PickVals(selectEl) يعيد القيم المختارة، و[] يعني الكل.
// opt.parent={w:["w1","w2"]}: الخيار w يشمل w1 وw2، فلا يجتمع معهما.
window.Pick=(function(){
"use strict";
function esc(s){return String(s==null?"":s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}
function lab(t){var m=String(t).match(/^(.*?)\s*\((\d+)\)\s*$/);return m?esc(m[1])+' <small>'+m[2]+'</small>':esc(t)}
function chip(o,cls){return '<button type="button" class="ch'+(cls?" "+cls:"")+'" role="radio" aria-checked="false" data-v="'+esc(o.value)+'">'+lab(o.textContent)+'</button>'}
function bare(t){return String(t).replace(/\s*\(\d+\)\s*$/,"").replace(/^\d+\.\s*/,"")}
function multi(sel,opt){
 var kids=opt.parent||{},openG=null,all=function(){return sel.options[0]},first=PickVals(sel);
 sel.multiple=true;set(first);
 var box=document.createElement("div");box.className="chs mult";box.setAttribute("role","group");if(opt.label)box.setAttribute("aria-label",opt.label);
 sel.hidden=true;sel.setAttribute("aria-hidden","true");sel.tabIndex=-1;sel.insertAdjacentElement("afterend",box);
 function rest(){return [].slice.call(sel.options,1)}
 function set(vs){ // تطبيق الاختيار: لو اكتملت كل الخيارات رجعنا إلى «الكل»
  var on=function(v){return vs.indexOf(v)>=0},up=function(v){return Object.keys(kids).some(function(p){return on(p)&&kids[p].indexOf(v)>=0})};
  var r=rest(),full=r.length>0&&r.every(function(o){return kids[o.value]||on(o.value)||up(o.value)});
  r.forEach(function(o){o.selected=!full&&on(o.value)});all().selected=!r.some(function(o){return o.selected})}
 function toggle(v){var vs=PickVals(sel),i=vs.indexOf(v);if(i>=0)vs.splice(i,1);else{
   vs=vs.filter(function(x){return !(kids[v]&&kids[v].indexOf(x)>=0)&&!(kids[x]&&kids[x].indexOf(v)>=0)});vs.push(v)}return vs}
 function ck(on,attr,html,cls){return '<button type="button" class="ch'+(cls?" "+cls:"")+'" role="checkbox" aria-checked="'+on+'" '+attr+'>'+(on?'<i aria-hidden="true">✓</i>':'')+html+'</button>'}
 function draw(){var vs=PickVals(sel),has=function(o){return vs.indexOf(o.value)>=0},grouped=false,picked="",sub="";
  var top='<div class="pg">';
  [].forEach.call(sel.children,function(c,gi){
   if(c.tagName!=="OPTGROUP"){var isAll=c===all(),on=isAll?!vs.length:has(c);top+=ck(on,'data-v="'+esc(c.value)+'"',lab(c.textContent));return}
   grouped=true;var os=[].slice.call(c.children),sl=os.filter(has),whole=os.length>0&&sl.length===os.length,isOpen=openG===gi;
   top+='<button type="button" class="ch grp'+(isOpen?' open':'')+(sl.length?' some':'')+'" aria-expanded="'+isOpen+'" data-g="'+gi+'">'+esc(c.label)+' <small>'+(sl.length?sl.length+' من '+os.length:os.length)+'</small> '+(isOpen?'▴':'▾')+'</button>';
   if(isOpen)sub='<div class="sub" role="group" aria-label="'+esc(c.label)+'">'+(os.length>1?ck(whole,'data-w="'+gi+'"','الوحدة كاملة','whole'):'')+os.map(function(o){return ck(has(o),'data-v="'+esc(o.value)+'"',lab(o.textContent))}).join("")+'</div>';
   if(whole&&os.length>1)picked+='<button type="button" class="tagx" data-x="'+gi+'" aria-label="إزالة '+esc(c.label)+' كاملة">'+esc(c.label)+' (كاملة) <b aria-hidden="true">✕</b></button>';
   else picked+=sl.map(function(o){return '<button type="button" class="tagx" data-r="'+esc(o.value)+'" aria-label="إزالة '+esc(bare(o.textContent))+'">'+esc(bare(o.textContent))+' <b aria-hidden="true">✕</b></button>'}).join("")});
  box.innerHTML=top+'</div>'+sub+(grouped&&vs.length?'<div class="picked"><span>اخترت:</span>'+picked+(vs.length>1?'<button type="button" class="tagx clr" data-c="1">مسح الكل</button>':'')+'</div>':'')}
 function fire(vs){set(vs);draw();sel.dispatchEvent(new Event("change",{bubbles:true}))}
 box.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;var d=b.dataset,key=["g","v","w"].filter(function(k){return d[k]!=null})[0],val=key&&d[key];
  if(key==="g"){openG=openG===+val?null:+val;draw()}
  else if(d.c||(key==="v"&&val===all().value)){if(!PickVals(sel).length)return;fire([])}
  else if(key==="v")fire(toggle(val));
  else if(d.r!=null)fire(toggle(d.r));
  else{var vs=PickVals(sel),os=[].map.call(sel.children[+(d.w!=null?d.w:d.x)].children,function(o){return o.value}),full=os.every(function(v){return vs.indexOf(v)>=0});
   vs=vs.filter(function(v){return os.indexOf(v)<0});fire(full?vs:vs.concat(os))}
  var f=key&&[].filter.call(box.querySelectorAll("button"),function(x){return x.dataset[key]===val})[0]||box.querySelector("button");if(f)f.focus({preventScroll:true})});
 var api={refresh:draw,el:box};sel._pick=api;draw();return api}
return function(sel,opt){opt=opt||{};if(sel._pick)return sel._pick;if(opt.multi)return multi(sel,opt);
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
