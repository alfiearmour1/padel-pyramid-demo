// The draw: the first time each player opens the app after launch, the squares shuffle and theirs lands last.
// Places come from the database (the first rank recorded for each pair), so everyone sees the same result.
(()=>{
const css=`.dw{position:fixed;inset:0;z-index:999;background:#1B57B6;color:#fff;overflow:hidden auto;display:flex;flex-direction:column;align-items:center;text-align:center;padding:calc(env(safe-area-inset-top,0px) + 18px) 16px calc(env(safe-area-inset-bottom,0px) + 22px);overscroll-behavior:contain}
.dw .sk{align-self:flex-end;background:none;border:0;color:#fff;font:600 15px 'Space Grotesk',sans-serif;text-decoration:underline;text-underline-offset:3px;min-height:44px;padding:0 4px;cursor:pointer}
.dw .hd{min-height:112px;display:flex;flex-direction:column}.dw h1{font-weight:700;font-size:clamp(44px,13vw,68px);line-height:.98;letter-spacing:-.045em;margin:0;color:#fff}.dw .hd p{font-size:18px;margin:8px 0 0;color:#fff}
.dw .bd{position:relative;margin:22px auto;flex:none}.dw .bd i{position:absolute;left:0;top:0;border-radius:18%;display:flex;flex-direction:column;align-items:center;justify-content:center;font-style:normal;font-weight:600;line-height:1.1;background:rgba(255,255,255,.2);color:#fff;transition:transform .34s cubic-bezier(.5,0,.2,1),background .25s,color .25s,opacity .3s}
.dw .bd i.ok{background:#fff;color:#0E1B36}.dw .bd i.ok.c1{background:#E8F53F}.dw .bd i.me{background:#FF8426;color:#0E1B36;z-index:3;box-shadow:0 0 0 3px #1B57B6}.dw .bd i b{font-weight:700;letter-spacing:-.03em}.dw .bd i.hit{animation:dwh .55s}@keyframes dwh{35%{scale:1.45}}
.dw .bd u{position:absolute;left:0;top:0;border:2px dashed rgba(255,255,255,.5);border-radius:18%;opacity:0;transition:opacity .25s}.dw .bd u.on{opacity:1}
.dw .bd s{position:absolute;width:9px;height:9px;border-radius:2px;pointer-events:none;animation:dwc 1.1s cubic-bezier(.15,.7,.4,1) forwards}@keyframes dwc{to{transform:translate(var(--x),var(--y)) rotate(var(--r));opacity:0}}
.dw .ft{width:100%;max-width:380px;display:grid;gap:10px;margin-top:auto;min-height:118px;align-content:end}.dw .ft button{min-height:54px;border-radius:4px;border:0;font:700 17px 'Space Grotesk',sans-serif;cursor:pointer;background:#FF8426;color:#0E1B36}.dw .ft button+button{background:none;color:#fff;border:1.5px solid #fff}.dw button:focus-visible{outline:3px solid #E8F53F;outline-offset:2px}`;
const wait=t=>new Promise(r=>setTimeout(r,t)),still=matchMedia('(prefers-reduced-motion:reduce)').matches,mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const nth=n=>n+(n%100>10&&n%100<14?'th':['th','st','nd','rd'][n%10]||'th'),key=()=>'ppdraw'+S.launched,inDraw=p=>p.ph&&p.ph[0]&&p.ph[0][0]<=S.launched+6e4;
const seen=()=>{try{return localStorage.getItem(key())}catch(e){return 1}},mark=()=>{try{localStorage.setItem(key(),1)}catch(e){}};
let open=null;
const due=()=>{const m=S.me&&S.p.find(p=>p.id==S.me);return !open&&loadedAt&&S.launched&&Date.now()-S.launched<14*D&&m&&m.st=='active'&&inDraw(m)&&!ui.sh&&PAGES.includes(ui.v)&&!seen()};
const names=p=>[p.a,p.b].map(x=>fn(x||'')).filter(Boolean).join(' & '),inis=p=>[p.a,p.b].map(x=>(x||'')[0]||'').join('');
// L: [{n,i,r,me}] with r = drawn place
function show(L,real){if(open)return;const m=L.find(x=>x.me),T=tier(Math.max(...L.map(x=>x.r))),o=open=document.createElement('div');o.className='dw';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');o.setAttribute('aria-label','The draw');
if(!$('#dwcss')){const c=document.createElement('style');c.id='dwcss';c.textContent=css;document.head.append(c)}
const gap=T>7?4:6,W=Math.min(62,Math.floor((Math.min(innerWidth,520)-32+gap)/T)-gap,Math.max(26,Math.floor((innerHeight-400)/T)-gap)),BW=T*(W+gap)-gap,spot=r=>{const t=tier(r),c=r-t*(t-1)/2-1;return[(BW-(t*(W+gap)-gap))/2+c*(W+gap),(t-1)*(W+gap)]},put=(e,r,s)=>{const p=typeof r=='number'?spot(r):r;e.style.transform=`translate(${p[0]}px,${p[1]}px) scale(${s||1})`};
o.innerHTML=`<button class=sk>Skip</button><div class=hd aria-live=polite><h1>The draw.</h1><p>${L.length} pairs. One pyramid.</p></div><div class=bd style="width:${BW}px;height:${BW}px"></div><div class=ft><button class=go>Shuffle</button></div>`;
const bd=o.querySelector('.bd'),hd=o.querySelector('.hd'),ft=o.querySelector('.ft'),say=(h,p)=>{hd.innerHTML=`<h1>${h}</h1>${p?`<p>${p}</p>`:''}`},over=document.body.style.overflow;
const mk=x=>{const e=document.createElement('i');e.style.cssText=`width:${W}px;height:${W}px;font-size:${Math.max(10,W*.3|0)}px`;e.textContent=x.i;if(x.me)e.className='me';x.e=e;bd.append(e)};
const face=x=>{x.e.innerHTML=`<b style="font-size:${W*.4|0}px">${x.r}</b>`+(W>=40?`<span style="font-size:${Math.max(9,W*.2|0)}px">${E(x.i)}</span>`:'');x.e.classList.add('ok');if(x.r==1)x.e.classList.add('c1')};
L.forEach(mk);const mid=[(BW-W)/2,(BW-W)/2];L.forEach((x,i)=>{x.e.style.transition='none';put(x.e,[mid[0]+(i%5-2)*3,mid[1]+(i%4-1.5)*3])});put(m.e,mid);
let off=false;const end=()=>{off=true;o.remove();document.body.style.overflow=over;open=null;if(real)mark();else if(/[?&]shuffle/.test(location.search))history.replaceState(null,'',location.pathname);ui.v=S.meP?'home':'land';render()};
const finish=()=>{if(off||o.dataset.f)return;o.dataset.f=1;if(real)mark();L.forEach(x=>{x.e.style.zIndex='';put(x.e,x.r);face(x)});bd.querySelectorAll('u').forEach(x=>x.remove());const t=tier(m.r);
say(m.r==1?'You start on top.':'You’re '+nth(m.r)+'.',E(m.n)+' · Tier '+t);if(!still){m.e.classList.add('hit');const p=spot(m.r);for(let i=0;i<26;i++){const s=document.createElement('s'),a=Math.random()*6.28,d=60+Math.random()*130;s.style.cssText=`left:${p[0]+W/2}px;top:${p[1]+W/2}px;background:${['#E8F53F','#FF8426','#fff'][i%3]};--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d+40}px;--r:${Math.random()*500|0}deg`;bd.append(s);setTimeout(()=>s.remove(),1200)}}
o.querySelector('.sk').style.visibility='hidden';ft.innerHTML=`<button class=shb>Share where you landed</button><button class=cl>${m.r==1?'Defend your spot':'Start climbing'}</button>`;ft.querySelector('.cl').onclick=end;ft.querySelector('.shb').onclick=()=>share(m,L.length,T)};
o.querySelector('.sk').onclick=()=>finish();
const run=async()=>{ft.innerHTML='';if(still)return finish();const slots=L.map(x=>x.r),stop=()=>off||o.dataset.f;L.forEach(x=>x.e.style.transition='');say('Shuffling…');
for(const d of[430,360,320,300,300,320,380,460]){mix(slots).forEach((r,i)=>put(L[i].e,r));await wait(d);if(stop())return}
// everyone else lands first, apart from a few places kept open so nobody can guess
const oth=mix(L.filter(x=>!x.me)),keep=oth.splice(0,Math.min(3,Math.max(0,oth.length-1))),free=[m,...keep].map(x=>x.r);
put(m.e,[mid[0],BW+4],1.05);keep.forEach(x=>{x.e.style.opacity=0});oth.forEach(x=>put(x.e,x.r));free.forEach(r=>{const u=document.createElement('u');u.style.cssText=`width:${W}px;height:${W}px`;put(u,r);bd.prepend(u);requestAnimationFrame(()=>u.classList.add('on'))});
await wait(420);if(stop())return;const gapT=Math.max(28,Math.min(95,1700/Math.max(1,oth.length)));for(const x of oth){face(x);await wait(gapT);if(stop())return}
say('And you…');await wait(500);let last=null;for(const d of[230,230,250,280,330,400,500,640]){if(stop())return;const c=free.filter(r=>r!=last&&(free.length<3||r!=m.r||d<600));last=c[Math.random()*c.length|0]??m.r;put(m.e,last,1.12);await wait(d)}
if(stop())return;keep.forEach(x=>{x.e.style.opacity=1});put(m.e,m.r,1.12);await wait(360);finish()};
ft.querySelector('.go').onclick=run;document.body.append(o);document.body.style.overflow='hidden';o.tabIndex=-1;o.style.outline='none';o.focus({preventScroll:true})}
// a story-sized picture with only their own names on it
async function share(m,n,T){const c=document.createElement('canvas');c.width=1080;c.height=1920;const x=c.getContext('2d');await Promise.all(['700 80px','500 40px'].map(f=>document.fonts.load(f+' "Space Grotesk"'))).catch(()=>{});
const F=(w,s)=>x.font=`${w} ${s}px "Space Grotesk",sans-serif`,mid=(t,y)=>x.fillText(t,540,y);x.fillStyle='#1B57B6';x.fillRect(0,0,1080,1920);x.textAlign='center';x.fillStyle='#fff';try{x.letterSpacing='-6px'}catch(e){}F(700,m.r==1?130:190);mid(m.r==1?'We start on top.':'We’re '+nth(m.r)+'.',430);try{x.letterSpacing='-1px'}catch(e){}let s=60;F(500,s);while(x.measureText(m.n).width>900&&s>30)F(500,s-=2);mid(m.n,530);
const g=14,w=Math.min(120,(860+g)/T-g),top=660;for(let r=1;r<=T*(T+1)/2;r++){const t=tier(r),k=r-t*(t-1)/2-1,px=540-(t*(w+g)-g)/2+k*(w+g),py=top+(t-1)*(w+g);x.fillStyle=r==m.r?'#FF8426':r==1?'#E8F53F':r>n?'rgba(255,255,255,.1)':'rgba(255,255,255,.24)';x.beginPath();x.roundRect(px,py,w,w,w*.2);x.fill()}
x.fillStyle='#fff';F(700,58);mid('Padel Pyramid',1680);F(500,40);mid('Just Play Padel · padelpyramid.co.uk',1745);
const bl=await new Promise(r=>c.toBlob(r,'image/png')),f=new File([bl],'padel-pyramid.png',{type:'image/png'});if(navigator.canShare&&navigator.canShare({files:[f]}))try{return await navigator.share({files:[f]})}catch(e){if(e.name=='AbortError')return}
const a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download='padel-pyramid.png';a.click();toast('Picture saved')}
const real=()=>show(S.p.filter(p=>inDraw(p)&&p.st!='gone').map(p=>({n:names(p),i:inis(p),r:p.ph[0][1],me:p.id==S.me})),true);
// Admin > Preview: same animation with a random place, using whoever is on the pyramid or made-up pairs
const NM='Amy & Tom,Ben & Lucy,Priya & Dan,Josh & Ella,Mark & Sue,Kay & Lee,Rob & Fay,Nina & Jack,Will & Meg,Hana & Gus,Tara & Phil,Owen & Jo,Eve & Max,Ruth & Ian,Cara & Finn,Leo & Bea,Zoe & Karl,Abi & Noah,Sean & Liv,Dee & Hugh,Your pair'.split(',');
const prev=()=>{const l=S.p.filter(p=>p.rank>0&&p.st=='active');let L=l.length>2?l.map(p=>({n:names(p),i:inis(p),me:p.id==S.me})):NM.map((n,i)=>({n,i:n.split(' & ').map(s=>s[0]).join(''),me:i==20}));if(!L.some(x=>x.me))L[Math.random()*L.length|0].me=true;const o=mix(L.map((_,i)=>i+1));L.forEach((x,i)=>x.r=o[i]);show(L,false)};
let pv=/[?&]shuffle/.test(location.search);
const _r=render;render=function(){_r();if(open||!loadedAt)return;if(pv&&!['load','err'].includes(ui.v)){pv=false;return prev()}if(due())real()};
})();
