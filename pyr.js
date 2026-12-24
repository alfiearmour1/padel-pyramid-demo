window.pyr=(ps,sel,esc)=>{esc=esc||(s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])));const t={};ps.forEach(x=>(t[x.tier]=t[x.tier]||[]).push(x));return Object.keys(t).sort((a,b)=>a-b).map(k=>'<div class="tn">Tier '+k+'</div><div class="tier">'+t[k].sort((a,b)=>a.slot-b.slot).map(x=>'<div class="pr'+(k==1?' t1':'')+(sel==x.id?' sel':'')+'" data-id="'+x.id+'">'+esc(x.name)+'</div>').join('')+'</div>').join('')};

window.pyrTiles=(ps)=>{const E=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));const ini=n=>n.split('&').map(s=>s.trim()[0]||'').join('&');const t={};ps.forEach(x=>(t[x.tier]=t[x.tier]||[]).push(x));
return Object.keys(t).sort((a,b)=>a-b).map(k=>{const row=t[k].sort((a,b)=>a.slot-b.slot),n=row.length,w=Math.max(34,Math.min(96,Math.floor((296-6*(n-1))/n)));return '<div class="pl"><span class="pn">'+k+'</span><div class="pw">'+row.map(x=>'<div class="pt'+(k==1?' top':'')+'" style="width:'+w+'px" title="'+E(x.name)+'">'+E(w>=70?x.name:ini(x.name))+'</div>').join('')+'</div></div>'}).join('')};

// Where the Pyramid is up to before launch, and what waiting pairs are waiting for after it. h = pp_hub()
window.ppLobby={
days(h){return h.opens_by?new Date(h.opens_by).toLocaleDateString('en-GB',{day:'numeric',month:'short'}):''},
left(h){return Math.max(0,h.target-h.waiting)},
line(h){if(h.launched===undefined)return'';const w=h.waiting,l=this.left(h),p=n=>n+(n==1?' pair':' pairs');
if(!h.launched)return l?w+' of '+h.target+' pairs in. '+l+' more '+(l==1?'pair':'pairs')+' needed to launch.':'All '+w+' pairs are in. Launch is coming.';
return w?p(w)+' waiting for tier '+h.next_tier+'. It opens when '+h.next_tier+' pairs are waiting, or on '+this.days(h)+'.':''},
// empty spots fill up from the bottom row; nobody has a place until the draw
tiles(h){let t=0,n=0;const goal=Math.max(h.target,h.waiting);while(n<goal)n+=++t;const rows=[];let k=h.waiting;for(let r=t;r>0;r--){const size=r==t?r-(n-goal):r,f=Math.min(size,k);k-=f;rows.unshift([r,size,f])}
return '<div class="pyr" role="img" aria-label="'+h.waiting+' of '+goal+' places filled">'+rows.map(([r,s,f])=>{const w=Math.max(16,Math.min(44,Math.floor((290-6*(s-1))/s)));return '<div class="pw" style="margin:0 0 6px">'+Array.from({length:s},(_,i)=>'<i class="sp'+(i<f?' in':'')+'" style="width:'+w+'px"></i>').join('')+'</div>'}).join('')+'</div>'},
draw:'Pairs who play a lot are drawn into the top half, newer pairs into the bottom half. Where you go from there is up to you.'};
