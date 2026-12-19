"""M1 Chapter 1 (Forces and equilibrium, code fe) content. Every number on the page is asserted here before the JSON is written.
Method: forces are (magnitude, angle) pairs; resultants and equilibrium are solved with the component equations, then each
answer is re-checked from first principles by (a) substituting back into SigmaX = SigmaY = 0, and (b) for friction limits,
by bisection on a net-force residual built directly from the force list (independent of the closed-form formulas used on the page).
g = 10 m/s^2 throughout (Cambridge 9709 Paper 4). Non-exact answers are given to 3 s.f., angles to 0.1 degree.
All questions are original."""
import json,math,os
from fractions import Fraction as F
b=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
g=10
rad=math.radians;deg=math.degrees
sin=lambda d:math.sin(rad(d));cos=lambda d:math.cos(rad(d));tan=lambda d:math.tan(rad(d))
def s3(x):
    v=float('%.3g'%x)
    return ('%g'%v)
def d1(x):return '%.1f'%x
def close(a,c,t=1e-9):return abs(a-c)<=t*max(1.0,abs(a),abs(c))
def T(s,**k):
    for a,v in k.items():s=s.replace('@'+a+'@',str(v))
    assert '@' not in s,s
    return s

# ---------- independent machinery ----------
def resultant(fs):
    X=sum(f*cos(a) for f,a in fs);Y=sum(f*sin(a) for f,a in fs)
    return X,Y,math.hypot(X,Y),deg(math.atan2(Y,X))%360
def bisect(fn,lo,hi,n=200):
    flo=fn(lo);fhi=fn(hi);assert flo*fhi<=0,(flo,fhi)
    for _ in range(n):
        m=(lo+hi)/2;fm=fn(m)
        if flo*fm<=0:hi=m;fhi=fm
        else:lo=m;flo=fm
    return (lo+hi)/2
def slope_net(P,W,th,mu,phi,tend):
    """net force along the slope (up positive) on a block on a rough plane at th, pulled up the slope direction by P at phi above the plane.
    tend=+1: block about to slide UP (friction acts down the slope); tend=-1: about to slide DOWN (friction up). Built from the force list."""
    R=W*cos(th)-P*sin(phi)
    along=P*cos(phi)-W*sin(th)-tend*mu*R
    return along
def P_slope(W,th,mu,phi,tend):
    return bisect(lambda P:slope_net(P,W,th,mu,phi,tend),0,10*W)
def P_slope_cf(W,th,mu,phi,tend):
    return W*(sin(th)+tend*mu*cos(th))/(cos(phi)+tend*mu*sin(phi))
# closed form vs bisection for every case used on the page (checked again below)
def check_slope(W,th,mu,phi):
    for tend in (1,-1):
        cf=P_slope_cf(W,th,mu,phi,tend)
        if cf<0:continue
        assert close(cf,P_slope(W,th,mu,phi,tend),1e-9),(W,th,mu,phi,tend)
    return P_slope_cf(W,th,mu,phi,1),P_slope_cf(W,th,mu,phi,-1)

