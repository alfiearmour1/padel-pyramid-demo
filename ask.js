// Checking with your partner first. One of you picks times, the other taps yes, and it goes by itself. The other pair never sees any of this.
window.PPAsk=(()=>{
const on=()=>S.ask!==undefined&&!!me()&&!!me()[po()],mate=()=>fn(me()[po()]),tn=t=>new Date(t).toISOString(),day=t=>new Date(t).toDateString(),T=a=>(a||[]).map(t=>+new Date(t)).sort((x,y)=>x-y);
const css=document.createElement('style');css.textContent=`.ask{border:2px solid var(--ink);margin-top:14px}.ask>b{display:block;font-size:20px;letter-spacing:-.03em;line-height:1.15}.ask p{margin:5px 0 0}.ask .acts{margin-top:12px;gap:8px}.ask .acts>.bt.big,.tpo~.big{width:100%;min-height:54px;font-size:17px;border-radius:8px}.both{display:block;width:100%;border:0;background:none;color:inherit;font:inherit;font-size:15px;font-weight:600;text-decoration:underline;text-underline-offset:3px;min-height:44px;cursor:pointer}.ask .tpo{margin-top:12px}.tpo .bt.on{background:#E8F53F;color:#0E1B36;border-color:#0E1B36}`;document.head.append(css);
const big=(a,i,t)=>bt(a,i,t,'big'),both=(a,i)=>`<button class=both data-a=${a} data-i="${i}">We’ve both agreed, send it</button>`;
const tiles=(l,act,sel)=>`<div class=tpo>${l.map(t=>bt(act,t,`<b>${hhmm(t)}</b><span>${new Date(t).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})}</span>`,'g'+(sel.includes(t)?' on':''))).join('')}</div>`;
// ---- answering another pair's times
const tap=(id,t)=>{const k=ui.sel&&ui.sel.c==id?ui.sel.t:[],q=k.includes(t)?k.filter(x=>x!=t):on()?[...k,t]:[t];return q.length?{c:id,t:q}:null};
const pick=c=>{const q=ui.sel&&ui.sel.c==c.id?ui.sel.t.filter(t=>c.sl.includes(t)):[];if(!q.length)return'';return on()?big('sask',c.id,'Check with '+esc(mate()))+(q.length==1?`<button class=both data-a=slot data-i="${c.id}|${q[0]}">We’ve both agreed, say yes</button>`:''):bt('slot',c.id+'|'+q[0],'Accept '+fmt(q[0]))};
// ---- the card: what your partner is asking, or what you are waiting for
const vs=a=>{const p=S.p.find(x=>x.id==a.defender);return p?esc(nm(p)):'the other pair'},
wa=a=>{const n=String((me().mob||{})[po()]||'').replace(/\D/g,'').replace(/^0/,'44');return n?`<a class="bt sm g" target=_blank rel=noopener href="https://wa.me/${n}?text=${encodeURIComponent('Can you play '+(a.sl.length>1?'any of these':'this')+'? '+a.sl.map(fmt).join(', ')+'. Tap yes here: '+new URL('./#ch',location.href).href)}">Message ${esc(mate())}</a>`:''};
// which times are picked on the card: for a challenge they all start as yes, for a match they choose one
const chosen=a=>a.kind=='pick'?a.sl.length==1?a.sl:(ui.ak||[]).filter(t=>a.sl.includes(t)):a.sl.filter(t=>!(ui.ax||[]).includes(t));
const card=()=>{const a=S.ask;if(!a||!on())return'';a.sl=T(a.slots).filter(t=>t>now());const ok=T(a.ok).filter(t=>t>now()),pk=a.kind=='pick',w=esc(mate()),many=a.sl.length>1;
if(a.status=='back')return`<b>${w} ${ok.length?'can only do '+ok.map(fmt).join(' and '):'can’t do '+(a.slots.length>1?'those times':'that time')}.</b><p class=mu>${pk?'Try another time below, or suggest your own.':'Pick '+(ok.length?'another to go with it':'some others')+' for '+vs(a)+'.'}</p><div class=acts>${pk?'':bt('aagain',a.id,'Pick other times')}${bt('adrop',a.id,pk?'OK':'Leave it','sm g')}</div>`;
if(!a.sl.length)return a.mine?`<b>Those times have gone.</b><div class=acts>${bt('adrop',a.id,'OK','sm g')}</div>`:'';
if(a.mine)return`<b>Waiting for ${w} to say yes.</b><p class=mu>${a.sl.map(fmt).join(', ')}. ${pk?'Then your match v '+vs(a)+' is on.':'Then it goes to '+vs(a)+'.'}</p><div class=acts>${wa(a)}${bt('adrop',a.id,'Cancel','sm g')}</div>${pk&&many?'':both('aboth',a.id)}`;
const by=esc(a.by),n=chosen(a).length;
return`<b>${many?'Can you make these?':'Can you play this?'}</b><p class=mu>${pk?`Your match v ${vs(a)}. ${many?`${by} can do any of them. Tap the one you want.`:by+' can.'}`:`${by} wants to ${a.kind=='challenge'?'challenge':'suggest them to'} ${vs(a)}.${many?' Tap any you can’t do.':''}`}</p>${tiles(a.sl,pk?'apick':'ax',chosen(a))}<div class=acts>${n?big('ayes',a.id,pk?'Yes, I can play':n==a.sl.length?'Yes, I can do these':n>1?'I can do '+n+' of them':'I can only do one'):''}${bt('ano',a.id,many?'I can’t do any':'I can’t','sm g')}</div>`};
const _r=render;render=function(){_r();if(!S.ask||ui.set||!['home','ch'].includes(ui.v))return;const h=card();if(!h)return;const v=$('#app'),d=document.createElement('div');d.className='card ask';d.innerHTML=h;const at=ui.v=='home'?v.querySelector('.hero'):v.querySelector('h2');if(at)at.after(d);
// the same match is not shown twice while it is being asked about
if(S.ask.kind=='pick'&&S.ask.status=='open'){const t=v.querySelector(`[data-a=sel][data-i^="${S.ask.cid}|"]`),u=t&&t.closest('.ug');if(u){const l=u.previousElementSibling,n=u.nextElementSibling;u.remove();if(l&&l.tagName=='H3'&&(!n||!/ug|card/.test(n.className)))l.remove()}}
const b=document.querySelector('#nv [data-i=ch]');if(b&&(!S.ask.mine||S.ask.status=='back')&&!b.querySelector('.bd'))b.insertAdjacentHTML('beforeend','<span class=bd></span>')};
const answer=async(l,el)=>{let r='';const a=S.ask;if(await doit(async()=>{r=await rpc('pp_ask_answer',{p_id:a.id,p_slots:l.map(tn)})},'',el,()=>{ui.ak=ui.ax=null}))toast(r=='sent'?a.kind=='pick'?'Match on':a.kind=='challenge'?'Challenge sent':'Times sent':r=='back'?'We’ve told '+mate():String(r||'That didn’t go through'))};
Object.assign(REAL,{
pask:(i,el)=>{const s=ui.sh,sl=s.pk.slice().sort((a,b)=>a-b);if(new Set(sl.map(day)).size<2)return toast('Pick times on two different days');return doit(()=>rpc('pp_ask',{p_kind:s.c?'counter':'challenge',p_slots:sl.map(tn),p_defender:s.c?null:i,p_cid:s.c||null}),'We’ve asked '+mate(),el,()=>{ui.v='ch';scrollTo(0,0)})},
sask:(i,el)=>{const q=ui.sel?ui.sel.t.slice().sort((a,b)=>a-b):[],g=S.bkReal?q.filter(free):q;if(!g.length){ui.sel=null;toast('That time was just taken. Suggest other times');return render()}return doit(()=>rpc('pp_ask',{p_kind:'pick',p_slots:g.map(tn),p_defender:null,p_cid:i}),'We’ve asked '+mate(),el,()=>scrollTo(0,0))},
ax:t=>{const k=ui.ax||[];ui.ax=k.includes(+t)?k.filter(x=>x!=+t):[...k,+t];render()},apick:t=>{ui.ak=(ui.ak||[]).includes(+t)?[]:[+t];render()},
ayes:(i,el)=>answer(chosen(S.ask),el),ano:(i,el)=>answer([],el),aboth:(i,el)=>answer(S.ask.sl,el),
adrop:(i,el)=>doit(()=>rpc('pp_ask_drop',{p_id:i}),'',el),
aagain:()=>{const a=S.ask;ui.sh={t:'prop',i:a.defender,pk:T(a.ok).filter(t=>t>now()&&(!S.bkReal||free(t)))};if(a.kind=='counter')ui.sh.c=a.cid;PPCourts.fresh();render()}});
return{on,mate,both,pick,tap}})();
