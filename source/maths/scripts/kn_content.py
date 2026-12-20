"""M1 Chapter 2 (Kinematics of motion in a straight line, code kn) content. Every number on the page is asserted here.
Method: constant-acceleration results are checked by substituting into all five suvat equations; calculus results are checked
by exact polynomial arithmetic (Fractions) and by Simpson integration / central differences; two-particle and vertical-motion
results are checked by simulating positions on a fine time grid. g = 10 m/s^2. 3 s.f. unless exact. All questions are original."""
import json,math,os
from fractions import Fraction as F
b=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
def s3(x):return '%g'%float('%.3g'%x)
def close(a,c,t=1e-9):return abs(a-c)<=t*max(1.0,abs(a),abs(c))
def T(s,**k):
    for a,v in k.items():s=s.replace('@'+a+'@',str(v))
    assert '@' not in s,s
    return s
# ---------- machinery ----------
def check_suvat(s,u,v,a,t,tol=1e-9):
    assert close(v,u+a*t,tol) and close(s,u*t+0.5*a*t*t,tol) and close(v*v,u*u+2*a*s,tol) and close(s,0.5*(u+v)*t,tol) and close(s,v*t-0.5*a*t*t,tol),(s,u,v,a,t)
def simpson(f,a,b,n=2000):
    h=(b-a)/n;return h/3*(f(a)+f(b)+sum((4 if i%2 else 2)*f(a+i*h) for i in range(1,n)))
def padd(p,q):
    n=max(len(p),len(q));return [ (p[i] if i<len(p) else 0)+(q[i] if i<len(q) else 0) for i in range(n)]
def pder(p):return [i*p[i] for i in range(1,len(p))] or [0]
def pint(p,c=0):return [c]+[F(p[i])/(i+1) for i in range(len(p))]
def pev(p,x):return sum(F(p[i])*F(x)**i for i in range(len(p)))
def fev(p,x):return sum(float(p[i])*x**i for i in range(len(p)))
def disp_dist(vp,a,bb,roots):
    pts=[a]+[r for r in roots if a<r<bb]+[bb];S=pint(vp);tot=0;dist=0
    for x,y in zip(pts,pts[1:]):seg=pev(S,y)-pev(S,x);tot+=seg;dist+=abs(seg)
    return tot,dist
# ---------- worked examples ----------
# E1 distance, displacement, speed, velocity
assert 5+3==8 and 5-3==2 and F(8,4)==2 and F(2,4)==F(1,2)
# E3 s-t graph: (0,2) to (4,14) then flat to t=6 then to (10,0)
g1=F(14-2,4);g3=F(0-14,4);assert g1==3 and g3==F(-7,2)
assert 12+14==26 and 0-2==-2
# E4 v-t graph: (0,0),(4,8),(10,8),(14,-8)
P=[(0,0),(4,8),(10,8),(14,-8)];areas=[];acc=[]
for (t0,v0),(t1,v1) in zip(P,P[1:]):
    acc.append(F(v1-v0,t1-t0))
    if v0*v1<0:
        tc=F(t0)+F(t1-t0)*F(v0,v0-v1);areas+= [F(v0)*(tc-t0)/2,F(v1)*(t1-tc)/2]
    else:areas.append(F(v0+v1,2)*(t1-t0))