# ---------- page examples ----------
# E2 components
assert close(20*cos(35),16.3830,1e-4) and close(20*sin(35),11.4715,1e-4) and close(20*sin(55),20*cos(35),1e-12)
assert s3(20*cos(35))=='16.4' and s3(20*sin(35))=='11.5'
# E3 perpendicular pair
assert math.hypot(12,5)==13 and d1(deg(math.atan(5/12)))=='22.6'
# E4 three forces
X,Y,R,A=resultant([(10,0),(8,60),(5,150)])
assert s3(X)=='9.67' and s3(Y)=='9.43' and s3(R)=='13.5' and d1(A)=='44.3',(X,Y,R,A)
# E5 two strings: W=50, alpha=30 (string 1, left), beta=50 (string 2, right)
W5,al,be=50,30,50
T1=W5*cos(be)/sin(al+be);T2=W5*cos(al)/sin(al+be)
assert s3(T1)=='32.6' and s3(T2)=='44'
assert close(-T1*cos(al)+T2*cos(be),0,1e-9) and close(T1*sin(al)+T2*sin(be),W5,1e-9)
# E6 unknown force and angle: 7 N at 0, 10 N at 120, P to balance
X,Y,R,A=resultant([(7,0),(10,120)]);Px,Py=-X,-Y
assert close(Px,-2,1e-9) and s3(math.hypot(Px,Py))=='8.89'
ang6=deg(math.atan(abs(Py)/abs(Px)));assert d1(ang6)=='77.0'
assert close(X+Px,0) and close(Y+Py,0)
# E7 given sin a = 3/5: horizontal 15 N, weight W, string at alpha to vertical
Tn=F(15)/F(3,5);assert Tn==25 and Tn*F(4,5)==20
# E8 level surface: block mass 4 kg, pulled 11 N at 30 above horizontal, mu 0.3
W8=40;P8=11;R8=W8-P8*sin(30);H8=P8*cos(30);lim8=0.3*R8
assert close(R8,34.5) and s3(H8)=='9.53' and close(lim8,10.35) and H8<lim8
assert 12*cos(30)>0.3*(W8-12*sin(30))   # with 12 N it would slide: 10.39 > 10.2
assert close(12*cos(30),10.3923,1e-5) and close(0.3*(40-6),10.2)
# E9 rough slope at rest: mass 5 kg, 25 degrees, mu 0.6
W9=50;th9=25;need9=W9*sin(th9);R9=W9*cos(th9);avail9=0.6*R9
assert s3(need9)=='21.1' and s3(R9)=='45.3' and s3(avail9)=='27.2' and need9<avail9 and tan(th9)<0.6
# E10 push at 30 below horizontal, W=60, mu=0.25: P cos30 = mu(60+P sin30)
W10=60;mu10=0.25
P10=mu10*W10/(cos(30)-mu10*sin(30));assert s3(P10)=='20.2'
assert close(P10*cos(30),mu10*(W10+P10*sin(30)),1e-9)
assert close(bisect(lambda P:P*cos(30)-mu10*(W10+P*sin(30)),0,1000),P10,1e-9)
assert tan(30)<1/mu10
# E11 slope with slanted pull: mass 3 kg, 30 deg, mu 0.3, phi 20
Pu,Pd=check_slope(30,30,0.3,20)
assert s3(Pd)=='8.61' and s3(Pu)=='21.9',(Pd,Pu)
# E12 least pull, level: W=60, mu=3/4
mu12=0.75;Pm=mu12*60/math.sqrt(1+mu12**2);assert close(Pm,36,1e-12) and d1(deg(math.atan(mu12)))=='36.9'
best=min((mu12*60/(cos(a/100)+mu12*sin(a/100)),a/100) for a in range(0,9000));assert abs(best[0]-36)<1e-4 and abs(best[1]-36.87)<0.01
# E13 contact force
assert math.hypot(24,7)==25 and d1(deg(math.atan(7/24)))=='16.3'
# E14 rod and string: weight 60 N at B, string at 40 above horizontal, rod horizontal
T14=60/sin(40);S14=T14*cos(40);assert s3(T14)=='93.3' and s3(S14)=='71.5'
assert close(S14,60/tan(40),1e-12)
# worked chain: mass 5 kg, 30 deg, mu 0.4, phi 20
Wc=50;thc=30;muc=0.4;phic=20
assert tan(thc)>muc                                   # slides when no P
Puc,Pdc=check_slope(Wc,thc,muc,phic)
assert s3(Pdc)=='9.56' and s3(Puc)=='39.3',(Pdc,Puc)
Pc=25;Rc=Wc*cos(thc)-Pc*sin(phic);Fc=Wc*sin(thc)-Pc*cos(phic)
assert s3(Rc)=='34.8' and s3(Fc)=='1.51' and Fc>0 and Fc<muc*Rc and s3(muc*Rc)=='13.9'
# at P=Pdc and Puc the net force is zero with F = mu R from the force list
for P,te in ((Pdc,-1),(Puc,1)):assert abs(slope_net(P,Wc,thc,muc,phic,te))<1e-9

# ---------- MCQs ----------
_n=0
def mc(stem,opts,ans,why):
    global _n;_n+=1
    k=(_n*3+1)%len(opts);o=opts[:ans]+opts[ans+1:];o.insert(k,opts[ans])
    un=lambda t:t.replace('&lt;','<').replace('&gt;','>')
    return dict(stem=un(stem),o=[un(x) for x in o],a=k,w=why,t="4.1")
Q=[]
# 1 horizontal component
v=20*cos(30);assert s3(v)=='17.3' and s3(20*sin(30))=='10'
Q.append(mc(r"A force of 20 N acts at \(30^\circ\) above the horizontal. What is its horizontal component?",[r"17.3 N","10 N","34.6 N","11.5 N"],0,
 r"The horizontal line touches the \(30^\circ\) angle, so the component along it uses cosine: \(20\cos30^\circ=17.3\) N. \(20\sin30^\circ=10\) N is the vertical component."))
