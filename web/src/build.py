import base64,json,os,re
B=os.path.dirname(os.path.abspath(__file__)); W=os.path.join(B,'..','wav'); I=os.path.join(B,'..','img')
Q=os.path.join(B,'sprachen')
t=open(os.path.join(B,'template.html'),encoding='utf-8').read()
def modul(n):
    s=open(os.path.join(B,n),encoding='utf-8').read()
    return re.sub(r"^if \(typeof module !== 'undefined'\) module\.exports = .*$","",s,flags=re.M)
wav={n[:-4]:base64.b64encode(open(os.path.join(W,n),'rb').read()).decode() for n in sorted(os.listdir(W)) if n.endswith('.wav')}
img={n[:-4]:base64.b64encode(open(os.path.join(I,n),'rb').read()).decode() for n in sorted(os.listdir(I)) if n.endswith('.png')}
# Sprachtabellen aus den Original-.rc (STRINGTABLE, in src/sprachen/); Türkisch fehlt (eigene Schriftkodierung "tuerkgou")
rc={}
for sprache,datei in (('Deutsch','Deutsch.rc'),('English','Englisch.rc'),('Svenska','Svenska.rc')):
    txt=open(os.path.join(Q,datei),encoding='cp1252').read()
    rc[sprache]={int(m.group(1)):m.group(2) for m in re.finditer(r'^\s*(\d+)\s*,\s*"(.*)"',txt,re.M)}
for marke,n in (('/*__KERN__*/','kern.js'),('/*__LEHRGANG__*/','lehrgang.js'),('/*__ASSI__*/','assi.js'),('/*__STAND__*/','stand.js')):
    assert marke in t; t=t.replace(marke,modul(n))
for marke,obj in (('/*__WAV__*/{}',wav),('/*__IMG__*/{}',img),('/*__RC__*/{}',rc)):
    assert marke in t; t=t.replace(marke,json.dumps(obj,ensure_ascii=False))
assert '<title>Doppelspaltversuch</title>' in t and 'alert(' not in t and 'confirm(' not in t and 'window.open' not in t
# Testseite mit 3D-Ansicht: gleiche Vorlage plus three.js-Auszug (vendor/) und szene3d.js
V3,S3='<!--__VENDOR3D__-->\n','/*__SZENE3D__*/\n'
assert t.count(V3)==1 and t.count(S3)==1
vendor=open(os.path.join(B,'vendor','three-bundle.js'),encoding='utf-8').read()
assert '</script' not in vendor
t3=t.replace(V3,'<script>\n'+vendor+'\n</script>\n').replace(S3,open(os.path.join(B,'szene3d.js'),encoding='utf-8').read())
t3=t3.replace('<title>Doppelspaltversuch</title>','<title>Doppelspaltversuch</title>\n<meta name="robots" content="noindex">')
open(os.path.join(B,'..','doppelspalt-3d.html'),'w',encoding='utf-8').write(t3)
t=t.replace(V3,'').replace(S3,'')
open(os.path.join(B,'..','doppelspalt.html'),'w',encoding='utf-8').write(t)
# Artefakt-Variante: ohne <!DOCTYPE>/<html>/<head>/<body> (das Gerüst setzt die Plattform)
a=re.sub(r'<!DOCTYPE html>\s*<html[^>]*>\s*<head>\s*<meta charset="utf-8">\s*<meta name="viewport"[^>]*>\s*','',t).replace('</head>\n<body>\n','').replace('</body>\n</html>','')
assert '<html' not in a and '<body' not in a and '</head>' not in a
open(os.path.join(B,'..','artifact.html'),'w',encoding='utf-8').write(a)
# Skripte extrahieren für node --check
for f in os.listdir(B):
    if re.fullmatch(r'skript\d+\.js',f): os.remove(os.path.join(B,f))
for i,m in enumerate(re.findall(r'<script>(.*?)</script>',t,re.S)): open(os.path.join(B,'skript%d.js'%i),'w',encoding='utf-8').write(m)
print(len(t))
