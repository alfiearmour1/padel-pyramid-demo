"""Builds core.js (the real app's screens) from the demo, tools/source.html.
The demo stays the design source: change it there, run this, and the real app follows.
Every replacement must match exactly, so a demo change that breaks one stops the build."""
import re,sys,os
R=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
a=open(R+'/tools/source.html').read()
s=a[a.index("const H=36e5,D=864e5"):a.index("</script><script>if('serviceWorker'")]
def r(o,n,c=1):
    global s
    if s.count(o)!=c: sys.exit('No match (%d): %s'%(s.count(o),o[:90]))
    s=s.replace(o,n)
def cut(b,e,n=''):
    global s
    i=s.index(b);j=s.index(e,i);s=s[:i]+n+s[j:]
# ---- data comes from real.js, not made-up pairs ----
cut("const NM=","const at=")
cut("function bkgen(t)","const free=")
cut("const BD=t=>","const $=s=>document","let S={p:[],ch:[],off:0,me:'',pl:'a',bk:[],cfg:{logo:'../app/jpp-logo-c3.png',auto:24,resp:72,play:21,cool:7,refLimit:3,forfeit:1,inactive:45,dur:90},f:[],n:[],aud:[],bd:[],bx:[],rq:[],og:[],ev:[],lq:[],solo:null,hub:{}};\nconst PT='https://playtomic.com/tenant/24c1162b-732f-423b-a6bb-070763964436?utm_campaign=share&utm_source=app_ios',NOP={id:'',a:'',b:'',rank:0,w:0,l:0,s:0,best:99,j:0,h:[],ph:[],st:'none',away:0,ref:0,pf:{a:{},b:{}},tv:{},lg:[],img:'',mob:{}};\nlet ui={v:'home',sh:null,mode:'map',q:'',at:'ov'};\n")
r("me=()=>P(S.me)","me=()=>P(S.me)||NOP")
cut("const save=()=>{","function toast(m)","const save=()=>{},feed=()=>{},aud=()=>{};\n")
cut("function notify(","function pick(f)","const notify=()=>{},tell=()=>{};\n")
cut("function apply(c,win,sc)","function pl(p,x=''","const sweep=()=>{};\n")
r("el.dataset.x=1;sweep();render()","el.dataset.x=1;pull(1)")
r("if(m.st!='active')return'Your pair is not active'","if(m.st!='active')return S.solo?'Find a partner first':m.st=='pending'?'You can challenge once you are on the pyramid':'Join to challenge pairs'")
r("e.style.display='none',2400)","e.style.display='none',Math.max(2600,m.length*75))")
# ---- waiting list ----
cut("const WQ=()=>","const DL=14","const WQ=()=>{const m=me(),n=S.hub.waiting||0,j=S.hub.opens_by?+new Date(S.hub.opens_by)-14*D:now();return Array.from({length:n},(_,i)=>({id:i==n-1&&m.st=='pending'?m.id:'w'+i,j}))};\nconst rowInfo=()=>({t:S.hub.next_tier||1,need:S.hub.next_tier||1,isNew:true});\n")
cut("function openRows(","const MO=()=>","")
cut("function makePair(","function fit(s,b)")
cut("function waitView(m)","const rec=(p,d)=>","")
cut("function soloForm()","const rec=(p,d)=>","") if "function soloForm()" in s else None
# ---- partner board ----
r("B=id=>S.bd.find(x=>x.id==id)","B=id=>S.bd.concat(S.bx).find(x=>x.id==id)")
r("L=S.bd.filter(","L=S.bd.filter(")
r("<h2>Find your partner.</h2><p>${S.bd.length} players are looking for a partner.</p>","<h2>Find your partner.</h2><p>${s.on?(S.bd.length?`You and ${S.bd.length} other${S.bd.length==1?' player is':' players are'} looking.`:'You are the first one on the board.'):S.bd.length+(S.bd.length==1?' player is':' players are')+' looking for a partner.'}</p>")
r("They have 72 hours to reply.","They will see it when they log in.")
r("${bt('rsim',r.id,'Demo: they accept','sm g')}","")
r("${esc(FN(B(r.b).n))}</b><p>Request sent.","${esc(B(r.b).raw||FN(B(r.b).n))}</b><p>Request sent.")
r("<span class=tg2>${b.ag}${b.g=='F'||b.g=='M'?'/'+b.g:''}</span>","${b.ag||b.g?`<span class=tg2>${b.ag||''}${b.g=='F'||b.g=='M'?(b.ag?'/':'')+b.g:''}</span>`:''}")
r("'<p class=mu>Nobody matches those filters yet.</p>'","`<p class=mu>${S.bd.length?'Nobody matches those filters yet.':'Nobody else is looking yet. Turn on notifications and we’ll tell you when somebody joins who could suit you, or invite a friend.'}</p>`")
# ---- crown wording: top by luck of the draw until a match is won there ----
r("c.push(['Reigning champions.'","c.push(!S.hub.champ?['Holding the crown, '+f+'.','Win one match and you are the first ever champions.']:['Reigning champions.'")
r("${m.rank==1?'<span class=tc style=\"background:#fff\">Champions</span>':''}","${m.rank==1?`<span class=tc style=\"background:#fff\">${S.hub.champ?'Champions':'Crown'}</span>`:''}")
r("${p.rank==1?' · Champions':''}","${p.rank==1?(S.hub.champ?' · Champions':' · Holding the crown'):''}")
r("${p.rank==1?' · Reigning champions':''}","${p.rank==1?(S.hub.champ?' · Reigning champions':' · Holding the crown'):''}")
r(">Reigning champions</span>",">${S.hub.champ?'Reigning champions':'Holding the crown'}</span>")
r("<small>Reigning champions</small>","<small>${S.hub.champ?'Reigning champions':'Holding the crown'}</small>")
r("<span style=\"--k:var(--y)\">Champions</span>","<span style=\"--k:var(--y)\">${S.hub.champ?'Champions':'Crown'}</span>",2)
r("<b>You are at the top.</b><p>Other pairs will come for your position.</p>","<b>You are at the top.</b><p>${S.hub.champ?'Other pairs will come for your position.':'You got here by luck of the draw. Win your first match and you are the first ever champions.'}</p>")
# ---- home, pyramid, club, my pair ----
r("if(m.st!='active')return holding(m)","if(S.solo)return fnd();if(m.st!='active')return holding(m)")
r("function pyr(){const m=me(),L=live()","function pyr(){if(S.hub.launched===false||!live().length)return lobbyV();const m=me(),L=live()")
r("${ui.big&&ui.mode=='map'?'120 pairs (preview)':L.length+' pairs'} · ${ui.big&&ui.mode=='map'?15:T} tiers","${L.length} pairs · ${T} tiers")
r("<div class=acts style=\"margin:8px 0 0\">${bt('mbig','',ui.big?'Back to the real club':'Preview a club of 120 pairs','sm g')}</div>","")
r("mt=tier(m.rank||1);document","mt=m.rank?tier(m.rank):0;document")
r("'jpp-map'","'pp-map'",2);r("'jpp-shr'","'pp-shr'",2)
r("new URL('../',location.href).href","new URL('./',location.href).href.split('#')[0]",2)
r("${S.p.filter(x=>x.st=='active').length} pairs and counting.","${clubN()}")
r("<b>${L.length}</b><span>pairs on the pyramid</span>","<b>${S.hub.launched===false?S.hub.waiting:L.length}</b><span>${S.hub.launched===false?'in for launch':'pairs on the pyramid'}</span>")
r("function ptnV(){const bd=(S.bd||[]).length,","function ptnV(){const bd=S.hub.looking||0,")
r("<div class=acts>${bt('nav','find','Open the partner board','sm')}</div></div>\n<div class=card><b>${r.isNew?'Tier '+r.t+' is filling':'Tier '+r.t+' has spaces'}</b><p>${q.length} of ${r.need} pairs waiting. It opens when full, or ${DL} days after the first pair started waiting.</p></div>","${S.solo?`<div class=acts>${bt('nav','find','Open the partner board','sm')}</div>`:'<p>You already have a partner, so you do not need it.</p>'}</div>\n<div class=card>${S.hub.launched===false?`<b>Filling up for launch</b><p>${ppLobby.line(S.hub)}</p>`:`<b>Tier ${r.t} is filling</b><p>${q.length} of ${r.need} pairs waiting. It opens when full, or ${DL} days after the first pair started waiting.</p>`}</div>")
r("`Free times come from the Playtomic bookings, last synced ${fmt(S.bkAsof)}.`","`Free times come from the Playtomic bookings, last updated ${fmt(S.bkAsof)}. Check Playtomic before you book.`")
r("'Free times shown here are sample data.'","'Free times could not be loaded, so check Playtomic.'")
r("function mv(){if(ui.set)return sv();const m=me()","function mv(){if(ui.set)return sv();if(S.solo)return soloMe();const m=me()")
r("In the live app you each sign in with your own mobile number and land on the same pair. Either of you can accept, play and send results, and the other gets a message each time. Tap Be ${esc(fn(m[o]))} at the top to see their side.","You each log in with your own mobile number and land on the same pair. Either of you can accept, play and send results.")
r("<h3>Your WhatsApp alerts</h3>","${detailsC()}${window.pnS?pnS():''}<h3>What we tell you about</h3>")
r("<p class=mu>${esc(fn(m[o]))} sets their own.</p><h3>Sharing your number</h3>","<p class=mu>${esc(fn(m[o]))} sets their own.</p><h3>Sharing your number</h3>")
r("${t('s','Let pairs in a challenge with me message my mobile on WhatsApp')}<p class=mu style=\"margin:0\">Only the pair you have an accepted match with sees the button, and never your number on screen. Turn it off any time. ${esc(fn(m[o]))} sets their own.</p>","<p style=\"margin:0\">Once a match is accepted, that pair can message you on WhatsApp to sort the details, and you can message them. No other pair can see your number.</p>")
r("<h3>Club TV</h3><div class=card><label class=ck><input type=checkbox data-tv=1 ${m.tv[k]?'checked':''}>Show our photo on the club TV if we are champions</label><p class=mu id=tvs style=\"margin:0\">${esc(tvs(m))}</p></div>","")
r("One square photo for your pair. Other players see it on your profile and challenges. Either of you can remove it.","One square photo for your pair. Other players see it, and it shows on the club TV when you are at the top. Only add one you are both happy with. Either of you can remove it.")
r("ch('fg','F','Women')}${ch('fg','M','Men')","ch('fg','F','Female')}${ch('fg','M','Male')")
r("<h3>Enquire to join</h3><div class=card>","<h3>Enquire to join</h3><div class=card><p style=\"margin:0 0 10px\">We only use this to message you about the leagues. <a href=\"../privacy/\" target=_blank style=\"color:inherit\">Privacy policy</a></p>")
r("${bt('wd',m.id,m.wd?'Withdrawal requested':'Request to withdraw','g')}${bt('nav','join','Register another pair','g')}","${bt('wd',m.id,m.wd?'Withdrawal requested':'Request to withdraw','g')}")
cut("function joinPair()","function sheet()","")
r("${p.id!=m.id?bt('as',p.id,'Play as this pair (demo)','g'):''}","")
cut("if(s.t=='sw')return","if(s.t=='res')")
r("function adm(){","const adm=()=>'';function _adm(){") ; cut("function _adm(){","function tv(){")
r("'Request to withdraw','g')}</div>`}","'Request to withdraw','g')}</div>${accC()}`}")
# ---- frame ----
r("home,pyr,ch:chv,feed:fv,me:mv,join,admin:adm,find:fnd}","home,pyr:()=>(S.meP?'':back('land'))+pyr(),ch:chv,feed:fv,me:mv,find:()=>S.solo?fnd():home(),land:landV,agr:agrV,join:joinV,login:loginV,det:detV,inv:invV,err:errV,load:()=>'<div class=ld>Loading…</div>'}")
i=s.index("$('#app').innerHTML=(ui.v=='admin'");j=s.index("+vs[ui.v]()+'';",i);s=s[:i]+"document.body.classList.toggle('nonav',!S.meP||['login','det','err','load','agr'].includes(ui.v));$('#app').innerHTML=vs[ui.v]();"+s[j+len("+vs[ui.v]()+'';"):]
r("document.addEventListener('click',e=>{if(e.target.id=='sh'){return closeSheet()}const el=e.target.closest('[data-a]');if(!el)return;const a=el.dataset.a,i=el.dataset.i,","document.addEventListener('click',e=>{if(e.target.id=='sh'){return closeSheet()}const el=e.target.closest('[data-a]');if(!el)return;if(!ui.sh&&el.closest('#sh'))return;if(REAL[el.dataset.a]){if(!el.disabled)REAL[el.dataset.a](el.dataset.i,el);return}const a=el.dataset.a,i=el.dataset.i,")
r("if(ui.v=='display'){$('#app').innerHTML=tv();$('#sh').className='';return}","if(ui.v=='display'){$('#app').innerHTML=tv();$('#sh').className='';return}if(!S.meP&&['home','ch','feed','me','find'].includes(ui.v))ui.v='land';")
# drop demo-only handlers: everything that changes data goes through REAL in real.js
cut("if(a=='jm'){","if(a=='fg')");cut("if(a=='tu'){","if(a=='cl')");cut("if(a=='ogp'){","if(a=='mz')");cut("if(a=='mbig')","if(a=='thm')");cut("if(a=='rlg')","if(a=='set')")
cut("else if(a=='as'){","else if(a=='ch'||a=='psend')")
r("else if(a=='ch'||a=='psend'){","else if(a=='ch'){");cut("if(a=='ch'){ui.sh={t:'prop'","else if(a=='val')","ui.sh={t:'prop',i,d:0,pk:[]}}\n")
cut("else if(a=='slot'){","else if(a=='sel')")
cut("else if(a=='bp'){","render()});\nfunction place(p)");cut("function place(p)","document.addEventListener('input'")
r("ui.sh={t:'prop',i,d:0,pk:[]}","ui.sh={t:'prop',i,d:SLOTS(0).length?0:1,pk:[]}");r("i:c.a==m.id?c.d:c.a,c:i,d:0,pk:[]}","i:c.a==m.id?c.d:c.a,c:i,d:SLOTS(0).length?0:1,pk:[]}");r("ui.sh={t:'og',d:0,","ui.sh={t:'og',d:SLOTS(0).length?0:1,")
i=s.index("document.addEventListener('change'");j=s.index("/* ---------- Pyramid map",i);s=s[:i]+s[j:]
cut("addEventListener('hashchange'","\x00") if False else None
i=s.index("addEventListener('hashchange'");s=s[:i]
r("<h3>Add to your iPhone</h3><p class=mu>Open this page in Safari, tap Share, then Add to Home Screen.</p>","")
# fairer rules (set-up part 11)
r("if(c.st=='pending'&&(c.sl||[]).length){","if(c.st=='pending'&&(c.sl||[]).length){")
r("bt('ctr',c.id,'Other times','sm g')+(inc?bt('dec',c.id,'Decline','sm g'):bt('cxl',c.id,'Cancel','sm g'))","(inc?bt('ctr',c.id,'Suggest other times','sm g')+bt('dec',c.id,'Decline','sm g'):bt('cxl',c.id,'None of these work','sm g'))")
r("else if(c.st=='done')s=`${esc(nm(P(c.win)))} won ${c.sc}${c.ff?' (default)':''} · ${dt(c.end)}`;else s={declined:'Declined',expired:'Expired',cancelled:'Cancelled'}[c.st]","else if(c.st=='done'){s=`${esc(nm(P(c.win)))} won ${c.sc}${c.ff?' (default)':''} · ${dt(c.end)}`+(c.au?c.qn?'. You have told JPP it is not right.':'. Counted without being checked.':'');if(c.au&&!c.qn&&c.r&&c.r.by!=m.id&&(c.a==m.id||c.d==m.id)&&now()-c.end<7*D)b=bt('qst',c.id,\"That's not right\",'sm g')}else s={declined:'Declined',expired:'Ended without a match',cancelled:'Cancelled',void:'Result undone by JPP'}[c.st]")
r("Pick up to 3 times you could play at JPP.","Pick 2 or 3 times you could play at JPP, on at least two different days.${s.c?' You can do this once, and it never counts against you.':''}")
r("No times picked yet. Pick up to 3. Tap a picked time to remove it.","No times picked yet. Pick 2 or 3. Tap a picked time to remove it.")
r("'Going away? Pause challenges for 14 days.'","'Going away? Pause for 14 days. Nobody can challenge you and you cannot challenge them. You can do this once every 60 days.'")
r("if(o.away)return'Away until '+dt(o.away);","if(o.away)return'Away until '+dt(o.away);if(m.away)return'You are paused. Come back in Settings first';{const x=S.ch.find(c=>c.a==m.id&&c.d==o.id&&['declined','expired'].includes(c.st)&&now()-c.end<7*D);if(x)return'You can try them again on '+dt(x.end+7*D)}")
r("<h3>Pyramid rules</h3><div class=rl>","<h3>Pyramid rules</h3><div class=acts style=\"margin:0 0 12px\">${bt('book','','Open the rulebook','y')}</div><div class=rl>")
r("auto:24","auto:48")
r("inv:invV,","inv:invV,lnk:lnkV,")
# once the match time has passed: ask for the score, not a booking
r("s=(c.when?`Agreed: ${fmt(c.when)} v ${esc(nm(o))}. Book the court on Playtomic.`","s=(c.when&&c.when<now()?`You played ${esc(nm(o))} on ${fmt(c.when)}. Who won?`:c.when?`Agreed: ${fmt(c.when)} v ${esc(nm(o))}. Evenings fill up about a week ahead, so it’s worth booking the court soon.`")
# ---- booking the court (link.js) ----
r(":c.when?`Agreed: ${fmt(c.when)} v ${esc(nm(o))}. Evenings fill up about a week ahead, so it’s worth booking the court soon.`",":c.when?PPLink.s(c,m,o)")
# ---- tone: cheeky about the game, polite to the person ----
r("Time to get back on court.","Good to have you back.");r("late?'Last chance to respond':'Your move'","late?'Not long left to reply':'Your move'");r("?'Last chance to respond':u.t","?'Not long left to reply':u.t");r("You cannot skip tiers","You can challenge the tier above yours")
r("(Tier ${tier(a.rank)}) want your Tier ${tier(d.rank)} position. `)+`Pick a time. ${left(c.due)} to respond.`","(Tier ${tier(a.rank)}) have challenged you for your place in Tier ${tier(d.rank)}. `)+`Pick a time that suits you. ${left(c.due)} to reply.`")
# ---- the times you have been offered, as tiles (drawn by pick.js styles) ----
r("b=tn?c.sl.map(t=>bt('sel',c.id+'|'+t,fmt(t),'sm g'+(ui.sel&&ui.sel.c==c.id&&ui.sel.t==t?' on':''))).join('')+","b=tn?'<div class=tpo>'+c.sl.map(t=>bt('sel',c.id+'|'+t,`<b>${hhmm(t)}</b><span>${S.bkReal&&!free(t)?'Now booked':new Date(t).toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'})}</span>`,'g'+(S.bkReal&&!free(t)?' gone':'')+(ui.sel&&ui.sel.c==c.id&&ui.sel.t==t?' on':''))).join('')+'</div>'+")