# 2 angle to the vertical
v=8*sin(60);assert s3(v)=='6.93' and 8*cos(60)==4.000000000000001 or close(8*cos(60),4)
Q.append(mc(r"A force of 8 N acts at \(60^\circ\) to the vertical. What is its horizontal component?",[r"6.93 N","4 N","8 N","13.9 N"],0,
 r"The angle is measured from the vertical, so the vertical component is \(8\cos60^\circ=4\) N and the horizontal one is \(8\sin60^\circ=6.93\) N. Always ask which line the angle is measured from."))
# 3 resultant of perpendicular
assert math.hypot(9,12)==15
Q.append(mc(r"Two forces of 9 N and 12 N act at a point at right angles to each other. What is the magnitude of their resultant?",["15 N","21 N","3 N","10.5 N"],0,
 r"\(\sqrt{9^2+12^2}=15\) N. Adding the magnitudes (21 N) only works when the forces point the same way."))
# 4 direction of that resultant to the 12 N force
v=deg(math.atan(9/12));assert d1(v)=='36.9'
Q.append(mc(r"The 9 N and 12 N forces in the previous question act at right angles. What angle does their resultant make with the 12 N force?",[r"\(36.9^\circ\)",r"\(53.1^\circ\)",r"\(48.6^\circ\)",r"\(45^\circ\)"],0,
 r"The 9 N force is opposite the angle, the 12 N force is adjacent, so \(\tan\theta=\dfrac9{12}\) and \(\theta=36.9^\circ\). \(53.1^\circ\) is the angle with the 9 N force."))
# 5 equilibrant
assert math.hypot(6,8)==10
Q.append(mc(r"A particle is in equilibrium under the action of a 6 N force due east, an 8 N force due north and a third force \(P\). What is the magnitude of \(P\)?",["10 N","14 N","2 N","7 N"],0,
 r"The third force must balance the resultant of the other two, which has magnitude \(\sqrt{6^2+8^2}=10\) N, and it acts in the opposite direction."))
# 6 smooth slope force parallel
assert 30*sin(30)==15.000000000000002 or close(30*sin(30),15)
Q.append(mc(r"A particle of weight 30 N rests in equilibrium on a smooth plane inclined at \(30^\circ\) to the horizontal, held by a force acting up the plane. What is the magnitude of that force?",["15 N","26.0 N","30 N","10 N"],0,
 r"Resolving along the plane: \(P=30\sin30^\circ=15\) N. The component of the weight <b>along</b> the plane uses \(\sin\) of the plane's angle. \(30\cos30^\circ=26.0\) N is the component perpendicular to the plane."))
# 7 normal reaction on a smooth incline
assert close(40*cos(60),20)
Q.append(mc(r"A particle of mass 4 kg is at rest on a smooth plane inclined at \(60^\circ\) to the horizontal. Taking \(g=10\), what is the normal reaction?",["20 N","40 N","34.6 N","23.1 N"],0,
 r"Weight \(=40\) N. Perpendicular to the plane: \(R=40\cos60^\circ=20\) N. The reaction is less than the weight on a slope."))
# 8 pulled
assert close(50-20*sin(30),40)
Q.append(mc(r"A block of mass 5 kg rests on a horizontal table. A string pulls it with a force of 20 N at \(30^\circ\) above the horizontal and the block stays on the table. Taking \(g=10\), what is the normal reaction?",["40 N","50 N","32.7 N","60 N"],0,
 r"Resolving vertically: \(R+20\sin30^\circ=50\), so \(R=40\) N. The upward component of the pull takes some of the weight off the table."))
# 9 pushed
assert close(50+20*sin(30),60)
Q.append(mc(r"A block of mass 5 kg rests on a horizontal table. It is pushed by a force of 20 N acting at \(30^\circ\) below the horizontal. Taking \(g=10\), what is the normal reaction?",["60 N","40 N","50 N","67.3 N"],0,
 r"Resolving vertically: \(R=50+20\sin30^\circ=60\) N. A downward-slanting push adds to the weight."))