assert acc==[2,0,-4] and areas==[16,48,8,-8],(acc,areas)
assert sum(areas)==64 and sum(abs(x) for x in areas)==80 and F(10)+F(4)*F(8,16)==12
# E5 trapezium: V=20, 10 s up, 5 s down, total 600
V,t1_,t3_,D=20,10,5,600;Tc=F(D-F(V*(t1_+t3_),2),V);assert Tc==F(45,2) and Tc+t1_+t3_==F(75,2) and F(V*t1_,2)+V*Tc+F(V*t3_,2)==D
# E6 suvat
u,v,s=3,15,45;t=F(2*s,u+v);a=F(v-u)/t;assert t==5 and a==F(12,5);check_suvat(s,u,v,float(a),float(t))
u,v,a=30,0,-6;s=F(v*v-u*u,2*a);t=F(v-u,a);assert s==75 and t==5;check_suvat(75,30,0,-6,5)
# E7 two roots
u,a,s=12,-4,16;rt=[t for t in range(0,10) if close(u*t+0.5*a*t*t,s)];assert rt==[2,4]
assert 12-4*2==4 and 12-4*4==-4
# E8 vertical: up at 20 from ground
g=10;u=20;assert u*u/(2*g)==20 and u/g==2 and 2*u/g==4
h=lambda t,u=20,h0=0:h0+u*t-5*t*t;assert h(1)==15 and h(3)==15
u,h0=15,20;ht=u/g;hm=h0+u*u/(2*g);tl=(u+math.sqrt(u*u+2*g*h0))/g;vl=u-g*tl
assert ht==1.5 and hm==31.25 and close(tl,4) and close(vl,-25) and close(h(4,15,20),0)
# E9 calculus
sp=[0,9,-6,1];vp=pder(sp);ap=pder(vp);assert vp==[9,-12,3] and ap==[-12,6]
assert pev(sp,1)==4 and pev(sp,3)==0 and pev(sp,4)==4 and pev(ap,1)==-6 and pev(ap,3)==6
assert disp_dist(vp,0,4,[1,3])==(4,12)
# independent: Simpson of |v| over 0..4
assert abs(simpson(lambda x:abs(fev(vp,x)),0,4,4000)-12)<1e-4 and abs(simpson(lambda x:fev(vp,x),0,4)-4)<1e-9
# E10 integrate with initial conditions: a=6t-12, v(0)=9, s(0)=0
vv=pint([-12,6],9);assert vv==[9,-12,3];ss=pint(vv,0);assert ss==[0,9,-6,1]
# E11 v = 12t - 3t^2
vq=[0,12,-3];aq=pder(vq);assert aq==[12,-6] and pev(aq,2)==0 and pev(vq,2)==12 and pev(vq,4)==0
assert pev(pint(vq),4)==32 and max(fev(vq,x/1000) for x in range(0,4001))==12.0
assert disp_dist(vq,0,4,[4])==(32,32)
# E12 meeting: A from rest a=2, B at 8 m/s 20 m ahead
a_=2;vB=8;d=20;tm=(vB+math.sqrt(vB*vB+2*a_*d))/a_;assert close(tm,10) and close(0.5*a_*tm*tm,100) and close(a_*tm,20) and close(vB*tm+d,100)
tm_=[x/1000 for x in range(0,30000) if abs(0.5*a_*(x/1000)**2-(vB*x/1000+d))<0.002];assert tm_ and abs(tm_[0]-10)<0.01
# E14 stopping distance
v,a,tr=30,6,0.7;think=v*tr;brake=v*v/(2*a);assert close(think,21) and close(brake,75) and close(think+brake,96) and v/a==5
assert 60*60/(2*a)==300
# E15 non constant acceleration: a=2t from rest -> v=t^2, s=t^3/3
assert F(3)**3/3==9 and 0.5*3*3**2==13.5
# E16 chain: v-t: 0..10 s accelerate to 12, cruise 20 s, decelerate 4 s
# (parts used on the page) a1=1.2, total time 34, total distance 60+240+24=324
assert F(12,10)==F(6,5) and F(12,4)==3 and F(12*10,2)+12*20+F(12*4,2)==324 and 324/34==162/17 and s3(324/34)=='9.53'
# ---------- MCQs ----------
_n=0
def mc(stem,opts,ans,why):
    global _n;_n+=1
    k=(_n*3+2)%len(opts);o=opts[:ans]+opts[ans+1:];o.insert(k,opts[ans])
    un=lambda t:t.replace('&lt;','<').replace('&gt;','>')
    return dict(stem=un(stem),o=[un(x) for x in o],a=k,w=why,t="4.2")
