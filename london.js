// The club is in the UK, so every time in the app is UK time, even if the phone is in Spain. Does nothing on a phone already on UK time.
(()=>{
const Z='Europe/London',R=Date,F=new Intl.DateTimeFormat('en-GB',{timeZone:Z,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'}),M={};
const off=t=>{const k=Math.floor(t/9e5);if(k in M)return M[k];const p={};for(const x of F.formatToParts(new R(k*9e5)))p[x.type]=+x.value;return M[k]=R.UTC(p.year,p.month-1,p.day,p.hour,p.minute,p.second)-k*9e5};
const y=new R().getFullYear();let same=true;for(let m=0;m<12;m++){const t=R.UTC(y,m,15,12);if(-new R(t).getTimezoneOffset()*6e4!==off(t))same=false}
if(same)return;
const back=u=>{const t=u-off(u);return u-off(t)},sh=d=>new R(d.getTime()+off(d.getTime()));
class L extends R{constructor(...a){if(a.length>1)super(back(R.UTC(...a)));else if(typeof a[0]=='string'&&/^\d{4}-\d\d-\d\dT[\d:.]+$/.test(a[0]))super(back(R.parse(a[0]+'Z')));else super(...a)}
getTimezoneOffset(){return-off(this.getTime())/6e4}
toDateString(){const p=sh(this).toUTCString().split(/,? /);return[p[0],p[2],p[1],p[3]].join(' ')}}
for(const k of['FullYear','Month','Date','Day','Hours','Minutes','Seconds'])L.prototype['get'+k]=function(){return isNaN(this)?NaN:sh(this)['getUTC'+k]()};
for(const k of['FullYear','Month','Date','Hours','Minutes','Seconds','Milliseconds'])L.prototype['set'+k]=function(...a){const d=sh(this);d['setUTC'+k](...a);return this.setTime(back(d.getTime()))};
for(const k of['toLocaleString','toLocaleDateString','toLocaleTimeString'])L.prototype[k]=function(l,o){return R.prototype[k].call(this,l,{timeZone:Z,...o})};
window.Date=L})();
