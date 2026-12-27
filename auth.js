window.PPAuth={
// a mobile number however it is typed: 07700 900123, +44 (0)7700..., 0044 7700..., or with the first 0 missed off
nm:m=>{const d=String(m).replace(/\D/g,'').replace(/^00/,'');return/^440+[1-9]/.test(d)?'44'+d.slice(2).replace(/^0+/,''):d.startsWith('0')?'44'+d.slice(1):/^7\d{9}$/.test(d)?'44'+d:d},
E:s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),
save(r){localStorage.ppme=JSON.stringify({a:r.access_token,r:r.refresh_token,t:Date.now()+(r.expires_in-60)*1000});PP.token=r.access_token},
async refresh(){const s=JSON.parse(localStorage.ppme||'null');if(!s)return false;if(s.t>Date.now()){PP.token=s.a;return true}
try{const r=await PP.api('/auth/v1/token?grant_type=refresh_token',{method:'POST',body:{refresh_token:s.r}});PPAuth.save(r);return true}catch(e){if(e.status>=400&&e.status<500){localStorage.removeItem('ppme');return false}throw e}},
// the row that belongs to the logged-in number (a pair can also see each other's row)
mine(rows){let ph='';try{ph=JSON.parse(atob(PP.token.split('.')[1].replace(/-/g,'+').replace(/_/g,'/'))).phone||''}catch(e){}ph=ph.replace(/\D/g,'');return rows.find(r=>r.mobile==ph)||null},
// only a rejected log-in logs you out; anything else offers a retry
fail(A,x,again,relog){if(x.status==401){PPAuth.logout();return relog()}A.innerHTML='<h1>That didn\'t load</h1><p class="mu">Check your connection and try again.</p><div class="err">'+PPAuth.E(x.name=='TimeoutError'?'The club system took too long to answer.':x.message)+'</div><button class="bt o" id="pa-re">Try again</button><a class="bt" href="../">Back to Home</a>';document.getElementById('pa-re').onclick=()=>{A.innerHTML='Loading…';again()}},
logout(){localStorage.removeItem('ppme');PP.token=null},
// plain-English reasons a code could not be sent
why(x){const m=String(x.message);return x.status==429||/rate limit|seconds|too many|max send/i.test(m)?'You\'ve asked for a few codes already. Wait a minute, then try again.':/unverified|trial/i.test(m)?'We can\'t text that number yet, because the Pyramid is still being tested.':/invalid|60200|21211/i.test(m)?'That doesn\'t look like a working mobile number. Check it and try again.':'We couldn\'t send your code. Please try again in a minute.'},
login(A,note,step,ph,done,title){const E=PPAuth.E;
A.innerHTML='<h1>'+E(title||'Padel Pyramid')+'</h1><p class="mu">Log in with your mobile number. We\'ll text you a 6-digit code.</p>'+(note?'<div class="err">'+E(note)+'</div>':'')+(step==2?
'<label>Code sent to +'+E(ph)+'</label><input type="tel" id="pa-cd" inputmode="numeric" autocomplete="one-time-code"><br><button class="bt o" id="pa-vf">Log in</button><button class="bt" id="pa-bk">Use a different number</button>':
'<label>Mobile number</label><input type="tel" id="pa-mob" autocomplete="tel" placeholder="07..." value="'+(ph?E(String(ph).replace(/^44/,'0')):'')+'"><br><button class="bt o" id="pa-go">Text me a code</button>');
if(step==2){document.getElementById('pa-vf').onclick=async()=>{try{const r=await PP.api('/auth/v1/verify',{method:'POST',body:{type:'sms',phone:'+'+ph,token:document.getElementById('pa-cd').value.replace(/\D/g,'')}});PPAuth.save(r);done()}catch(x){PPAuth.login(A,/expired|invalid/i.test(x.message)?'That code is wrong or has expired. Check it, or go back and ask for a new one.':'We couldn\'t check that code. Please try again.',2,ph,done,title)}};document.getElementById('pa-bk').onclick=()=>PPAuth.login(A,'',1,null,done,title)}
else document.getElementById('pa-go').onclick=async()=>{const p=PPAuth.nm(document.getElementById('pa-mob').value);if(p.length<11)return PPAuth.login(A,'Please enter your full mobile number.',1,null,done,title);try{await PP.api('/auth/v1/otp',{method:'POST',body:{phone:'+'+p}});PPAuth.login(A,'',2,p,done,title)}catch(x){console.warn('code not sent:',x.message);PPAuth.login(A,PPAuth.why(x),1,p,done,title)}}}
};
