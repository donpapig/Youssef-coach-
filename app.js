const $=id=>document.getElementById(id);
let fr=document.documentElement.lang==='fr';
try{fr=localStorage.getItem('ym-lang')==='fr'}catch{}
const L=(en,f)=>fr?f:en;
const formats=[
 ['solo','One-to-one','Individuel','Footwork, defence and fast combinations on the pads.','Appuis, défense et enchaînements rapides aux pattes d’ours.'],
 ['duo','Duo','Duo','Train with a partner and alternate rounds with Youssef.','Alternez les reprises avec votre partenaire et Youssef.'],
 ['kids','Kids & teens','Enfants & ados','Balance, coordination and confidence through age-appropriate drills.','Équilibre, coordination et confiance avec des exercices adaptés à l’âge.'],
 ['group','Private group','Petit groupe','A private session for your friends or family at your accommodation.','Une séance pour vos proches dans votre villa, riad ou hôtel.'],
 ['fitness','Conditioning','Préparation physique','Strength, cardio, endurance and weight management.','Force, cardio, endurance et gestion du poids.'],
 ['vip','VIP coaching','Coaching VIP','Private training with nutrition guidance and WhatsApp follow-up.','Coaching privé, conseils nutritionnels et suivi sur WhatsApp.'],
 ['nutrition','Nutrition','Nutrition','Discuss a personalised eating plan alongside your training.','Un programme alimentaire personnalisé en complément de votre entraînement.']
];
const places=[
 ['academy','Fight Academy','Fight Academy','Guéliz • Boxing ring, heavy bags and technical drills.','Guéliz • Ring de boxe, sacs de frappe et travail technique.','academy'],
 ['radisson','Radisson Blu','Radisson Blu','Carré Eden, Guéliz • Air-conditioned gym, lockers and towels.','Carré Eden, Guéliz • Salle climatisée, vestiaires et serviettes.','gym'],
 ['home','Villa, hotel or riad','Villa, hôtel ou riad','Marrakech & Palmeraie • Equipment included. Rates depend on location, group size and frequency.','Marrakech et Palmeraie • Matériel inclus. Devis selon la distance, le nombre de personnes et la fréquence.','riad']
];
const faq=[
 ['Can I start as a beginner?','Puis-je débuter sans expérience ?','Yes. Start with stance, guard and basic punches. Experienced boxers can focus on timing and counterattacks.','Oui. Commencez par la posture, la garde et les coups de base. Les boxeurs expérimentés peuvent travailler le timing et les contres.'],
 ['What should I bring?','Que dois-je apporter ?','Wear sportswear and clean trainers. Youssef provides gloves, wraps and pads. You can bring your own gloves.','Une tenue de sport et des baskets propres. Youssef fournit gants, bandes et pattes d’ours. Vous pouvez apporter vos gants.'],
 ['Where do you travel?','Où vous déplacez-vous ?','Across Marrakech, including Guéliz, Hivernage, Palmeraie, Amelkis and Route de l’Ourika. Share your area for a quote.','Partout à Marrakech, notamment Guéliz, Hivernage, Palmeraie, Amelkis et la route de l’Ourika. Indiquez votre quartier pour un devis.'],
 ['How do I pay?','Comment payer ?','Pay on site in dirhams or euros. Bank transfer is available for ten-session packs.','Règlement sur place en dirhams ou en euros. Virement possible pour les packs de dix séances.'],
 ['When is my session confirmed?','Quand ma séance est-elle confirmée ?','Sessions are by appointment seven days a week. Send your request on WhatsApp and wait for Youssef to confirm the time.','Sur rendez-vous sept jours sur sept. Envoyez la demande par WhatsApp et attendez la confirmation du coach.']
];
const booking=!!$('request');
function render(){
 document.documentElement.lang=L('en','fr');
 document.querySelectorAll('[data-fr]').forEach(el=>{if(!el.dataset.en)el.dataset.en=el.innerHTML;el.innerHTML=fr?el.dataset.fr:el.dataset.en});
 $('lang').textContent=L('FR','EN');$('lang').ariaLabel=L('Français','English');
 if(booking){
 $('notes').placeholder=L('Goals, villa area, group size…',$('notes').dataset.placeholder);
 for(const [id,list] of [['type',formats],['place',places]]){
 const old=$(id).value;$(id).replaceChildren(...list.map(([key,en,f])=>new Option(L(en,f),key)));if(old)$(id).value=old
 }
 update();return
 }
 const tickets=L(['PRIVATE COACHING','MARRAKECH','60 MINUTES','ALL LEVELS'],['COACHING PRIVÉ','MARRAKECH','60 MINUTES','TOUS NIVEAUX']);
 document.querySelector('.strip div').innerHTML=('<span>'+tickets.map(x=>x+'<b>✦</b>').join('')+'</span>').repeat(6);
 $('formats').innerHTML=formats.map(([id,en,f,d,df],i)=>'<button class="plan" data-book="'+id+'"><span>0'+(i+1)+'</span><h3>'+L(en,f)+'</h3><p>'+L(d,df)+'</p><strong>'+ (id==='solo'?L('From 300 DH','Dès 300 DH'):L('By quote','Sur devis'))+' ↗</strong></button>').join('');
 $('venues').innerHTML=places.map(([id,en,f,d,df,img])=>'<article><img loading="lazy" alt="" src="assets/'+img+'.jpg"><h3>'+L(en,f)+'</h3><p>'+L(d,df)+'</p><strong>'+(id==='home'?L('Personal quote','Sur devis'):fees[id][1]+' DH / '+L('session','séance')+'<br>'+fees[id][10]+' DH / 10 '+L('sessions','séances'))+'</strong><button class="link" data-book="solo" data-place="'+id+'">'+L('Choose location','Choisir le lieu')+' ↗</button></article>').join('');
 $('questions').innerHTML=faq.map(([q,qf,a,af])=>'<details><summary>'+L(q,qf)+'</summary><p>'+L(a,af)+'</p></details>').join('');
 document.querySelectorAll('#films h3').forEach((h,i)=>h.textContent=L(['Pad work','Conditioning','Kids’ footwork'][i],['Pattes d’ours','Préparation physique','Appuis • enfants'][i]));
}
if(!booking){
$('films').hidden=false;
for(let i=1;i<=3;i++){
 const a=document.createElement('article');a.innerHTML='<video playsinline controls preload="none" poster="assets/poster-video-'+i+'.jpg" src="assets/video-'+i+'.mp4"></video><h3></h3>';
 a.firstChild.onplay=e=>document.querySelectorAll('video').forEach(v=>{if(v!==e.target)v.pause()});
 $('films').append(a)
}
function menu(show){$('nav').classList.toggle('open',show);$('menu').setAttribute('aria-expanded',show)}
$('menu').onclick=()=>menu(!$('nav').classList.contains('open'));
document.addEventListener('click',e=>{
 if(!e.target.closest('#menu,#intro'))menu(false);
 const b=e.target.closest('[data-book]');if(!b)return;
 const params=new URLSearchParams();
 if(b.dataset.book)params.set('type',b.dataset.book);
 if(b.dataset.place)params.set('place',b.dataset.place);
 location.assign('/booking'+(params.toString()?'?'+params:''))
});
}
$('lang').onclick=()=>{fr=!fr;try{localStorage.setItem('ym-lang',fr?'fr':'en')}catch{}render()};
function now(){let a=Object.fromEntries(new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Casablanca',hourCycle:'h23',year:'numeric',month:'2-digit',day:'2-digit',hour:'2-digit',minute:'2-digit'}).formatToParts(new Date()).map(p=>[p.type,p.value]));return [a.year+'-'+a.month+'-'+a.day,a.hour+':'+a.minute]}
function update(){
 if($('type').value==='group')$('place').value='home';
 $('place').disabled=$('type').value==='group';
 $('day').min=now()[0];$('price').value=estimate($('type').value,$('place').value,$('pack').value,fr);
 $('notice').textContent=L('Marrakech time. Date and time are optional. Send the draft in WhatsApp and wait for confirmation.','Heure de Marrakech. Date et heure facultatives. Envoyez le message sur WhatsApp et attendez la confirmation.');
 $('time').setCustomValidity('');$('phone').setCustomValidity('')
}
render();
if(booking){
 const params=new URLSearchParams(location.search);
 for(const id of ['type','place'])if([...$(id).options].some(o=>o.value===params.get(id)))$(id).value=params.get(id);
 update();
$('request').oninput=update;
$('request').onsubmit=async e=>{
 e.preventDefault();
 const [today,clock]=now(),phone=$('phone').value.replace(/[ ()\-.]/g,'').replace(/^00/,'+').replace(/^0([567]\d{8})$/,'+212$1');
 if(!/^\+?\d{8,15}$/.test(phone)){$('phone').setCustomValidity(L('Enter a valid number','Numéro incorrect'));$('phone').reportValidity();return}
 if($('day').value===today&&$('time').value&&$('time').value<=clock){$('time').setCustomValidity(L('Choose a later time','Choisissez une heure ultérieure'));$('time').reportValidity();return}
 const val=id=>$(id).value.trim(),label=id=>$(id).selectedOptions[0].text;
 if(!val('client')){$('client').focus();return}
 const payload={customer:val('client'),phone,training:val('type'),location:val('place'),sessions:+val('pack'),date:val('day')||null,time:val('time')||null,notes:val('notes'),locale:L('en','fr'),consent:$('agree').checked};
 const message=[L('Hello Youssef, I’m contacting Mohi Box. My name is ','Bonjour Youssef, je contacte Mohi Box. Je suis ')+payload.customer+'.',L('I’d like to book: ','Je souhaite réserver : ')+label('type')+' · '+label('pack'),label('place')+' · '+$('price').value,[payload.date,payload.time].filter(Boolean).join(' '),phone,payload.notes,L('Could you confirm the price and availability?','Pouvez-vous confirmer le tarif et vos disponibilités ?')].filter(Boolean).join('\n');
 const url='https://wa.me/212626918182?text='+encodeURIComponent(message);
 const button=$('request').querySelector('[type=submit]');button.disabled=true;
 $('notice').textContent=L('Saving request…','Enregistrement…');
 try{await rpc('request',{payload});$('notice').textContent=L('Request saved. Tap Send in WhatsApp.','Demande enregistrée. Envoyez le message dans WhatsApp.');location.assign(url)}
 catch{$('notice').textContent=L('Request not saved. Send directly via WhatsApp ','Demande non enregistrée. Envoyez par WhatsApp ');const a=document.createElement('a');a.href=url;a.textContent='↗ WhatsApp';a.style.textDecoration='underline';$('notice').append(a)}
 finally{button.disabled=false}
};
}

const intro=$('intro');
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
let introTimer;
function dismissIntro(){
 clearTimeout(introTimer);
 if(!intro.hidden) $('top')?.classList.add('opened');
 intro.hidden=true;
}
function playIntro(quick=false,manual=false){
 if(document.hidden || (reducedMotion.matches && !manual))return;
 dismissIntro();
 intro.classList.toggle('quick',quick);
 void intro.offsetWidth;
 intro.hidden=false;
 introTimer=setTimeout(dismissIntro,quick?850:2000);
}
$('skip').onclick=dismissIntro;
if($('replay')) $('replay').onclick=()=>playIntro(false,true);
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'){
  dismissIntro();
  $('nav')?.classList.remove('open');
  $('menu')?.setAttribute('aria-expanded','false');
 }else if(e.key==='Tab')dismissIntro();
});
document.addEventListener('click',e=>{
 if(e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey)return;
 if(e.target.closest('a[href^="#"],summary,#lang,#menu[aria-expanded="true"]'))playIntro(true);
});
function enterPage(){
 if(document.hidden)document.addEventListener('visibilitychange',enterPage,{once:true});
 else playIntro(booking || !!location.hash);
}
enterPage();
window.addEventListener('pagehide',dismissIntro);
window.addEventListener('pageshow',e=>{if(e.persisted)playIntro(true)});

if(!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window){
 const observer=new IntersectionObserver(entries=>{
  for(const {target,isIntersecting} of entries)if(isIntersecting){
   target.classList.add('arrive');
   observer.unobserve(target);
  }
 },{rootMargin:'0px 0px -4% 0px'});
 document.querySelectorAll('.section h2,.method,.plan,#films article,#venues article,details,.bill,#request').forEach(el=>observer.observe(el));
}
