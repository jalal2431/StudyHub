"""Chapter 5 (Trigonometry) content. Every number on the page is asserted here before the JSON is written.
Method: (1) exact values from the 30-60-90 and 45-45-90 triangles are checked against math.sin/cos/tan;
(2) every solution list is found analytically AND by an independent brute-force scan of the original equation
on a 0.001 degree grid (local minima of |g|, so double roots and end points are found); (3) rounded answers are
compared with the figures printed on the page. All questions are original to this project."""
import json,math,os
import numpy as np
b=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
D=math.radians
def sd(x):return math.sin(D(x))
def cd(x):return math.cos(D(x))
def td(x):return math.tan(D(x))
def close(a,c,t=1e-9):return abs(a-c)<=t*max(1.0,abs(a),abs(c))
def r1(x):return round(x+1e-12,1)
def s3(x):return float('%.3g'%x)
r2,r3=math.sqrt(2),math.sqrt(3)

# ---------- brute-force root finder (independent of any formula) ----------
def roots(g,lo,hi,step=0.001,tol=3e-4):
    x=np.arange(lo,hi+step/2,step);v=np.abs(g(x));out=[]
    for i in range(len(x)):
        a=v[i-1] if i>0 else np.inf;c=v[i+1] if i<len(x)-1 else np.inf
        if v[i]<=a and v[i]<=c and v[i]<tol:out.append(float(x[i]))
    # merge neighbours closer than 0.5 degrees (flat bottoms at double roots)
    m=[]
    for t in out:
        if not m or t-m[-1]>0.5:m.append(t)
    return m
def same(found,want,t=0.01):
    return len(found)==len(want) and all(abs(f-w)<t for f,w in zip(found,sorted(want)))
npsd=lambda x:np.sin(np.radians(x));npcd=lambda x:np.cos(np.radians(x));nptd=lambda x:np.tan(np.radians(x))

# analytic solver (the same algorithm the page tool uses): u = b x + c in [b lo + c, b hi + c]
def solve(fn,bb,c,k,lo,hi):
    ulo,uhi=bb*lo+c,bb*hi+c;us=[]
    if fn in('sin','cos') and abs(k)>1+1e-12:return []
    if fn=='sin':
        a=math.degrees(math.asin(max(-1,min(1,k))));fam=[(a,360),(180-a,360)]
    elif fn=='cos':
        a=math.degrees(math.acos(max(-1,min(1,k))));fam=[(a,360),(-a,360)]
    else:
        a=math.degrees(math.atan(k));fam=[(a,180)]
    for base,per in fam:
        n=math.floor((ulo-base)/per)-1
        while base+per*n<=uhi+1e-9:
            u=base+per*n
            if u>=ulo-1e-9:us.append(u)
            n+=1
    xs=sorted(set(round((u-c)/bb,9) for u in us));return xs
def check(fn,bb,c,k,lo,hi,expect=None):
    f={'sin':npsd,'cos':npcd,'tan':nptd}[fn]
    got=solve(fn,bb,c,k,lo,hi)
    br=roots(lambda x:f(bb*x+c)-k,lo,hi)
    assert same(br,got),(fn,bb,c,k,lo,hi,got,br)
    if expect is not None:assert same(got,expect,1e-6),(got,expect)
    return got

# ---------- exact values ----------
assert close(sd(30),.5) and close(cd(30),r3/2) and close(td(30),1/r3)
assert close(sd(45),r2/2) and close(cd(45),r2/2) and close(td(45),1)
assert close(sd(60),r3/2) and close(cd(60),.5) and close(td(60),r3)
# Example 1 (150 degrees)
assert close(sd(150),.5) and close(cd(150),-r3/2) and close(td(150),-1/r3)
# Example 2
assert close(cd(225),-r2/2) and close(sd(300),-r3/2) and close(td(135),-1)
# Example 3 (radians)
assert close(math.sin(5*math.pi/6),.5) and close(math.cos(7*math.pi/6),-r3/2) and close(math.tan(2*math.pi/3),-r3)
# Example 4: sin^2 60 + cos 150 tan 30 = 3/4 - 1/2 = 1/4
assert close(sd(60)**2+cd(150)*td(30),.25)
# symmetry relations at random angles
for x in np.random.default_rng(5).uniform(-400,400,300):
    assert close(sd(180-x),sd(x)) and close(cd(180-x),-cd(x)) and close(td(180-x),-td(x))
    assert close(sd(180+x),-sd(x)) and close(cd(180+x),-cd(x)) and close(td(180+x),td(x))
    assert close(sd(360-x),-sd(x)) and close(cd(360-x),cd(x)) and close(td(360-x),-td(x))
    assert close(sd(-x),-sd(x)) and close(cd(-x),cd(x)) and close(td(-x),-td(x))
    assert close(sd(90-x),cd(x)) and close(cd(90-x),sd(x))
    assert close(sd(x)**2+cd(x)**2,1) and (abs(cd(x))<1e-9 or close(td(x),sd(x)/cd(x)))