# 10 friction not limiting
Q.append(mc(r"A block of mass 2 kg rests on a rough horizontal surface with \(\mu=0.3\). A horizontal force of 4 N is applied and the block does not move. Taking \(g=10\), what is the friction force?",["4 N","6 N","0 N","20 N"],0,
 r"The block is in equilibrium, so friction balances the push: \(F=4\) N. The limiting value \(\mu R=0.3\times20=6\) N is only the <b>most</b> friction that can act, and \(F=\mu R\) is not used here."))
# 11 max horizontal force
Q.append(mc(r"For the block in the previous question, what is the greatest horizontal force that can be applied with the block still in equilibrium?",["6 N","20 N","2 N","0.3 N"],0,
 r"The block is on the point of moving when friction reaches its limit: \(F=\mu R=0.3\times20=6\) N. A force of 6 N is the greatest that leaves it at rest."))
# 12 angle of repose
v=deg(math.atan(0.75));assert d1(v)=='36.9'
Q.append(mc(r"A block on a rough plane is just about to slip when the plane is tilted to angle \(\theta\). The coefficient of friction is 0.75. What is \(\theta\)?",[r"\(36.9^\circ\)",r"\(53.1^\circ\)",r"\(41.4^\circ\)",r"\(48.6^\circ\)"],0,
 r"At the point of slipping \(mg\sin\theta=\mu mg\cos\theta\), so \(\tan\theta=\mu=0.75\) and \(\theta=36.9^\circ\). The mass cancels."))
# 13 friction at rest on slope
v=30*sin(20);assert s3(v)=='10.3' and 0.5*30*cos(20)>v
Q.append(mc(r"A particle of mass 3 kg rests on a rough plane inclined at \(20^\circ\) to the horizontal, with \(\mu=0.5\). Taking \(g=10\), what is the friction force?",["10.3 N","14.1 N","28.2 N","30 N"],0,
 r"The particle is at rest, so friction balances the component of weight down the plane: \(F=30\sin20^\circ=10.3\) N. The limiting value \(\mu R=0.5\times30\cos20^\circ=14.1\) N is larger, so the particle does not slip. Using \(\mu R\) here would be wrong."))
# 14 friction direction
Q.append(mc(r"A block on a rough slope is pulled up the slope by a force that is just large enough to make the block <b>about to slide up</b>. In which direction does friction act on the block?",["Down the slope","Up the slope","Perpendicular to the slope","It is zero"],0,
 r"Friction opposes the motion that would happen, so it acts <b>down</b> the slope. If the block were about to slide <b>down</b>, friction would act up the slope."))
# 15 third law
Q.append(mc(r"A book rests on a table. The Earth pulls the book downwards with its weight. Which force is the Newton's third law partner of the book's weight?",["The book pulling the Earth upwards","The table pushing the book upwards","The book pressing down on the table","The table's weight"],0,
 r"A third-law pair acts on <b>different</b> bodies and is of the same type. The Earth pulls the book, so the partner is the book pulling the Earth. The table's push on the book only balances the weight because the book is in equilibrium: that is not a third-law pair."))
# 16 symmetrical strings
assert close(60/(2*sin(30)),60)
Q.append(mc(r"A particle of weight 60 N hangs from two light strings which are attached to the same horizontal ceiling and each make \(30^\circ\) with it. What is the tension in each string?",["60 N","30 N","120 N","52.0 N"],0,
 r"By symmetry the tensions are equal. Resolving vertically: \(2T\sin30^\circ=60\), so \(T=60\) N. Each string's tension is as big as the weight even though the strings are only \(30^\circ\) from flat."))
assert len(Q)==16