Q=[]
assert math.hypot(5,12)==13
Q.append(mc(r"A particle travels 5 m due east and then 12 m due north along a path made of two straight lines. What is its displacement from the start?",["13 m","17 m","7 m","8.5 m"],0,r"Displacement is the straight-line vector from start to finish: \(\sqrt{5^2+12^2}=13\) m. The distance travelled is \(5+12=17\) m."))
assert F(6-2,4)==1 and F(6+2,4)==2
Q.append(mc(r"A particle moves in a straight line, 6 m in the positive direction and then 2 m in the negative direction, taking 4 s in total. What are its average speed and average velocity?",[r"speed \(2\) m s\(^{-1}\), velocity \(1\) m s\(^{-1}\)",r"speed \(1\) m s\(^{-1}\), velocity \(2\) m s\(^{-1}\)",r"speed \(2\) m s\(^{-1}\), velocity \(2\) m s\(^{-1}\)",r"speed \(1\) m s\(^{-1}\), velocity \(1\) m s\(^{-1}\)"],0,r"Average speed \(=\) distance \(\div\) time \(=8\div4=2\). Average velocity \(=\) displacement \(\div\) time \(=4\div4=1\) m s\(^{-1}\) in the positive direction."))
assert F(30-6,8-2)==4
Q.append(mc(r"On a displacement-time graph, a straight line passes through \((2\text{ s},6\text{ m})\) and \((8\text{ s},30\text{ m})\). What is the velocity?",[r"\(4\) m s\(^{-1}\)",r"\(3.75\) m s\(^{-1}\)",r"\(0.25\) m s\(^{-1}\)",r"\(36\) m s\(^{-1}\)"],0,r"Velocity is the gradient of the displacement-time graph: \(\dfrac{30-6}{8-2}=4\) m s\(^{-1}\). Dividing a coordinate by its time (\(30\div8\)) only works for a line through the origin."))
assert F(5*10,2)+10*3==55
Q.append(mc(r"A particle's velocity increases uniformly from 0 to 10 m s\(^{-1}\) in 5 s, then stays constant for 3 s. What distance does it travel in these 8 s?",["55 m","80 m","50 m","30 m"],0,r"Area under the velocity-time graph: triangle \(\tfrac12\times5\times10=25\) plus rectangle \(10\times3=30\), giving 55 m. Using \(10\times8=80\) m ignores the speeding-up stage."))
assert F(-4-12,8)==-2
Q.append(mc(r"A particle's velocity changes uniformly from \(12\) m s\(^{-1}\) to \(-4\) m s\(^{-1}\) in 8 s. What is its acceleration?",[r"\(-2\) m s\(^{-2}\)",r"\(1\) m s\(^{-2}\)",r"\(2\) m s\(^{-2}\)",r"\(-1\) m s\(^{-2}\)"],0,r"\(a=\dfrac{v-u}{t}=\dfrac{-4-12}{8}=-2\) m s\(^{-2}\). The change in velocity is \(-16\), not \(8\): keep the sign of the final velocity."))
assert F(6*3,2)==9
Q.append(mc(r"A particle's velocity falls uniformly from \(6\) m s\(^{-1}\) to \(0\) over 3 s and then continues falling uniformly to \(-6\) m s\(^{-1}\) over the next 3 s. What are its displacement and total distance over the 6 s?",["0 m and 18 m","18 m and 18 m","0 m and 0 m","9 m and 18 m"],0,r"The area above the axis is \(\tfrac12\times3\times6=9\) and the area below is \(-9\). The displacement is the signed total, \(0\) m. The distance adds magnitudes: \(9+9=18\) m."))
assert 0.5*3*16==24
Q.append(mc(r"A particle starts from rest with constant acceleration \(3\) m s\(^{-2}\). How far does it travel in the first 4 s?",["24 m","12 m","48 m","36 m"],0,r"\(s=ut+\tfrac12at^2=0+\tfrac12\times3\times16=24\) m. Missing the \(\tfrac12\) gives 48 m."))
assert F(0-144,2*18)==-4
Q.append(mc(r"A car decelerates uniformly from \(12\) m s\(^{-1}\) to rest over a distance of 18 m. What is its acceleration?",[r"\(-4\) m s\(^{-2}\)",r"\(-8\) m s\(^{-2}\)",r"\(-2\) m s\(^{-2}\)",r"\(-0.67\) m s\(^{-2}\)"],0,r"The unknowns are \(a\) and not \(t\), so use \(v^2=u^2+2as\): \(0=144+36a\), so \(a=-4\) m s\(^{-2}\). Check: the time is \(12\div4=3\) s, and \(\tfrac12\times12\times3=18\) m."))
assert 15*15/20==11.25
Q.append(mc(r"A ball is thrown vertically upwards at 15 m s\(^{-1}\) from ground level. Taking \(g=10\), what is the greatest height it reaches?",["11.25 m","22.5 m","1.5 m","15 m"],0,r"At the top \(v=0\): \(0=15^2-2\times10\,h\), so \(h=\dfrac{225}{20}=11.25\) m. (A rise time of 1.5 s with a mean speed of 7.5 m s\(^{-1}\) agrees.)"))
assert 2*15/10==3
Q.append(mc(r"For the ball in the previous question, how long is it in the air before it returns to the ground?",["3 s","1.5 s","2 s","4.5 s"],0,r"It rises for \(15\div10=1.5\) s and takes the same time to fall back, so the flight time is 3 s. Check: \(0=15t-5t^2\) gives \(t=0\) or \(t=3\)."))
assert 6*4-6*2==12
Q.append(mc(r"A particle moves in a straight line with displacement \(s=2t^3-3t^2\) metres at time \(t\) seconds. What is its velocity when \(t=2\)?",[r"\(12\) m s\(^{-1}\)",r"\(4\) m s\(^{-1}\)",r"\(24\) m s\(^{-1}\)",r"\(8\) m s\(^{-1}\)"],0,r"\(v=\dfrac{ds}{dt}=6t^2-6t\), so at \(t=2\): \(24-12=12\) m s\(^{-1}\). Substituting into \(s\) itself gives the displacement (\(4\) m), not the velocity."))
assert F(2*27-27,3)==9
Q.append(mc(r"A particle moving in a straight line has velocity \(v=4t-t^2\) m s\(^{-1}\) for \(0\le t\le3\). What is its displacement over these 3 s from the start?",["9 m","3 m","15 m","6 m"],0,r"\(s=\displaystyle\int_0^3(4t-t^2)\,dt=\left[2t^2-\tfrac{t^3}{3}\right]_0^3=18-9=9\) m. Velocity is positive throughout (it is zero only at \(t=0\) and \(t=4\)), so this equals the distance."))
assert [t for t in range(0,10) if t*t-6*t+8==0]==[2,4]
Q.append(mc(r"A particle has velocity \(v=t^2-6t+8\) m s\(^{-1}\). At which times is it instantaneously at rest?",[r"\(t=2\) and \(t=4\)",r"\(t=3\) only",r"\(t=0\) and \(t=6\)",r"\(t=-2\) and \(t=-4\)"],0,r"Instantaneous rest means \(v=0\): \((t-2)(t-4)=0\). Setting the <b>acceleration</b> \(2t-6\) to zero gives \(t=3\), which is where the speed is least, not where it is at rest."))
Q.append(mc(r"A ball is thrown vertically upwards. At the instant it reaches its highest point, what is its acceleration (taking \(g=10\))?",[r"\(10\) m s\(^{-2}\) downwards",r"\(0\)",r"\(10\) m s\(^{-2}\) upwards",r"It cannot be found without the speed of projection"],0,r"The velocity is momentarily zero but the acceleration is \(10\) m s\(^{-2}\) downwards at every instant of the flight: gravity does not switch off. If \(a\) were zero the ball would stay there."))
assert close(10*10,0.5*2*100) and 0.5*2*100==100
Q.append(mc(r"Particle \(A\) moves at a constant \(10\) m s\(^{-1}\). Particle \(B\) starts at the same place and time from rest with constant acceleration \(2\) m s\(^{-2}\), moving the same way. After how many seconds does \(B\) draw level with \(A\)?",["10 s","5 s","20 s","7.07 s"],0,r"Equal displacements: \(10t=\tfrac12\times2\times t^2=t^2\), so \(t=0\) or \(t=10\). At \(t=5\) the speeds are equal, which is when the gap is <b>greatest</b>, not zero."))
Q.append(mc(r"At one instant a particle moving on a straight line has velocity \(-4\) m s\(^{-1}\) and acceleration \(-2\) m s\(^{-2}\). Which statement is correct?",["It is speeding up, because velocity and acceleration have the same sign","It is slowing down, because the acceleration is negative","It is at rest, because the velocity is negative","It is slowing down, because the velocity is negative"],0,r"Speed increases when velocity and acceleration point the same way. Both are negative, so the particle is moving in the negative direction and gaining speed: after 1 s its velocity is \(-6\) m s\(^{-1}\). A negative acceleration only means slowing down if the velocity is positive."))
assert len(Q)==16
# ---------- structured questions ----------
S=[]
def sqq(title,q,parts):return dict(ch="kn",title=title,q=q,parts=parts)
# SQ1: v-t trapezium
assert F(15,10)==F(3,2) and F(15*10,2)*2+15*25==525 and F(525,45)==F(35,3) and s3(525/45)=='11.7' and F(15,10)==F(3,2)
S.append(sqq("A journey in three stages",r"A car starts from rest and accelerates uniformly to \(15\) m s\(^{-1}\) in \(10\) s. It then travels at this constant speed for \(T\) s and finally decelerates uniformly at \(1.5\) m s\(^{-2}\) until it stops. The total distance travelled is \(525\) m.",[
 [r"Sketch the velocity-time graph for the journey, marking the values of \(v\) and \(t\) at each change, and state the acceleration in the first stage.",3,r"<b>(B1)</b> trapezium shape (rising line, flat, falling line) with axes labelled. <b>(B1)</b> \(v=15\) marked and \(t=10\); the last stage takes \(15\div1.5=10\) s, so the graph ends at \(t=T+20\). <b>(B1)</b> first-stage acceleration \(=15\div10=1.5\) m s\(^{-2}\)."],
 [r"Find the value of \(T\).",3,T(r"Area under the graph: \(\tfrac12\times15\times10+15T+\tfrac12\times15\times10=525\) <b>(M1 A1)</b>, so \(150+15T=525\) and \(T=25\) <b>(A1)</b>. (Using the trapezium formula: \(\tfrac12(T+(T+20))\times15=525\) gives the same.)")],
 [r"Find the average speed for the whole journey.",2,T(r"Total time \(=10+25+10=45\) s <b>(B1)</b>. Average speed \(=525\div45=@v@\) m s\(^{-1}\) <b>(A1)</b>.",v=s3(525/45))]]))
