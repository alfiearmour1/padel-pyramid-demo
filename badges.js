// Badges: worked out from real results and real moves, so nothing extra is stored and an undone result takes its badge with it.
// Shows them on My pair, on other pairs' profiles and on the club TV, with a full-screen moment when one is earned.
(()=>{
const IC={"crown": "M12 6l4 6l5 -4l-2 10h-14l-2 -10l5 4l4 -6", "ball-tennis": "M3 12a9 9 0 1 0 18 0a9 9 0 1 0 -18 0 M6 5.3a9 9 0 0 1 0 13.4 M18 5.3a9 9 0 0 0 0 13.4", "flame": "M12 10.941c2.333 -3.308 .167 -7.823 -1 -8.941c0 3.395 -2.235 5.299 -3.667 6.706c-1.43 1.408 -2.333 3.294 -2.333 5.588c0 3.704 3.134 6.706 7 6.706c3.866 0 7 -3.002 7 -6.706c0 -1.712 -1.232 -4.403 -2.333 -5.588c-2.084 3.353 -3.257 3.353 -4.667 2.235", "shield-check": "M11.46 20.846a12 12 0 0 1 -7.96 -14.846a12 12 0 0 0 8.5 -3a12 12 0 0 0 8.5 3a12 12 0 0 1 -.09 7.06 M15 19l2 2l4 -4", "rotate-2": "M15 4.55a8 8 0 0 0 -6 14.9m0 -4.45v5h-5 M18.37 7.16l0 .01 M13 19.94l0 .01 M16.84 18.37l0 .01 M19.37 15.1l0 .01 M19.94 11l0 .01", "stairs-up": "M22 6h-5v5h-5v5h-5v5h-5 M6 10v-7 M3 6l3 -3l3 3"};
const DEF=[['untouch','Untouchable','Kept the crown for a month','crown','y'],['rock','Rock bottom','From the bottom tier to Tier 3','stairs-up','o'],['hold','Not today','Held off three challengers','shield-check',''],['pay','Payback','Beat a pair who beat you','rotate-2',''],['fire','On fire','Three wins in a row','flame','o'],['first','First win','Off the mark','ball-tennis','']]; // rarest first
const css=`.bgs .vh{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}.bgs{position:relative;background:#1B57B6;color:#fff;border-radius:8px;padding:18px 14px}.bgp{display:flex;align-items:flex-end;gap:5px;height:170px}.bgp div{flex:1;min-width:0;border-radius:8px 8px 0 0;background:rgba(255,255,255,.2);display:flex;flex-direction:column;align-items:center;padding-top:7px;font-weight:700;font-size:19px;line-height:1.1}.bgp small{font-weight:500;font-size:11.5px;line-height:1.3}.bgp .got{background:#fff;color:#0E1B36}.bgp .now{background:#FF8426;color:#0E1B36}.bgp .got.t1{background:#E8F53F}.bgp svg{width:16px;height:16px;margin-top:3px}.bgp .t1>svg:first-child{width:24px;height:24px;margin:0}
.bgs>p{margin:12px 0 0;font-size:14px;line-height:1.4}.bgg{display:grid;grid-template-columns:1fr 1fr;gap:18px 10px;margin-top:20px}.bgg>div{display:flex;gap:10px;align-items:center;min-width:0;font-weight:600;font-size:15px;line-height:1.2}.bgg small{display:block;font-weight:400;font-size:13px;margin-top:2px}
.bgi{flex:none;width:46px;height:46px;border-radius:22%;background:#fff;color:#0E1B36;display:inline-grid;place-items:center}.bgi svg{width:56%;height:56%}.bgi.o{background:#FF8426}.bgi.y{background:#E8F53F}.bgi.no{background:none;color:#fff;box-shadow:inset 0 0 0 1.5px rgba(255,255,255,.55)}
.bgr{display:flex;flex-wrap:wrap;gap:10px 14px;margin:14px 0 18px}.bgr span.k{display:flex;align-items:center;gap:8px;font-weight:600;font-size:15px}.bgr .bgi{width:36px;height:36px;background:#1B57B6;color:#fff}.bgr .bgi.o{background:#FF8426;color:#0E1B36}.bgr .bgi.y{background:#E8F53F;color:#0E1B36}
.drs .dr{gap:1.1vw}.dt{position:relative;width:var(--tw);height:min(7.8vh,46vh/var(--tn));border-radius:calc(var(--tw)*.13);font-size:calc(var(--tw)*.185)}.dt b{font-size:calc(var(--tw)*.27)}.dt>.bgi{position:absolute;right:calc(var(--tw)*-.09);top:calc(var(--tw)*-.13);width:calc(var(--tw)*.4);height:calc(var(--tw)*.4);border-radius:22%;box-shadow:0 0 0 .5vw #1B57B6}.dt>.bgi svg{width:68%;height:68%}
.bgm{position:fixed;inset:0;z-index:998;background:#1B57B6;color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:calc(env(safe-area-inset-top,0px) + 20px) 20px calc(env(safe-area-inset-bottom,0px) + 22px);overflow:hidden auto}.bgm .mid{margin:auto;display:flex;flex-direction:column;align-items:center}.bgm .sq{position:relative;margin:0 0 30px;display:flex;gap:4vmin;justify-content:center}.bgm .bgi{width:min(44vw,24vh);height:min(44vw,24vh)}.bgm .sq.n2 .bgi{width:min(34vw,24vh);height:min(34vw,24vh)}.bgm .sq.n3 .bgi{width:min(25vw,24vh);height:min(25vw,24vh)}.bgm .bgi b{font:700 min(17vw,10vh)/1 'Space Grotesk',sans-serif;letter-spacing:-.05em}.bgm .sq.n3 .bgi b{font-size:min(11vw,10vh)}
.bgm h1{font-weight:700;font-size:clamp(42px,12.5vw,76px);line-height:.98;letter-spacing:-.045em;margin:0;color:#fff}.bgm p{font-size:19px;line-height:1.35;margin:12px 0 0;color:#fff}.bgm .ft{width:100%;max-width:380px;display:grid;gap:10px;margin:0}.bgm button{min-height:54px;border-radius:4px;border:0;font:700 17px 'Space Grotesk',sans-serif;cursor:pointer;background:#FF8426;color:#0E1B36}.bgm button+button{background:none;color:#fff;border:1.5px solid #fff}.bgm button:focus-visible{outline:3px solid #E8F53F;outline-offset:2px}
.bgm.tvm h1{font-size:min(13vw,9vh)}.bgm.tvm p{font-size:min(5vw,3.4vh)}.bgm.tvm .sq{margin-bottom:5vh}
.bgm .bgi{animation:bgin .7s cubic-bezier(.2,1.5,.4,1) both}.bgm .bgi:nth-child(2){animation-delay:.18s}.bgm .bgi:nth-child(3){animation-delay:.36s}@keyframes bgin{from{transform:translateY(70vh) rotate(-20deg)}}.bgm h1,.bgm p{animation:bgup .5s .45s both}@keyframes bgup{from{opacity:0;transform:translateY(14px)}}
.bgm s{position:absolute;left:50%;top:50%;width:11px;height:11px;border-radius:2px;pointer-events:none;animation:bgc 1.2s .5s cubic-bezier(.15,.7,.4,1) both}@keyframes bgc{0%{transform:none;opacity:0}10%{opacity:1}to{transform:translate(var(--x),var(--y)) rotate(var(--r));opacity:0}}
@media(prefers-reduced-motion:reduce){.bgm .bgi,.bgm h1,.bgm p{animation:none}.bgm s{display:none}}`;
{const c=document.createElement('style');c.textContent=css;document.head.append(c)}
const svg=k=>`<svg viewBox="0 0 24 24" fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round aria-hidden=true><path d="${k=='tick'?'M5 12l5 5L20 7':IC[k]}"/></svg>`;
const tile=(d,no)=>`<span class="bgi ${no?'no':d[4]}">${d[0][0]=='T'?`<b>${d[0].slice(1)}</b>`:svg(d[3])}</span>`;
const def=id=>id=='T1'?['T1x','The crown','Top of the pyramid','crown','y']:id[0]=='T'?[id,'Tier '+id.slice(1),'Climbed into Tier '+id.slice(1),'','']:DEF.find(d=>d[0]==id);
const face=(id,no)=>{const d=def(id);return id=='T1'?`<span class="bgi y">${svg('crown')}</span>`:tile(d,no)};
// ---------- the rules ----------
let memoS=null,memo={};
const real=p=>S.ch.filter(c=>c.st=='done'&&c.sc!='by default'&&(c.a==p.id||c.d==p.id)).sort((x,y)=>x.end-y.end);
const bottom=t=>tier(Math.max(1,...S.p.filter(p=>p.ph[0]&&p.ph[0][0]<=t+6e4).map(p=>rankAt(p,t+6e4))));
function of(p){if(memoS!=S){memoS=S;memo={}}if(memo[p.id])return memo[p.id];
const at={},pr={fire:0,hold:0,crown:0},got=(k,t)=>{if(!at[k])at[k]=t},lost={};
const low=(p.ph||[]).find(x=>{const b=bottom(x[0]);return b>3&&tier(x[1])==b});if(low)pr.low=1;
for(const c of real(p)){const w=c.win==p.id,o=c.a==p.id?c.d:c.a;if(!w){pr.fire=0;lost[o]=1;continue}
got('first',c.end);if(++pr.fire>2)got('fire',c.end);if(lost[o])got('pay',c.end);
if(c.d==p.id){if(++pr.hold>2)got('hold',c.end)}else{const t=tier(rankAt(p,c.end+2e3));got('T'+t,c.end);if(low&&low[0]<=c.end&&t<4)got('rock',c.end)}}
(p.ph||[]).forEach((x,i)=>{if(x[1]!=1)return;const e=p.ph[i+1]?p.ph[i+1][0]:Date.now(),w=real(p).find(c=>c.win==p.id&&c.end>=x[0]-2e3&&c.end<=e);if(!p.ph[i+1])pr.crown=Math.floor((e-x[0])/D);if(w&&Math.max(x[0]+30*D,w.end)<=e)got('untouch',Math.max(x[0]+30*D,w.end))});
return memo[p.id]={at,pr}}
const best=p=>DEF.find(d=>of(p).at[d[0]]);
// ---------- My pair ----------
function wall(m){const{at,pr}=of(m),T=Math.min(8,Math.max(tier(Math.max(1,...live().map(p=>p.rank))),2)),t=tier(m.rank),n=[...Array(T)].map((_,i)=>T-i);
const steps=n.map((k,i)=>{const g=at['T'+k],now=k==t;return`<div class="${now?'now':g?'got':''} t${k}" style="height:${Math.round(34+66*i/(T-1))}%">${k==1?svg('crown')+'<small>Crown</small>':`<small>Tier</small>${k}`}${now?'<small>You</small>':''}${g?svg('tick')+'<span class=vh>Badge earned</span>':''}</div>`}).join('');
const prog={fire:!at.fire&&pr.fire?pr.fire+' of 3':'',hold:!at.hold&&pr.hold?pr.hold+' of 3':'',untouch:!at.untouch&&m.rank==1?Math.min(30,pr.crown)+' of 30 days':''};
return`<h3>Badges</h3><div class=bgs><div class=bgp>${steps}</div><p>Win your way into a tier and you keep its badge, even if you drop back down.</p><div class=bgg>${DEF.slice().reverse().map(d=>`<div>${tile(d,!at[d[0]])}<span>${d[1]}<small>${at[d[0]]?'Earned '+dt(at[d[0]]):d[2]+(prog[d[0]]?`. ${prog[d[0]]}`:'')}</small></span></div>`).join('')}</div></div>`}
{const _m=mv;mv=function(){const h=_m(),m=me();return !ui.set&&!S.solo&&m.rank?h.replace('<h3>Pair activity</h3>',()=>wall(m)+'<h3>Pair activity</h3>'):h}}
// ---------- other pairs ----------
{const _s=sheet;sheet=function(){const h=_s(),s=ui.sh;if(!s||s.t!='prof')return h;const p=P(s.i);if(!p||!p.rank)return h;const a=of(p).at,l=DEF.filter(d=>a[d[0]]).map(d=>`<span class=k>${tile(d)}${d[1]}</span>`).join('');return l?h.replace('<div class=acts>',()=>`<div class=bgr aria-label="Badges">${l}</div><div class=acts>`):h}}
// ---------- club TV: rarest badge on each pair ----------
{const _t=tv;tv=function(){let i=0;const L=live().filter(p=>tier(p.rank)<9),T=Math.max(1,tier(L.length?L[L.length-1].rank:1));return _t().replace('<div class=drs>',`<div class=drs style="--tn:${T};--tw:${Math.min(14,(91-1.1*(T-1))/T).toFixed(2)}vw">`).replace(/<div class="dt [^>]*>/g,x=>{const d=L[i]&&best(L[i]);i++;return x+(d?tile(d):'')})}}
// ---------- the moment ----------
let up=null,q=[];const nms=p=>esc(nm(p));
const conf=n=>[...Array(n)].map((_,i)=>{const a=Math.random()*6.28,d=130+Math.random()*Math.min(innerWidth,innerHeight)*.5;return`<s style="background:${['#E8F53F','#FF8426','#fff'][i%3]};--x:${Math.cos(a)*d|0}px;--y:${Math.sin(a)*d|0}px;--r:${Math.random()*600|0}deg"></s>`}).join('');
function moment(p,ids,big){ids=ids.slice(0,3);const d=def(ids[0]),o=up=document.createElement('div');o.className='bgm'+(big?' tvm':'');if(!big){o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','New badge')}
const h=ids.length>1?(ids.length==2?'Two':'Three')+' new badges.':d[1]+'.';
o.innerHTML=`${conf(big?60:34)}<div class=mid><div class="sq n${ids.length}">${ids.map(k=>face(k)).join('')}</div><h1>${big?nms(p):h}</h1><p>${ids.length>1?ids.map(k=>def(k)[1]).join(', '):big?d[1]+'. '+d[2]+'.':d[2]+'.'}</p></div>${big?'':`<div class=ft><button class=bgok>Nice</button><button class=bgsr>Share it</button></div>`}`;
document.body.append(o);const end=()=>{o.remove();up=null;document.body.style.overflow='';if(big)next()};
if(big)setTimeout(end,9e3);else{document.body.style.overflow='hidden';o.querySelector('.bgok').onclick=end;o.querySelector('.bgsr').onclick=()=>share(p,ids[0]);o.addEventListener('keydown',e=>{if(e.key=='Escape')end()});o.tabIndex=-1;o.style.outline='none';o.focus({preventScroll:true})}}
const next=()=>{const x=q.shift();if(x&&ui.v=='display')moment(x[0],x[1],1)};
async function share(p,id){const d=def(id),c=document.createElement('canvas');c.width=1080;c.height=1920;const x=c.getContext('2d');await Promise.all(['700 80px','500 40px'].map(f=>document.fonts.load(f+' "Space Grotesk"'))).catch(()=>{});
const F=(w,s)=>x.font=`${w} ${s}px "Space Grotesk",sans-serif`,mid=(t,y,w,s,max=940)=>{F(w,s);while(x.measureText(t).width>max&&s>28)F(w,s-=2);x.fillText(t,540,y)};x.fillStyle='#1B57B6';x.fillRect(0,0,1080,1920);x.textAlign='center';
x.fillStyle=d[4]=='o'?'#FF8426':d[4]=='y'?'#E8F53F':'#fff';x.beginPath();x.roundRect(320,430,440,440,96);x.fill();
if(d[3]){x.save();x.translate(408,518);x.scale(11,11);x.strokeStyle='#0E1B36';x.lineWidth=2;x.lineCap=x.lineJoin='round';x.stroke(new Path2D(IC[d[3]]));x.restore()}else{x.fillStyle='#0E1B36';F(700,270);x.fillText(id.slice(1),540,745)}
x.fillStyle='#fff';try{x.letterSpacing='-5px'}catch(e){}mid(d[1]+'.',1090,700,150);try{x.letterSpacing='-1px'}catch(e){}mid(d[2],1175,500,52);mid(nm(p),1290,700,64);mid('Padel Pyramid',1690,700,58);mid('Just Play Padel · padelpyramid.co.uk',1755,500,40);
const bl=await new Promise(r=>c.toBlob(r,'image/png')),f=new File([bl],'padel-pyramid-badge.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]}))try{return await navigator.share({files:[f]})}catch(e){if(e.name=='AbortError')return}
const a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='padel-pyramid-badge.png';a.click();toast('Picture saved')}
// ---------- spot new ones ----------
const old=p=>{try{const v=localStorage.getItem('ppbdg'+p.id);return v&&JSON.parse(v)}catch(e){return null}},keep=(p,l)=>{try{localStorage.setItem('ppbdg'+p.id,JSON.stringify(l))}catch(e){}};
const order=ids=>ids.sort((a,b)=>rankOf(a)-rankOf(b)),rankOf=k=>k=='T1'?1:k=='untouch'?0:k[0]=='T'?6.5+ +k.slice(1)/100:DEF.findIndex(d=>d[0]==k)+2;
let tvS=null,seenTv=null,pv=/[?&]badges/.test(location.search);
function check(){if(up||!loadedAt||document.querySelector('.dw'))return;
if(pv&&!['load','err'].includes(ui.v)){pv=false;const p=me().id?me():live()[0]||{...NOP,id:'x',a:'Your',b:'Pair'};if(ui.v=='display'){q.push([p,['fire']],[p,['T3','rock']]);return next()}return moment(p,['fire'])}
if(ui.v=='display'){if(tvS==S)return;tvS=S;const l=live(),nw={};l.forEach(p=>nw[p.id]=Object.keys(of(p).at));if(seenTv)l.forEach(p=>{const f=nw[p.id].filter(k=>!(seenTv[p.id]||[]).includes(k));if(f.length)q.push([p,order(f)])});seenTv=nw;return next()}
const m=me();if(!m.id||m.st!='active'||!PAGES.includes(ui.v)||ui.sh)return;const a=of(m).at,all=Object.keys(a),o=old(m)||all.filter(k=>Date.now()-a[k]>3*D),f=all.filter(k=>!o.includes(k));if(f.length||o.length!=all.length)keep(m,all);if(f.length)moment(m,order(f))}
// the club's activity list mentions the rarer ones
function news(){if(S.bnews)return;S.bnews=1;const W={untouch:'have kept the crown for a month and are Untouchable.',rock:'earned Rock bottom: from the bottom tier to Tier 3.',hold:'earned Not today: three challengers held off.',pay:'earned Payback.'};live().forEach(p=>{const a=of(p).at;for(const k in W)if(a[k])S.f.push({t:a[k]+3,k:'w',x:`${nm(p)} ${W[k]}`})});S.f=S.f.sort((x,y)=>y.t-x.t).slice(0,60)}
const _r=render;render=function(){if(loadedAt)news();_r();check()};window.PPBadges={of};
})();
