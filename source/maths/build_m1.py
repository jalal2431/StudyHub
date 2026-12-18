"""Build the Mechanics (M1, 9709 Paper 4) section into <out>/ (default: ../../maths/m1).
Run: python3 build_m1.py [out_dir]
M1 shares the Maths hub engine (src/shell/app.js, chapter.js, hub.css, sync.js, KaTeX) with Paper 1, so progress,
login and cloud sync are one system: the M1 chapters are separate chapter codes in the same maths_* tables.
Paper-specific parts of app.js (icons, formula/definition section rules, the home-page demo, the chapter count)
are replaced here at build time; each replacement is asserted so a change to app.js fails loudly instead of silently.
Nothing in the Paper 1 build or output is touched by this script."""
import json,os,sys,shutil,glob,re
b=os.path.dirname(os.path.abspath(__file__))+'/'
out=os.path.abspath(sys.argv[1]) if len(sys.argv)>1 else os.path.abspath(b+'../../maths/m1')
os.makedirs(out,exist_ok=True)
rd=lambda p:open(b+p,encoding='utf-8').read()
ch=json.load(open(b+'src/m1/data/chapters.json'))
qb=json.load(open(b+'src/m1/data/qbank.json'));sq=json.load(open(b+'src/m1/data/sq.json'))
# ---- paper-specific replacements in the shared hub script ----
app=rd('src/shell/app.js')
def swap_line(prefix,new):
    global app
    L=app.split('\n');i=[k for k,l in enumerate(L) if l.startswith(prefix)];assert len(i)==1,prefix;L[i[0]]=new;app='\n'.join(L)
swap_line('const ICON=',"const ICON={fe:'\u03a3F',kn:'v\u2013t',mo:'mv',nl:'F=ma',ew:'W, P'};")
swap_line('const FSEC=',rd('src/m1/shell/fsec.js').strip().split('\n')[0])
swap_line('const DSEC=',rd('src/m1/shell/fsec.js').strip().split('\n')[1])
s0=app.index('function proj(){');s1=app.index("tag\">vertex (2, ${vy})</span>`;}",s0)+len("tag\">vertex (2, ${vy})</span>`;}")
app=app[:s0]+rd('src/m1/shell/hero.js').strip()+app[s1:]
assert app.count("+' / 8'")==1;app=app.replace("+' / 8'","+' / '+CH.length")
data='const CHAPTERS='+json.dumps(ch,ensure_ascii=False)+';\nconst QBANK='+json.dumps(qb,ensure_ascii=False)+';\nconst SQ='+json.dumps(sq,ensure_ascii=False)+';\n'+rd('src/m1/shell/data.js')
t=rd('src/m1/shell/index.tpl.html')
full='<!doctype html>\n<html lang="en" data-theme="dark"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><style>[hidden]{display:none!important}body{margin:0}img{max-width:100%}</style>\n'
j=t.index('<main');head,body=t[:j],t[j:]
k=head.index('<a class="skip"')
full+=head[:k]+'</head><body>'+head[k:]+body.replace('/*DATA*/',data).replace('/*APP*/',app)+'</body></html>'
open(out+'/index.html','w',encoding='utf-8').write(full)
chdata='window.CHAPTER=%s;window.QBANK=%s;window.SQ=%s;'
for c in ch:
    if not c['built']:continue
    tpl=rd('src/m1/shell/chapter.tpl.html')
    body=rd('src/m1/chapters/%s.body.html'%c['slug'])
    page=tpl.replace('/*TITLE*/',c['title']).replace('/*N*/',str(c['n'])).replace('/*BLURB*/',c['blurb']).replace('/*BODY*/',body)
    tl=sorted(glob.glob(b+'src/m1/shell/tools_%s*.js'%c['code']))
    for f in tl:shutil.copy(f,out+'/'+os.path.basename(f))
    page=page.replace('/*TOOLS*/',''.join('<script defer src="%s"></script>'%os.path.basename(f) for f in tl))
    page=page.replace('/*DATA*/',chdata%(json.dumps(c,ensure_ascii=False),json.dumps(qb,ensure_ascii=False),json.dumps(sq,ensure_ascii=False)))
    open(out+'/'+c['page'],'w',encoding='utf-8').write(page)
print('built',out)
