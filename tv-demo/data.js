// Club TV demo: a made-up season. No real players, and nothing here talks to the database.
// Two months of matches are played out by skill and luck, then a new result lands every half a minute.
{const m={};for(const[k,f]of Object.entries({getItem:k=>k in m?m[k]:null,setItem:(k,v)=>{m[k]=String(v)},removeItem:k=>{delete m[k]}}))Object.defineProperty(m,k,{value:f});m.pptv='demo';Object.defineProperty(window,'localStorage',{value:m})}
window.TVSTATS=true;
const DD=(()=>{
const N='Hannah Price,Ollie Barnes;Matt Hughes,Joe Parker;Lucy Marsden,Katie Fell;James Holt,Will Rigby;Aisha Khan,Nathan Bell;Harry Dawson,Tom Winder;Joe Taylor,Jack Nelson;Ellie Shaw,Megan Lowe;Craig Hodgson,Paul Dixon;Zoe Gill,Mark Edmondson;Luke Birkett,Alex Wilson;Sarah Kent,Tim Ford;Jess Thornton,Amy Clarke;Rob Airey,Gareth Lambert;Chloe Dean,Sam Robinson;Dan Wood,Ben Carter;Sophie Ellis,Rachel Metcalfe;Callum Rawcliffe,Fraser Grant;Emma Lawson,Liv Brown;Pete Nuttall,Nick Simpson;Kay Jackson,Jo Moss'.split(';').map(x=>x.split(','));
let sd=+(new URLSearchParams(location.search).get('s')||7);const R=()=>{sd=sd+0x6D2B79F5|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296},H=36e5,now=Date.now(),iso=t=>new Date(t).toISOString(),sh=n=>{const[a,b]=n.split(' ');return a+' '+b[0]+'.'},tierOf=r=>{let t=1;while(t*(t+1)/2<r)t++;return t};
const id=i=>'a'+i,skill=N.map((_,i)=>1-i/24+(R()-.5)*.3),at=N.map((_,i)=>i).map(i=>[R(),i]).sort((a,b)=>a[0]-b[0]).map(x=>x[1]),pos=i=>at.indexOf(i)+1; // at[place-1]=pair
const ch=[],rh=[],T0=now-62*24*H;let n=0;at.forEach((i,k)=>rh.push({pair_id:id(i),rank:k+1,at:iso(T0)}));
const row=(a,d,o)=>({id:'d'+n++,club_id:'c',challenger:id(a),defender:id(d),score:null,winner:null,entered_by:null,respond_by:iso(now+48*H),play_by:iso(now+200*H),confirm_by:iso(now+24*H),slots:[],turn:id(d),countered:false,agreed_at:null,accepted_at:null,scored_at:null,by_name:N[a][0].split(' ')[0],accept_name:N[d][0].split(' ')[0],score_name:null,...o});
const set=()=>['6-2','6-3','6-4','6-1','7-5','6-4','6-3','7-6'][Math.floor(R()*8)],flip=x=>x.split('-').reverse().join('-');
// scores are written from the challenger's side
const play=(a,d,t,bias=0)=>{const w=R()<1/(1+Math.exp(-(skill[a]-skill[d])*6-bias)),s=R()<.3?[set(),flip(set()),set()]:[set(),set()];ch.push(row(a,d,{status:'confirmed',winner:id(w?a:d),entered_by:id(w?a:d),score:s.map(x=>w?x:flip(x)).join(' '),created_at:iso(t-90*H),updated_at:iso(t),accepted_at:iso(t-70*H),scored_at:iso(t)}));
if(w){const p=pos(a),q=pos(d);at[p-1]=d;at[q-1]=a;rh.push({pair_id:id(a),rank:q,at:iso(t)},{pair_id:id(d),rank:p,at:iso(t)})}return w};
const pick=(no=[])=>{for(;;){const p=2+Math.floor(R()*20),t=tierOf(p),s=(t-1)*(t-2)/2,q=s+1+Math.floor(R()*(t-1)),a=at[p-1],d=at[q-1];if(!no.includes(a)&&!no.includes(d))return[a,d]}};
let last=[];for(let t=T0+30*H;t<now-3*H;t+=(8+R()*18)*H){const c=pick(last);last=c;play(c[0],c[1],t)}
const day=(d,h,m)=>{const t=new Date();t.setDate(t.getDate()+d);t.setHours(h,m,0,0);return t.getTime()},l=new Date().getHours()<17?0:1,u1=pick(),u2=pick(u1),busy=[...u1,...u2];
[[u1,day(l,18,30)],[u2,day(l+1,20,0)]].forEach(([c,t])=>ch.push(row(c[0],c[1],{status:'accepted',created_at:iso(now-40*H),updated_at:iso(now-20*H),accepted_at:iso(now-20*H),agreed_at:iso(t)})));
let since=now;return{names:Object.fromEntries(N.map((x,i)=>[id(i),x])),
hub:{pairs:21,waiting:2,looking:2,launched:true,target:21,next_tier:7,opens_by:iso(now+300*H),champ:true},
get(t){return t=='clubs'?[{id:'c',cfg:{launched_at:iso(T0)}}]:t=='pairs'?N.map((x,i)=>{const p=pos(i),k=tierOf(p);return{id:id(i),name:x.map(y=>y.split(' ')[0]).join(' & '),p1:sh(x[0]),p2:sh(x[1]),tier:k,slot:p-k*(k-1)/2,active:true,status:'active',img:'',created_at:iso(T0-90*H),refusals:0,founder_tier:null,away_until:null,withdraw:false,tv_ok:false}}):t=='challenges'?ch.slice().reverse():t=='rank_history'?rh.slice():[]},
live(){play(...pick([...busy,...last]),Date.now(),1.1)}}})();
PP.api=async p=>{const f=(p.match(/rpc\/(\w+)/)||[])[1];if(f)return f=='pp_hub'?DD.hub:f=='pp_tv'?DD.names:f=='pp_wait_count'?{pairs:23,solo:2,target:21}:null;return JSON.parse(JSON.stringify(DD.get(p.split('/v1/')[1].split('?')[0])))};
let dn=0;const dstep=async()=>{if(document.hidden)return;if(++dn>60)return location.reload();DD.live();await pull(1)};setTimeout(dstep,12e3);setInterval(dstep,3e4);
if(location.hash!='#display')history.replaceState(null,'','#display');