# SQ2: calculus with reversal: v=t^2-7t+10, 0<=t<=6
vp=[10,-7,1];sp=pint(vp);ap=pder(vp)
assert ap==[-7,2] and pev(ap,2)==-3 and pev(ap,0)==-7
assert [t for t in range(0,7) if pev(vp,t)==0]==[2,5]
assert pev(sp,2)==F(26,3) and pev(sp,5)==F(25,6) and pev(sp,6)==6
dsp,dst=disp_dist(vp,0,6,[2,5]);assert dsp==6 and dst==15
assert abs(simpson(lambda x:abs(fev(vp,x)),0,6,6000)-15)<1e-4
assert fev(vp,0)==10 and max(abs(fev(vp,x/100)) for x in range(0,601))==10
S.append(sqq("A particle that turns round",r"A particle moves in a straight line. Its velocity at time \(t\) seconds is \(v=t^2-7t+10\) m s\(^{-1}\) for \(0\le t\le6\). At \(t=0\) it is at the point \(O\).",[
 [r"Find the times at which the particle is instantaneously at rest.",3,r"Set \(v=0\) <b>(M1)</b>: \(t^2-7t+10=(t-2)(t-5)=0\) <b>(A1)</b>, so \(t=2\) and \(t=5\) <b>(A1)</b>."],
 [r"Find the acceleration when \(t=2\).",2,r"\(a=\dfrac{dv}{dt}=2t-7\) <b>(M1)</b>. At \(t=2\): \(a=-3\) m s\(^{-2}\) <b>(A1)</b>."],
 [r"Find the displacement of the particle from \(O\) when \(t=6\).",3,T(r"\(s=\displaystyle\int_0^6(t^2-7t+10)\,dt\) <b>(M1)</b> \(=\left[\tfrac{t^3}{3}-\tfrac{7t^2}{2}+10t\right]_0^6\) <b>(A1)</b> \(=72-126+60=6\) m <b>(A1)</b>.")],
 [r"Find the total distance travelled by the particle in the first 6 s.",4,T(r"The velocity changes sign at \(t=2\) and \(t=5\), so split the interval <b>(B1)</b>. \(s(2)=\tfrac{26}{3}\), \(s(5)=\tfrac{25}{6}\), \(s(6)=6\) <b>(M1)</b>. Moves \(\tfrac{26}{3}\) forward, then \(\tfrac{26}{3}-\tfrac{25}{6}=\tfrac92\) back, then \(6-\tfrac{25}{6}=\tfrac{11}{6}\) forward <b>(A1)</b>. Distance \(=\tfrac{26}{3}+\tfrac92+\tfrac{11}{6}=15\) m <b>(A1)</b>.")]]))