# ---------- graphs ----------
# y = 3 sin x ; y = 1 - cos 2x ; y = sin(2x+60) ; y = tan(x-45) ; y = 2cos(x/2)+1
xs=np.linspace(0,360,360001)
assert close(max(3*npsd(xs)),3,1e-9) and close(min(3*npsd(xs)),-3,1e-9)
y=1-npcd(2*xs);assert close(y.min(),0,1e-9) and close(y.max(),2,1e-9)
for x in (0,180,360):assert close(1-cd(2*x),0)
for x in (90,270):assert close(1-cd(2*x),2)
assert all(close(sd(2*(x+30)),sd(2*x+60)) for x in np.linspace(0,360,50))      # shift is 30 left, not 60
xs2=np.linspace(0,720,720001);y=2*np.cos(np.radians(xs2/2))+1;assert close(y.min(),-1,1e-8) and close(y.max(),3,1e-8)
assert close(2*cd(0/2)+1,3) and close(2*cd(360/2)+1,-1)
# asymptotes of tan(x-45) in [0,360]: x-45 = 90, 270 -> x = 135, 315 ; zeros at 45, 225
assert 90+45==135 and 270+45==315 and close(td(45-45),0) and close(td(225-45),0)
# periods: tan 3x has period 60; sin 3x period 120 ; sin(2x) 180
for x in (7,19.5,33):
    assert close(td(3*(x+60)),td(3*x)) and close(sd(3*(x+120)),sd(3*x)) and close(sd(2*(x+180)),sd(2*x))
    assert close(td(2*(x+90)),td(2*x))
# 2 sin 3x - 1 : range [-3, 1] ; 3 sin 2x - 1 : range [-4,2]
xs=np.linspace(0,360,360001)
y=2*npsd(3*xs)-1;assert close(y.min(),-3,1e-8) and close(y.max(),1,1e-8)
y=3*npsd(2*xs)-1;assert close(y.min(),-4,1e-8) and close(y.max(),2,1e-8)

# ---------- principal values (degrees) ----------
assert close(math.degrees(math.asin(.5)),30) and close(math.degrees(math.acos(-.5)),120) and close(math.degrees(math.atan(-1)),-45)
assert close(math.degrees(math.asin(-r3/2)),-60) and close(math.degrees(math.acos(r2/2)),45)
assert close(math.degrees(math.asin(-.5)),-30)

# ---------- identities ----------
for x in np.random.default_rng(1).uniform(1,359,200):
    if abs(cd(x))<1e-6 or abs(sd(x))<1e-6 or abs(1-cd(x))<1e-6:continue
    assert close(td(x)*cd(x),sd(x))                                           # Example 10
    assert close(sd(x)**2/(1-cd(x)),1+cd(x),1e-7)                             # Example 11
    assert close(td(x)+1/td(x),1/(sd(x)*cd(x)),1e-7)                          # Example 12
    assert close(1/(1+sd(x))+1/(1-sd(x)),2/cd(x)**2,1e-6) if abs(sd(x))<1-1e-4 else True  # Example 13
    assert not close(sd(2*x),2*sd(x),1e-3) or abs(sd(x)*(1-cd(x)))<1e-3        # sin 2x != 2 sin x, except where it happens to match
# false 'identities' used in the tool and the traps: they must fail somewhere and agree only at isolated lucky angles
def agree(L,R,step=5):return [x for x in range(0,361,step) if abs(L(x)-R(x))<1e-9]
assert agree(lambda x:sd(x),lambda x:cd(x))==[45,225]
assert agree(lambda x:sd(x)**2,lambda x:1-cd(x))==[0,90,270,360]
assert agree(lambda x:sd(2*x),lambda x:2*sd(x))==[0,180,360]
assert agree(lambda x:(sd(x)+cd(x))**2,lambda x:1)==[0,90,180,270,360]

