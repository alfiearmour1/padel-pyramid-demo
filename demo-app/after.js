// demo only: sharing sends the demo's own list of pages, never the real sign-up
REAL.shr=()=>toast('Demo only, so sharing is off');document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href*="wa.me"]');if(a){e.preventDefault();e.stopPropagation();toast('In the real app this opens WhatsApp')}},true);
for(const[k,v]of[['share',async()=>toast('Demo only, so sharing is off')],['canShare',()=>true]])try{Object.defineProperty(navigator,k,{value:v,configurable:true})}catch(e){}
document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href*="playtomic.com/"]');if(a){e.preventDefault();e.stopPropagation();toast('In the real app this opens Playtomic')}},true);
