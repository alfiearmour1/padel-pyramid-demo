// Phone notifications: the card on Home, the section in Settings, and how to add the app to a home screen.
// Nothing shows until the "push" function is switched on in Supabase.
(()=>{
const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1),inapp=/Instagram|FBAN|FBAV|FB_IAB/.test(ua),
home=matchMedia('(display-mode:standalone)').matches||navigator.standalone===true,can='serviceWorker'in navigator&&'PushManager'in window&&'Notification'in window,LS=(k,v)=>{try{return v===undefined?localStorage.getItem(k):v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){return null}};
let key='',reg=null,on=false,inst=null,synced=false,checked=false;
// a computer is asked in Settings only: people carry their phones, so that is where the card on Home belongs
const pc=!ios&&matchMedia('(hover:hover) and (pointer:fine)').matches,dev=pc?'computer':'phone';
const css=document.createElement('style');css.textContent='.pnc{position:relative;margin-top:14px}.pnc ol{margin:10px 0 0;padding-left:22px}.pnc li{margin:0 0 6px}.pnc .x{position:absolute;right:2px;top:2px;width:44px;height:44px;border:0;background:none;color:inherit;font-size:20px;cursor:pointer}.pnc b.ti{display:block;padding-right:36px}';document.head.append(css);
const bin=s=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)),b64=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const save=s=>rpc('pp_push_on',{p_end:s.endpoint,p_key:b64(s.getKey('p256dh')),p_auth:b64(s.getKey('auth'))});
// what this phone needs next: on, ask, blocked, add (put it on the home screen first), browser (open it in Safari or Chrome), no
const state=()=>!key?'off':on?'on':inapp?'browser':ios&&!home?'add':!can?'no':Notification.permission=='denied'?'blocked':'ask';
window.pnState=state;
const inner=st=>({ask:`<p>We will tell you when you are challenged, when a match is set and when a score needs checking.</p><div class=acts>${bt('pon','','Turn on notifications')}</div>`,
add:`<p>On an iPhone or iPad, put Padel Pyramid on your home screen first.</p><div class=acts>${bt('gto','','Show me how')}</div>`,browser:`<p>You are inside another app. Open <b>padelpyramid.co.uk/play</b> in ${ios?'Safari':'Chrome'} to turn on notifications.</p>`,
blocked:`<p>Notifications are blocked for Padel Pyramid. Allow them in your ${ios?'iPhone settings, under Notifications':'browser’s site settings'}, then open the app again.</p>`,no:'<p>This browser cannot get notifications. Try Chrome, or Safari on an up-to-date iPhone.</p>',
on:`<p style="margin:0">Notifications are on for this ${dev}.</p><div class=acts>${bt('ptest','','Send me a test','sm g')}${bt('poff','','Turn off','sm g')}</div>`})[st]||'';
const card=()=>{const st=state();if(!S.meP||ui.v!='home'||pc||LS('ppnoff')||(st=='ask'&&!checked)||['off','on','no'].includes(st)||+LS('ppnx')>Date.now())return;const a=$('#app'),h=a.querySelector('.hero');if(!h||a.querySelector('.pnc'))return;const d=document.createElement('div');d.className='card pnc';d.innerHTML=`<button class=x data-a=pnx aria-label="Not now">✕</button><b class=ti>${st=='blocked'?'Notifications are off':S.solo?'Know when a partner turns up':'Know when you’re challenged'}</b>${S.solo&&st=='ask'?`<p>We’ll tell you when somebody joins who could suit you, and when anyone asks to team up.</p><div class=acts>${bt('pon','','Turn on notifications')}</div>`:inner(st)}`;h.after(d)};
window.pnS=()=>{const st=state();return st=='off'?'':`<h3>Notifications</h3><div class="card pnc" style="margin-top:0">${inner(st)}</div>`+(inst&&!home?`<div class=acts>${bt('pinst','','Add to home screen','sm g')}</div>`:'')};
const join=()=>reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:bin(key)});
const off=async()=>{try{const s=reg&&await reg.pushManager.getSubscription();if(s){await rpc('pp_push_off',{p_end:s.endpoint}).catch(()=>{});await s.unsubscribe()}}catch(e){}on=false;synced=false};
Object.assign(REAL,{gto:()=>window.PPGate&&PPGate(),pnx:()=>{LS('ppnx',Date.now()+14*D);render()},
pon:async(i,el)=>{if(busyNow)return;busyNow=1;el.disabled=true;try{const p=await Notification.requestPermission();if(p!='granted'){render();return toast(p=='denied'?'Notifications are blocked on this '+dev:'Notifications are still off')}
if(!await PPAuth.refresh())return relog();await navigator.serviceWorker.ready;let s=await reg.pushManager.getSubscription();if(s&&s.options&&s.options.applicationServerKey&&b64(s.options.applicationServerKey)!=key){await s.unsubscribe();s=null}
s=s||await join();await save(s);on=true;synced=true;LS('ppnoff',null);await rpc('pp_push_test').catch(()=>{});render();toast('Notifications are on')}catch(x){console.warn(x);if(el.isConnected)el.disabled=false;toast(x.status?oops(x):'That did not work on this '+dev+'. Try again')}finally{busyNow=0}},
poff:async(i,el)=>{el.disabled=true;if(!await PPAuth.refresh())return relog();LS('ppnoff',1);await off();render();toast('Notifications are off')},
ptest:async(i,el)=>{el.disabled=true;try{if(!await PPAuth.refresh())return relog();await rpc('pp_push_test');toast('Sent. It should arrive in a few seconds')}catch(x){toast(oops(x))}setTimeout(()=>{if(el.isConnected)el.disabled=false},4e3)},
pinst:async()=>{if(inst){inst.prompt();await inst.userChoice.catch(()=>{});inst=null;render()}}});
// logging out takes this phone off that player's list
const _out=REAL.out;REAL.out=async()=>{if(on&&PP.token)await Promise.race([PPAuth.refresh().then(off),new Promise(r=>setTimeout(r,4e3))]).catch(()=>{});synced=checked=false;_out()};
// each time the app opens: if this phone has already said yes, make sure it is still on (logging out had switched it off) without asking again
const sync=async()=>{if(synced||!S.meP||!key)return;synced=true;let ok=true;if(reg&&!LS('ppnoff')&&can&&Notification.permission=='granted')try{await navigator.serviceWorker.ready;const s=await reg.pushManager.getSubscription()||await join();await save(s);on=true}catch(e){ok=!e.status;if(!ok)setTimeout(()=>{synced=false;if(calm())render()},3e4)}checked=ok;if(on||ok)refresh()};
const refresh=()=>{if(!ui.sh&&!busyNow&&(ui.v=='home'||ui.set))render()};
const _r=render;render=function(){_r();if(loadedAt){card();sync()}};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();inst=e});
if('serviceWorker'in navigator)navigator.serviceWorker.addEventListener('message',e=>{const h=e.data&&e.data.go;if(h===undefined)return;pull(1).catch(()=>{});if(S.meP&&!ui.sh&&/^#(ch|pyr)$/.test(h))goV(h.slice(1));else if(S.meP&&!ui.sh)goV('home')});
(async()=>{try{const r=await fetch(PP.url+'/functions/v1/push',{signal:AbortSignal.timeout?AbortSignal.timeout(12e3):undefined});if(!r.ok)return;const k=(await r.json()).key;if(!/^[\w-]{80,100}$/.test(k||''))return;if(can)reg=await navigator.serviceWorker.register('sw.js',{scope:'./'}).catch(()=>null);if(can&&!reg)return;key=k;if(loadedAt&&calm())render()}catch(e){}})();
})();
