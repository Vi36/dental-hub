"use strict";
const $=id=>document.getElementById(id), app=$('app'), paths={
arrow:'M20 12H4m7-7-7 7 7 7',
telegram:'M3 11 21 4l-3 16-6-5-4 3 1-5 8-6-10 5Z',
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
const num=n=>Number(n).toLocaleString('ar-IQ-u-nu-arab'),qty=n=>n===1?'سؤال واحد':n===2?'سؤالان':num(n)+' '+(n>=3&&n<=10?'أسئلة':'سؤالاً'),abc='ABCDE';
function readGlobal(k){try{return JSON.parse(localStorage.getItem('os4v3'+k))}catch{return null}}
function saveGlobal(k,v){try{localStorage.setItem('os4v3'+k,JSON.stringify(v));return true}catch{return false}}
const btn=(title,act,cls='soft',disabled=false)=>'<button class="'+cls+'" data-do="'+act+'" '+(disabled?'disabled':'')+'>'+title+'</button>';
function dialog(title,body,yes,doit){
 $('message').innerHTML='<h2>'+title+'</h2>'+body;
 $('actions').innerHTML=(yes?btn('إلغاء','dismiss'):'')+btn(yes||'فهمت','ok','primary');
 $('actions').onclick=e=>{const b=e.target.closest('button');if(!b)return;$('dialog').close();if(b.dataset.do==='ok'&&doit)doit()};$('dialog').showModal()
}
const palettes=['light','pink','dark','black'];
const settings={
 appearance:['فاتح','وردي','داكن','أسود'],
 arabic:['الخط الأول','الخط الثاني','الخط الثالث'],
 english:['Inter','Nunito','Lora']
};
const current={
 appearance:Math.max(0,palettes.indexOf(readGlobal('appearance')||(readGlobal('dark')?'dark':'light'))),
 arabic:readGlobal('arabic'),english:readGlobal('english')
};
for(const key of ['arabic','english'])if(![0,1,2].includes(current[key]))current[key]=key==='arabic'?2:1;
const sizes={};
for(const lang of ['ar','en']){
 const saved=readGlobal(lang+'Size');
 sizes[lang]=Number.isInteger(saved)&&saved>=80&&saved<=150?saved:100;
}
function applyAppearance(){
 const root=document.documentElement, i=current.appearance;
 root.classList.toggle('dark',i>=2);
 root.classList.toggle('black',i===3);
 root.classList.toggle('pink',i===1);
 root.style.setProperty('--ar-size',sizes.ar/100);
 root.style.setProperty('--en-size',sizes.en/100);
 root.style.setProperty('--header-scale',sizes.ar/100);
 root.setAttribute('data-large-en',String(sizes.en>110));
 root.setAttribute('data-ar',current.arabic);
 root.setAttribute('data-en',current.english);
 document.querySelector('meta[name="theme-color"]').content=['#f6f7f9','#fff5f8','#101f23','#000000'][i]
}
applyAppearance();
paths.palette='M12 2a10 10 0 1 0 0 20c3 0 3-2 2-3.6C13 16 14 15 16 15h2c3 0 4-2 4-4C22 6 17 2 12 2ZM7 10h.4M11 6.7h.4M16 8h.4M6.7 14.8h.4';
$('theme').innerHTML=icon('palette',22)+'<span>تعديل الألوان والخط</span>';
function settingGroup(key,title){
 return '<fieldset class="pref"><legend>'+title+'</legend><div class="prefOptions '+key+'">'+settings[key].map((label,i)=>{
  const sample=key==='appearance'?'<span class="swatch '+palettes[i]+'"></span>':'';
  return '<button data-pref="'+key+'" data-index="'+i+'" aria-pressed="'+(current[key]===i)+'">'+sample+label+'</button>'
 }).join('')+'</div></fieldset>'
}
function sizeControl(lang){
 const label=lang==='ar'?'العربي':'الإنجليزي';
 return '<div class="scaleRow"><span>حجم الخط '+label+'</span><div dir="ltr" class="stepper" data-size="'+lang+'">'+
 '<button aria-label="تصغير الخط '+label+'" data-step="-10">−</button>'+
 '<output aria-live="polite"></output><button aria-label="تكبير الخط '+label+'" data-step="10">+</button></div></div>'
}
function preview(){
 const choices=['Incisors','Canines','Premolars','Molars'];
 return '<section class="example" aria-label="معاينة مباشرة"><div class="demoTitle">معاينة السؤال</div>'+
 '<div class="stem" lang="en" dir="ltr">Which teeth are used for cutting food?</div>'+
 '<div class="demoGrid" dir="ltr" lang="en">'+choices.map((o,i)=>'<div class="choice"><span class="letter">'+abc[i]+'</span><span>'+o+'</span></div>').join('')+'</div>'+
 '<div class="demoExplanation">تساعد القواطع على تقطيع الطعام عند العضّ.</div></section>'
}
$('theme').onclick=()=>{
 const content=settingGroup('appearance','المظهر')+settingGroup('arabic','الخط العربي')+sizeControl('ar')+
  settingGroup('english','الخط الإنجليزي')+sizeControl('en')+preview();
 dialog('تعديل الألوان والخط','<div class="customize">'+content+'</div>');
 $('dialog').scrollTop=0;
 $('actions').innerHTML=btn('تم','dismiss','primary');
 const box=$('message');
 box.querySelectorAll('[data-pref]').forEach(b=>b.onclick=()=>{
  const key=b.dataset.pref,i=Number(b.dataset.index);
  current[key]=i;
  saveGlobal(key,key==='appearance'?palettes[i]:i);
  applyAppearance();
  for(const other of b.parentElement.children)other.setAttribute('aria-pressed',String(other===b))
 });
 box.querySelectorAll('[data-size]').forEach(group=>{
  const lang=group.dataset.size;
  function refreshSize(){
   group.querySelector('output').textContent=sizes[lang]+'%';
   for(const b of group.querySelectorAll('button')){
    const step=Number(b.dataset.step);
    b.disabled=step<0?sizes[lang]<=80:sizes[lang]>=150;
    b.onclick=()=>{
     sizes[lang]=Math.max(80,Math.min(150,sizes[lang]+step));
     saveGlobal(lang+'Size',sizes[lang]);applyAppearance();refreshSize()
    }
   }
  }
  refreshSize()
 })
};
$('mark').innerHTML=icon('tooth',30);$('info').innerHTML=icon('info');
const channel = document.querySelector('footer a');
const dedication = '<small style="display:block;margin-top:1.1rem;text-align:center;color:var(--muted);font-size:.875rem;font-weight:400;line-height:1.7">يهدى ثواب هذا العمل إلى المرحوم كاظم دشر<span style="display:block;margin-top:.35rem;font-size:.78rem;opacity:.74">(الفاتحة)</span></small>';
// Keep the footer clear of the actual toolbar height, including iOS safe-area padding.
const barObserver=typeof ResizeObserver==='function'?new ResizeObserver(entries=>{
 for(const {target} of entries)if(target.isConnected)document.documentElement.style.setProperty('--bar-height',Math.ceil(target.getBoundingClientRect().height)+'px')
}):null;
function moveTop(){
 barObserver?.disconnect();
 const bar=app.querySelector('.sum');
 if(bar)barObserver?.observe(bar);
 if(app.animate&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  app.animate([{opacity:.6},{opacity:1}],{duration:170,easing:'ease-out'})
 }
 window.scrollTo(0,0);const el=app.querySelector('h1');if(el){el.tabIndex=-1;el.focus({preventScroll:true});el.style.outline='none'}}
Object.assign(paths,{
 calendar:'M4 5h16v16H4zM4 10h16M8 3v4m8-4v4M8 14h2m4 0h2M8 17h2',
 braces:'M2 9q10-7 20 0M2 15q10 7 20 0M2 12h20M5 10h4v4H5zM15 10h4v4h-4z',
 gums:'M2 12q5-4 10 0t10 0M4 10C1 2 7 2 12 4c5-2 11-2 8 7M6 13l2 8 4-7 4 7 2-7'
});
const exams=[
 ['surgery','sew','c4','جراحة الفم','Oral Surgery','2026-12-26','أسئلة وزارية وإثرائية'],
 ['pediatric','baby','c3','طب أسنان الأطفال','Pediatric Dentistry','2026-12-28','أسئلة الامتحان الفصلي وأسئلة إثرائية'],
 ['pathology','scope','c1','أمراض الفم','Oral Pathology','2026-12-30','فصلي · إثرائي · وزاري · بغداد ومصادر أخرى'],
 ['operative','tooth','c0','معالجة الأسنان','Operative &amp; Endo','2027-01-02','أسئلة دكتورة المنهج · وزاري'],
 ['prostho','implant','c2','التعويضات السنية','Prosthodontics','2027-01-05'],
 ['perio','gums','c3','أمراض اللثة','Periodontology','2027-01-09'],
 ['medicine','heart','c4','الطب العام','General Medicine','2027-01-11'],
 ['general','sew','c1','الجراحة العامة','General Surgery','2027-01-13'],
 ['ortho','braces','c0','تقويم الأسنان','Orthodontics','2027-01-16']
];
const dayMS=86400000;
const examEnd=date=>Date.parse(date+'T11:00:00+03:00');
const iraqDay=ms=>Math.floor((ms+10800000)/dayMS);
const examDate=date=>new Intl.DateTimeFormat('ar-IQ-u-nu-arab',{timeZone:'Asia/Baghdad',weekday:'long',day:'numeric',month:'long'}).format(new Date(date));
function examCards(now){
 const next=exams.findIndex(e=>now<examEnd(e[5]));
 return exams.map(([key,ic,color,title,english,date,caption],i)=>{
  const done=now>=examEnd(date),days=iraqDay(examEnd(date))-iraqDay(now);
  const left=days===1?'باقي يوم واحد':days===2?'باقي يومين':'باقي '+num(days)+(days<11?' أيام':' يومًا');
  const state=done?'finished':i===next?'upcoming':'later';
  const label=done?icon('check',19)+'تم':i===next?'الامتحان القادم':left;
  return '<button class="panel subject exam '+state+'" data-subject="'+key+'">'+
   '<span class="row"><span class="symbol '+color+'">'+icon(ic,29)+'</span><span class="examLabel">'+label+'</span></span>'+
   '<span class="subjectName">'+title+'</span><span class="en" lang="en" dir="ltr">'+english+'</span>'+
   '<span class="examDate">'+icon('calendar',16)+'<time datetime="'+date+'">'+examDate(date)+'</time>'+(caption?'':'<span class="soon">قريبًا</span>')+'</span>'+
   (caption?'<span class="meta">'+caption+'</span>':'')+'</button>'
 }).join('')
}
let scheduleStamp='';
function scheduleHTML(){
 const now=Date.now();
 scheduleStamp=iraqDay(now)+'-'+exams.findIndex(e=>now<examEnd(e[5]));
 return examCards(now)
}
function refreshExams(){
 const nav=app.querySelector('.subjects');
 if(!nav)return;
 const now=Date.now();
 if(scheduleStamp!==iraqDay(now)+'-'+exams.findIndex(e=>now<examEnd(e[5])))nav.innerHTML=scheduleHTML();
}
window.addEventListener('pageshow',refreshExams);
window.addEventListener('focus',refreshExams);
window.setInterval(refreshExams,30000);
function subjects(){
 $('visits').hidden=false;
 document.body.className='landing';
 $('course').textContent='طب الأسنان';
 $('info').onclick=()=>dialog('عن Dental Hub','<p>اختر المادة ثم نوع الأسئلة والمحاضرات. تُحفظ آخر محاولة لكل مادة على هذا المتصفح. عند الخطأ يظهر تفسير قصير للسؤال مع شرح الإجابة ومصدرها.</p><p>الموقع للمذاكرة فقط. الأسئلة والشروح ليست تعليمات علاجية.</p>'+dedication);
 app.innerHTML='<section class="hero">'+$('drawing').innerHTML+'<div class="inline eyebrow">'+icon('book')+' طب الأسنان <i></i> المرحلة الرابعة</div><h1>اختر المادة</h1><button data-guide class="inline link">'+icon('book',19)+' دليل الموقع</button></section>'+
 '<nav class="subjects" aria-label="المواد">'+
 scheduleHTML()+'</nav>';
 app.onclick=e=>{
  if(e.target.closest('[data-guide]')){showGuide();return}
  const key=e.target.closest('[data-subject]')?.dataset.subject;
  const exam=exams.find(e=>e[0]===key);
  if(!exam)return;
  if(!exam[6]){
   dialog(exam[3]+' · قريبًا','<p>بنك أسئلة هذه المادة قيد الإعداد. تابع قناة التليغرام حتى توصلك آخر التحديثات وموعد نزول الأسئلة.</p><a class="inline channel" href="'+channel.href+'" target="_blank" rel="noopener noreferrer">'+icon('telegram')+'متابعة قناة التليغرام</a>');
   return
  }
  history.pushState({subject:key},'');
  openSubject(key)
 };
 moveTop()
}
function backToSubjects(){
 if(history.state?.subject)history.back();
 else subjects()
}
$('subjects').onclick=backToSubjects;
history.replaceState(null,'');
window.addEventListener('popstate',e=>{
 if($('dialog').open)$('dialog').close();
 if(e.state?.subject)openSubject(e.state.subject);else subjects()
});
const surgeryBank={topics:TOP,questions:Q};
function openSubject(key){
 $('visits').hidden=true;
 const op=key==='operative', patho=key==='pathology'||op;
 const ped=key==='pediatric';
 const TOP=op?operativeTopics:patho?pathologyTopics:ped?pediatricTopics:surgeryBank.topics, Q=op?operativeQuestions:patho?pathologyQuestions:ped?pediatricQuestions:surgeryBank.questions;
 const prefix=op?'operative1:':patho?'patho1:':ped?'pedo1:':'';
 const read=k=>readGlobal(prefix+k),save=(k,v)=>saveGlobal(prefix+k,v);
 const name=op?'معالجة الأسنان · Operative & Endo':patho?'أمراض الفم':ped?'طب أسنان الأطفال':'جراحة الفم';
 $('course').textContent=name;
 if(op)$('info').onclick=()=>dialog('التصحيح ومراجع الإجابات','<p>يشمل نصف السنة ٨ محاضرات معالجة و٣ محاضرات إندو. بعد اختيار الإجابة يظهر الشرح واسم محاضرة الجامعة ورقم الصفحة بحسب عدّاد ملف PDF، ويُحسب الغلاف صفحة أولى.</p><p>نرجع إلى نص المحاضرة عند اختلاف الإجابات. بعض الإجابات مستنتجة بمقارنة الخيارات مع النص.</p><p>أطفئ «الأسئلة الموثّقة فقط» لتضمين الأسئلة التي لم تحسمها المحاضرات المتاحة. يُحفظ اختيارك للمراجعة دون احتسابه في الدرجة. أطفئ «محاضرات نصف السنة فقط» لإظهار الفصل الثاني.</p>');
 else if(patho)$('info').onclick=()=>dialog('مصادر أسئلة أمراض الفم','<p>تشمل الأسئلة المحاضرات ١ و٢ و٦ فقط. الفصلي يضمّ عشرة أسئلة من ورقة الامتحان، ستة عن الخزعة وأربعة عن التئام الجروح. الأسئلة الإثرائية تمارين جديدة بنمط الفصلي، خمسة لكل محاضرة.</p><p>تظهر ملاحظات التصحيح واستكمال النصوص المقطوعة مع الإجابات. يشير «وزاري» إلى ملف التقويمي، و«بغداد» إلى التجميعة المنسوبة لجامعة بغداد. لم يُذكر اسم الجامعة بوضوح في ملفات الفصل الأول والنهائي.</p><p>أسئلة الكتاب من MCQs in Oral Pathology (With Explanatory Answers). قد يظهر السؤال في أكثر من مصدر، ويُحسب مرة واحدة عند الجمع بين المصادر.</p><p>نُقّحت الصياغات والخيارات بما يناسب المحاضرات. التصحيح مبني على المحاضرات وليس مفتاحًا رسميًا. أرقام الصفحات حسب ملف PDF.</p>');
 else if(ped)$('info').onclick=()=>dialog('الأسئلة والتصحيح','<p>يضمّ الامتحان الفصلي ٢٠ سؤالًا من ورقة الدكتورة مع أرقامها الأصلية. يتغيّر ترتيب الأسئلة والخيارات مع كل محاولة. أُضيف ٧٠ سؤالًا إثرائيًا من المحاضرات التسع. اختر «الاثنان معًا» للتدرّب على عشرة أسئلة لكل محاضرة.</p><p>الحلول مبنية على محاضرات الجامعة، وورقة الأسئلة لا تتضمّن مفتاح تصحيح. يبيّن كل سؤال اسم الملف ورقم الصفحة أو الشريحة، مع ملاحظة عند الاستنتاج أو الالتباس.</p><p>للمذاكرة فقط. الأسئلة والشروح ليست تعليمات علاجية.</p>'+dedication);
 else $('info').onclick=()=>dialog('الأسئلة والتصحيح','<p>يضمّ بنك جراحة الفم للمرحلة الرابعة ٣٠٢ سؤال وزاري و٨٠ سؤالاً إثرائياً. الأسئلة الإثرائية تمارين جديدة مبنيّة على محاضرات نصف السنة الـ١١ وتحاكي نمط الوزاري. تظهر بوسم «إثرائي» لتمييزها عن الأسئلة الوزارية الأصلية.</p><p>تظهر السنوات والأدوار مع الأسئلة الوزارية عند توفّرها، ويتغيّر ترتيب الأسئلة والخيارات في كل محاولة جديدة. عند الإشارة إلى أكثر من خيار، تتبع الحروف الترتيب الظاهر أمامك. قُسّمت الأبواب المشتركة حسب الموضوع.</p><p>التصحيح والشرح مبنيان على ١١ ملفاً من محاضرات الجامعة. يظهر اسم الملف ورقم صفحة PDF بعد الإجابة. بعض الإجابات مستنتجة من الجدول أو من مقارنة الخيارات، وتظهر ملاحظات الصياغة والاختلاف باللون الكهرماني.</p><p>تستند الإجابات إلى محاضرات الجامعة. إذا لم يتوفّر جواب موثّق، يُحفظ اختيارك للمراجعة دون اعتباره خطأ.</p><p>للمذاكرة فقط. لا تستخدم خيارات الامتحان أو الشرح كتعليمات علاجية.</p>'+dedication);
const graded=q=>Number.isInteger(q.k);
const topics=TOP.map((t,i)=>{let qs=Q.filter(q=>q.t===i);return {ar:t[0],en:t[1],ic:t[2],keywords:t.join(' '),n:qs.length,g:qs.filter(graded).length}});
const allTopics=patho||ped?TOP.map((_,i)=>i):[0,22,23,...TOP.map((_,i)=>i).slice(1,22)];
const midTopics=op?allTopics.slice(0,11):patho||ped?allTopics:[0,22,23,1,2,3,4,6,7,8,10];
let mid=true,run=read('run'),picked=new Set(),filter='',view='home',visible=[],stored=true;
const modes=op?[['D','أسئلة دكتورة المنهج'],['M','وزاري']]:patho?[['T','الامتحان الفصلي'],['E','إثرائي بنمط الفصلي'],['M','وزاري'],['B','تجميعة بغداد'],['S','امتحانات أخرى'],['K','أسئلة الكتاب']]:ped?[['official','أسئلة الامتحان الفصلي'],['practice','أسئلة إثرائية'],['mixed','الاثنان معًا']]:[['official','وزارية فقط'],['practice','إثرائية فقط'],['mixed','وزارية وإثرائية']];
const savedMode=read('mode');
let mode=modes.some(([key])=>key===savedMode)?savedMode:'mixed';
const savedSources=patho?read('sources'):null;
const sources=new Set(modes.map(([key])=>key).filter(key=>Array.isArray(savedSources)&&savedSources.includes(key)));
if(op&&!sources.size)modes.forEach(([k])=>sources.add(k));
let verifiedOnly=op;
function eligible(q,key){
 if(op&&verifiedOnly&&!graded(q))return false;
 if(patho)return key?q.groups.includes(key):[...sources].some(src=>q.groups.includes(src));
 const chosen=key||mode;
 return chosen==='mixed'||(chosen==='practice')===!!q.extra
}
const selected=()=>Q.map((_,i)=>i).filter(i=>picked.has(Q[i].t)&&eligible(Q[i]));
function modePicker(){
 return '<fieldset class="modes" id="modes"><legend>'+(patho?'حدّد نوعًا واحدًا أو أكثر':'نوع الأسئلة')+'</legend><div class="modeGrid'+(op?' sourceGrid opGrid':patho?' sourceGrid':'')+'">'+
 modes.map(([key,label])=>'<label><input type="'+(patho?'checkbox':'radio')+'" name="bankMode"  value="'+key+'" '+((patho?sources.has(key):key===mode)?'checked':'')+'><span><b>'+label+'</b><small id="size-'+key+'"></small></span></label>').join('')+
 '</div>'+(patho?'<p><span id="sourceCount" aria-live="polite"></span></p>':'')+'</fieldset>'
}
function home(){
 mid=true; verifiedOnly=op; picked.clear();
 view='home';document.body.className='choosing';filter='';
 app.innerHTML=btn('المواد','subjects','link back')+
 '<section class="hero">'+$('drawing').innerHTML+'<div class="inline eyebrow">'+icon('book')+' المرحلة الرابعة <i></i> '+(patho||ped?name:'جراحة الفم')+'</div><h1>'+(patho?'اختر الأسئلة والمحاضرات':'اختر المحاضرات')+'</h1></section>'+
 (run?'<div class="panel row resume"><strong>'+(run.done?'آخر نتيجة':('امتحان محفوظ · '+num(Object.keys(run.answers).length)+' من '+num(run.ids.length)))+'</strong>'+btn(run.done?'عرض النتيجة':'استكمال الامتحان','resume')+'</div>':'')+
 '<div class="layout"><section class="catalog">'+((patho&&!op)||ped?'':'<label class="toggle mid"><span class="inline">'+icon('book',21)+'محاضرات نصف السنة فقط <span class="badge">١١</span></span><input type="checkbox" role="switch" id="mid" checked></label>')+(op?'<label class="toggle mid"><span class="inline">'+icon('check',21)+'الأسئلة الموثّقة فقط</span><input type="checkbox" role="switch" id="verifiedOnly" checked></label><p class="scopeHelp" id="opHelp"></p>':'')+modePicker()+(op?'<div id="branches" class="branches"></div>':'')+'<div class="bar row"><label class="search inline">'+icon('search')+'<input type="search" placeholder="ابحث عن محاضرة..." aria-label="ابحث عن محاضرة" id="find"></label><button id="all" class="inline link" data-do="all"></button></div><div class="list" id="list"></div></section>'+
 '<aside><div class="panel sum"><h2 class="inline">'+icon('clip',24)+'ملخص الامتحان</h2><div class="stats"><div><b id="tn"></b><span>المحاضرات</span></div><div><b id="qn"></b><span>الأسئلة</span></div></div><div class="muted" id="count" aria-live="polite"></div><button class="primary" data-do="start" id="start">ابدأ الامتحان</button></div><div class="note inline">'+icon('info',18)+'<span>يتغيّر ترتيب الأسئلة والخيارات عند بدء محاولة جديدة.</span></div></aside></div>';

 $('modes').onchange=e=>{
  if(patho){
   const {value,checked}=e.target;
   if(checked)sources.add(value);else sources.delete(value);
   save('sources',[...sources])
  }else{mode=e.target.value;save('mode',mode)}
  catalog()
 };
 if(op)$('verifiedOnly').onchange=e=>{verifiedOnly=e.target.checked;catalog()};
 if(op||(!patho&&!ped))$('mid').onchange=e=>{mid=e.target.checked;if(op){verifiedOnly=mid;$('verifiedOnly').checked=verifiedOnly}if(mid)picked=new Set([...picked].filter(i=>midTopics.includes(i)));catalog()};
 $('find').oninput=e=>{filter=e.target.value;catalog()};
 catalog();moveTop()
}
const norm=s=>s.toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').trim();
const branch=i=>i<8?0:i<11?1:2;
function catalog(){
 const scope=mid?midTopics:allTopics;
 const pool=Q.filter(q=>scope.includes(q.t));
 for(const [key] of modes)$('size-'+key).textContent=qty(pool.filter(q=>eligible(q,key)).length);
 const sizes=Array(TOP.length).fill(0);
 for(const q of pool)if(eligible(q))sizes[q.t]++;
 if(patho){
  const total=sizes.reduce((a,b)=>a+b,0);
  $('sourceCount').textContent=sources.size?('المتاح من اختيارك '+qty(total)+' دون تكرار'):'اختر أنواع الأسئلة أولاً، ثم حدّد المحاضرات.';
  $('find').disabled=!sources.size;
 }
 picked=new Set([...picked].filter(i=>sizes[i]));
 visible=scope.filter(i=>sizes[i]&&norm(topics[i].keywords).includes(norm(filter)));
 if(op){
  const pending=pool.filter(q=>!graded(q)&&sources.has(q.groups)).length;
  $('opHelp').textContent=verifiedOnly?'يظهر اسم محاضرة الجامعة ورقم صفحة PDF بعد الإجابة.'+(pending?' أطفئ هذا الخيار لإضافة '+qty(pending)+' للمراجعة.':''):'أسئلة المراجعة لا تدخل في الدرجة.'+(mid?' أطفئ خيار نصف السنة لإظهار الفصل الثاني.':'');
  $('branches').innerHTML=['Operative','Endo','الفصل الثاني'].map((label,g)=>{
   const ids=visible.filter(i=>branch(i)===g);
   return ids.length?btn((ids.every(i=>picked.has(i))?'إلغاء ':'تحديد ')+'<bdi>'+label+'</bdi> ('+num(ids.reduce((a,i)=>a+sizes[i],0))+')','branch'+g,'soft'):''
  }).join('')
 }
 $('list').innerHTML=visible.map((i,pos)=>{const t=topics[i];
 const heading=op&&(pos===0||branch(visible[pos-1])!==branch(i))?'<h2 class="branchTitle">'+['معالجة الأسنان · Operative','علاج الجذور · Endo','الفصل الثاني من ورقة الدكتورة'][branch(i)]+'</h2>':'';
 return heading+'<label class="lecture"><input type="checkbox" value="'+i+'" '+(picked.has(i)?'checked':'')+'><span class="symbol c'+[0,1,2,3,4,1,3,0,4,2,2][i%11]+'">'+icon(t.ic,25)+'</span><span><strong>'+t.ar+'</strong><span class="en" dir="ltr" lang="en">'+t.en+'</span><span class="meta">'+qty(sizes[i])+'</span></span><span class="check">'+icon('check',18)+'</span></label>'}).join('')||(patho&&!sources.size?'':'<p class="panel empty">لا توجد محاضرات مطابقة. جرّب كلمة أخرى أو غيّر خيارات التصفية.</p>');
 $('list').onchange=e=>{let i=+e.target.value;if(e.target.checked)picked.add(i);else picked.delete(i);counts()};counts()
}
function counts(){
 let ids=selected();
 $('all').disabled=!visible.length;$('all').innerHTML=icon('all',19)+(visible.length&&visible.every(i=>picked.has(i))?'إلغاء التحديد':filter?'تحديد النتائج':patho?'كل المحاضرات':'تحديد الكل');
 $('tn').textContent=num(picked.size);$('qn').textContent=num(ids.length);$('count').textContent=ids.length?'':patho&&!sources.size?'حدّد نوع الأسئلة':'حدّد محاضرة للبدء';
 if(op&&ids.length){
  const n=ids.filter(i=>graded(Q[i])).length;
  $('count').textContent=n===ids.length?'جميع الأسئلة تدخل في الدرجة':num(n)+' للتصحيح · '+num(ids.length-n)+' للمراجعة فقط'
 }
 $('start').disabled=!ids.length
}
function persist(){stored=save('run',run)}
function start(ids,retry=false){
 if(!ids.length)return;
 // Shuffle a copy only for new exams and retries. Resuming keeps saved IDs intact.
 ids=[...ids];
 for(let i=ids.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [ids[i],ids[j]]=[ids[j],ids[i]]
 }
 if(ids.length>1 && ids[0]===run?.ids[0]){
  const j=1+Math.floor(Math.random()*(ids.length-1));
  [ids[0],ids[j]]=[ids[j],ids[0]]
 }
 const orders={};
 for(const i of ids)orders[i]=shuffle(Q[i],run?.orders?.[i]);
 run={ids,orders,answers:{},at:0,done:false,retry};persist();quiz()
}
const dates=q=>op?(graded(q)?'':'<span class="chip training">للمراجعة فقط · خارج الدرجة</span>'):patho?'<div class="inline tags">'+q.refs.map(x=>'<span class="chip'+(q.groups==='E'?' training':'')+'">'+safe(x)+'</span>').join('')+'</div>':ped?'<div class="inline tags">'+(q.extra?'<span class="chip training">إثرائي</span>':'<span class="chip">الامتحان الفصلي</span><span class="chip">السؤال '+num(q.no)+' في الورقة</span>')+'</div>':q.extra?'<div class="inline tags"><span class="chip training">إثرائي · بنمط الوزاري</span></div>':'<div class="inline tags"><span class="chip">وزاري</span>'+(q.y.length?q.y.map(d=>'<span class="chip">'+d.split('-')[0]+(d.includes('-')?' · الدور '+(d.endsWith('1')?'الأول':'الثاني'):'')+'</span>').join(''):'<span class="chip">السنة غير مذكورة</span>')+'</div>';
const stem=q=>'<div lang="en" dir="ltr" class="stem">'+safe(q.q)+'</div>';
// run.answers always stores the original option index. Only these display functions use letters.
const original=q=>q.o.map((_,i)=>i);
function orderOf(q){return run?.orders?.[Q.indexOf(q)]||original(q)}
function shuffle(q,prev){
 const a=original(q),prior=prev||original(q);
 if(a.length<2)return a;
 for(let i=a.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]
 }
 // A repeated layout defeats practice, especially on a retry.
 if(a.every((x,i)=>x===prior[i]))a.push(a.shift());
 return a
}
const letter=(q,i)=>abc[orderOf(q).indexOf(i)];
const groupPattern=/^(?:E-)?(?:all|none|not)\b.*\b(?:above|options)\b/i;
const combination=/^(?:both\s+)?[a-e](?:\s*(?:,\s*(?:and|&)?|&|and)\s*[a-e])+(?: were true)?\.?$/i;
function optionText(q,index){
 const text=q.o[index];
 // Translate references to the underlying statements, excluding other composite options.
 const labels=ids=>ids.map(i=>letter(q,i)).sort().join(', ');
 if(combination.test(text)){
  const refs=text.replace(/^both\s+| were true\.?$/ig,'').replace(/and/ig,'&').match(/[a-e]/ig).map(ch=>abc.indexOf(ch.toUpperCase()));
  const list=labels(refs).replace(/, ([A-E])$/, ' and $1');
  return list+(/were true/i.test(text)?' were true':'');
 }
 if(groupPattern.test(text)){
  const refs=original(q).filter(i=>i<index&&!groupPattern.test(q.o[i])&&!combination.test(q.o[i]));
  const group=labels(refs);
  if(/were false/i.test(text))return 'All are false ('+group+').';
  return (/^all/i.test(text)?'All of these':'None of these')+' ('+group+').';
 }
 return text
}
const answer=(q,j)=>'<div dir="ltr" lang="en" class="answerText">'+letter(q,j)+'. '+safe(optionText(q,j))+'</div>';
function errorNote(q,j){
 if(patho||ped)return '';
 const id=Q.indexOf(q),option=q.o[j];
 const special={
  0:['خفض الرأس لا يحقق وضعية الجلوس المقترحة.','الانبطاح على البطن غير مذكور ضمن الوضعيتين الموصى بهما.','','الاستلقاء التام قد لا يتحمّله المريض بسبب الوذمة الرئوية.','المحاضرة تذكر رفع الجذع، لا تدوير المريض على جانبه.'],
  1:['الأزيثروميسين بجرعة 700 ملغ لا يطابق الجدول.','','هذا نظام متكرر يبدأ قبل يوم، والمطلوب جرعة وقائية واحدة.','هذا الدواء والجرعة غير مدرجين في سطر الوقاية الفموية المعتادة.','الجدول لا يذكر سيفترياكسون فموياً بهذه الجرعة.'],
  2:['أربع خراطيش بهذا التركيز تعطي 0.09 ملغ.','','أربع خراطيش بهذا التركيز تعطي 0.072 ملغ، أي ضعف الحد.','أربع خراطيش بهذا التركيز تعطي 0.08 ملغ.','يوجد تركيز يحقق الحد المذكور عند حساب الجرعة.'],
  4:['تحدد المحاضرة سقفاً للجرعة، ولا تمنعها منعاً مطلقاً.','عُكست جرعتا الأدرينالين والليفونوردفرين في هذا البديل.','','القيمتان أعلى من السقفين المذكورين.','هذا الخيار يلغي حد الجرعة.'],
  6:['حصر الرعاية بالضروري يخص الذبحة غير المستقرة.','تحضير خط وريدي مذكور ضمن فئة الخطورة العالية.','تُتاح الرعاية الروتينية عند استقرار الحالة وضبطها.','تاريخ المجازة وحده لا يبرر الوقاية بالمضاد.'],
  14:['','انتبه للفرق بين الدقائق والساعات.','قد يمتد الألم إلى أي من الذراعين، فلا يتميز بالجهة اليمنى.','النيتروغليسرين يخفف الأعراض، لكنه غير مدرج كمضاد صفيحات.','هذا اقتراح دوائي وليس وصفاً لعلامة الذبحة.'],
  18:['هذا المجال كله دون الحد الأدنى في الجدول.','','هذا حد يرتبط بخطر النزف وليس المجال الطبيعي.','هذه قيمة منفردة دون المجال الطبيعي.','هذا المجال ينتهي قرب الحد الأدنى ولا يصل إلى الحد الأعلى.'],
  20:['الإيقاف قد يزيد خطر الخثار.','فحص INR ورد في سياق الوارفارين.','','استعمال الأسبرين وحده لا يحصر الرعاية بالحالات الطارئة.','الخيار يفرض عدّ الصفائح قبل كل إجراء دون هذا الشرط في النص.'],
  22:['','يختلف الاختباران في المسار الذي يقيسه كلّ منهما.','هذا زمن aPTT في الجدول.','المسار الداخلي يُقيّم بواسطة aPTT.','يوجد خيار يجمع الزمن الصحيح والمسار الصحيح.'],
  34:['لا يمكن تعميم السماح بمضادات الالتهاب مع الربو.','','تسمح المحاضرة بالتهدئة بهذا الغاز عند الحاجة.','السلفيت في بعض المحاليل قد يسبب تفاعلاً.','قد يرفع السيبروفلوكساسين مستوى الثيوفيلين.'],
  35:['الستيرويد أبطأ من المطلوب عند بداية النوبة.','','المطلوب موسّع قصير المفعول سريع الاستجابة.','ليس أول إجراء دوائي مذكور في فقرة بداية النوبة.','السيفالوسبورين مضاد جرثومي وليس موسعاً قصبياً.'],
  37:['اتجاه ثاني أكسيد الكربون معكوس.','النسبة واتجاه الغازين لا يطابقان النمط المذكور.','','اتجاه الغازين صحيح لكن النسبة معكوسة.','اتجاه الأكسجين وثاني أكسيد الكربون معكوس.'],
  61:['المحاضرة تضع الأكسجين في فقرة ما بعد النوبة.','الشفط يرد بعد انتهاء النوبة.','','جرعة هذا الخيار لا تطابق الجرعة تحت اللسان في النص.','توجد خطوة مطابقة في قسم أثناء النوبة.'],
  72:['التحذير من الأسبرين يتأثر بمرحلة الحمل.','تحذير مضادات الالتهاب أشد في الثلث الأخير.','','هذا يساوي بين التحذير والمنع الصريح.','تضع المحاضرة السيفالوسبورينات ضمن المضادات المناسبة.'],
  94:['هذا المجال أعلى بكثير من النسبة في فقرة المضادات.','هذا المجال يبدأ عند الحد الأعلى الذي تذكره المحاضرة.','حتى الحد الأدنى هنا يتجاوز النسبة المذكورة.','','أحد المجالات يطابق النص حرفياً.'],
  97:['','هذا مسار حقني لمن يتعذر عليه تناول العلاج فموياً.','يرد هذان البديلان في قسم حساسية البنسلين.','هذه الجرعة لا ترد في الجدول كخيار فموي اعتيادي.','السيفالكسين مذكور ضمن البدائل عند وجود حساسية مناسبة.']
 };
 if(special[id]?.[j])return special[id][j];
 return ''
}
function reference(q){
 if(op){
  if(!q.pages?.length)return '';
  const refs=q.pages.map(([i,p])=>'<div><bdi dir="ltr">'+safe(TOP[i][1])+'</bdi> · '+(/[+-]/.test(p)?'الصفحات':'صفحة')+' <bdi dir="ltr">'+safe(p.replaceAll('+',', ').replaceAll('-','–'))+'</bdi> من ملف PDF</div>').join('');
  return '<div class="ref uniRef"><strong>'+(graded(q)?'مصدر الإجابة · محاضرات الجامعة':'صفحات ذات صلة من محاضرات الجامعة')+'</strong>'+refs+(q.resolved?'<div>عند اختلاف الإجابات اعتمدنا نص المحاضرة.</div>':'')+'</div>'
 }
 const [file,page]=q.r.split(' · ');
 const label=ped&&file.endsWith('.pptx')?'الشريحة':'ص';
 const source=q.source?' · <a href="'+safe(q.source[1])+'" target="_blank" rel="noopener noreferrer">'+safe(q.source[0])+'</a>':'';
 return '<div class="ref">'+(patho?'مرجع المحاضرة':'محاضرة الجامعة')+' · <bdi dir="ltr">'+safe(file)+(ped?'':'.pdf')+'</bdi> · '+label+' <bdi dir="ltr">'+safe(page)+'</bdi>'+source+'</div>'
}
function why(q,j){
 if(op&&!graded(q)){
  const reason=q.b||(q.t>=11?'محاضرة هذا الموضوع من الفصل الثاني غير متوفرة حالياً.':'لم نجد في المحاضرات المتاحة نصاً يحسم الإجابة.');
  return '<div class="explain"><h3>للمراجعة فقط</h3><p>'+safe(reason)+'</p>'+reference(q)+'<p>لا يدخل هذا السؤال في الدرجة.</p></div>'
 }
 const wrong=graded(q)&&q.k!==j;
 const hint=wrong?(patho||ped?q.h:surgeryHints[Q.indexOf(q)]):'';
 const note=wrong?errorNote(q,j):'';
 return (hint?'<div class="explain hint"><h3>تفسير السؤال</h3><p>'+safe(hint)+'</p></div>':'')+
 (q.b?'<div class="explain"><h3>'+(graded(q)?'تفسير الإجابة':'ما توضّحه المحاضرة')+'</h3><p>'+safe(q.b)+'</p>'+
 (note?'<p><b>سبب استبعاد اختيارك</b> · '+safe(note)+'</p>':'')+reference(q)+'</div>':
 '<p class="explain">لم تتوفّر محاضرة الجامعة لهذا الموضوع. يمكنك العودة إلى اختيارك في ملخّص الإجابات.</p>')+
 (q.w?'<div class="notice"><b class="inline">'+icon('info',19)+(q.diff?'اختلاف في الإجابة':'ملاحظة على السؤال')+'</b>'+safe(q.w)+'</div>':'')
}
function feedback(q,j){
 const ok=graded(q)&&q.k===j;
 return '<div id="feedback" role="status"><div class="mark '+(!graded(q)?'neutral':ok?'good':'bad')+'"><h3 class="inline">'+icon(!graded(q)?'book':ok?'check':'cross')+(!graded(q)?'حُفظ اختيارك':'إجابة '+(ok?'صحيحة':'خاطئة'))+'</h3>'+(graded(q)&&!ok?'<p>'+(op?'الإجابة المعتمدة':!patho&&q.source?'الإجابة الأقرب بين الخيارات':'الإجابة الصحيحة حسب المحاضرة')+'</p>'+answer(q,q.k):'')+'</div>'+why(q,j)+'</div>'
}
function quiz(after=false){
 view='quiz';document.body.className='';let {ids,at,answers}=run,id=ids[at],q=Q[id],j=answers[id],done=j!=null,n=Object.keys(answers).length;
 app.innerHTML='<div class="paper"><div class="row top"><h3>'+(run.retry?'إعادة الأخطاء':'السؤال')+' '+num(at+1)+' من '+num(ids.length)+'</h3>'+btn('المحاضرات','home','link')+'</div><div class="progress"><i style="width:'+n/ids.length*100+'%"></i></div><div class="panel"><div class="row tags"><h1 style="font-size:1.15rem">'+topics[q.t].ar+'</h1>'+'</div><div style="margin-top:12px">'+dates(q)+'</div>'+stem(q)+
 '<div dir="ltr" lang="en">'+orderOf(q).map((k,pos)=>{const o=optionText(q,k);let c=done?(q.k===k?'good':j===k?graded(q)?'bad':'neutral':''):'';return btn('<span class="letter">'+abc[pos]+'</span><span>'+safe(o)+'</span>'+(c?icon(c==='good'?'check':c==='bad'?'cross':'book'):''),'pick'+k,'choice '+c,done)}).join('')+'</div>'+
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
 const card=i=>{const q=Q[i],j=run.answers[i],ok=j===q.k;
  return '<article class="panel review"><h3>'+topics[q.t].ar+' · السؤال '+num(run.ids.indexOf(i)+1)+'</h3>'+dates(q)+stem(q)+
  '<div class="'+(!graded(q)?'neutral':ok?'good':'bad')+'">'+(ok?'إجابتك صحيحة':'اختيارك')+answer(q,j)+'</div>'+
  (graded(q)&&!ok?'<div class="good">الإجابة الصحيحة'+answer(q,q.k)+'</div>':'')+why(q,j)+'</article>'};
 const group=(title,items,open)=>items.length?'<details '+(open?'open':'')+'><summary>'+title+' ('+num(items.length)+')</summary>'+items.map(card).join('')+'</details>':'';
 app.innerHTML='<div class="paper result"><section class="panel"><div class="row"><div><h1>'+(n?'نتيجة الامتحان':'ملخّص الإجابات')+'</h1>'+
 '<p class="muted">'+(n?'درجتك '+num(right)+' من '+num(n):'لا تتوفّر إجابات موثّقة لهذه الأسئلة بعد.')+'</p></div>'+
 (n?'<div class="score" dir="ltr">'+Math.round(right/n*100)+'%</div>':'')+'</div>'+
 (n?'<div class="stats"><div><b>'+num(right)+'</b><span>صحيحة</span></div><div><b style="color:var(--bad)">'+num(wrong.length)+'</b><span>خاطئة</span></div></div>':'')+
 (n&&review.length?'<p class="muted">أجبت عن '+qty(answered.length)+'، وتوفّر تصحيح موثّق لـ'+qty(n)+' منها. بقيت الإجابات الأخرى للمراجعة.</p>':'')+
 (unanswered?'<p class="notice">لم تجب بعد عن '+qty(unanswered)+'. يمكنك إكمال المحاولة أدناه.</p>':'')+
 '<div class="row nav">'+(wrong.length?btn('إعادة الأخطاء فقط ('+num(wrong.length)+')','retry','primary'):'')+(unanswered?btn('إكمال الباقي','continue'):'')+btn('العودة إلى الصفحة الرئيسية','home','primary returnHome')+'</div></section>'+
 group('الإجابات الخاطئة',wrong,true)+group('الإجابات الصحيحة',scored.filter(i=>run.answers[i]===Q[i].k),false)+group('إجابات للمراجعة',review,!n)+'</div>';moveTop()
}
app.onclick=e=>{
 const b=e.target.closest('button[data-do]');if(!b||b.disabled)return;
 const action=b.dataset.do;
 if(op&&action.startsWith('branch')){
  const ids=visible.filter(i=>branch(i)===Number(action.slice(6)));
  const clear=ids.every(i=>picked.has(i));ids.forEach(i=>clear?picked.delete(i):picked.add(i));catalog()
 }
 if(action==='all'){const clear=visible.every(i=>picked.has(i));visible.forEach(i=>clear?picked.delete(i):picked.add(i));catalog()}
 if(action==='subjects')backToSubjects();
 if(action==='home')home();
 if(action==='start'){
 const ids=selected();
 const begin=()=>start(ids);
 if(run&&!run.done)dialog('بدء امتحان جديد؟','<p>ستحلّ المحاولة الجديدة محلّ الامتحان المحفوظ.</p>','ابدأ من جديد',begin);else begin()
 }
 if(action==='resume')run.done?result():quiz();
 if(action.startsWith('pick')&&view==='quiz'){const id=run.ids[run.at],j=+action.slice(4);if(run.answers[id]!=null||!Q[id].o[j])return;run.answers[id]=j;persist();quiz(true)}
 if(action==='prev'&&run.at){run.at--;persist();quiz()}
 if(action==='next'&&run.answers[run.ids[run.at]]!=null){if(run.at===run.ids.length-1)result();else{run.at++;persist();quiz()}}
 if(action==='finish')dialog('إنهاء الامتحان الآن؟','<p>سيظهر ملخّص إجاباتك الآن. يمكنك إكمال الأسئلة المتبقية من صفحة النتيجة.</p>','عرض النتيجة',result);
 if(action==='retry')start(outcome().wrong,true);
 if(action==='continue'){run.done=false;run.at=run.ids.findIndex(i=>run.answers[i]==null);persist();quiz()}
};
home();
}
subjects();

