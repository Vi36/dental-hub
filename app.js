"use strict";
const $=id=>document.getElementById(id), app=$('app'), paths={
tooth:'M12 4C8 2 3 1 3 7c0 3 2 4 2 7 1 8 4 10 5 4 .3-3 1-5 2-5s1.7 2 2 5c1 6 4 4 5-4 0-3 2-4 2-7 0-6-5-5-9-3ZM8 5q4 2 7 0',
heart:'M20 5c-3-3-6-2-8 1C9 2 5 2 3 5c-1 1-2 4 0 7l9 9 8-8q4-5 0-8M2 12h5l2-4 3 8 2-4h7',
drop:'M12 2C9 7 4.5 11 4.5 15a7.5 7.5 0 0 0 15 0C19.5 11 15 7 12 2ZM8 15q0 3 3 4',
thyroid:'M10 11C6 8 3 1 2 7c0 4 2 6 2 10-1 6 6 4 6-2h4c0 6 7 8 6 2 0-4 2-6 2-10-1-6-4 1-8 4ZM11 3v5m2-5v5M11 18v4m2-4v4',
lung:'M12 2v8l-5 5m5-5 5 5M9 8C6 4 2 15 2 19q0 4 7 0l1-6M15 8c3-4 7 7 7 11q0 4-7 0l-1-6',
liver:'M2 17C2 4 7 4 13 6l8 1q3 1-2 5c-7 2-6 6-11 6l-4 1q-2 0-2-2ZM13 6q-2 6 1 8',
kidney:'M10 9C12 1 3 3 2 10c-2 12 8 10 6 4q-3-4 2-5ZM14 9c-2-8 7-6 8 1 2 12-8 10-6 4q3-4-2-5ZM8 11q3 0 3 10m5-10q-3 0-3 10',
brain:'M12 5a3 3 0 0 0-6 0Q2 6 4 10q-4 3 0 6c-1 5 6 7 8 3 2 4 9 2 8-3q4-3 0-6 2-4-2-5a3 3 0 0 0-6 0v14M5 10q3 0 3 3m-1 4q1-3 5-2m7-5q-3 0-3 3m1 4q-1-3-5-2',
baby:'M4 9a8 8 0 0 1 16 0q5 3 0 6a8 8 0 0 1-16 0q-5-3 0-6ZM9 11h.1m6 0h.1M9 15q3 3 6 0M11 2q5 4 0 5',
ribbon:'M4 19 15 6Q17 2 12 2T9 6l11 13-4 2L6 8q0-4 3-5m6 0q3 1 3 5L8 21l-4-2',
bone:'M7 13 13 7c-1-6 5-6 5-2 5 0 5 6-1 6l-6 6c1 6-5 7-5 2-5 0-5-6 1-6Z',
sun:'M18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0M12 2v4m0 12v4M2 12h4m12 0h4M5 5l3 3m8 8 3 3M5 19l3-3m8-8 3-3M10 11h.1m4 2h.1',
sew:'M20 3 5 17l-2 4 4-2L21 5q2-4-1-2ZM17 7q-2-7-9-3t2 10q8 3 4 7',
implant:'M6 9C0 0 9 1 12 3c3-2 12-3 6 6H6ZM9 9l1 12h4l1-12M8 13l8-1m-8 5 8-1',
scope:'M10 3h4v10h-4zM9 5h6M12 13v2m3-7c9 2 6 12-1 12H7m-3 1h16M4 16h6',
scan:'M3 8V3h5m8 0h5v5M3 16v5h5m8 0h5v-5M2 12h20M9 8h6m-6 8h6',
moon:'M21 14A9 9 0 1 1 10 3a8 8 0 0 0 11 11Z',
info:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM12 11v6m0-10v.3',
check:'M5 12l4 4L19 6',cross:'M6 6l12 12M6 18 18 6',
search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6',
book:'M12 6Q6 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
clip:'M9 5H5v16h14V5h-4M9 3h6v4H9zM8 14l3 3 5-6',
all:'M8 4h12v12H8ZM4 8v12h12m-5-10 2 2 4-5'};
const icon=(n,s=20)=>'<svg width="'+s+'" height="'+s+'" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8" fill="none" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+paths[n]+'"/></svg>';
const safe=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const num=n=>Number(n).toLocaleString('ar-IQ-u-nu-arab'),qty=n=>num(n)+' '+(n>=3&&n<=10?'أسئلة':'سؤالاً'),abc='ABCDE';
function read(k){try{return JSON.parse(localStorage.getItem('os4v3'+k))}catch{return null}}
function save(k,v){try{localStorage.setItem('os4v3'+k,JSON.stringify(v));return true}catch{return false}}
const btn=(title,act,cls='soft',disabled=false)=>'<button class="'+cls+'" data-do="'+act+'" '+(disabled?'disabled':'')+'>'+title+'</button>';
function dialog(title,body,yes,doit){
 $('message').innerHTML='<h2>'+title+'</h2>'+body;
 $('actions').innerHTML=(yes?btn('إلغاء','dismiss'):'')+btn(yes||'فهمت','ok','primary');
 $('actions').onclick=e=>{const b=e.target.closest('button');if(!b)return;$('dialog').close();if(b.dataset.do==='ok'&&doit)doit()};$('dialog').showModal()
}
function theme(on){document.documentElement.classList.toggle('dark',!!on);$('theme').innerHTML=icon(on?'sun':'moon')}
theme(read('dark'));$('theme').onclick=()=>{const on=!document.documentElement.classList.contains('dark');theme(on);save('dark',on)};
$('mark').innerHTML=icon('tooth',30);$('info').innerHTML=icon('info');
$('info').onclick=()=>dialog('الأسئلة والتصحيح','<p>أسئلة وزارية في جراحة الفم للمرحلة الرابعة. يعرض الموقع السنوات والأدوار كما وردت، ويستخدم حروفاً متسلسلة للخيارات. قُسّمت الأبواب المشتركة حسب الموضوع.</p><p>التصحيح والشرح مبنيان على ١١ ملفاً من محاضرات الجامعة. يظهر اسم الملف ورقم صفحة PDF بعد الإجابة. بعض الإجابات مستنتجة من الجدول أو من مقارنة الخيارات، وتظهر ملاحظات الصياغة والاختلاف باللون الكهرماني.</p><p>لا يدخل السؤال في الدرجة إذا غابت محاضرته أو تعذّر تحديد جواب واحد. التصحيح يعتمد على محاضرات الجامعة وحدها.</p><p>للمذاكرة فقط. لا تستخدم خيارات الامتحان أو الشرح كتعليمات علاجية.</p><small style="display:block;margin-top:1.1rem;text-align:center;color:var(--muted);font-size:.875rem;font-weight:400;line-height:1.7">يهدى ثواب هذا العمل إلى المرحوم كاظم دشر<span style="display:block;margin-top:.35rem;font-size:.78rem;opacity:.74">(الفاتحة)</span></small>');
const graded=q=>Number.isInteger(q.k);
const topics=TOP.map((t,i)=>{let qs=Q.filter(q=>q.t===i);return {ar:t[0],en:t[1],ic:t[2],keywords:t.join(' '),n:qs.length,g:qs.filter(graded).length}});
const midTopics=[0,22,23,1,2,3,4,6,7,8,10],allTopics=[0,22,23,...TOP.map((_,i)=>i).slice(1,22)];
let mid=true,run=read('run'),picked=new Set(read('picked24')||[]),filter='',view='home',visible=[],stored=true;
const selected=()=>Q.map((q,i)=>i).filter(i=>picked.has(Q[i].t));
function moveTop(){window.scrollTo(0,0);const el=app.querySelector('h1');if(el){el.tabIndex=-1;el.focus({preventScroll:true});el.style.outline='none'}}
function home(){
 mid=true; picked=new Set([...picked].filter(i=>midTopics.includes(i)));
 view='home';document.body.className='choosing';filter='';
 app.innerHTML='<section class="hero">'+$('drawing').innerHTML+'<div class="inline eyebrow">'+icon('book')+' المرحلة الرابعة <i></i> الأسئلة الوزارية</div><h1>اختار المحاضرات</h1><p>حدّد محاضرة أو أكثر حتى تبدأ امتحانك بأسئلتها الوزارية.</p></section>'+
 (run?'<div class="panel row resume"><strong>'+(run.done?'آخر نتيجة':('عندك امتحان محفوظ · '+num(Object.keys(run.answers).length)+' من '+num(run.ids.length)))+'</strong>'+btn(run.done?'عرض النتيجة':'كمّل الامتحان','resume')+'</div>':'')+
 '<div class="layout"><section class="catalog"><label class="toggle mid"><span class="inline">'+icon('book',21)+'محاضرات نصف السنة فقط <span class="badge">١١</span></span><input type="checkbox" role="switch" id="mid" checked></label><div class="bar row"><label class="search inline">'+icon('search')+'<input type="search" placeholder="ابحث عن محاضرة..." aria-label="ابحث عن محاضرة" id="find"></label><button id="all" class="inline link" data-do="all"></button></div><div class="list" id="list"></div></section>'+
 '<aside><div class="panel sum"><h2 class="inline">'+icon('clip',24)+'ملخص الامتحان</h2><div class="stats"><div><b id="tn"></b><span>المحاضرات</span></div><div><b id="qn"></b><span>الأسئلة</span></div></div><div class="muted" id="count" aria-live="polite"></div><button class="primary" data-do="start" id="start">ابدأ الامتحان</button></div><div class="note inline">'+icon('info',18)+'<span>التصحيح حسب محاضرات الجامعة. أسئلة المراجعة ما تدخل بالدرجة.</span></div></aside></div>';
 $('mid').checked=true;
 $('mid').onchange=e=>{mid=e.target.checked;if(mid)picked=new Set([...picked].filter(i=>midTopics.includes(i)));catalog()};
 $('find').oninput=e=>{filter=e.target.value;catalog()};
 catalog();moveTop()
}
const norm=s=>s.toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').trim();
function catalog(){
 visible=(mid?midTopics:allTopics).filter(i=>norm(topics[i].keywords).includes(norm(filter)));
 $('list').innerHTML=visible.map(i=>{const t=topics[i];return '<label class="lecture"><input type="checkbox" value="'+i+'" '+(picked.has(i)?'checked':'')+'><span class="symbol c'+[0,1,2,3,4,1,3,0,4,2,2][i%11]+'">'+icon(t.ic,25)+'</span><span><strong>'+t.ar+'</strong><span class="en" dir="ltr" lang="en">'+t.en+'</span><span class="meta"><span>'+qty(t.n)+'</span><span class="'+(t.g?'active':'')+'">'+(t.g?num(t.g)+' بالدرجة':'مراجعة فقط')+'</span></span></span><span class="check">'+icon('check',18)+'</span></label>'}).join('')||'<p class="panel empty">ماكو نتائج مطابقة. جرّب كلمة ثانية أو غيّر خيارات التصفية.</p>';
 $('list').onchange=e=>{let i=+e.target.value;if(e.target.checked)picked.add(i);else picked.delete(i);counts()};counts()
}
function counts(){
 save('picked24',[...picked]);let ids=selected(),g=ids.filter(i=>graded(Q[i])).length;
 $('all').disabled=!visible.length;$('all').innerHTML=icon('all',19)+(visible.length&&visible.every(i=>picked.has(i))?'إلغاء التحديد':filter?'تحديد النتائج':'تحديد الكل');
 $('tn').textContent=num(picked.size);$('qn').textContent=num(ids.length);$('count').textContent=ids.length?num(g)+' بالدرجة · '+num(ids.length-g)+' للمراجعة':'حدّد محاضرة للبدء';
 $('start').disabled=!ids.length;$('start').textContent=ids.length&&!g?'ابدأ المراجعة':'ابدأ الامتحان'
}
function persist(){stored=save('run',run)}
function start(ids,retry=false){
 if(!ids.length)return;
 run={ids,answers:{},at:0,done:false,retry};persist();quiz()
}
const dates=q=>'<div class="inline tags">'+(q.y.length?q.y.map(d=>'<span class="chip">'+d.split('-')[0]+(d.includes('-')?' · الدور '+(d.endsWith('1')?'الأول':'الثاني'):'')+'</span>').join(''):'<span class="chip">السنة غير مذكورة</span>')+'</div>';
const stem=q=>'<div lang="en" dir="ltr" class="stem">'+safe(q.q)+'</div>';
const answer=(q,j)=>'<div dir="ltr" lang="en" class="answerText">'+abc[j]+'. '+safe(q.o[j])+'</div>';
function errorNote(q,j){
 const id=Q.indexOf(q),option=q.o[j];
 const special={
  0:['خفض الرأس لا يحقق وضعية الجلوس المقترحة.','الانبطاح على البطن غير مذكور ضمن الوضعيتين الموصى بهما.','','الاستلقاء التام قد لا يتحمّله المريض بسبب الوذمة الرئوية.','المحاضرة تذكر رفع الجذع، لا تدوير المريض على جانبه.'],
  1:['الأزيثروميسين بجرعة 700 ملغ لا يطابق الجدول.','','هذا نظام متكرر يبدأ قبل يوم، والمطلوب جرعة وقائية واحدة.','هذا الدواء والجرعة غير مدرجين في سطر الوقاية الفموية المعتادة.','الجدول لا يذكر سيفترياكسون فموياً بهذه الجرعة.'],
  2:['أربع خراطيش بهذا التركيز تعطي 0.09 ملغ.','','أربع خراطيش بهذا التركيز تعطي 0.072 ملغ، أي ضعف الحد.','أربع خراطيش بهذا التركيز تعطي 0.08 ملغ.','يوجد تركيز يحقق الحد المذكور عند حساب الجرعة.'],
  4:['تحدد المحاضرة سقفاً للجرعة، ولا تمنعها منعاً مطلقاً.','الرقمان في اختيارك معكوسان.','','القيمتان أعلى من السقفين المذكورين.','هذا الخيار يلغي حد الجرعة.'],
  6:['حصر الرعاية بالضروري يخص الذبحة غير المستقرة.','تحضير خط وريدي مذكور ضمن فئة الخطورة العالية.','تُسمح الرعاية الروتينية عند استقرار الحالة وضبطها.','تاريخ المجازة وحده لا يبرر الوقاية بالمضاد.'],
  14:['','انتبه للفرق بين الدقائق والساعات.','قد يمتد الألم إلى أي من الذراعين، فلا يتميز بالجهة اليمنى.','النيتروغليسرين يخفف الأعراض، لكنه غير مدرج كمضاد صفيحات.','هذا اقتراح دوائي وليس وصفاً لعلامة الذبحة.'],
  18:['هذا المجال كله دون الحد الأدنى في الجدول.','','هذا حد يرتبط بخطر النزف وليس المجال الطبيعي.','هذه قيمة منفردة دون المجال الطبيعي.','هذا المجال ينتهي قرب الحد الأدنى ولا يصل إلى الحد الأعلى.'],
  20:['الإيقاف قد يزيد خطر الخثار.','فحص INR ورد في سياق الوارفارين.','','استعمال الأسبرين وحده لا يحصر الرعاية بالحالات الطارئة.','الخيار يفرض عدّ الصفائح قبل كل إجراء دون هذا الشرط في النص.'],
  22:['','خلطت بين PT وPTT.','هذا زمن aPTT في الجدول.','المسار الداخلي يُقيّم بواسطة aPTT.','يوجد خيار يجمع الزمن الصحيح والمسار الصحيح.'],
  34:['لا يمكن تعميم السماح بمضادات الالتهاب مع الربو.','','تسمح المحاضرة بالتهدئة بهذا الغاز عند الحاجة.','السلفيت في بعض المحاليل قد يسبب تفاعلاً.','قد يرفع السيبروفلوكساسين مستوى الثيوفيلين.'],
  35:['الستيرويد أبطأ من المطلوب عند بداية النوبة.','','المطلوب موسّع قصير المفعول سريع الاستجابة.','ليس أول إجراء دوائي مذكور في فقرة بداية النوبة.','السيفالوسبورين مضاد جرثومي وليس موسعاً قصبياً.'],
  37:['اتجاه ثاني أكسيد الكربون معكوس.','النسبة واتجاه الغازين لا يطابقان النمط المذكور.','','اتجاه الغازين صحيح لكن النسبة معكوسة.','اتجاه الأكسجين وثاني أكسيد الكربون معكوس.'],
  61:['المحاضرة تضع الأكسجين في فقرة ما بعد النوبة.','الشفط يرد بعد انتهاء النوبة.','','جرعة هذا الخيار لا تطابق الجرعة تحت اللسان في النص.','توجد خطوة مطابقة في قسم أثناء النوبة.'],
  72:['التحذير من الأسبرين يتأثر بمرحلة الحمل.','تحذير مضادات الالتهاب أشد في الثلث الأخير.','','هذا يساوي بين التحذير والمنع الصريح.','تضع المحاضرة السيفالوسبورينات ضمن المضادات المناسبة.'],
  94:['هذا المجال أعلى بكثير من النسبة في فقرة المضادات.','هذا المجال يبدأ عند الحد الأعلى الذي تذكره المحاضرة.','حتى الحد الأدنى هنا يتجاوز النسبة المذكورة.','','أحد المجالات يطابق النص حرفياً.'],
  97:['','هذا مسار حقني لمن يتعذر عليه تناول العلاج فموياً.','يرد هذان البديلان في قسم حساسية البنسلين.','هذه الجرعة لا ترد في الجدول كخيار فموي اعتيادي.','السيفالكسين مذكور ضمن البدائل عند وجود حساسية مناسبة.']
 };
 if(special[id]?.[j])return special[id][j];
 if(/except|incorrect|statement false/i.test(q.q)&&!/^all|^none/i.test(option))return 'السؤال يطلب الاستثناء. العبارة اللي اخترتها ما تحقق هذا الشرط.';
 if(/^all/i.test(q.o[q.k])&&!/none/i.test(option))return 'اختيارك يغطي جزءاً من الإجابة. بقية النقاط المشمولة مطلوبة أيضاً.';
 if(/^none/i.test(option))return 'أحد البدائل يطابق المحاضرة، لذلك استبعادها كلها غير صحيح.';
 return ''
}
function why(q,j){
 const note=graded(q)&&q.k!==j?errorNote(q,j):'';
 return (note?'<div class="explain"><h3>ليش اختيارك '+abc[j]+' خطأ؟</h3>'+note+'</div>':'')+(q.w?'<div class="notice"><b class="inline">'+icon('info',19)+(q.diff?'اختلاف في الإجابة':'انتبه لصياغة السؤال')+'</b>'+safe(q.w)+'</div>':'')+
 (q.b?'<div class="explain"><h3>'+(graded(q)?'ليش هذا الجواب؟':'شنو تذكر المحاضرة؟')+'</h3><p>'+safe(q.b)+'</p><div class="ref">محاضرة الجامعة · <bdi dir="ltr">'+safe(q.r.split(' · ')[0])+'.pdf</bdi> · ص '+safe(q.r.split(' · ')[1])+'</div></div>':'<p class="explain">محاضرة الجامعة لهذا الموضوع غير متوفرة ضمن الملفات المعتمدة. حُفظ اختيارك للمراجعة من دون تصحيح أو خصم.</p>')
}
function feedback(q,j){
 const ok=graded(q)&&q.k===j;
 return '<div id="feedback" role="status"><div class="mark '+(!graded(q)?'neutral':ok?'good':'bad')+'"><h3 class="inline">'+icon(!graded(q)?'book':ok?'check':'cross')+(!graded(q)?'للمراجعة فقط · خارج الدرجة':ok?'إجابة صحيحة':'إجابة خاطئة')+'</h3>'+(graded(q)&&!ok?'<p>الجواب الصحيح حسب المحاضرة</p>'+answer(q,q.k):'')+'</div>'+why(q,j)+'</div>'
}
function quiz(after=false){
 view='quiz';document.body.className='';let {ids,at,answers}=run,id=ids[at],q=Q[id],j=answers[id],done=j!=null,n=Object.keys(answers).length;
 app.innerHTML='<div class="paper"><div class="row top"><h3>'+(run.retry?'إعادة الأخطاء':'السؤال')+' '+num(at+1)+' من '+num(ids.length)+'</h3>'+btn('المحاضرات','home','link')+'</div><div class="progress"><i style="width:'+n/ids.length*100+'%"></i></div><div class="panel"><div class="row tags"><h1 style="font-size:1.15rem">'+topics[q.t].ar+'</h1>'+(!graded(q)?'<span class="muted">للمراجعة فقط</span>':'')+'</div><div style="margin-top:12px">'+dates(q)+'</div>'+stem(q)+
 '<div dir="ltr" lang="en">'+q.o.map((o,k)=>{let c=done?(q.k===k?'good':j===k?graded(q)?'bad':'neutral':''):'';return btn('<span class="letter">'+abc[k]+'</span><span>'+safe(o)+'</span>'+(c?icon(c==='good'?'check':c==='bad'?'cross':'book'):''),'pick'+k,'choice '+c,done)}).join('')+'</div>'+
 (done?feedback(q,j):'')+'<div class="row nav">'+(at?btn('السابق','prev','soft'):'')+(n&&n<ids.length?btn('إنهاء مبكر','finish','link'):'')+btn(at+1===ids.length?'عرض النتيجة':'السؤال التالي','next','primary',!done)+'</div></div>'+
 '<p class="ref">'+(stored?'تُحفظ إجاباتك على هذا المتصفح.':'التخزين المحلي غير متاح. أبقِ الصفحة مفتوحة.')+' للمذاكرة فقط.</p></div>';
 if(after){const el=$('feedback');if(el.getBoundingClientRect().bottom>innerHeight-80)el.scrollIntoView({block:'center'})}else moveTop()
}

