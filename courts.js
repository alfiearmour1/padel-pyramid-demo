// Live court times. The database asks Playtomic every 10 minutes, and this asks for a fresh check when somebody is about to choose a time.
(()=>{
const demo=typeof DEMO!='undefined';let busy=0,last=0;
const put=j=>{if(!j||!Array.isArray(j.b))return false;const k=j.asof+'|'+j.b.length;S.bk=j.b.map(x=>({c:x[0],s:x[1],e:x[2],p:x[3]}));S.bkAsof=+j.asof;S.bkReal=1;
const s=ui.sh;if(s&&s.pk){const gone=s.pk.filter(t=>!free(t));if(gone.length){s.pk=s.pk.filter(t=>free(t));toast(`${fmt(gone[0])} has just been booked`)}}
if(s&&s.t=='og'&&s.ts&&!s.cb&&!free(s.ts)){s.ts=0;toast('That time has just been booked')}
if(k!=put.k){put.k=k;if(loadedAt&&!busyNow&&(!s||['prop','og'].includes(s.t))&&!/^(INPUT|TEXTAREA|SELECT)$/.test((document.activeElement||{}).tagName||''))render()}return true};
// until set-up part 18 has been run there is nothing live, so use the last saved copy
const load=async()=>{last=Date.now();const j=await rpc('pp_courts').catch(()=>null);if(put(j))return true;if(!S.bkReal&&!demo)put(await fetch('../app/bookings.json',{cache:'no-store'}).then(r=>r.json()).catch(()=>null));return false};
const fresh=async()=>{if(demo||busy||S.bkAsof&&Date.now()-S.bkAsof<18e4)return;busy=1;try{const r=await fetch(PP.url+'/functions/v1/courts',{method:'POST',signal:AbortSignal.timeout?AbortSignal.timeout(25e3):undefined});if(r.ok)await load()}catch(e){}busy=0};
window.PPCourts={fresh,load,note:()=>{if(!S.bkReal||!S.bkAsof)return'We couldn’t load the court times, so check Playtomic.';const m=Math.round((Date.now()-S.bkAsof)/6e4);
return m>90?`We last checked the courts on ${fmt(S.bkAsof)}, so check Playtomic before you book.`:`Courts free for ${S.cfg.dur} minutes, checked ${m<2?'just now':m+' minutes ago'}.`}};
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('[data-a=ch],[data-a=ctr],[data-a=ogs],[data-a=sel]'))fresh()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&Date.now()-last>12e4)load()});setInterval(()=>{if(!document.hidden)load()},3e5);load();
})();