# ---------- structured questions ----------
S=[]
def sqq(title,q,parts):return dict(ch="fe",title=title,q=q,parts=parts)
# SQ1 three forces in a plane
fs=[(10,0),(8,60),(6,150)];X,Y,R,A=resultant(fs)
assert s3(10*cos(0)+8*cos(60)+6*cos(150))=='8.8' and close(X,10+4-6*math.sqrt(3)/2) and close(Y,8*math.sqrt(3)/2+3)
assert s3(X)=='8.8' and s3(Y)=='9.93' and s3(R)=='13.3' and d1(A)=='48.4',(X,Y,R,A)
ang_below=A  # Q acts opposite: direction A+180 -> 48.4 below the negative x-axis
assert d1(A+180)=='228.4'
S.append(sqq("Three forces on a particle",r"Three forces of magnitudes 10 N, 8 N and 6 N act on a particle at the origin \(O\). In the \(x\)-\(y\) plane, the 10 N force acts along \(Ox\), the 8 N force acts at \(60^\circ\) anticlockwise from \(Ox\), and the 6 N force acts at \(150^\circ\) anticlockwise from \(Ox\).",[
 [r"Find the sum of the components of the three forces in the \(x\)-direction and in the \(y\)-direction.",4,
  T(r"\(X=10+8\cos60^\circ+6\cos150^\circ\) <b>(M1)</b> \(=10+4-5.196=@X@\) <b>(A1)</b>. \(Y=8\sin60^\circ+6\sin150^\circ\) <b>(M1)</b> \(=6.928+3=@Y@\) <b>(A1)</b>.",X=s3(X),Y=s3(Y))],
 [r"Find the magnitude of the resultant of the three forces and the angle it makes with \(Ox\).",3,
  T(r"\(R=\sqrt{8.80^2+9.93^2}=@R@\) N <b>(M1 A1)</b>. \(\tan\theta=\dfrac{9.93}{8.80}\), so \(\theta=@A@^\circ\) above \(Ox\) <b>(A1)</b>. Both components are positive, so the resultant is in the first quadrant.",R=s3(R),A=d1(A))],
 [r"A fourth force \(Q\) is now applied so that the particle is in equilibrium. State the magnitude of \(Q\) and its direction.",2,
  T(r"\(Q\) is equal and opposite to the resultant: magnitude @R@ N <b>(B1)</b>, acting at \(@A@^\circ\) below the negative \(x\)-direction (\(@B@^\circ\) anticlockwise from \(Ox\)) <b>(B1)</b>.",R=s3(R),A=d1(A),B=d1(A+180))]]))
# SQ2 string and horizontal force
W2=20;al2=35;T2s=W2/cos(al2);H2=W2*tan(al2)
assert s3(T2s)=='24.4' and s3(H2)=='14' and close(T2s*sin(al2),H2) and close(T2s*cos(al2),W2)
amax=deg(math.acos(20/30));assert d1(amax)=='48.2' and close(30*cos(amax),20)
Hmax=20*tan(amax);assert s3(Hmax)=='22.4' and close(math.hypot(30,0)*sin(amax),Hmax)
S.append(sqq("A particle pulled aside",r"A particle of weight 20 N hangs in equilibrium at the end of a light inextensible string whose other end is fixed to a point \(A\). A horizontal force of magnitude \(H\) N pulls the particle sideways until the string makes an angle of \(35^\circ\) with the downward vertical.",[
 [r"Draw a force diagram for the particle and find the tension in the string.",4,
  T(r"<b>(B1)</b> for a diagram with weight 20 N down, tension \(T\) along the string towards \(A\) and the horizontal force \(H\). Resolving vertically: \(T\cos35^\circ=20\) <b>(M1 A1)</b>, so \(T=@T@\) N <b>(A1)</b>.",T=s3(T2s))],
 [r"Find \(H\).",2,
  T(r"Resolving horizontally: \(H=T\sin35^\circ\) <b>(M1)</b> \(=20\tan35^\circ=@H@\) N <b>(A1)</b>. (Using the unrounded \(T\) keeps the answer accurate.)",H=s3(H2))],
 [r"The string will break if the tension exceeds 30 N. Find the greatest angle the string can make with the vertical, and the value of \(H\) at that angle.",4,
  T(r"\(T\cos\alpha=20\) with \(T=30\): \(\cos\alpha=\dfrac23\) <b>(M1 A1)</b>, so \(\alpha=@a@^\circ\) <b>(A1)</b>. \(H=30\sin\alpha=20\tan\alpha=@H@\) N <b>(A1)</b>.",a=d1(amax),H=s3(Hmax))]]))
