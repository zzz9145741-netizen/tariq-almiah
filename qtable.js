/* أسئلة الجداول: q.tb = {h:[العناوين], r:[[الخلايا]], ra:[[صفوف الإجابة إن اختلفت]], x:"ملاحظة على الإجابة"}
   الخلية التي تبدأ بـ "=" يكملها الطالب، وما بعد "=" إجابتها منقول حرفيًا من q.a. إذا عُدّلت الإجابة من لوحة المدير ولم تعد تطابق الجدول تظهر نصًا كما هي. */
(function(){
var esc=function(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/"/g,"&quot;")};
var css='.qtb{width:100%;border-collapse:separate;border-spacing:0;border:1px solid var(--line);border-radius:12px;overflow:hidden;font-size:.95rem;margin:4px 0;table-layout:fixed}'
+'.qtb th,.qtb td{border:0 solid var(--line);border-bottom-width:1px;border-inline-start-width:1px;padding:8px 12px;text-align:start;vertical-align:middle;line-height:1.7;overflow-wrap:anywhere}'
+'.qtb tr>:first-child{border-inline-start-width:0}.qtb tbody tr:last-child td{border-bottom-width:0}'
+'.qtb th{background:var(--accent-soft);font-weight:700}.qtb td.g{font-weight:600;background:var(--bg)}.qtb td.in{padding:6px}.qtb td.k{background:var(--good-soft);color:var(--good);font-weight:600}'
+'.qtb.c2 th:first-child{width:36%}'
+'.qtb td.in textarea{display:block;font:inherit;width:100%;min-height:48px;margin:0;border:1px dashed var(--line);border-radius:8px;padding:8px 10px;background:var(--bg);color:var(--ink);resize:vertical}'
+'@media (max-width:620px){.qtb.cn{display:block}.qtb.cn thead{display:none}.qtb.cn tbody{display:block}.qtb.cn tr{display:block}.qtb.cn tr+tr{border-top:3px solid var(--accent)}.qtb.cn td{display:grid;grid-template-columns:34% 1fr;padding:0;border-inline-start-width:0}.qtb.cn tbody tr:last-child td{border-bottom-width:1px}.qtb.cn tbody tr:last-child td:last-child{border-bottom-width:0}'
+'.qtb.cn td::before{content:attr(data-h);background:var(--accent-soft);color:var(--ink);font-weight:700;padding:8px 10px}.qtb.cn td>*{margin:6px;align-self:center;min-width:0}.qtb.cn td.in textarea{width:calc(100% - 12px);margin:6px}}';
var st=document.createElement("style");st.textContent=css;document.head.appendChild(st);
function blank(c){return c.charAt(0)==="="}
// المفتاح = true: جدول الإجابة، أو "" إذا لم يعد يطابق نص الإجابة
function rows(q,key){var t=q.tb;if(!key)return t.r;var r=t.ra||t.r;return r.every(function(x){return x.every(function(c){return !blank(c)||c.length>1&&String(q.a).indexOf(c.slice(1))>=0})})?r:null}
function html(q,key,o){o=o||{};var t=q.tb,f=o.fmt||esc,rs=t&&rows(q,key);if(!rs)return "";
 return '<table class="qtb '+(t.h.length>2?"cn":"c2")+'"><thead><tr>'+t.h.map(function(h){return '<th scope="col">'+f(h)+'</th>'}).join("")+'</tr></thead><tbody>'+rs.map(function(r,i){return '<tr>'+r.map(function(c,k){var b=blank(c);
  return '<td data-h="'+esc(t.h[k])+'" class="'+(b?(key?"k":"in"):"g")+'">'+(b&&!key?'<textarea rows="1" aria-label="'+esc(t.h[k]+(t.r.length>1?"، الصف "+(i+1):""))+'" placeholder="اكتب هنا..."'+(o.ans?' data-ans="'+o.ans+"-"+i+"-"+k+'"':"")+'></textarea>':'<span>'+f(b?c.slice(1):c)+'</span>')+'</td>'}).join("")+'</tr>'}).join("")+'</tbody></table>'}
window.QT={html:html,
 // الإجابة كاملة: جدول معبّأ مع ملاحظته، أو النص العادي
 ans:function(q,f){f=f||esc;var h=html(q,true,{fmt:f});return h?h+(q.tb.x?'<p>'+f(q.tb.x)+'</p>':""):'<p>'+f(q.a)+'</p>'},
 // للطباعة: جدول بحدود واضحة على ورق أبيض
 paper:function(q,key){var t=q.tb,rs=t&&rows(q,key);if(!rs)return "";var c="border:1px solid #111;padding:6px 8px;text-align:right;vertical-align:top;color:#111;";
  return '<table style="border-collapse:collapse;width:100%;margin:6px 0;font-size:13.5px;table-layout:fixed;break-inside:avoid"><tr>'+t.h.map(function(h){return '<th style="'+c+'background:#f0f0f0">'+esc(h)+'</th>'}).join("")+'</tr>'+rs.map(function(r){return '<tr>'+r.map(function(x){var b=blank(x);return '<td style="'+c+(b?(key?"font-weight:700;background:#f1f6f1":"height:44px"):"")+'">'+(b?(key?esc(x.slice(1)):"&nbsp;"):esc(x))+'</td>'}).join("")+'</tr>'}).join("")+'</table>'+(key&&t.x?'<div style="font-size:12.5px">'+esc(t.x)+'</div>':"")}};
})();