r("b=bk+wl(o,m,c)+bt('res',c.id,'Submit result','s')","b=c.when&&c.when<now()?bt('res',c.id,'Put the score in')+wl(o,m,c):bk+wl(o,m,c)+bt('res',c.id,'Submit result','s')")
r("+(c.ab?` Accepted by ${esc(c.ab)}.`:'')","+(c.ab&&!(c.when&&c.when<now())?` Accepted by ${esc(c.ab)}.`:'')")
r(":bk+wl(o,m,c)+bt('res',c.id,'Submit result','s')",":(c.when?PPLink.b(c,m):bk)+wl(o,m,c)+bt('res',c.id,c.when?'Already played?':'Submit result',c.when?'sm g':'s')")
r("(c.ab&&!(c.when&&c.when<now())?","(c.ab&&!c.when?")
r("feed:fv,","feed:()=>window.PPFame?PPFame():fv(),");r("feed:'Club',me:","feed:'Fame',me:");r("${k=='feed'&&S.cfg.logo?","${0?");r("feed:'M3 12h4l3-8 4 16 3-8h4'","feed:'M3 7l4.6 4L12 4.5 16.4 11 21 7l-1.6 11H4.6z'");r("ITN={casual:'Casual',regular:'Regular',competitive:'Competitive'}","ITN={casual:'Just started',regular:'Play a bit',competitive:'Play a lot'}");r("'Plays casually',regular:'Plays regularly',competitive:'Plays competitively'","'Just started',regular:'Plays a bit',competitive:'Plays a lot'");r("['login','det','err'","['login','det','lnk','err'")
i=s.index('<p class=lks>${shOn()');j=s.index('</p>',i)+4;s=s[:i]+"${quick([...(shOn()?[]:[['inv','Invite a friend','shr']]),['cal','Book a court',PT],['book','Rulebook','book']])}"+s[j:]
i=s.index('SHT=()=>');j=s.index('location.href).href',i)+len('location.href).href');s=s[:i]+'SHT=()=>"I\'m playing in the Padel Pyramid at Just Play Padel. It\'s a free ladder for pairs: beat a pair above you and take their place. No partner? They\'ll help you find one. "+new URL(\'../?s=share\',location.href).href'+s[j:]
s=s.replace('Swipe for more',"'+(matchMedia('(hover:hover) and (pointer:fine)').matches?'Drag':'Swipe')+' for more")