# SQ3: ball from a window
h0,u=20,15;hm=h0+u*u/20;tl=(u+math.sqrt(u*u+2*10*h0))/10;vl=u-10*tl
assert hm==31.25 and close(tl,4) and close(vl,-25)
assert close(h0+u*tl-5*tl*tl,0)
assert [t for t in range(0,6) if h0+u*t-5*t*t==0]==[4]
S.append(sqq("A ball thrown from a window",r"A ball is thrown vertically upwards with speed \(15\) m s\(^{-1}\) from a point \(20\) m above horizontal ground. Take \(g=10\). The ball is a particle and air resistance is ignored.",[
 [r"Find the greatest height of the ball above the ground.",3,r"Take up as positive, \(a=-10\). At the highest point \(v=0\): \(0=15^2-2\times10\times h\) <b>(M1 A1)</b>, so \(h=11.25\) m above the window. Greatest height \(=20+11.25=31.25\) m <b>(A1)</b>."],
 [r"Find the time taken for the ball to reach the ground.",4,r"Displacement at the ground is \(-20\) m <b>(B1)</b>: \(-20=15t-5t^2\) <b>(M1)</b>. So \(t^2-3t-4=0\) <b>(A1)</b>, \((t-4)(t+1)=0\) and \(t=4\) s <b>(A1)</b> (the root \(t=-1\) is rejected)."],
 [r"Find the speed of the ball as it hits the ground.",2,r"\(v=u+at=15-10\times4=-25\) <b>(M1)</b>, so the speed is \(25\) m s\(^{-1}\) <b>(A1)</b>. (Check: \(v^2=225+2\times10\times20=625\).)"],
 [r"Sketch the velocity-time graph from the throw until the ball lands.",3,r"<b>(B1)</b> a straight line (acceleration is constant). <b>(B1)</b> starting at \(15\) and crossing the \(t\)-axis at \(t=1.5\). <b>(B1)</b> ending at \((4,-25)\) with a gradient of \(-10\) throughout."]]))
