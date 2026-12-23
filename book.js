// The Rulebook: a book you flick through. Used by the app and the front page. PPBook.open(owner)
window.PPBook=(()=>{
// [title, what the book says, what it means]
const L=[
['Of Pairs','A pair shall consist of two players. This has been checked.','You enter as a fixed pair, both 18 or over, each with your own account. New partner, new pair, back to the bottom.'],
['Of the Draw','The first places are drawn by lot. Complaints should be addressed to the lot.','Everyone at launch gets a random spot. After that, new pairs join at the bottom. A new tier opens when it is full, or 14 days after the first pair starts waiting.'],
['Of Challenges','A pair may look down on anyone. It may only challenge up.','Challenge any pair in the tier directly above, one challenge at a time. Offer two or three times, on at least two different days.'],
['Of Replying','Silence is golden. It is also a refusal.','You have 72 hours to pick a time, suggest your own or say no. You can suggest your own once, and it never counts against you. If none of those suit them, the challenge ends.'],
['Of Refusing','The first refusal is understandable. The second is noted. The third is expensive.','Turn down or ignore three challenges in a row and the third challenger takes your place. Play a match and the count goes back to zero.'],
['Of Courts','A match without a court is just an argument.','Book your court on Playtomic as normal. You have 14 days to play, or the challenge ends and nothing changes.'],
['Of Winning','To the victor, the higher square. To the loser, a long drive home.','If the challengers win, you swap places. If they lose, nobody moves.'],
['Of Scores','The score shall be entered by whoever can remember it.','One pair puts it in. The other has 48 hours to confirm it, then it counts. If it was wrong, you have 7 more days to say so.'],
['Of Grudges','Revenge is permitted, but there is a waiting list.','The same two pairs can play again after 7 days. If your challenge to a pair falls through, you wait 7 days before trying them again.'],
['Of Holidays','A pair may go on holiday. It may not live there.','You can pause for 14 days, once every 60 days. Nobody can challenge you, and you cannot challenge anyone.'],
['Of Conduct','The ball was in. You know it was in.','Turn up, call it honestly and shake hands. If you cannot agree, Just Play Padel decides, and that is final.']];
const R=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI'],E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const css=`dialog.bk{border:0;padding:0;margin:0;width:100vw;height:100dvh;max-width:none;max-height:none;background:#0E1B36;color:#fff;overflow:hidden;font-family:'Space Grotesk',system-ui,sans-serif}dialog.bk[open]{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:18px;animation:bkin .3s}@keyframes bkin{from{opacity:0}}dialog.bk::backdrop{background:#0E1B36}
.bk .bw{touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none}.bk .bw.gr{cursor:grabbing}.bk .bo{position:relative;width:var(--w);height:var(--h);font-size:calc(var(--w)/21)}
.bk .bfc{position:absolute;left:0;top:0;width:var(--w);height:var(--h);box-sizing:border-box;overflow:hidden;border-radius:2px 8px 8px 2px}.bk .bfc.bck{border-radius:8px 2px 2px 8px}.bk .st>.bfc{display:none}.bk .st>.bfc.on{display:flex}.bk .st>.bck{left:-100%}
.bk .bpg{background:#FBF6E6;color:#2A2118;box-shadow:inset 22px 0 26px -20px rgba(60,40,10,.45),inset -1px 0 0 rgba(60,40,10,.18);padding:calc(var(--w)*0.08) calc(var(--w)*0.09) calc(var(--w)*0.07) calc(var(--w)*0.11);display:flex;flex-direction:column;font-family:Georgia,'Times New Roman',serif}
.bk .ed{position:absolute;top:.6%;bottom:.6%;pointer-events:none;background:repeating-linear-gradient(90deg,#efe6cb 0 1px,#c9bd99 1px 2px)}.bk .ed.r{left:calc(100% - 1px);border-radius:0 3px 3px 0}.bk .ed.l{right:calc(200% - 1px);border-radius:3px 0 0 3px}
.bk .tl{position:absolute;inset:0;pointer-events:none}.bk .tl *{transform-origin:0 0}.bk .tl .wr{position:absolute;left:0;top:0;overflow:hidden;will-change:transform}.bk .tl .bfc,.bk .tl .sd{will-change:transform}.bk .tl .sd{position:absolute;left:0;top:0;width:100px;will-change:transform,opacity}.bk .tl .cl{position:absolute;top:0;left:-100%;width:200%;height:100%;overflow:hidden}
.bk .tl .s1{background:linear-gradient(90deg,rgba(30,18,4,.42),rgba(30,18,4,.13) 45%,transparent)}.bk .tl .s2{background:linear-gradient(270deg,rgba(30,18,4,.34),rgba(30,18,4,.1) 45%,transparent)}.bk .tl .s3{background:linear-gradient(270deg,rgba(40,26,6,.4),rgba(40,26,6,.16) 10%,rgba(255,255,255,.5) 26%,rgba(255,255,255,0) 44%,rgba(40,26,6,.12) 75%,rgba(40,26,6,.03))}
.bk .tl .cv{position:absolute;inset:0;transform-style:preserve-3d;will-change:transform}.bk .tl .cv .bfc{backface-visibility:hidden;-webkit-backface-visibility:hidden}.bk .tl .cv .bck{transform:rotateY(180deg);transform-origin:50% 50%}.bk .tl .s4{position:absolute;inset:0;background:linear-gradient(90deg,rgba(30,18,4,.55),rgba(30,18,4,.15));will-change:opacity}
.bk .snd{position:absolute;left:10px;top:calc(env(safe-area-inset-top,0px) + 6px);min-height:48px;border:0;background:none;color:#fff;opacity:.75;font:500 14px 'Space Grotesk',sans-serif;cursor:pointer;z-index:9}
.bk .bpg.bck{box-shadow:inset -22px 0 26px -20px rgba(60,40,10,.45);align-items:center;justify-content:center;color:rgba(60,40,10,.13);font-size:8em;font-style:italic}
.bk .bcv{background:#1B57B6;color:#fff;box-shadow:inset 14px 0 0 -4px rgba(0,0,0,.2),inset 16px 0 0 -5px rgba(255,255,255,.12);padding:calc(var(--w)*0.13) calc(var(--w)*0.09) calc(var(--w)*0.09) calc(var(--w)*0.14);display:flex;flex-direction:column;align-items:center;text-align:center}.bk .bcv.bck,.bk .bcv.bbl{box-shadow:none;background:#174C9F}.bk .bcv .fr{position:absolute;inset:4.5% 5% 4.5% 9.5%;border:1.5px solid #E8F53F;border-radius:4px;opacity:.75;pointer-events:none}
.bk .bcv h2{font:700 2.55em/1 'Space Grotesk',sans-serif;letter-spacing:-.04em;margin:0;color:#fff}.bk .bcv p{margin:0;font:italic 1.02em/1.4 Georgia,serif}.bk .bcv svg{width:44%;height:auto;margin:auto 0}
.bk .bhd{display:flex;justify-content:space-between;font-size:.72em;letter-spacing:.02em;font-style:italic;opacity:.7;padding-bottom:.7em;border-bottom:1px solid rgba(60,40,10,.3)}.bk .bno{font-size:1.02em;font-style:italic;margin:9% 0 0}.bk .bpg h2{font:700 1.95em/1.08 Georgia,serif;letter-spacing:-.01em;margin:.12em 0 0;color:inherit}.bk .bpg .law{font-size:1.36em;line-height:1.36;font-style:italic;margin:.85em 0 0}
.bk .bpl{margin-top:auto;padding:4.5% 5.5%;background:#E8F53F;color:#0E1B36;border-radius:4px;font:400 .94em/1.4 'Space Grotesk',sans-serif}.bk .bpl b{display:block;font-weight:700;margin-bottom:.15em}.bk .bfo{text-align:center;font-size:.76em;opacity:.7;padding-top:1.1em}
.bk .btc{list-style:none;margin:4% 0 0;padding:0;flex:1;display:flex;flex-direction:column}.bk .btc li{flex:1;display:flex}.bk .btc button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;gap:.5em;align-items:center;width:100%;font-size:1.04em}.bk .btc button::before{content:attr(data-r);width:2.3em;font-style:italic;opacity:.7}.bk .btc i{flex:1;border-bottom:1px dotted rgba(60,40,10,.5);height:0}.bk .btc button:focus-visible{outline:2px solid #1B57B6}
.bk .bct{display:flex;gap:10px;align-items:center;justify-content:center;width:min(94vw,420px)}.bk .bct button{min-height:48px;padding:0 20px;border-radius:4px;border:1.5px solid #fff;background:none;color:#fff;font:700 15px 'Space Grotesk',sans-serif;cursor:pointer;flex:1}.bk .bct button.bnx{background:#FF8426;border-color:#FF8426;color:#0E1B36}.bk .bct button:disabled{opacity:.35;cursor:default}.bk .bcx{position:absolute;right:6px;top:calc(env(safe-area-inset-top,0px) + 6px);width:48px;height:48px;border:0;background:none;color:#fff;font-size:24px;cursor:pointer;z-index:9}.bk button:focus-visible{outline:3px solid #E8F53F;outline-offset:2px}
@media(prefers-reduced-motion:reduce){dialog.bk[open]{animation:none}}`;
const logo=`<svg viewBox="0 0 140 132" aria-hidden="true"><rect x="51" y="3" width="38" height="38" rx="9" fill="#E8F53F"/><g fill="#fff"><rect x="29" y="47" width="38" height="38" rx="9"/><rect x="73" y="47" width="38" height="38" rx="9"/><rect x="7" y="91" width="38" height="38" rx="9"/><rect x="51" y="91" width="38" height="38" rx="9"/><rect x="95" y="91" width="38" height="38" rx="9"/></g></svg>`;
let D,B,at=0,N,css1;
const page=(h,b,f)=>`<div class="bfc bpg"><div class=bhd><span>The Official Rulebook</span><span>${h}</span></div>${b}<div class=bfo>${f}</div></div>`;
function build(own){const F=[`<div class="bfc bcv"><span class=fr></span><p>The Official</p><h2>Rulebook</h2>${logo}<p>of the<br><b style="font:700 1.35em 'Space Grotesk',sans-serif;letter-spacing:-.02em">Padel Pyramid</b></p><p style="margin-top:7%;font-size:.8em;opacity:.85">First edition · Wennington</p></div>`,
page('i',`<p class=bno>This book is the property of</p><h2>${E(own.name||'whoever picked it up')}</h2><p class=law>${E(own.line||'If found, please return to Box Tree Farm.')}</p><div class=bpl><b>How to read it</b>The old-fashioned bit is for fun. The yellow bit is the actual rule.</div>`,'i'),
page('Contents',`<h2 style="margin-top:7%">Contents</h2><ol class=btc>${L.map((l,i)=>`<li><button data-g="${i+3}" data-r="${R[i]}">${l[0]}<i></i><span>${i+1}</span></button></li>`).join('')}</ol>`,'ii'),
...L.map((l,i)=>page('Rule '+R[i],`<p class=bno>Rule ${R[i]}</p><h2>${l[0]}</h2><p class=law>${l[1]}</p><div class=bpl><b>In plain English</b>${l[2]}</div>`,i+1)),
page('The End',`<p class=bno>Here ends the rulebook</p><h2>That’s the lot.</h2><p class=law>Any rule not found in this book was made up by your opponent.</p><div class=bpl><b>Still stuck?</b>Ask at the club, or email info@padelpyramid.co.uk.</div>`,L.length+1),
`<div class="bfc bcv bbl"><span class=fr></span><div style="margin:auto">${logo.replace('<svg','<svg style="width:5em"')}</div><p style="font-size:.85em">No trees were climbed in the making of this book.</p></div>`];
N=F.length;B.innerHTML='<div class="ed r"></div><div class="ed l"></div><div class=st>'+F.join('')+F.slice(1).map((f,i)=>i==0?'<div class="bfc bck bcv"></div>':`<div class="bfc bck bpg">${i>2&&i<L.length+3?R[i-3]:'§'}</div>`).join('')+'</div>';const a=[...B.querySelector('.st').children];fr=a.slice(0,N);bk=a.slice(N);if(paper)B.querySelectorAll('.bpg').forEach(e=>e.style.backgroundImage=paper);B.querySelectorAll('[data-g]').forEach(b=>b.onclick=e=>{e.stopPropagation();to(+b.dataset.g)})}
// paper grain, drawn once as a small picture
let fr,bk,paper='';function grain(){try{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),d=x.createImageData(128,128);for(let i=0;i<d.data.length;i+=4){d.data[i]=95;d.data[i+1]=65;d.data[i+2]=20;d.data[i+3]=Math.random()*15}x.putImageData(d,0,0);paper=`url(${c.toDataURL()})`}catch(e){}}
let hint=0;const wide=()=>innerWidth>=900;
function size(){const w=Math.floor(Math.min(wide()?430:innerWidth*.88,430,(innerHeight-128)/1.42));B.style.setProperty('--w',w+'px');B.style.setProperty('--h',Math.floor(w*1.42)+'px');B.classList.toggle('wide',wide())}
const slide=p=>{B.style.transform=wide()?`translateX(${50*p}%)`:''};
const edges=()=>{const r=Math.max(0,N-1-at)*.55,l=at*.55;B.querySelector('.ed.r').style.width=r+'px';B.querySelector('.ed.l').style.width=(wide()?l:0)+'px'};
// which pages are lying flat: r on the right, l on the left
function lay(r,l){fr.forEach((e,i)=>{e.classList.toggle('on',i==r);e.toggleAttribute('inert',i!=at||r!=at)});bk.forEach((e,i)=>{e.classList.toggle('on',i==l);e.setAttribute('inert','')})}
function show(){lay(at,at-1);slide(at?1:0);edges();const fo=document.activeElement;if(D.open&&(!D.contains(fo)||fo.closest('[inert]')))D.focus({preventScroll:true});
D.querySelector('.bpv').disabled=!at;D.querySelector('.bnx').textContent=at==N-1?'Close the book':at?'Turn the page':'Open the book'}
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
// ---- one sheet being turned. Only a handful of layers move, and only by transform and opacity, so phones can keep up.
// p runs from 0 (flat on the right) to 1 (flat on the left). a and b are the pages open before and after.
let T=null,sound=1;try{sound=localStorage.ppsnd!=='0'?1:0}catch(e){}
const mk=(c,h)=>{const e=document.createElement('div');e.className=c;if(h)e.append(...h);return e},cp=e=>{const q=e.cloneNode(true);q.classList.remove('on');q.setAttribute('inert','');return q};
function lift(a,b,p,y0){land();const W=B.clientWidth,H=B.clientHeight,Z=Math.ceil(Math.hypot(W,H)*1.25),t={a,b,p,W,H,Z,y0:y0??H*.8,dy:0,v:0,to:null,raf:0},f=cp(fr[a]),k=cp(bk[b-1]);
if(a==0){t.cv=mk('cv',[f,k]);t.s4=mk('s4');t.c=mk('tl',[t.s4,t.cv])}
else{const sd=n=>{const e=mk('sd '+n);e.style.height=2*Z+'px';return e},wr=x=>{const e=mk('wr',[x]);e.style.width=Z+'px';e.style.height=2*Z+'px';return e};t.f=f;t.k=k;t.s1=sd('s1');t.s2=sd('s2');t.s3=sd('s3');k.append(t.s3);t.w1=wr(f);t.w2=wr(k);const c1=mk('cl',[t.s1]),c2=mk('cl',[t.s2]);t.c=mk('tl',[c1,t.w1,c2,t.w2])}
T=t;lay(b,a-1);bend(p);B.append(t.c)}
const mx=m=>`matrix(${m.a.toFixed(5)},${m.b.toFixed(5)},${m.c.toFixed(5)},${m.d.toFixed(5)},${m.e.toFixed(2)},${m.f.toFixed(2)})`;
function bend(p){const t=T,{W,H,Z}=t;t.p=p=Math.max(0,Math.min(1,p));const s=Math.sin(Math.PI*p);
if(t.cv){t.cv.style.transform=`translateY(${H/2}px) perspective(2200px) rotateY(${-180*p}deg) translateY(${-H/2}px)`;t.s4.style.opacity=(p<.5?.8:1.6*(1-p)).toFixed(3);return slide(p)}
const x=W*(1-2*p),f=(W-x)/2,m=(W+x)/2;                 // where the edge is, how much is folded over, where the fold is
let r=-t.dy/Math.max(24,W-x);const lim=Math.min(.42,m/H*.95,f/60);r=Math.max(-lim,Math.min(lim,r));
const A=new DOMMatrix().translate(m,t.y0).rotate(Math.atan(r)*180/Math.PI),n=[A.a,A.b],d=n[0]*m+n[1]*t.y0;
const S=new DOMMatrix([1-2*n[0]*n[0],-2*n[0]*n[1],-2*n[0]*n[1],1-2*n[1]*n[1],2*d*n[0],2*d*n[1]]),M=S.multiply(new DOMMatrix([-1,0,0,1,W,0]));
const w=A.translate(-Z,-Z),wi=w.inverse(),q=wi.multiply(M),fl=f+Math.abs(r)*H*.5+2;
t.w1.style.transform=t.w2.style.transform=mx(w);t.f.style.transform=mx(wi);t.k.style.transform=mx(q);
t.s3.style.transform=mx(q.inverse().translate(Z-fl,0).scale(fl/100,1));t.s3.style.opacity=Math.min(1,(1-p)*2.5,p*8).toFixed(3);
const o=new DOMMatrix().translate(W,0).multiply(w),g=Math.min(f*.7,W*.3)+1,h=Math.min(f*.3,34)+1;
t.s1.style.transform=mx(o.translate(Z,0).scale(g/100,1));t.s1.style.opacity=Math.min(1,s*1.6).toFixed(3);
t.s2.style.transform=mx(new DOMMatrix().translate(W,0).multiply(M).translate(-h,0).scale(h/100,H/2/Z));t.s2.style.opacity=Math.min(.9,s*1.4).toFixed(3)}
function land(k){if(!T)return;cancelAnimationFrame(T.raf);const t=T,d=k??(t.to??(t.p>.5?1:0));T=null;at=d?t.b:t.a;show();t.c.remove()}
// let go: it falls whichever way it was heading, like a spring
function fall(to,v){const t=T;t.to=to;t.v=v||0;let l=performance.now();cancelAnimationFrame(t.raf);if((to&&t.p<.93)||(!to&&t.p>.07))rustle(to);
const f=n=>{if(T!=t)return;let dt=Math.min(.032,(n-l)/1000);l=n;const k=t.cv?52:58,c=t.cv?13.5:14.5;for(let i=0;i<4;i++){t.v+=(k*(to-t.p)-c*t.v)*dt/4;t.p+=t.v*dt/4}if((Math.abs(to-t.p)<.004&&Math.abs(t.v)<.05)||t.p<0&&!to||t.p>1&&to){return land(to)}t.dy=t.auto?-t.W*.3*Math.sin(Math.PI*Math.max(0,Math.min(1,t.p))):t.dy*Math.exp(-dt*5);bend(t.p);t.raf=requestAnimationFrame(f)};t.raf=requestAnimationFrame(f)}
const turn=d=>{const a=T?(land(),0):0;if(d>0?at>=N-1:at<=0)return;go(at+d)};
const go=k=>{if(calm){at=k;return show()}const d=k-at;lift(Math.min(at,k),Math.max(at,k),d>0?0:1);T.auto=1;fall(d>0?1:0,d>0?1.2:-1.2)};
// a soft paper sound, made on the spot
let ac=null,buf;function rustle(){if(!sound)return;try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();if(ac.state=='suspended')ac.resume();if(!buf){const n=ac.sampleRate*.34|0,b=buf=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);let q=0;for(let i=0;i<n;i++){const t=i/n;if(Math.random()<.02)q=Math.random();d[i]=(Math.random()*2-1)*Math.pow(Math.sin(Math.PI*Math.pow(t,.6)),2)*(.35+.65*q)}}const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=buf;f.type='bandpass';f.Q.value=.6;f.frequency.setValueAtTime(1500,ac.currentTime);f.frequency.exponentialRampToValueAtTime(4200,ac.currentTime+.3);g.gain.value=.13;s.connect(f).connect(g).connect(ac.destination);s.start()}catch(e){}if(navigator.vibrate)try{navigator.vibrate(6)}catch(e){}}
function to(k){k=Math.max(0,Math.min(N-1,k));land();if(k!=at)go(k)}
function make(){grain();css1=document.createElement('style');css1.textContent=css;document.head.append(css1);D=document.createElement('dialog');D.className='bk';D.setAttribute('aria-label','The rulebook');D.innerHTML='<button class=snd></button><button class=bcx aria-label="Close">✕</button><div class=bw><div class=bo></div></div><div class=bct><button class=bpv>Back</button><button class=bnx></button></div>';document.body.append(D);B=D.querySelector('.bo');
D.querySelector('.bcx').onclick=()=>D.close();D.querySelector('.bpv').onclick=()=>{land();turn(-1)};D.querySelector('.bnx').onclick=()=>{land();at==N-1?D.close():turn(1)};D.addEventListener('close',()=>{clearTimeout(hint);land();document.body.style.overflow='';removeEventListener('resize',size)});
D.addEventListener('keydown',e=>{if(e.key=='ArrowRight')turn(1);else if(e.key=='ArrowLeft')turn(-1)});
const w=D.querySelector('.bw');let g=null;
const gain=(W,back)=>Math.max(1.15,Math.min(2.3,2*W/Math.max(60,back?innerWidth-24-g.x:g.x-24)));
const grab=(e,tip,back)=>{g.on=true;g.tip=tip;g.k=wide()?1.15:gain(B.clientWidth,back);w.setPointerCapture(e.pointerId);w.classList.add('gr')};
const draw=()=>{if(!g||!T||!g.on)return;const t=T,W=t.W;t.dy=g.d0+(g.ly-g.y)*1.1-W*.1;bend((1-(g.tip+(g.lx-g.x)*g.k)/W)/2)};
w.addEventListener('pointerdown',e=>{if(e.button||g)return;if(T&&T.to!=null&&Math.abs(T.to-T.p)<.2)land();g={x:e.clientX,y:e.clientY,lx:e.clientX,ly:e.clientY,d0:0,id:e.pointerId,l:[[e.timeStamp,e.clientX]],on:false};if(T){cancelAnimationFrame(T.raf);T.auto=0;g.d0=T.dy+T.W*.1;grab(e,T.W*(1-2*T.p),T.to==0)}});
w.addEventListener('pointermove',e=>{if(!g||e.pointerId!=g.id)return;const dx=e.clientX-g.x;g.l.push([e.timeStamp,e.clientX]);if(g.l.length>6)g.l.shift();g.lx=e.clientX;g.ly=e.clientY;
if(!g.on){if(calm||Math.abs(dx)<5)return;const f=dx<0;if(f?at>=N-1:at<=0)return;g.x=e.clientX;g.y=e.clientY;lift(f?at:at-1,f?at+1:at,f?0:1,Math.max(0,Math.min(B.clientHeight,e.clientY-B.getBoundingClientRect().top)));grab(e,f?T.W:-T.W,!f)}
if(!g.r)g.r=requestAnimationFrame(()=>{if(g){g.r=0;draw()}})});
const up=e=>{if(!g||e.pointerId!=g.id)return;const q=g,W=B.clientWidth;if(q.r){cancelAnimationFrame(q.r);draw()}g=null;w.classList.remove('gr');if(q.on){if(!T)return;const a=q.l[0],z=q.l[q.l.length-1],v=e.timeStamp-z[0]>90?0:(z[1]-a[1])/Math.max(1,z[0]-a[0]);const to=v<-.3?1:v>.3?0:T.p>.5?1:0;return fall(to,Math.max(-5,Math.min(5,-v*1000*q.k/(W*2))))}
if(e.type=='pointercancel')return;const dx=e.clientX-q.x;if(calm&&Math.abs(dx)>30)return turn(dx<0?1:-1);if(Math.abs(dx)<8&&Math.abs(e.clientY-q.y)<8&&!e.target.closest('[data-g]')){const r=B.getBoundingClientRect(),mid=wide()&&at?r.left:r.left+r.width*.3;turn(e.clientX<mid?-1:1)}};
w.addEventListener('pointerup',up);w.addEventListener('pointercancel',up);
const sb=D.querySelector('.snd'),sl=()=>{sb.textContent=sound?'Sound on':'Sound off';sb.setAttribute('aria-pressed',!!sound)};sl();sb.onclick=()=>{sound=sound?0:1;try{localStorage.ppsnd=sound}catch(e){}sl();if(sound)rustle()}}
return{open(own){if(!D)make();build(own||{});at=0;size();addEventListener('resize',size);D.showModal();document.body.style.overflow='hidden';show();D.tabIndex=-1;D.style.outline='none';D.focus({preventScroll:true});
// the cover lifts a little to show it can be dragged
if(!calm)hint=setTimeout(()=>{if(at||T)return;lift(0,1,0);const t=T,z=performance.now(),f=n=>{if(T!=t||t.to!=null)return;const q=(n-z)/1100;if(q>=1)return land(0);bend(.13*Math.sin(Math.PI*q));t.raf=requestAnimationFrame(f)};t.raf=requestAnimationFrame(f)},700)}}})();
