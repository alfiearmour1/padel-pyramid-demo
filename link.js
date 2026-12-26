// Booking the court: the pair who said yes to the time books it on Playtomic, then drops the link in here so the other three can join and pay their own share.
// Links are kept in a private table: only the four players in the match are ever sent one.
(()=>{
const css=document.createElement('style');css.textContent=`.blk{list-style:none;margin:16px 0 0;padding:0;display:grid;gap:14px}.blk li{display:flex;gap:12px;align-items:center;font-size:16.5px;line-height:1.35}.blk i{flex:none;width:34px;height:34px;border-radius:9px;background:#1B57B6;color:#fff;font-style:normal;font-weight:700;display:grid;place-items:center}.blk svg{vertical-align:-5px;margin:0 2px}
.bli{width:100%;min-height:54px;border-radius:8px!important;margin:20px 0 10px!important}.bla{display:grid;gap:10px}.bla .bt{width:100%;min-height:54px;border-radius:8px;font-size:17px}`;document.head.append(css);
const share='<svg viewBox="0 0 24 24" width=22 height=22 fill=none stroke=currentColor stroke-width=2 stroke-linecap=round stroke-linejoin=round aria-label="share"><path d="M8 10H6v11h12V10h-2M12 15V3M8 7l4-4 4 4"/></svg>';
const OK=/^https:\/\/([a-z0-9-]+\.)*(playtomic\.(com|io)|playtomic\.onelink\.me)\/[^\s"'<>\\]+$/i,find=t=>(String(t||'').match(/https:\/\/[^\s"'<>\\]+/gi)||[]).map(x=>x.replace(/[.,)]+$/,'')).find(x=>OK.test(x))||'';
const B=c=>(S.cb||{})[c.id]||{},names=id=>esc(nm(P(id)));
// what the match card says and which buttons it has, once a time is agreed
window.PPLink={s:(c,m,o)=>{const b=B(c),w=`${fmt(c.when)} v ${esc(nm(o))}`;
if(b.at)return b.url?`Court’s booked for ${w}.${b.me?' We’ve sent the link round.':' Join it on Playtomic to pay your share.'}`:`Court’s booked for ${w}. ${b.by?esc(b.by)+' booked it, so sort':'Sort'} the money out between you.`;
if(b.who==m.id)return`Great, you’re on: ${w}. Could one of you grab the court? Pay just your part, then add the link here and we’ll send it round.`;
return b.who?`Agreed: ${w}. ${names(b.who)} are grabbing the court. We’ll let you know when it’s booked.`:`Agreed: ${w}. Evenings fill up about a week ahead, so it’s worth booking the court soon.`},
b:(c,m)=>{const b=B(c),open=(u,t,g)=>`<a class="bt${g?' '+g:''}" href="${esc(u)}" target=_blank rel=noopener>${t}</a>`;
if(b.at)return(b.url?open(b.url,b.me?'Open the booking':'Join and pay your share'):'')+(b.me?bt('bkl',c.id,b.url?'Change the link':'Add a link','sm g'):'');
return b.who&&b.who!=m.id?bt('bkl',c.id,'We’ve booked it','sm g'):open(PT,'Open Playtomic')+bt('bkl',c.id,'Add the booking','y')}};
const save=(i,el,u)=>doit(()=>rpc('pp_booked',{cid:i,p_url:u||null}),u?'Sent to the other three':'Thanks, we’ve let them know',el,()=>{ui.sh=null});
// an offered time somebody else has booked since: say so instead of selecting it
document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('.tpo .gone')){e.stopPropagation();e.preventDefault();toast('Somebody’s booked that one. Pick another, or suggest other times')}},true);
Object.assign(REAL,{bkl:i=>{ui.sh={t:'bkl',i};render()},
blp:async(i,el)=>{let u='';try{u=find(await navigator.clipboard.readText())}catch(e){}const x=$('#blu');if(u){x.value=u;return save(i,el,u)}if(x)x.focus();toast('No Playtomic link copied yet. You can paste it in the box')},
bls:(i,el)=>{const u=find(($('#blu')||{}).value);if(!u)return toast('That doesn’t look like a Playtomic link');save(i,el,u)},bln:(i,el)=>save(i,el,'')});
document.addEventListener('input',e=>{if(e.target.id=='blu'){const b=document.querySelector('[data-a=blp],[data-a=bls]');if(b&&e.target.value.trim()){b.dataset.a='bls';b.textContent='Send it round'}}});
const _s=sheet;sheet=function(){const s=ui.sh;if(!s||s.t!='bkl')return _s();const c=S.ch.find(x=>x.id==s.i);if(!c)return'';
return`<h2>Send the booking round</h2><p class=mu style="margin:4px 0 0">So everyone can join it and pay their own share.</p><ol class=blk><li><i>1</i><span>Open your booking in Playtomic</span></li><li><i>2</i><span>Tap share ${share} at the top, then <b>Copy link</b></span></li><li><i>3</i><span>Come back here and paste it</span></li></ol>
<input id=blu class=bli type=url inputmode=url autocomplete=off autocapitalize=off spellcheck=false placeholder="Playtomic link" aria-label="Playtomic link"><div class=bla>${bt('blp',s.i,'Paste the link')}${B(c).at?'':bt('bln',s.i,'It’s booked, no link needed','g')}</div><p class=mu style="font-size:13.5px;margin:12px 0 0">Only the four of you can see it. Playtomic charges whoever booked for any share that isn’t paid, so give your lot a nudge.</p>`};
})();
