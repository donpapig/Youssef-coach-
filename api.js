const publishable='sb_publishable_0bL5t736sQGm9-E_Wov8Qw_9JNXrOTP';
async function rpc(name,data){
 const c=new AbortController(),timer=setTimeout(()=>c.abort(),10000);
 try{
 const r=await fetch('https://qjmctfhtnllgreuarxfh.supabase.co/rest/v1/rpc/mouhib_'+name,{method:'POST',headers:{apikey:publishable,'Content-Type':'application/json'},body:JSON.stringify(data),signal:c.signal,cache:'no-store'});
 if(!r.ok)throw Error('Request failed');
 const value=await r.text();return value?JSON.parse(value):null
 }finally{clearTimeout(timer)}
}
const fees={academy:{1:300,10:3000},radisson:{1:400,10:3500}};
function estimate(k,loc,n,fr=false){return k==='solo'&&fees[loc]?fees[loc][n]+' DH':fr?'Sur devis':'By quote'}