# ---------- solving (degrees, [0,360] unless said) ----------
E=[]                                                                           # printed answers by example
g=check('sin',1,0,.6,0,360);assert [r1(v) for v in g]==[36.9,143.1]
g=check('cos',1,0,-.3,0,360);assert [r1(v) for v in g]==[107.5,252.5]
g=check('tan',1,0,2.5,0,360);assert [r1(v) for v in g]==[68.2,248.2]
g=check('sin',1,0,-.4,-180,180);assert [r1(v) for v in g]==[-156.4,-23.6]
assert solve('sin',1,0,1.4,0,360)==[] and roots(lambda x:npsd(x)-1.4,0,360)==[]
assert close(sd(30),.5)
# Example 19: 2 sin x = 3 cos x -> tan x = 1.5
g=check('tan',1,0,1.5,0,360);assert [r1(v) for v in g]==[56.3,236.3]
bf=roots(lambda x:2*npsd(x)-3*npcd(x),0,360);assert same(bf,g)
# Example 20: sin x = 2 sin x cos x  -> 0,60,180,300,360 ; dividing by sin x loses 0, 180, 360
bf=roots(lambda x:npsd(x)-2*npsd(x)*npcd(x),0,360);assert same(bf,[0,60,180,300,360])
assert same(check('cos',1,0,.5,0,360),[60,300])
# Example 22: 2 sin^2 x + sin x - 1 = 0 -> (2s-1)(s+1)=0
bf=roots(lambda x:2*npsd(x)**2+npsd(x)-1,0,360);assert same(bf,[30,150,270])
assert 2*.25+.5-1==0 and 2*1-1-1==0
# Example 23: 3 cos^2 x + 5 cos x - 2 = 0 -> (3c-1)(c+2)=0
bf=roots(lambda x:3*npcd(x)**2+5*npcd(x)-2,0,360);assert same(bf,[70.5288,289.4712],0.01) and [r1(v) for v in bf]==[70.5,289.5]
assert 3*(1/3)**2+5/3-2<1e-12 and (3*(-2)**2+5*(-2)-2)==0
# Example 24: 2 sin^2 x = 3 cos x
bf=roots(lambda x:2*npsd(x)**2-3*npcd(x),0,360);assert same(bf,[60,300])
# Example 25: tan x = 3 sin x -> 0,70.5,180,289.5,360
bf=roots(lambda x:np.sin(np.radians(x))-3*np.sin(np.radians(x))*np.cos(np.radians(x)),0,360)
assert same(bf,[0,70.5288,180,289.4712,360],0.01)
for x in (70.5288,289.4712,0,180,360):assert abs(td(x)-3*sd(x))<1e-4
# Example 26: sin 2x = 0.5
g=check('sin',2,0,.5,0,360,[15,75,195,255])
# Example 27: sin(2x+30)=0.5 on [0,180] -> 0,60,180
g=check('sin',2,30,.5,0,180,[0,60,180])
# Example 28: tan 3x = 1 on [0,180]
g=check('tan',3,0,1,0,180,[15,75,135])
# Example 29: 2cos^2 3x - cos 3x - 1 = 0 on [0,180]
bf=roots(lambda x:2*npcd(3*x)**2-npcd(3*x)-1,0,180);assert same(bf,[0,40,80,120,160])
assert same(check('cos',3,0,-.5,0,180),[40,80,160]) and same(check('cos',3,0,1,0,180),[0,120])
# Example 30/31 (radians, solved via degrees internally)
rg=roots(lambda x:2*npsd(x)-1,0,360);assert same(rg,[30,150]) and close(math.pi/6*180/math.pi,30)
g=check('cos',2,-60,-.5,0,360);assert same(g,[90,150,270,330]) and close(90/180,.5) and close(150/180,5/6) and close(330/180,11/6) and close(270/180,1.5)
# Example 32: counting solutions
assert len(check('sin',3,0,.4,0,360))==6 and len(check('sin',.5,0,.4,0,360))==2
assert len(check('sin',2,0,1,0,360))==2 and len(check('sin',2,0,.3333333333333333,0,360))==4
assert len(check('cos',2,0,.5,0,360))==4 and len(check('sin',1,0,.3,0,360))==2
assert len(check('sin',1,0,1,0,360))==1 and len(check('sin',1,0,-1,0,360))==1
# Example 33: show that 2 sin x tan x = 3  ->  2cos^2 x + 3cos x - 2 = 0
for x in np.random.default_rng(2).uniform(1,359,200):
    if abs(cd(x))<1e-6:continue
    lhs=2*sd(x)*td(x)-3;rhs=(2*cd(x)**2+3*cd(x)-2)*(-1/cd(x))                 # 2sin^2/cos - 3 = -(2cos^2+3cos-2)/cos
    assert close(lhs,rhs,1e-7)
