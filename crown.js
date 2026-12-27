// When the champions leave, nobody holds the crown. The two pairs in tier 2 play each other for it, and these screens say so.
window.PPVac=()=>{const L=live();return!!(S.hub.launched&&L.length&&!L.some(p=>p.rank==1))};
window.PPFor=()=>PPVac()?live().filter(p=>tier(p.rank)==2):[];
(()=>{
const css=document.createElement('style');css.textContent='.cwn{background:#E8F53F;color:#0E1B36;border-radius:12px;padding:20px 18px;margin:18px 0 0}.cwn h3{margin:0 0 6px;font-size:27px;letter-spacing:-.04em;line-height:1.05;color:inherit}.cwn p{margin:0;font-size:16px;line-height:1.35}.cwn .bt{margin:14px 0 0;background:#0E1B36;border-color:#0E1B36;color:#fff}';document.head.append(css);
const both=(m,o)=>PPVac()&&m.st=='active'&&o.st=='active'&&m.id!=o.id&&tier(m.rank)==2&&tier(o.rank)==2;
const _why=why;why=(m,o)=>both(m,o)?act(m)?'You already have an active challenge':act(o)?'In another challenge':o.away?'Away until '+dt(o.away):m.away?'You are paused. Come back in Settings first':'':_why(m,o);
const _cc=cc;cc=c=>{let h=_cc(c);if(!c.cr)return h;const a=esc(nm(P(c.a)));return h.replace(/\(Tier \d+\) have challenged you for your place in Tier \d+\./,'want to play you for the crown.').replace(`${a} want to play`,`${a} want to play`)};
const _home=home;home=()=>{let h=_home();const m=me();if(!PPVac()||S.solo||m.st!='active'||mine().some(c=>ACT.includes(c.st)))return h;const f=PPFor(),o=f.find(p=>p.id!=m.id),i=h.indexOf('<h3>Challenge a pair</h3>'),j=h.indexOf('<div class=card><b>Nothing to challenge right now.');
let k;if(tier(m.rank)==2&&o){const w=why(m,o);k=`<div class=cwn><h3>The crown’s up for grabs.</h3><p>The champions have left. You and ${esc(nm(o))} play each other for it.</p>${w?`<p style="margin-top:10px">${esc(w)}.</p>`:bt('ch',o.id,'Play for the crown')}</div>`;
if(j>=0)return h.slice(0,j)+k+h.slice(h.indexOf('</div>',j)+6);if(i>=0){let e=h.indexOf('</div></div>',i);e=e<0?i:e+12;return h.slice(0,i)+k+h.slice(e).replace(/^<p class=mu[^>]*>[^<]*for more pairs<\/p>/,'')}return h}
if(f.length==2&&i>=0)return h.slice(0,i)+`<div class=cwn><h3>The crown’s up for grabs.</h3><p>${f.map(p=>esc(nm(p))).join(' and ')} are playing for it.</p></div>`+h.slice(i);return h};
const _sheet=sheet;sheet=()=>{const h=_sheet(),s=ui.sh;return s&&s.t=='prop'&&!s.c&&both(me(),P(s.i))?h.replace(/<h2>Challenge /,'<h2>For the crown: '):h};
})();
