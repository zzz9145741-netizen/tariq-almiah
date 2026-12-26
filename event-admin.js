/* لوحة إطلاق الأحداث في admin.html: تكتب إلى config/event ويصل الحدث لكل الصفحات المفتوحة مباشرة (event.js) */
window.TM_EVENT_ADMIN=function(root,db){"use strict";
var E=window.TM_EVENT,T=E.types,SUB={dawn:"أرض وفجر يشرق",night:"هلال ونجوم ومسجد",fire:"للنجاح والتهاني",ember:"شرر وحماس قوي",rain:"مطر هادئ وسكينة",strip:"خبر سريع أعلى الصفحة"};
var IDEAS=["استعن بالله ولا تعجز،\nفكل صفحة تقرؤها الليلة\nدرجةٌ تفرح بها غدًا.","توضأ، وصلِّ ركعتين، وافتح كتابك؛\nفمن بدأ بالله أعانه الله.","تعب اليوم يُنسى،\nوفرحة والديك بنجاحك لا تُنسى.","لا تقل: فات الوقت.\nقل: يا رب، ثم ابدأ الآن.","حافظ على الفجر،\nوذاكر في بركته،\nوسترى كيف يفتح الله عليك.","ارفع يديك قبل أن ترفع قلمك؛\nفالتوفيق من الله وحده.","أنت لا تنافس أحدًا،\nأنت تصنع نسخةً أفضل منك يرضاها الله.","الحمد لله الذي بلّغنا هذا اليوم.\nمبارك لكل من اجتهد!"];
root.innerHTML='<form class="panel evf" autocomplete="off"><p class="srcnote" id="evCur" role="status">أقرأ الحدث الحالي…</p>'+
 '<label class="evl"><span>الجملة</span><textarea id="evTx" rows="4" maxlength="300" placeholder="اكتب جملتك هنا"></textarea></label><p class="srcnote">كل سطر يظهر وحده، والسطر الأخير يكون الأبرز.</p>'+
 '<fieldset class="evt"><legend>نوع الحدث</legend>'+Object.keys(T).map(function(k,i){return '<label class="ev-'+k+'"><input type="radio" name="evTy" value="'+k+'"'+(i?"":" checked")+'><b>'+T[k]+'</b><span>'+SUB[k]+'</span></label>'}).join("")+'</fieldset>'+
 '<div class="evg"><label class="evl"><span>عنوان صغير فوقها (اختياري)</span><input type="text" id="evHd" maxlength="90" placeholder="إلى كل طالب في طريق المئة"></label><label class="evl"><span>كلمة الزر (اختياري)</span><input type="text" id="evBt" maxlength="30" placeholder="بسم الله"></label>'+
 '<label class="evl"><span>عدّ تنازلي إلى (اختياري)</span><input type="datetime-local" id="evUn"></label><label class="evl"><span>يبقى ظاهرًا للزوار الجدد</span><select id="evEx"><option value="1">يومًا واحدًا</option><option value="3">3 أيام</option><option value="7" selected>أسبوعًا</option><option value="30">شهرًا</option><option value="0">حتى أوقفه</option></select></label></div>'+
 '<div class="row"><button class="btn" type="submit" id="evGo">أطلقه للجميع 🚀</button><button class="btn ghost" type="button" id="evTry">شاهده قبل الإطلاق</button><button class="btn ghost" type="button" id="evIdea">اقترح جملة</button><button class="btn ghost" type="button" id="evOff">أوقف الحدث الحالي</button></div><p class="st" id="evMsg" role="status"></p></form>';
var $=function(i){return root.querySelector("#"+i)},ref=db.collection("config").doc("event"),last=-1;
function say(t,c){$("evMsg").textContent=t;$("evMsg").className="st "+(c||"")}
function read(){var tx=$("evTx").value.trim();if(!tx){say("اكتب الجملة أولًا.","bad");$("evTx").focus();return null}
 var un=$("evUn").value?new Date($("evUn").value).getTime():0,d=Number($("evEx").value),now=Date.now();if(un&&un<=now){say("وقت العدّ التنازلي مضى، اختر وقتًا قادمًا.","bad");$("evUn").focus();return null}
 return {on:true,id:"e"+now.toString(36),type:root.querySelector("[name=evTy]:checked").value,head:$("evHd").value.trim(),text:tx,btn:$("evBt").value.trim(),until:un||0,exp:d?now+d*864e5:0,at:now}}
function current(v){var e=v===null?E.base:E.clean(v),dead=e&&e.exp&&e.exp<Date.now();$("evOff").disabled=!e||!!dead;
 $("evCur").textContent=!e?"لا يوجد حدث ظاهر الآن.":dead?"آخر حدث انتهت مدته، ولا يظهر لأحد الآن.":"الظاهر الآن ("+T[e.type]+"): "+e.text.replace(/\s*\n\s*/g," ")+(e.exp?" · ينتهي "+new Date(e.exp).toLocaleDateString("ar",{weekday:"long",day:"numeric",month:"long"}):"")}
ref.onSnapshot(function(s){current(s.exists?s.data():null)},function(){$("evCur").textContent="ما قدرنا نقرأ الحدث الحالي."});
function save(b,v,ok){b.disabled=true;say("لحظة…");return ref.set(v).then(function(){say(ok,"ok");b.disabled=false;return true}).catch(function(e){b.disabled=false;say("ما انحفظ ("+(e&&e.code||"خطأ")+"). تأكد من الاتصال، أو سجّل الدخول من جديد.","bad")})}
$("evTry").onclick=function(){var v=read();if(v){say("");E.show(E.clean(v))}};
$("evIdea").onclick=function(){var i;do{i=Math.floor(Math.random()*IDEAS.length)}while(i===last);last=i;$("evTx").value=IDEAS[i];say("")};
root.querySelector("form").onsubmit=function(e){e.preventDefault();var v=read();if(v)save($("evGo"),v,"انطلق ✅ يظهر الآن لكل من في الموقع، ولكل من يدخل بعدهم.")};
$("evOff").onclick=function(){var b=$("evOff");save(b,{on:false,at:Date.now()},"توقّف ✅ لن يظهر لأحد جديد.").then(function(ok){if(ok)b.disabled=true})};
};