# SQ3 rough horizontal, rope at angle
W3=80;mu3=0.4;a3=25
T3=mu3*W3/(cos(a3)+mu3*sin(a3));assert s3(T3)=='29.8'
assert close(T3*cos(a3),mu3*(W3-T3*sin(a3)),1e-9)
assert close(bisect(lambda t:t*cos(a3)-mu3*(W3-t*sin(a3)),0,200),T3,1e-9)
lift=W3/sin(a3);assert s3(lift)=='189'
Tm=mu3*W3/math.sqrt(1+mu3**2);am=deg(math.atan(mu3))
assert s3(Tm)=='29.7' and d1(am)=='21.8'
chk=min((mu3*W3/(cos(x/100)+mu3*sin(x/100)),x/100) for x in range(0,9000));assert abs(chk[0]-Tm)<1e-4 and abs(chk[1]-am)<0.01
S.append(sqq("Dragging a block with a rope",r"A block of mass 8 kg is on a rough horizontal floor. The coefficient of friction between the block and the floor is 0.4. The block is pulled along the floor by a light rope which makes an angle of \(25^\circ\) above the horizontal. The tension in the rope is \(T\) N. Take \(g=10\).",[
 [r"Show that the normal reaction is \((80-T\sin25^\circ)\) N.",2,
  r"Resolving vertically: \(R+T\sin25^\circ=8\times10\) <b>(M1)</b>, so \(R=80-T\sin25^\circ\) <b>(A1)</b> (given)."],
 [r"Find the value of \(T\) for which the block is about to move.",4,
  T(r"Limiting equilibrium: \(F=\mu R=0.4(80-T\sin25^\circ)\) <b>(B1)</b>. Resolving horizontally: \(T\cos25^\circ=F\) <b>(M1)</b>. \(T\cos25^\circ+0.4T\sin25^\circ=32\) <b>(A1)</b>, so \(T=@T@\) N <b>(A1)</b>.",T=s3(T3))],
 [r"Find the least tension which would lift the block off the floor if the rope stayed at \(25^\circ\).",2,
  T(r"The block leaves the floor when \(R=0\): \(T\sin25^\circ=80\) <b>(M1)</b>, \(T=@T@\) N <b>(A1)</b>.",T=s3(lift))],
 [r"The angle of the rope can now be changed. Find the angle that makes the tension needed to move the block as small as possible, and find that least tension.",3,
  T(r"Writing \(T=\dfrac{\mu W}{\cos\alpha+\mu\sin\alpha}\), the tension is least when \(\cos\alpha+\mu\sin\alpha\) is greatest, which happens when \(\tan\alpha=\mu=0.4\) <b>(M1)</b>: \(\alpha=@a@^\circ\) <b>(A1)</b>. Then \(T_{\min}=\dfrac{\mu W}{\sqrt{1+\mu^2}}=@T@\) N <b>(A1)</b>. It is slightly less than the \(@T0@\) N found at \(25^\circ\).",a=d1(am),T=s3(Tm),T0=s3(T3))]]))
# SQ4 rough slope, mass 6 kg, 20 deg, mu 0.5
W4=60;th4=20;mu4=0.5
F4=W4*sin(th4);R4=W4*cos(th4);L4=mu4*R4
assert s3(F4)=='20.5' and s3(R4)=='56.4' and s3(L4)=='28.2' and F4<L4
Pu4=W4*(sin(th4)+mu4*cos(th4));assert s3(Pu4)=='48.7'
assert close(Pu4,P_slope(W4,th4,mu4,0,1),1e-9) and close(Pu4,P_slope_cf(W4,th4,mu4,0,1))
rep=deg(math.atan(mu4));assert d1(rep)=='26.6'
S.append(sqq("A block on a rough plane",r"A block of mass 6 kg is at rest on a rough plane inclined at \(20^\circ\) to the horizontal. The coefficient of friction between the block and the plane is 0.5. Take \(g=10\).",[
 [r"Find the normal reaction and the friction force acting on the block.",3,
  T(r"Perpendicular to the plane: \(R=60\cos20^\circ=@R@\) N <b>(M1 A1)</b>. Parallel to the plane: \(F=60\sin20^\circ=@F@\) N <b>(A1)</b>.",R=s3(R4),F=s3(F4))],
 [r"Show that the block is not on the point of slipping.",2,
  T(r"Greatest friction available \(=\mu R=0.5\times@R@=@L@\) N <b>(M1)</b>. \(@F@\ &lt;\ @L@\), so friction has not reached its limit and the block is not about to slip <b>(A1)</b>.",R=s3(R4),L=s3(L4),F=s3(F4))],
 [r"A force \(P\) N acting up the plane, parallel to a line of greatest slope, is applied. Find the greatest value of \(P\) for which the block stays at rest.",4,
  T(r"The greatest \(P\) has the block about to slide up, so friction acts <b>down</b> the plane at its limit <b>(B1)</b>. Parallel to the plane: \(P=60\sin20^\circ+0.5R\) <b>(M1 A1)</b>. \(P=20.52+28.19=@P@\) N <b>(A1)</b>.",P=s3(Pu4))],
 [r"The plane is now tilted, with no force \(P\), until the block is about to slip. Find the angle of the plane at that moment.",2,
  T(r"Limiting equilibrium: \(\tan\theta=\mu=0.5\) <b>(M1)</b>, so \(\theta=@a@^\circ\) <b>(A1)</b>.",a=d1(rep))]]))
