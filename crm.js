const el=id=>document.getElementById(id);
let key='',items=[],session=0,timeout;
const stages=['new','contacted','confirmed','closed'];
const nameOf=k=>({solo:'One-to-one',kids:'Kids & teens',duo:'Duo',group:'Private group',fitness:'Conditioning',vip:'VIP',nutrition:'Nutrition',academy:'Fight Academy',radisson:'Radisson Blu',home:'Villa / hotel'}[k]||k);
for(const stage of stages)el('filter').add(new Option(stage.toUpperCase(),stage));
function draw(){
 const query=el('search').value.toLowerCase();
 const rows=items.filter(i=>(!el('filter').value||i.stage===el('filter').value)&&[i.customer,i.phone,nameOf(i.training),nameOf(i.location)].join(' ').toLowerCase().includes(query));
 el('status').textContent=rows.length+' of '+items.length+' requests · Marrakech time';
 el('rows').replaceChildren();
 for(const i of rows){
 const article=document.createElement('article');
 function add(tag,value){const x=document.createElement(tag);x.textContent=value;article.append(x);return x}
 add('small',new Date(i.created_at).toLocaleString('en-GB',{timeZone:'Africa/Casablanca'})+' · '+i.locale.toUpperCase());
 add('h3',i.customer);add('p',i.phone);add('p',nameOf(i.training)+' × '+i.sessions+' · '+nameOf(i.location)+' · '+estimate(i.training,i.location,i.sessions));
 add('p',(i.preferred_date||'Flexible date')+' · '+(i.preferred_time?.slice(0,5)||'Flexible time'));
 if(i.notes)add('p',i.notes);
 const s=add('select','');s.ariaLabel='Stage';stages.forEach(v=>s.add(new Option(v.toUpperCase(),v)));s.value=i.stage;
 s.onchange=async()=>{s.disabled=true;await load(i.id,s.value);s.disabled=false;s.value=i.stage};
 const a=add('a','Reply on WhatsApp ↗');a.className='link';a.href='https://wa.me/'+i.phone.replace(/\D/g,'')+'?text='+encodeURIComponent((i.locale==='fr'?'Bonjour ':'Hello ')+i.customer+(i.locale==='fr'?', ici Youssef. Merci pour votre demande de coaching.':', Youssef here. Thanks for your coaching request.'));a.target='_blank';a.rel='noopener';
 el('rows').append(article)
 }
}
async function load(entry=null,new_stage=null){
 const current=session;el('status').textContent='Loading…';
 try{const results=await rpc('admin',{passphrase:key,entry,new_stage});if(current!==session)return;
 items=results;el('panel').hidden=el('logout').hidden=false;el('login').hidden=true;draw();clearTimeout(timeout);timeout=setTimeout(out,1800000)}
 catch{if(current===session)el('status').textContent='Could not load or update requests. Check access and try again.'}
}
function out(){session++;items=[];key='';el('login').hidden=false;el('panel').hidden=el('logout').hidden=true;el('rows').replaceChildren();el('search').value=el('status').textContent=el('password').value='';clearTimeout(timeout)}
el('login').onsubmit=e=>{e.preventDefault();key=el('password').value.trim();el('password').value='';load()};
el('logout').onclick=out;el('refresh').onclick=()=>load();el('search').oninput=el('filter').onchange=draw;window.addEventListener('pagehide',out)