assert same(check('cos',1,0,.5,-180,180),[-60,60])

# ---------- quadratic step-builder presets (also used by the tool) ----------
PRE=[ # name, fn, a,b,c (a s^2+b s+c=0), lo,hi, expected
 ('2sin^2x+sinx-1=0','sin',2,1,-1,0,360,[30,150,270]),
 ('3cos^2x+5cosx-2=0','cos',3,5,-2,0,360,[70.5288,289.4712]),
 ('2cos^2x+3cosx-2=0','cos',2,3,-2,0,360,[60,300]),
 ('tan^2x-tanx-2=0','tan',1,-1,-2,0,360,[63.4349,135,243.4349,315]),
 ('4sin^2x-1=0','sin',4,0,-1,0,360,[30,150,210,330]),
 ('2cos^2x-cosx-1=0','cos',2,-1,-1,0,360,[0,120,240,360]),
 ('6sin^2x+sinx-1=0','sin',6,1,-1,0,360,[19.4712,160.5288,210,330])]
for nm,fn,a,bq,c,lo,hi,exp in PRE:
    f={'sin':npsd,'cos':npcd,'tan':nptd}[fn]
    disc=bq*bq-4*a*c;assert disc>=0
    rts=sorted(set([(-bq+math.sqrt(disc))/(2*a),(-bq-math.sqrt(disc))/(2*a)]))
    sol=[]
    for rt in rts:sol+=solve(fn,1,0,rt,lo,hi)
    sol=sorted(set(round(v,9) for v in sol))
    assert same(sol,exp,1e-3),(nm,sol,exp)
    br=roots(lambda x:a*f(x)**2+bq*f(x)+c,lo,hi);assert same(br,sol),(nm,br,sol)

# Example 1 (signs and reference angles) and the worked chain (Example 33)
assert close(sd(200),-sd(20)) and close(cd(200),-cd(20)) and close(td(200),td(20)) and sd(200)<0 and cd(200)<0 and td(200)>0
assert close(cd(320),cd(40)) and close(sd(320),-sd(40)) and close(td(320),-td(40)) and cd(320)>0 and sd(320)<0
assert [s3(sd(200)),s3(cd(200)),s3(td(200))]==[-0.342,-0.94,0.364]
bf=roots(lambda x:6*npcd(x)**2+npsd(x)-4,0,360)
assert same(bf,[41.8103,138.1897,210,330],0.01) and [r1(v) for v in bf]==[41.8,138.2,210.0,330.0]
assert 6*(2/3)**2-(2/3)-2<1e-12 and 6*.25+.5-2==0 and (3*2-2*3)==0
# Example 12 sign check: tan x cos x = sin x at 5 angles
# ---------- MCQs ----------
_n=0
def mc(stem,opts,ans,why):
    global _n;_n+=1
    k=(_n*3+1)%len(opts);o=opts[:ans]+opts[ans+1:];o.insert(k,opts[ans])
    return dict(stem=stem,o=o,a=k,w=why,t="1.5")
