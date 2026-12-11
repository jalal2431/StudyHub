"""Keep sq.json in its committed order after a chapter script rewrites its own entries (entries are matched by chapter and title; new ones go last in chapter order)."""
import json,os,subprocess
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p=root+'/src/data/sq.json';d=json.load(open(p))
old=json.loads(subprocess.check_output(['git','show','HEAD:source/maths/src/data/sq.json'],cwd=root))
key=lambda x:(x['ch'],x['title']);pos={key(x):i for i,x in enumerate(old)}
d.sort(key=lambda x:pos.get(key(x),10**6));json.dump(d,open(p,'w'),indent=0,ensure_ascii=False)
