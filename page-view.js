/* رسم الصفحات التي يضيفها المدير: ملخص أو أسئلة. كل النص يُكتب كنص عادي، فلا يُنفَّذ أي كود داخله. */
window.TM_PAGE=(function(){"use strict";
var D=document;
function el(t,c,x){var e=D.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
// **غامق** داخل السطر
function inline(e,s){String(s).split(/(\*\*[^*]+\*\*)/).forEach(function(p){if(/^\*\*[^*]+\*\*$/.test(p))e.appendChild(el("b","",p.slice(2,-2)));else if(p)e.appendChild(D.createTextNode(p))});return e}
function text(src){var box=el("div","pgx"),ul=null,tb=null;String(src||"").split(/\r?\n/).forEach(function(l){var t=l.trim(),m;
 if((m=/^[-•*]\s+(.*)$/.exec(t))){if(!ul){ul=el("ul");box.appendChild(ul)}tb=null;ul.appendChild(inline(el("li"),m[1]));return}ul=null;
 if(/^\|.*\|$/.test(t)){if(/^[|\s:-]+$/.test(t))return;var first=!tb;if(!tb){var w=el("div","tbl");tb=el("table");w.appendChild(tb);box.appendChild(w)}var tr=el("tr");t.slice(1,-1).split("|").forEach(function(c){tr.appendChild(inline(el(first?"th":"td"),c.trim()))});tb.appendChild(tr);return}tb=null;
 if(!t)return;
 if((m=/^(#{1,2})\s*(.*)$/.exec(t))){box.appendChild(inline(el(m[1].length===1?"h2":"h3"),m[2]));return}
 if((m=/^!\s*(.*)$/.exec(t))){box.appendChild(inline(el("p","pgn2"),m[1]));return}
 if((m=/^صورة\s*:\s*(https:\/\/\S+)$/.exec(t))){var i=el("img");i.src=m[1];i.alt="";i.loading="lazy";i.referrerPolicy="no-referrer";box.appendChild(i);return}
 box.appendChild(inline(el("p"),t))});return box}
function quiz(id,qs){var box=el("div","pgq"),right=0,ans=0,sc=el("p","pgs");function score(){sc.textContent=ans?"جاوبت "+ans+" من "+qs.length+"، والصحيح "+right:"عدد الأسئلة: "+qs.length}score();box.appendChild(sc);
 qs.forEach(function(q,i){var c=el("section","pgc"),h=el("p","pgqt");inline(h,(i+1)+". "+q.q);c.appendChild(h);var aw=el("div","pga");aw.hidden=true;aw.setAttribute("aria-live","polite");if(q.a)inline(aw.appendChild(el("p")),q.a);
  function end(ok,by){ans++;if(ok){right++;if(window.TM)TM.correct("pg:"+id+":"+i,1,c,by&&"selfGood")}else if(window.TM)TM.wrong(c,by&&"selfBad");score();if(ans===qs.length&&window.TM&&right/ans>=.8){TM.sound.win();TM.confetti(90)}}
  if(q.t==="es"){var b=el("button","btn ghost","أظهر الإجابة");b.type="button";c.appendChild(b);c.appendChild(aw);b.onclick=function(){aw.hidden=false;b.remove();var r=el("div","row"),y=el("button","btn ghost","إجابتي صحيحة"),n=el("button","btn ghost","أخطأت");[y,n].forEach(function(z){z.type="button";z.onclick=function(){r.remove();end(z===y,1)};r.appendChild(z)});c.appendChild(r)}}
  else{var ops=q.t==="tf"?["صح","خطأ"]:q.o||[],o=el("div","pgo");ops.forEach(function(x,j){var b=el("button","",x);b.type="button";b.setAttribute("data-snd","none");b.onclick=function(){o.querySelectorAll("button").forEach(function(z,k){z.disabled=true;if(k===q.c)z.className="ok";else if(k===j)z.className="no"});aw.hidden=!q.a;end(j===q.c)};o.appendChild(b)});c.appendChild(o);c.appendChild(aw)}
  box.appendChild(c)});return box}
return {text:text,quiz:quiz}})();