function outcome(){
 const answered=run.ids.filter(i=>run.answers[i]!=null),scored=answered.filter(i=>graded(Q[i])),wrong=scored.filter(i=>run.answers[i]!==Q[i].k),review=answered.filter(i=>!graded(Q[i])),right=scored.length-wrong.length;
 return {answered,scored,wrong,review,right}
}
function result(){
 run.done=true;persist();view='result';document.body.className='';
 const {answered,scored,wrong,review,right}=outcome(),n=scored.length,unanswered=run.ids.length-answered.length;
 const card=i=>{let q=Q[i],j=run.answers[i];return '<article class="panel review"><h3>'+topics[q.t].ar+'</h3>'+dates(q)+stem(q)+'<div class="'+(graded(q)?'bad':'neutral')+'">اختيارك'+answer(q,j)+'</div>'+(graded(q)?'<div class="good">الجواب الصحيح'+answer(q,q.k)+'</div>':'')+why(q,j)+'</article>'};
 app.innerHTML='<div class="paper result"><section class="panel"><div class="row"><div><h1>'+(n?'نتيجة الامتحان':'ملخص المراجعة')+'</h1><p class="muted">'+(n?'جاوبت صح على '+num(right)+' من '+num(n)+' أسئلة محسوبة.':'ماكو أسئلة محسوبة بهالمحاولة.')+'</p></div><div class="score" dir="ltr">'+(n?Math.round(right/n*100)+'%':'')+'</div></div><div class="stats"><div><b>'+num(right)+'</b><span>صحيحة</span></div><div><b style="color:var(--bad)">'+num(wrong.length)+'</b><span>خاطئة</span></div><div><b>'+num(review.length)+'</b><span>خارج الدرجة</span></div></div>'+
 (unanswered?'<p class="notice">باقي '+qty(unanswered)+' ما جاوبتها. النتيجة تخص إجاباتك المسجلة فقط.</p>':'')+
 (n&&!wrong.length?'<h3 class="active">كل إجاباتك المحسوبة صحيحة!</h3>':'')+
 '<div class="row nav">'+(wrong.length?btn('إعادة الأخطاء فقط ('+num(wrong.length)+')','retry','primary'):'')+(unanswered?btn('إكمال الباقي','continue'):'')+btn('اختيار المحاضرات','home')+'</div></section>'+
 (wrong.length?'<details open><summary>الأسئلة اللي أخطأت بيها ('+num(wrong.length)+')</summary>'+wrong.map(card).join('')+'</details>':'')+
 (review.length?'<details '+(!n?'open':'')+'><summary>أسئلة خارج الدرجة ('+num(review.length)+')</summary>'+review.map(card).join('')+'</details>':'')+'</div>';moveTop()
}
app.onclick=e=>{
 const b=e.target.closest('button[data-do]');if(!b||b.disabled)return;
 const action=b.dataset.do;
 if(action==='all'){const clear=visible.every(i=>picked.has(i));visible.forEach(i=>clear?picked.delete(i):picked.add(i));catalog()}
 if(action==='home')home();
 if(action==='start'){
 const ids=selected(),begin=()=>start(ids);
 if(run&&!run.done)dialog('بدء امتحان جديد؟','<p>راح تحل المحاولة الجديدة محل الامتحان المحفوظ.</p>','ابدأ من جديد',begin);else begin()
 }
 if(action==='resume')run.done?result():quiz();
 if(action.startsWith('pick')&&view==='quiz'){const id=run.ids[run.at],j=+action.slice(4);if(run.answers[id]!=null||!Q[id].o[j])return;run.answers[id]=j;persist();quiz(true)}
 if(action==='prev'&&run.at){run.at--;persist();quiz()}
 if(action==='next'&&run.answers[run.ids[run.at]]!=null){if(run.at===run.ids.length-1)result();else{run.at++;persist();quiz()}}
 if(action==='finish')dialog('إنهاء الامتحان الآن؟','<p>راح تنحسب الأسئلة اللي جاوبتها فقط، وتگدر تكمل الباقي من صفحة النتيجة.</p>','عرض النتيجة',result);
 if(action==='retry')start(outcome().wrong,true);
 if(action==='continue'){run.done=false;run.at=run.ids.findIndex(i=>run.answers[i]==null);persist();quiz()}
};
home();