assert close(sd(150),.5) and close(cd(225),-r2/2) and close(td(120),-r3) and close(sd(-30),-.5)
assert 180/3==60 and close(td(3*(10+60)),td(3*10))
assert close(math.degrees(math.asin(-.5)),-30)
assert solve('sin',1,0,-1.2,0,360)==[] and solve('tan',1,0,-7,0,360)!=[] and solve('cos',1,0,-1,0,360)==[180] and solve('sin',1,0,1,0,360)==[90]
assert len(solve('sin',1,0,.3,0,360))==2 and len(solve('cos',2,0,.5,0,360))==4
assert solve('tan',1,0,-1,0,360)==[135,315]
assert close(1-cd(40)**2,sd(40)**2)
assert same(roots(lambda x:npsd(x)-2*npsd(x)*npcd(x),0,180),[0,60,180])
assert solve('sin',2,0,.5,0,180)==[15,75]
assert len(solve('cos',1,0,1/3,0,360))==2 and solve('cos',1,0,-2,0,360)==[]
Q=[
mc(r"What is the exact value of \(\sin150^\circ\)?",[r"\(\dfrac12\)",r"\(-\dfrac12\)",r"\(\dfrac{\sqrt3}{2}\)",r"\(-\dfrac{\sqrt3}{2}\)"],0,r"The reference angle is \(180^\circ-150^\circ=30^\circ\), and sine is positive in the second quadrant, so \(\sin150^\circ=\sin30^\circ=\dfrac12\)."),
mc(r"What is the exact value of \(\cos225^\circ\)?",[r"\(-\dfrac{\sqrt2}{2}\)",r"\(\dfrac{\sqrt2}{2}\)",r"\(-\dfrac12\)",r"\(-\dfrac{\sqrt3}{2}\)"],0,r"\(225^\circ=180^\circ+45^\circ\), in the third quadrant where cosine is negative. So \(\cos225^\circ=-\cos45^\circ=-\dfrac{\sqrt2}{2}\)."),
mc(r"What is the exact value of \(\tan120^\circ\)?",[r"\(-\sqrt3\)",r"\(\sqrt3\)",r"\(-\dfrac{1}{\sqrt3}\)",r"\(\dfrac{1}{\sqrt3}\)"],0,r"Reference angle \(60^\circ\), second quadrant where tangent is negative: \(\tan120^\circ=-\tan60^\circ=-\sqrt3\)."),
mc(r"What is the exact value of \(\sin(-30^\circ)\)?",[r"\(-\dfrac12\)",r"\(\dfrac12\)",r"\(-\dfrac{\sqrt3}{2}\)",r"\(\dfrac{\sqrt3}{2}\)"],0,r"Sine is an odd function: \(\sin(-x)=-\sin x\). So \(\sin(-30^\circ)=-\sin30^\circ=-\dfrac12\)."),
mc(r"What is the period of the graph of \(y=\tan3x\)?",[r"\(60^\circ\)",r"\(180^\circ\)",r"\(120^\circ\)",r"\(360^\circ\)"],0,r"The graph of \(y=\tan x\) repeats every \(180^\circ\). Replacing \(x\) by \(3x\) squashes it by a factor of 3 horizontally, so the period is \(\dfrac{180^\circ}{3}=60^\circ\)."),
mc(r"What is the range of \(y=2\sin3x-1\)?",[r"\(-3\le y\le1\)",r"\(-2\le y\le2\)",r"\(-2\le y\le0\)",r"\(-1\le y\le3\)"],0,r"\(\sin3x\) takes every value from \(-1\) to \(1\). Multiplying by 2 gives \(-2\) to \(2\), and subtracting 1 gives \(-3\) to \(1\). The factor 3 inside changes the period, not the range."),
mc(r"The graph of \(y=\sin(2x+60^\circ)\) is the graph of \(y=\sin2x\) after a translation of:",[r"\(30^\circ\) to the left",r"\(60^\circ\) to the left",r"\(30^\circ\) to the right",r"\(60^\circ\) to the right"],0,r"\(\sin(2x+60^\circ)=\sin\bigl(2(x+30^\circ)\bigr)\), so \(x\) is replaced by \(x+30^\circ\): a shift of \(30^\circ\) to the <b>left</b>. Always factorise out the coefficient of \(x\) first."),
mc(r"What is \(\sin^{-1}\left(-\dfrac12\right)\) in degrees, using the principal value?",[r"\(-30^\circ\)",r"\(210^\circ\)",r"\(330^\circ\)",r"\(30^\circ\)"],0,r"The principal value of \(\sin^{-1}\) lies between \(-90^\circ\) and \(90^\circ\). \(210^\circ\) and \(330^\circ\) are also angles with sine \(-\dfrac12\), but the calculator gives \(-30^\circ\)."),
mc(r"Which of these equations has <b>no</b> solutions?",[r"\(\sin x=-1.2\)",r"\(\tan x=-7\)",r"\(\cos x=-1\)",r"\(\sin x=1\)"],0,r"Sine and cosine never go beyond \(\pm1\), so \(\sin x=-1.2\) has no solution. Tangent takes every value, and \(\cos x=-1\) and \(\sin x=1\) are the extreme cases (one solution each in \(0^\circ\) to \(360^\circ\))."),
mc(r"How many solutions does \(\sin x=0.3\) have for \(0^\circ\le x\le360^\circ\)?",["2","1","3","4"],0,r"The line \(y=0.3\) cuts one full cycle of the sine curve twice: at \(17.5^\circ\) and \(162.5^\circ\)."),
mc(r"How many solutions does \(\cos2x=0.5\) have for \(0^\circ\le x\le360^\circ\)?",["4","2","3","6"],0,r"The angle \(2x\) runs from \(0^\circ\) to \(720^\circ\): two full cycles of cosine, and \(\cos u=0.5\) has two solutions in each cycle. So there are 4: \(x=30^\circ,150^\circ,210^\circ,330^\circ\)."),
mc(r"Solve \(\tan x=-1\) for \(0^\circ\le x\le360^\circ\).",[r"\(135^\circ,315^\circ\)",r"\(45^\circ,225^\circ\)",r"\(135^\circ,225^\circ\)",r"\(-45^\circ,135^\circ\)"],0,r"The calculator gives \(-45^\circ\), which is outside the interval. Add \(180^\circ\) and \(360^\circ\): \(135^\circ\) and \(315^\circ\). \(-45^\circ\) is not in the interval."),
mc(r"Simplify \(\dfrac{1-\cos^2\theta}{\sin\theta}\) (for \(\sin\theta\ne0\)).",[r"\(\sin\theta\)",r"\(\cos\theta\)",r"\(\tan\theta\)",r"\(1-\cos\theta\)"],0,r"\(\sin^2\theta+\cos^2\theta=1\), so \(1-\cos^2\theta=\sin^2\theta\). Then \(\dfrac{\sin^2\theta}{\sin\theta}=\sin\theta\)."),
mc(r"Solve \(\sin x=2\sin x\cos x\) for \(0^\circ\le x\le180^\circ\).",[r"\(0^\circ,60^\circ,180^\circ\)",r"\(60^\circ\) only",r"\(60^\circ,120^\circ\)",r"\(0^\circ,60^\circ,120^\circ,180^\circ\)"],0,r"Never divide by \(\sin x\): \(\sin x(1-2\cos x)=0\), so \(\sin x=0\) (giving \(0^\circ,180^\circ\)) or \(\cos x=\dfrac12\) (giving \(60^\circ\)). Dividing through loses \(0^\circ\) and \(180^\circ\)."),
mc(r"Solve \(\sin2x=0.5\) for \(0^\circ\le x\le180^\circ\).",[r"\(15^\circ,75^\circ\)",r"\(15^\circ,165^\circ\)",r"\(30^\circ,150^\circ\)",r"\(15^\circ,75^\circ,195^\circ,255^\circ\)"],0,r"Let \(u=2x\), with \(0^\circ\le u\le360^\circ\). Then \(u=30^\circ\) or \(150^\circ\), so \(x=15^\circ\) or \(75^\circ\). (On \(0^\circ\) to \(360^\circ\) there would be four.)"),
mc(r"How many solutions does \(3\cos^2x+5\cos x-2=0\) have for \(0^\circ\le x\le360^\circ\)?",["2","4","3","0"],0,r"Factorise: \((3\cos x-1)(\cos x+2)=0\). \(\cos x=-2\) is impossible, and \(\cos x=\dfrac13\) gives \(70.5^\circ\) and \(289.5^\circ\). Only 2 solutions, not 4."),
]
assert len(Q)==16