# SQ5 slope with slanted pull, mass 4 kg, 30, mu 0.25, cos phi 0.8
W5s=40;th5=30;mu5=0.25;ph5=deg(math.acos(0.8))
assert close(sin(ph5),0.6)
Pu5,Pd5=check_slope(W5s,th5,mu5,ph5)[0],check_slope(W5s,th5,mu5,ph5)[1]
assert s3(Pu5)=='30.2' and s3(Pd5)=='17.4',(Pu5,Pd5)
R5u=W5s*cos(th5)-0.6*Pu5;assert s3(R5u)=='16.5'
assert close(Pu5*0.8,W5s*sin(th5)+mu5*R5u,1e-9)
assert 40*(0.5+0.25*math.sqrt(3)/2)/0.95==Pu5 or close(40*(0.5+0.25*math.sqrt(3)/2)/0.95,Pu5)
assert close(40*(0.5-0.25*math.sqrt(3)/2)/(0.8-0.25*0.6),Pd5)
S.append(sqq("A slanted pull on a slope",r"A particle of mass 4 kg is on a rough plane inclined at \(30^\circ\) to the horizontal, with coefficient of friction 0.25. A force of magnitude \(P\) N acts on the particle at an angle \(\phi\) above the line of greatest slope, in the vertical plane containing that line and directed up the slope, where \(\cos\phi=0.8\) and \(\sin\phi=0.6\). Take \(g=10\).",[
 [r"Draw a force diagram for the particle when it is about to slide up the plane, and show that the normal reaction is \((20\sqrt3-0.6P)\) N.",3,
  r"<b>(B1)</b> for a diagram: weight 40 N down, \(P\) at \(\phi\) above the slope, \(R\) perpendicular to the plane, friction \(F\) <b>down</b> the plane. Perpendicular to the plane: \(R+P\sin\phi=40\cos30^\circ\) <b>(M1)</b>, so \(R=20\sqrt3-0.6P\) <b>(A1)</b>."],
 [r"Find the value of \(P\) for which the particle is about to slide up the plane.",4,
  T(r"Parallel to the plane: \(P\cos\phi=40\sin30^\circ+F\) <b>(M1 A1)</b> with \(F=0.25R\) <b>(M1)</b>. \(0.8P=20+0.25(20\sqrt3-0.6P)\), so \(0.95P=20+5\sqrt3\) and \(P=@P@\) N <b>(A1)</b>.",P=s3(Pu5))],
 [r"Find the value of \(P\) for which the particle is about to slide down the plane.",3,
  T(r"Friction now acts <b>up</b> the plane <b>(B1)</b>: \(P\cos\phi+F=40\sin30^\circ\) with \(F=0.25R\). \(0.8P+0.25(20\sqrt3-0.6P)=20\), so \(0.65P=20-5\sqrt3\) <b>(M1)</b> and \(P=@P@\) N <b>(A1)</b>.",P=s3(Pd5))]]))
tot=[sum(p[1] for p in s['parts']) for s in S]
assert tot==[9,10,11,11,10],tot

# extra verified values used in tool banks / page text
assert close(math.hypot(3,4),5)
# two strings tool: symmetric case T = W/(2 sin a)
for al_ in (20,30,45,60):
    t=50/(2*sin(al_));assert close(2*t*sin(al_),50)
# lift-off condition and jamming
assert close(60/sin(30),120)
# incline repose
for mu_ in (0.2,0.5,0.75,1.0):
    a=math.atan(mu_);assert close(sin(deg(a))-mu_*cos(deg(a)),0,1e-12)

qb=json.load(open(b+'src/m1/data/qbank.json'));qb['fe']=Q;json.dump(qb,open(b+'src/m1/data/qbank.json','w'),indent=0,ensure_ascii=False)
sq=[x for x in json.load(open(b+'src/m1/data/sq.json')) if x.get('ch')!='fe'];json.dump(sq+S,open(b+'src/m1/data/sq.json','w'),indent=0,ensure_ascii=False)
print('verified',len(Q),'MCQs',len(S),'structured, marks',tot)