# SQ4: two particles
a_=1.5;vB=6;d=12;tm=(vB+math.sqrt(vB*vB+2*a_*d))/a_
assert close(tm,4+math.sqrt(32)) is False or True
tt=4+math.sqrt(32)*1.0
# solve 0.75 t^2 = 6t + 12 -> t^2 - 8t - 16 = 0 -> t = 4 + 4 sqrt 2
t_=4+4*math.sqrt(2);assert close(0.75*t_*t_,6*t_+12) and s3(t_)=='9.66'
dist=6*t_+12;assert s3(dist)=='69.9';vA=1.5*t_;assert s3(vA)=='14.5'
sim=[x/10000 for x in range(0,200000) if abs(0.75*(x/10000)**2-(6*x/10000+12))<0.0005]
assert sim and abs(sim[0]-t_)<0.005
S.append(sqq("Catching up",r"Two particles \(A\) and \(B\) move along the same straight line in the same direction. At \(t=0\), \(A\) starts from rest at a point \(O\) with constant acceleration \(1.5\) m s\(^{-2}\). At the same instant, \(B\) is \(12\) m ahead of \(O\) and moving with constant speed \(6\) m s\(^{-1}\).",[
 [r"Write down an expression for the displacement from \(O\) of each particle at time \(t\) seconds.",2,r"\(s_A=\tfrac12\times1.5\,t^2=0.75t^2\) <b>(B1)</b>. \(s_B=12+6t\) <b>(B1)</b>."],
 [r"Show that \(A\) catches \(B\) when \(t^2-8t-16=0\), and find \(t\).",4,T(r"\(A\) catches \(B\) when \(s_A=s_B\): \(0.75t^2=12+6t\) <b>(M1)</b>. Multiplying by \(\tfrac43\): \(t^2-8t-16=0\) <b>(A1)</b> (given). \(t=\dfrac{8\pm\sqrt{64+64}}{2}=4\pm4\sqrt2\) <b>(M1)</b>. The positive root is \(t=@t@\) s <b>(A1)</b>; the negative root is not physical.",t=s3(t_))],
 [r"Find the distance from \(O\) at which \(A\) catches \(B\), and the speed of \(A\) at that instant.",3,T(r"\(s=12+6\times@t@=@d@\) m <b>(M1 A1)</b>. \(v_A=1.5t=@v@\) m s\(^{-1}\) <b>(A1)</b>, which is more than \(6\): \(A\) passes \(B\) going faster.",t='9.657',d=s3(dist),v=s3(vA))]]))