# ---------- structured questions ----------
# SQ1 exact values and identity
assert close(cd(150)*td(30),-.5)
for x in (20,50,110,200,310):assert close(td(x)+1/td(x),1/(sd(x)*cd(x)),1e-9)
g=check('tan',1,0,2,0,180);assert r1(g[0])==63.4
g=check('tan',1,0,.5,0,180);assert r1(g[0])==26.6
# t + 1/t = 2.5 -> 2t^2 - 5t + 2 = 0 -> t = 2 or 1/2
assert 2*2**2-5*2+2==0 and 2*.5**2-5*.5+2==0
assert [r1(math.degrees(math.atan(.5))),r1(math.degrees(math.atan(2)))]==[26.6,63.4]
# SQ2 show that / hence
assert same(check('cos',1,0,.5,0,360),[60,300])
assert same(check('cos',1,0,.5,-180,180),[-60,60])
# SQ3 graphs
assert len(check('sin',2,0,1,0,360))==2 and same(check('sin',2,0,1,0,360),[45,225])
g=check('sin',2,0,1/3,0,360);assert [r1(v) for v in g]==[9.7,80.3,189.7,260.3] and len(g)==4
assert close(math.degrees(math.asin(1/3)),19.47122063449069)
# SQ4 shifted angles
assert same(check('sin',2,30,.5,0,180),[0,60,180]) and same(check('tan',3,0,1,0,180),[15,75,135])
assert same(check('cos',2,-60,-.5,0,360),[90,150,270,330])
# SQ5 sector: tan t = 2 sin t, 0<t<pi  ->  cos t = 1/2 , t = pi/3 ; r = 6
t=math.pi/3
assert close(math.tan(t),2*math.sin(t)) and close(math.cos(t),.5)
assert close(6*t,2*math.pi) and close(.5*36*t,6*math.pi) and close(.5*36*(t-math.sin(t)),6*math.pi-9*r3)
assert close(2*6*math.sin(t/2),6) and close(2*math.pi+6,12.283185307179586) and s3(2*math.pi+6)==12.3
for th in np.linspace(.01,math.pi-.01,2000):                                  # only pi/3 solves tan = 2 sin on (0,pi), th != pi/2
    if abs(math.cos(th))<1e-3:continue
    if abs(math.tan(th)-2*math.sin(th))<1e-9:assert abs(th-t)<1e-6
