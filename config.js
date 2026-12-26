window.PP={url:"https://xnktyhzaidytqunqsxdn.supabase.co",key:"sb_publishable_lp2QP_q2FLK-r4qnUIpf0A_yMSQQfHP",club:"jpp"};
PP.api=async(path,o={})=>{const t=o.token||PP.token;const r=await fetch(PP.url+path,{signal:AbortSignal.timeout?AbortSignal.timeout(15000):undefined,method:o.method||"GET",headers:Object.assign({apikey:PP.key,"Content-Type":"application/json",Prefer:o.prefer||"return=representation"},t?{Authorization:"Bearer "+t}:{}),body:o.body?JSON.stringify(o.body):undefined});const tx=await r.text();let j=null;try{j=tx?JSON.parse(tx):null}catch(e){}if(!r.ok){const e=new Error((j&&(j.message||j.msg||j.error_description))||("Error "+r.status));e.status=r.status;throw e}return j};
PP.club_=async()=>{if(PP.cid)return PP.cid;const c=await PP.api("/rest/v1/clubs?slug=eq."+PP.club+"&select=id");if(!c.length)throw new Error("Club not found");return PP.cid=c[0].id};
PP.terms='2026-12-23';   // must be a plain date (YYYY-MM-DD), the database refuses anything else. Change it when the terms change: everyone is asked to agree again
PP.email='info@padelpyramid.co.uk';            // contact address shown on the terms and privacy pages
PP.video='';            // launch video on the front page, e.g. 'launch.mp4'. Empty shows the moving pyramid only
PP.open=true;           // players can make accounts: the front page form leads straight into it, and there is a Log in link. false = names only, accounts later
PP.gate=true;           // phones must add the app to their home screen and turn notifications on before they can use it. false = switch that off