# picking from their times: tap as many as suit you, then check with your partner (ask.js)
r("ui.sel&&ui.sel.c==c.id&&ui.sel.t==t?' on':''","ui.sel&&ui.sel.c==c.id&&ui.sel.t.includes(t)?' on':''")
r("(ui.sel&&ui.sel.c==c.id&&c.sl.includes(ui.sel.t)?bt('slot',c.id+'|'+ui.sel.t,'Accept '+fmt(ui.sel.t)):'')","PPAsk.pick(c)")
r("ui.sel=ui.sel&&ui.sel.c==id&&ui.sel.t==+ts?null:{c:id,t:+ts}","ui.sel=PPAsk.tap(id,+ts)")
r("Pick a time that suits you. ","${PPAsk.on()?'Tap any that suit you.':'Pick a time that suits you.'} ")
# both courts went before anyone booked: either pair can suggest new times (link.js)
r("`${esc(nm(o))} suggested other times. `","`${esc(nm(o))} ${c.mv?'suggested new times, because both courts went':'suggested other times'}. `")
r(":bt('cxl',c.id,'None of these work','sm g'))",":(c.mv?bt('ctr',c.id,'Suggest other times','sm g'):'')+bt('cxl',c.id,'None of these work','sm g'))")
# the champions' square on the map wears the crown
r("<b class=mr>${p.rank}</b><span class=mn>","<b class=mr>${p.rank==1&&S.hub.champ&&!p.fake?'<svg viewBox=\"0 0 24 24\" width=\"1.35em\" height=\"1.35em\" role=img aria-label=\"Champions\" style=\"display:block\"><path fill=currentColor d=\"M3 7l4.6 4L12 4.5 16.4 11 21 7l-1.6 11H4.6z\"/></svg>':p.rank}</b><span class=mn>")
# a finished match shows the tiers as they were when it was played, not where the pairs are now
r("T${tier(a.rank)}</span> v","T${tier(c.end?rankAt(a,c.end-1e3):a.rank)}</span> v");r("T${tier(d.rank)}</span></b><p>${s}","T${tier(c.end?rankAt(d,c.end-1e3):d.rank)}</span></b><p>${s}")
s="// Built by tools/build.py from the demo (tools/source.html). Do not edit by hand.\n"+s
open(R+'/core.js','w').write(s);print('core.js',len(s))
css=re.search(r'<style[^>]*>(.*?)</style>',a,re.S).group(1);css=re.sub(r"@font-face\{.*?\}",'',css,flags=re.S).strip()
u=open(R+'/ui.css').read();f=u[:u.index(':root{')];x=open(R+'/tools/extra.css').read()
open(R+'/ui.css','w').write(f+css+'\n'+x)