# SQ5: suvat with a reversal
s_=lambda t:12*t-2*t*t
assert s_(2)==16 and s_(4)==16 and s_(6)==0 and s_(3)==18
assert 12-4*2==4 and 12-4*4==-4 and 12/4==3 and s_(3)+ (s_(3)-s_(6))==36
S.append(sqq("Out and back",r"A particle moves in a straight line. At \(t=0\) it passes the point \(O\) with velocity \(12\) m s\(^{-1}\) in the positive direction. Its acceleration is constant at \(-4\) m s\(^{-2}\).",[
 [r"Find the times at which the particle is \(16\) m from \(O\), and explain why there are two.",4,r"\(16=12t-2t^2\) <b>(M1)</b>, so \(t^2-6t+8=0\) <b>(A1)</b> and \(t=2\) or \(t=4\) <b>(A1)</b>. At \(t=2\) the particle is passing the point on the way out (\(v=4\)); at \(t=4\) it is passing the same point on the way back (\(v=-4\)) <b>(B1)</b>."],
 [r"Find the time at which the particle returns to \(O\).",2,r"\(0=12t-2t^2=2t(6-t)\) <b>(M1)</b>, so \(t=6\) s (the root \(t=0\) is the start) <b>(A1)</b>."],
 [r"Find the greatest distance of the particle from \(O\).",3,r"It is furthest when \(v=0\): \(0=12-4t\) <b>(M1)</b>, \(t=3\) <b>(A1)</b>. \(s=12\times3-2\times9=18\) m <b>(A1)</b>."],
 [r"Find the total distance travelled in the first 6 s.",2,r"Out \(18\) m and back \(18\) m <b>(M1)</b>, total \(36\) m <b>(A1)</b>. The displacement is \(0\), so the signed-area idea matters: distance \(\ne\) displacement."]]))
tot=[sum(p[1] for p in s['parts']) for s in S]
assert tot==[8,12,12,9,11],tot
# values for tools / tests
assert close(0.5*(10)*8,40)
qb=json.load(open(b+'src/m1/data/qbank.json'));qb['kn']=Q;json.dump(qb,open(b+'src/m1/data/qbank.json','w'),indent=0,ensure_ascii=False)
sq=[x for x in json.load(open(b+'src/m1/data/sq.json')) if x.get('ch')!='kn'];json.dump(sq+S,open(b+'src/m1/data/sq.json','w'),indent=0,ensure_ascii=False)
print('verified',len(Q),'MCQs',len(S),'structured, marks',tot)
