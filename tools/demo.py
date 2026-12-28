# Makes the demo pages from the real ones, so they always match. Run after changing play/index.html, index.html or admin/index.html
import re,os
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
no='<meta name="robots" content="noindex">'
def must(s,a,b,n=1):
    assert s.count(a)>=1,a[:80];return s.replace(a,b)
s=open('play/index.html').read()
s=must(s,'<title>Padel Pyramid · Just Play Padel</title>','<title>App demo · Padel Pyramid</title>'+no);s=s.replace('<link rel="manifest" href="manifest.webmanifest">','')
s=re.sub(r'<script src="\.\./push\.js[^>]*></script>','',s)
s=re.sub(r'(<script src="\.\./gate\.js)',r'<script>window.PPGATE_DEMO=1</script>\1',s)
s=re.sub(r'(<script src="\.\./config\.js\?v=\d+"></script>)',r'\1<script src="engine.js?v=7"></script>',s)
s=must(s,'</body>','<script>window.PPFirstOn=DEMO.mode=="new"</script><script src="../first.js?v=1"></script><script src="after.js?v=2"></script></body>');open('demo-app/index.html','w').write(s)
f=open('index.html').read()
f=re.sub(r"<script>if\(/\[\?&\]\(join.*?</script>",'<base href="../">',f,count=1,flags=re.S);assert '<base' in f
f=re.sub(r'<title>.*?</title>','<title>Front page demo · Padel Pyramid</title>'+no,f,count=1)
f=f.replace('play/?','demo-app/?').replace("'play/'","'demo-app/'")
f=re.sub(r'(<script src="config\.js\?v=\d+"></script>)',r"\1<script>window.DEMO_MODE='join'</script><script src=\"demo-app/engine.js?v=7\"></script>",f).replace('\\"','"')
# carry what they typed over to the demo app
f=must(f,"localStorage.ppsu=JSON.stringify({n,m,","sessionStorage.ppdemo=localStorage.ppsu=JSON.stringify({n,m,");f=must(f,"location.origin+location.pathname+'?s=share'","location.origin+location.pathname")
open('demo-front/index.html','w').write(f)
a=open('admin/index.html').read()
a=re.sub(r'<title>.*?</title>','<title>Admin demo · Padel Pyramid</title>'+no,a,count=1)
a=re.sub(r'(<script src="\.\./config\.js[^>]*></script>)',lambda m:m[1]+"<script>window.DEMO_MODE='admin'</script><script src=\"../demo-app/engine.js?v=7\"></script><script src=\"../demo-app/admin.js?v=3\"></script>",a);assert 'admin.js' in a
a=a.replace('../play/?shuffle','../demo-app/?shuffle');open('demo-admin/index.html','w').write(a)
s=open('demo-admin/index.html').read();s=re.sub(r'href="\.\./"','href="../demo-front/"',s);open('demo-admin/index.html','w').write(s)
