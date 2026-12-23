// What we say as the pyramid fills up. Used by the front page and the club TV. Add or change lines here.
// Each line is [short headline, sentence under it]. {n} pairs in, {l} to go, {p} per cent full. A different one each visit.
window.PPFill=(n,t,k=0)=>{const l=t-n,p=Math.floor(n/t*100),W=['none','one','two','three','four','five','six','seven','eight','nine','ten'],w=W[l]||l,Wc=w[0]?w[0].toUpperCase()+w.slice(1):w,
L=n<1?[['Be the first pair in.','Somebody has to go first. Everyone will know it was you.'],['It starts with you.','{t} pairs and the Pyramid begins. Nobody’s in yet.']]
:l<0?[['It’s happening.','{n} pairs in, and there’s room for more.']]
:l==0?[['That’s everyone.','All {t} pairs are in. Launch is coming, and there’s still time to join.'],['Full house.','{t} pairs in. Places get drawn at launch. There’s still time to join.']]
:l==1?[['One pair to go.','{n} in, one missing. Yours starts the whole thing.'],['It’s waiting for you.','{n} pairs are ready. It needs one more.'],['So close.','One more pair and it begins. {n} people are looking at you. Well, {m}.']]
:l<=3?[[Wc+' pairs to go.','You can almost hear the serve.'],['Any day now.','{n} pairs in. Just {w} more and it begins.'],['Down to the last {w}.','{n} of {t} pairs are in. Don’t be the one who hears about it after.']]
:l<=5?[[Wc+' pairs to go.','{n} are in. It could be done by the weekend.'],['Nearly there.','{p}% full. {W} more pairs and it begins.']]
:p>=70?[['Not long now.','{p}% full. {l} more pairs and it begins.'],['Getting close.','{n} pairs in, {l} to go. Now’s the time to ask your mate.']]
:p>=55?[['Past halfway.','{n} pairs in, {l} to go. It’s all downhill from here. Then uphill.'],['{p}% full.','More pairs are in than out. {l} to go.']]
:p>=45?[['Halfway up.','{n} pairs in, {l} to go.'],['Half full.','Or half empty, if you’re that sort. {l} pairs to go.']]
:p>=25?[['Filling up.','{n} pairs in, {l} to go.'],['{n} pairs in.','They’ve picked their partners. Have you?']]
:n==1?[['One pair’s in.','They’d quite like somebody to play.']]
:[['It’s started.','{n} pairs in already. {l} to go.'],['{n} brave pairs.','They’re in. {l} more and it begins.']];
return L[k%L.length].map(s=>s.replace(/\{(\w)\}/g,(_,c)=>({n,l,p,t,w,W:Wc,m:n*2})[c]))};
