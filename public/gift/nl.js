(function(){
['https://itamarshulem.co.il/seminar/style.css','https://cdn.jsdelivr.net/gh/itamarshulemoffice-art/hakfala-event-2026@1086ff0781905c82ed023da526f0e2278ad73c13/public/gift/nl.css'].forEach(function(u){if(document.querySelector('link[href="'+u+'"]'))return;var l=document.createElement('link');l.rel='stylesheet';l.href=u;document.head.appendChild(l)});
var LOGO='https://itamarshulem.co.il/seminar/assets/logo-black.png';
var BG='https://cdn.jsdelivr.net/gh/itamarshulemoffice-art/hakfala-event-2026@6d8217ec35188ac938fb0c7cad946aa62f19f836/public/gift/itamar-workshop.jpg';
var why=[
['סוגרים בביטחון','מפסיקים להתנצל על המחיר ומתחילים לסגור עסקאות מתוך ביטחון מלא'],
['בלי להוריד מחיר','לומדים להציג ערך כך שהלקוח מבין למה זה שווה כל שקל'],
['בלי לחץ ובלי להתחנן','שיחת מכירה שמרגישה כמו שיחה טובה, לא כמו מרדף אחרי לקוח'],
['יותר הכנסה מאותם לידים','כל שיחה עם לקוח הופכת להזדמנות אמיתית לעסקה סגורה']];
var blocks=why.map(function(w,i){return '<li class="block"><span class="block__num">0'+(i+1)+'</span><div><h3>'+w[0]+'</h3><p>'+w[1]+'</p></div></li>'}).join('');
var drive=[
['פותחים את השבוע עם כיוון','מייל קצר ביום ראשון בבוקר שמגדיר לך על מה להתמקד השבוע'],
['כלי אחד ליישום מיידי','טיפ מעשי במכירות ובעסק שאפשר לעשות כבר באותו יום'],
['השראה מהשטח','סיפורים אמיתיים של בעלי עסקים שמכפילים, כדי שתזכור למה אתה רץ']];
var dblocks=drive.map(function(w,i){return '<li class="block"><span class="block__num">0'+(i+1)+'</span><div><h3>'+w[0]+'</h3><p>'+w[1]+'</p></div></li>'}).join('');
var h=''+
'<header class="nav-wrap"><nav class="nav"><a class="logo logo--has-img" href="#"><img class="logo__img" src="'+LOGO+'" alt="הכפלה עסקית, איתמר שולם"><span class="logo__text"><span>הכפלה עסקית</span><small>איתמר שולם</small></span></a>'+
'<div class="nav__actions"><a class="btn btn--gold btn--sm" href="#join"><span>כנסו לקבלת המתנה</span></a></div></nav></header>'+
'<main>'+
'<section class="hero cut-b"><img class="hero__bg" src="'+BG+'" alt=""><div class="hero__shade"></div><div class="hero__deco"><span class="glow glow--1"></span><span class="glow glow--2"></span></div>'+
'<div class="wrap hero__inner"><div class="hero__text">'+
'<h1 class="hero__title"><span>זריקת אנרגיה </span><em>לכל השבוע</em></h1>'+
'<p class="hero__sub">הניוזלטר השבועי של הכפלה עסקית, כל יום ראשון בבוקר מייל קצר אחד שמכוון אותך לשבוע: מה המטרה ומה הצעד הבא</p>'+
'<p class="hero__hook"><strong>ומי שנרשם מקבל סדנת מכירות אקסטרים במתנה</strong></p>'+
'<div class="hero__actions"><a class="btn btn--gold btn--lg" href="#join"><span>כנסו לקבלת המתנה</span></a></div>'+
'<ul class="hero__ticks"><li>מייל אחד בשבוע</li><li>הסדנה נשלחת למייל</li><li>הסרה בלחיצה</li></ul>'+
'</div></div></section>'+
'<section class="day why nl-drive cut-t cut-b"><div class="wrap">'+
'<div class="head head--light head--center"><span class="eyebrow"><span class="eyebrow__num">01</span><span>למה שווה לך להירשם</span></span>'+
'<h2 class="title"><span>ניוזלטר אחד ביום ראשון </span><em>דרייב לכל השבוע</em></h2>'+
'<p class="head__sub">כל יום ראשון בבוקר מגיע אליך מייל קצר אחד שמכוון אותך לשבוע, לא עוד מידע, אלא דחיפה לפעולה</p>'+
'<p class="head__sub">תחשוב על זה כמו זריקת אנרגיה לשבוע, ביום ראשון בבוקר, לפני שהשבוע בולע אותך, אתה מקבל תזכורת למה התחלת, מה המטרה ומה הצעד הבא, זה הדלק שמחזיק אותך בתנופה עד שישי</p></div>'+
'<ol class="blocks">'+dblocks+'</ol></div></section>'+
'<section class="day why cut-t cut-b"><span class="glow glow--3"></span><div class="wrap">'+
'<div class="head head--light head--center"><span class="eyebrow"><span class="eyebrow__num">02</span><span>והמתנה שמחכה לך</span></span>'+
'<h2 class="title"><span>המתנה שתכפיל לך </span><em>את הסגירות</em></h2>'+
'<p class="head__sub">רוב בעלי העסקים יודעים מה הם מוכרים, מעטים יודעים לסגור, הסדנה הזו היא ההבדל</p></div>'+
'<ol class="blocks">'+blocks+'</ol></div></section>'+
'<section class="cta" id="join"><div class="wrap cta__grid"><div>'+
'<span class="eyebrow"><span class="eyebrow__num">03</span><span>מקבלים את המתנה</span></span>'+
'<h2 class="cta__title"><span>הסדנה מחכה לך </span><em>במתנה</em></h2>'+
'<p class="cta__sub">ממלאים שם, מייל וטלפון ומאשרים קבלת ניוזלטר, הגישה לסדנת מכירות אקסטרים נשלחת אליך למייל</p></div>'+
'<div class="nl-formcard"><h3>סדנת מכירות אקסטרים במתנה</h3><p class="nl-small">כנסו לקבלת המתנה</p><div id="nl-slot"></div></div>'+
'</div></section></main>'+
'<a class="btn btn--gold btn--lg nl-sticky" href="#join"><span>🎁 כנסו לקבלת המתנה</span></a>';
function go(){var app=document.getElementById('nl-app');if(!app)return;app.setAttribute('data-done','1');var f=document.getElementById('nl-form');if(f&&f.parentNode)f.parentNode.removeChild(f);app.className='nl';app.innerHTML=h;
var s=document.getElementById('nl-slot');if(f&&s){s.appendChild(f);f.style.display='block'}
var n=0,t=setInterval(function(){var bs=document.querySelectorAll('#nl-slot button');for(var i=0;i<bs.length;i++){if(/הקורס/.test(bs[i].textContent))bs[i].textContent=bs[i].textContent.replace('הקורס','הסדנה')}if(++n>40)clearInterval(t)},250);
var st=app.querySelector('.nl-sticky'),hero=app.querySelector('.hero'),join=document.getElementById('join');function sv(){if(!st)return;var vh=window.innerHeight,hb=hero?hero.getBoundingClientRect().bottom:0,jr=join?join.getBoundingClientRect():null;var hide=hb>vh*0.35||(jr&&jr.top<vh*0.85&&jr.bottom>0);st.classList.toggle('is-hidden',!!hide)}window.addEventListener('scroll',sv,{passive:true});window.addEventListener('resize',sv);sv()}
// CRM (Itamar 8.12): every signup is also saved as a lead in the office CRM, source newsletter-gift (+ channel from /gift/<channel>)
function crm(){document.addEventListener('submit',function(ev){try{var f=ev.target;if(!f||!f.querySelector||!f.querySelector('[name="fields[2_Fixed]"]'))return;
var g=function(n){var e=f.querySelector('[name="'+n+'"]');return e?String(e.value||'').trim():''};var nm=g('fields[13_Fixed]'),em=g('fields[1_Fixed]'),ph=g('fields[2_Fixed]').replace(/[^\d]/g,'');
if(nm.length<2||ph.length<9)return;var cb=f.querySelector('[name="confirm_registration"]');
var q=new URLSearchParams(location.search),b=new URLSearchParams({name:nm,phone:ph,email:em,note:'נרשם לניוזלטר דרך דף המתנה (סדנת מכירות אקסטרים)'+(cb&&cb.checked?', אישר דיוור ברב מסר':'')});
['utm_source','utm_medium','utm_campaign','utm_content','utm_term'].forEach(function(k){var v=q.get(k);if(v)b.set(k,v)});
var ch=(q.get('utm_source')||'').replace(/[^\w-]/g,'').slice(0,30),src='newsletter-gift'+(ch?'-'+ch:'');
var u='https://hakfala-leads.vercel.app/api/lead?k=hk7Qp2vR9sK4&src='+encodeURIComponent(src);
if(navigator.sendBeacon){navigator.sendBeacon(u,new Blob([b.toString()],{type:'application/x-www-form-urlencoded'}))}else{fetch(u,{method:'POST',keepalive:true,mode:'no-cors',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:b.toString()})}
}catch(x){}},true)}
crm();
if(document.readyState!='loading')go();else document.addEventListener('DOMContentLoaded',go);
setInterval(function(){document.querySelectorAll('.confirmation_text').forEach(function(l){if(l.textContent.indexOf('עסקית. ')>-1)l.textContent=l.textContent.replace('עסקית. ','עסקית, ')})},500);
})();