// Only a local completion flag survives registration. Repeated visits read the public estimate.
function installCounter(){
 const field=$('total');
 if(!field||typeof location==='undefined')return;
 if(location.origin!=='https://vi36.github.io'){field.textContent='—';return}
 const endpoint='https://sajad-oral-surgery-4.memorableapricot.chatgpt.site/users';
 const key='dental-hub.browser.v1';
 let recorded=false,busy=false,pending=null,latest=0;
 function registration(){
  if(recorded)return;
  try{
   let value=localStorage.getItem(key);
   if(value==='done'){recorded=true;return}
   if(/^[a-f0-9]{32}$/.test(value))return value;
   pending ||= Array.from(crypto.getRandomValues(new Uint8Array(16)),x=>x.toString(16).padStart(2,'0')).join('');
   localStorage.setItem(key,pending);
   return pending
  }catch{return} // No durable storage: show the count without inflating it on every visit.
 }
 async function update(){
  if(document.visibilityState==='hidden')return;
  const body=registration();
  const controller=new AbortController(),timer=setTimeout(()=>controller.abort(),10000);
  try{
   const res=await fetch(endpoint,{method:body?'POST':'GET',body,credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store',signal:controller.signal});
   if(!res.ok)throw Error();
   const data=await res.json();
   if(!Number.isSafeInteger(data.users)||data.users<0)throw Error();
   if(body){
    recorded=true;pending=null;
    try{localStorage.setItem(key,'done')}catch{}
   }
   latest=Math.max(latest,data.users);
   field.textContent=num(latest)
  }finally{clearTimeout(timer)}
 }
 async function refresh(){
  if($('visits').hidden||busy||document.visibilityState==='hidden')return;
  busy=true;
  try{
   if(!recorded&&navigator.locks?.request)await navigator.locks.request(key,update);
   else await update()
  }catch{if(!latest)field.textContent='—'}
  finally{busy=false}
 }
 refresh();setInterval(refresh,30000);document.addEventListener('visibilitychange',refresh);window.addEventListener('online',refresh)
}
installCounter()

function showGuide(){
 const modal=$('guide');
 const pages=[
 ['tooth','أهلاً بيك بـ Dental Hub','هنا تراجع أسئلة طب الأسنان للمرحلة الرابعة وتختبر نفسك محاضرة بمحاضرة. اضغط التالي أو اسحب للتنقّل.'],
 ['palette','اختار ألوانك وخطّك','اضغط أيقونة لوحة الألوان بأعلى الصفحة. جرّب الفاتح أو الوردي أو الداكن أو الأسود، وعدّل حجم الخط العربي والإنكليزي كل واحد وحده.'],
 ['calendar','اختار مادتك','دور على «الامتحان القادم» واضغط بطاقة المادة. المواد المعلّمة بـ«تم» تبقى مفتوحة للمراجعة، و«قريبًا» تعني البنك بعده قيد الإعداد.'],
 ['book','رتّب امتحانك','حدّد مصدر الأسئلة والمحاضرات واضغط «ابدأ الامتحان». بالمعالجة فلتر نصف السنة يشتغل تلقائياً. طفيه واختار أسئلة دكتورة المنهج حتى تشوف الفصل الثاني.'],
 ['check','تعلّم من أخطائك','بعد ما تجاوب تشوف شرح الإجابة. إذا غلطت يطلع لك تفسير شنو يريد السؤال. من النتيجة تقدر تعيد الأخطاء، ومن صفحة المواد تفتح الدليل مرة ثانية.']
 ];
 let i=0,x=0,y=0;
 function draw(){
 const [ic,title,desc]=pages[i];
 modal.innerHTML='<div class="tracks">'+pages.map((_,j)=>'<i class="'+(j<=i?'lit':'')+'"></i>').join('')+'</div><div class="row"><b>Dental Hub</b>'+btn('تخطّي','skip','link')+'</div><div class="guideBody" aria-live="polite"><div class="guideArt">'+icon(ic,68)+'</div><small>'+num(i+1)+' من '+num(pages.length)+'</small><h2 id="guideTitle">'+title+'</h2><p>'+desc+'</p></div><div class="row">'+(i?btn('السابق','prev'):'<span></span>')+btn(i===pages.length-1?'اختار مادتي':'التالي','next','primary')+'</div>';
 modal.scrollTop=0;
 if(modal.open)modal.querySelector('[data-do="next"]').focus({preventScroll:true})
 }
 function step(n){if(n>=pages.length){modal.close();return}i=Math.max(0,n);draw()}
 modal.onclick=e=>{const a=e.target.closest('button')?.dataset.do;if(a==='skip')modal.close();else if(a)step(i+(a==='next'?1:-1))};
 modal.onkeydown=e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();step(i+(e.key==='ArrowLeft'?1:-1))}};
 modal.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY};
 modal.ontouchend=e=>{const t=e.changedTouches[0],dx=t.clientX-x;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(t.clientY-y))step(i+(dx>0?1:-1))};
 modal.onclose=()=>saveGlobal('guide1',true);
 draw();modal.showModal()
}
if(!readGlobal('guide1')&&typeof $('guide').showModal==='function')showGuide();