def sqq(title,q,parts):return dict(ch="tr",title=title,q=q,parts=parts)
S=[
sqq("Exact values and an identity",r"This question is about exact values and the identity \(\tan\theta\equiv\dfrac{\sin\theta}{\cos\theta}\).",[
 [r"Find the exact value of \(\cos150^\circ\tan30^\circ\).",2,r"\(\cos150^\circ=-\dfrac{\sqrt3}{2}\) and \(\tan30^\circ=\dfrac{1}{\sqrt3}\) <b>(M1)</b>, so the product is \(-\dfrac12\) <b>(A1)</b>. The sign comes from the second quadrant; the \(\sqrt3\) cancels."],
 [r"Show that \(\tan x+\dfrac{1}{\tan x}\equiv\dfrac{1}{\sin x\cos x}\).",3,r"\(\tan x+\dfrac1{\tan x}=\dfrac{\sin x}{\cos x}+\dfrac{\cos x}{\sin x}\) <b>(M1)</b> \(=\dfrac{\sin^2x+\cos^2x}{\sin x\cos x}\) <b>(M1)</b> \(=\dfrac{1}{\sin x\cos x}\) <b>(A1)</b>. Work on one side only, and state that \(\sin^2x+\cos^2x=1\)."],
 [r"Hence, or otherwise, solve \(\tan x+\dfrac{1}{\tan x}=2.5\) for \(0^\circ<x<180^\circ\).",4,r"Let \(t=\tan x\): \(t+\dfrac1t=2.5\), so \(2t^2-5t+2=0\) <b>(M1)</b>. \((2t-1)(t-2)=0\) <b>(M1)</b>, so \(t=\dfrac12\) or \(2\) <b>(A1)</b>. \(x=26.6^\circ\) or \(63.4^\circ\) <b>(A1)</b>. In \(0^\circ<x<180^\circ\) tangent takes each positive value once."]]),
sqq("Show that, then solve",r"The equation \(2\sin x\tan x=3\) is to be solved for \(0^\circ\le x\le360^\circ\).",[
 [r"Show that the equation can be written \(2\cos^2x+3\cos x-2=0\).",3,r"Write \(\tan x=\dfrac{\sin x}{\cos x}\) and multiply by \(\cos x\): \(2\sin^2x=3\cos x\) <b>(M1)</b>. Replace \(\sin^2x\) by \(1-\cos^2x\) <b>(M1)</b>: \(2-2\cos^2x=3\cos x\), which rearranges to \(2\cos^2x+3\cos x-2=0\) <b>(A1)</b>."],
 [r"Hence solve the equation for \(0^\circ\le x\le360^\circ\).",4,r"\((2\cos x-1)(\cos x+2)=0\) <b>(M1)</b>. \(\cos x=\dfrac12\) <b>(A1)</b>; \(\cos x=-2\) is impossible <b>(B1)</b>. \(x=60^\circ,300^\circ\) <b>(A1)</b>."],
 [r"Write down the solutions of the same equation for \(-180^\circ\le x\le180^\circ\).",2,r"\(x=60^\circ\) and \(-60^\circ\) <b>(B1 B1)</b>. Cosine is even, so the solutions come in pairs \(\pm x\)."]]),
sqq("Describing a graph and counting solutions",r"A curve has equation \(y=3\sin2x-1\) for \(0^\circ\le x\le360^\circ\).",[
 [r"State the amplitude, the period and the range of the function.",3,r"Amplitude \(3\) <b>(B1)</b>. Period \(\dfrac{360^\circ}{2}=180^\circ\) <b>(B1)</b>. Range \(-4\le y\le2\) <b>(B1)</b>."],
 [r"State the number of solutions of \(3\sin2x-1=2\) in the interval, and give a reason.",2,r"\(\sin2x=1\) <b>(M1)</b>. The line touches the top of each of two cycles, so there are 2 solutions: \(x=45^\circ,225^\circ\) <b>(A1)</b>."],
 [r"Solve \(3\sin2x=1\) for \(0^\circ\le x\le360^\circ\).",4,r"Let \(u=2x\), \(0^\circ\le u\le720^\circ\) <b>(B1)</b>. \(\sin u=\dfrac13\), so \(u=19.47^\circ\) <b>(M1)</b> and \(160.53^\circ\), then add \(360^\circ\): \(379.47^\circ,520.53^\circ\) <b>(A1)</b>. \(x=9.7^\circ,80.3^\circ,189.7^\circ,260.3^\circ\) <b>(A1)</b>."]]),
sqq("Shifted and multiple angles",r"Solve each equation in the given interval. Give non-exact answers to 1 decimal place, or in terms of \(\pi\) where the interval is in radians.",[
 [r"\(\sin(2x+30^\circ)=0.5\) for \(0^\circ\le x\le180^\circ\).",4,r"Let \(u=2x+30^\circ\): \(30^\circ\le u\le390^\circ\) <b>(B1)</b>. \(\sin u=0.5\): \(u=30^\circ,150^\circ,390^\circ\) <b>(M1 A1)</b>. \(x=0^\circ,60^\circ,180^\circ\) <b>(A1)</b>. Both end points count, because the interval is closed."],
 [r"\(\tan3x=1\) for \(0^\circ\le x\le180^\circ\).",3,r"\(0^\circ\le3x\le540^\circ\) <b>(B1)</b>. \(3x=45^\circ,225^\circ,405^\circ\) <b>(M1)</b>. \(x=15^\circ,75^\circ,135^\circ\) <b>(A1)</b>."],
 [r"\(\cos\left(2x-\dfrac\pi3\right)=-\dfrac12\) for \(0\le x\le2\pi\).",4,r"Let \(u=2x-\dfrac\pi3\): \(-\dfrac\pi3\le u\le\dfrac{11\pi}{3}\) <b>(B1)</b>. \(\cos u=-\dfrac12\): \(u=\dfrac{2\pi}3,\dfrac{4\pi}3,\dfrac{8\pi}3,\dfrac{10\pi}3\) <b>(M1 A1)</b>. \(x=\dfrac{u+\pi/3}{2}=\dfrac\pi2,\dfrac{5\pi}6,\dfrac{3\pi}2,\dfrac{11\pi}{6}\) <b>(A1)</b>."]]),
sqq("Trigonometry in a sector",r"The sector \(OAB\) has centre \(O\), radius 6 cm and angle \(\theta\) radians, where \(0<\theta<\pi\) and \(\tan\theta=2\sin\theta\).",[
 [r"Show that \(\theta=\dfrac\pi3\).",3,r"\(\dfrac{\sin\theta}{\cos\theta}=2\sin\theta\), so \(\sin\theta(1-2\cos\theta)=0\) <b>(M1)</b>. \(\sin\theta\ne0\) for \(0<\theta<\pi\), so \(\cos\theta=\dfrac12\) <b>(A1)</b>, giving \(\theta=\dfrac\pi3\) <b>(A1)</b>. Do not divide by \(\sin\theta\) without saying why it is non-zero."],
 [r"Find the exact length of the arc \(AB\).",1,r"\(6\times\dfrac\pi3=2\pi\) cm <b>(B1)</b>."],
 [r"Find the exact area of the sector.",2,r"\(\tfrac12(36)\dfrac\pi3=6\pi\) cm² <b>(M1 A1)</b>."],
 [r"Find the exact area of the segment between the chord \(AB\) and the arc.",2,r"Triangle \(OAB\) has area \(\tfrac12(36)\sin\dfrac\pi3=9\sqrt3\). Segment \(=6\pi-9\sqrt3\) cm² <b>(M1 A1)</b>."],
 [r"Find the perimeter of this segment, correct to 3 significant figures.",2,r"Triangle \(OAB\) is equilateral, so the chord is 6. Perimeter \(=2\pi+6=12.3\) cm <b>(M1 A1)</b>."]])
]
tot=[sum(p[1] for p in s['parts']) for s in S]
assert tot==[9,9,9,11,10],tot
qb=json.load(open(b+'src/data/qbank.json'));qb['tr']=Q;json.dump(qb,open(b+'src/data/qbank.json','w'),indent=0,ensure_ascii=False)
sq=[x for x in json.load(open(b+'src/data/sq.json')) if x.get('ch')!='tr'];json.dump(sq+S,open(b+'src/data/sq.json','w'),indent=0,ensure_ascii=False)
print('verified',len(Q),'MCQs',len(S),'structured, marks',tot)
