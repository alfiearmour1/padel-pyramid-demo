// On a computer: drag sideways to move anything that swipes on a phone. Touch is left alone.
(()=>{let g=null;
const box=e=>{for(;e&&e!=document.body;e=e.parentElement){if(e.id=='mvp'||e.closest&&e.closest('.bk'))return null;const o=getComputedStyle(e).overflowX;if((o=='auto'||o=='scroll')&&e.scrollWidth>e.clientWidth+4)return e}return null};
addEventListener('pointerdown',e=>{if(e.pointerType!='mouse'||e.button||e.target.closest('input,select,textarea'))return;const b=box(e.target);if(b)g={b,x:e.clientX,s:b.scrollLeft,on:0,l:[[e.timeStamp,e.clientX]]}});
addEventListener('pointermove',e=>{if(!g||e.pointerType!='mouse')return;const d=e.clientX-g.x;if(!g.on){if(Math.abs(d)<6)return;g.on=1;g.snap=g.b.style.scrollSnapType;g.b.style.scrollSnapType='none';g.b.style.scrollBehavior='auto';document.documentElement.classList.add('drg')}g.b.scrollLeft=g.s-d;g.l.push([e.timeStamp,e.clientX]);if(g.l.length>5)g.l.shift()});
const up=()=>{if(!g)return;const q=g;g=null;if(!q.on)return;document.documentElement.classList.remove('drg');
// settle on the nearest card, or the next one if it was flicked
const b=q.b,a=q.l[0],z=q.l[q.l.length-1],v=(z[1]-a[1])/Math.max(1,z[0]-a[0]),pad=parseFloat(getComputedStyle(b).scrollPaddingLeft)||0,bl=b.getBoundingClientRect().left,K=[...b.children].map(c=>c.getBoundingClientRect().left-bl+b.scrollLeft-(pad||b.children[0].getBoundingClientRect().left-bl+b.scrollLeft)),t=b.scrollLeft-v*140;
if(getComputedStyle(b).display!='none'&&K.length>1&&q.snap!==undefined){const m=b.scrollWidth-b.clientWidth,to=Math.min(m,K.reduce((p,c)=>Math.abs(c-t)<Math.abs(p-t)?c:p));b.style.scrollBehavior='';b.scrollTo({left:to,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'});setTimeout(()=>{b.style.scrollSnapType=q.snap},450)}
// the click that ends a drag should not open anything
const no=e=>{e.stopPropagation();e.preventDefault()};addEventListener('click',no,{capture:true,once:true});setTimeout(()=>removeEventListener('click',no,true),60)};
addEventListener('pointerup',up);addEventListener('pointercancel',up);addEventListener('dragstart',e=>{if(g)e.preventDefault()})})();
