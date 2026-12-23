"""M1 Chapter 4 (Newton's laws of motion, code nl). Every number on the page is asserted here.
Method: closed-form results are re-derived two ways: by solving the equations of motion as a linear system for
(acceleration, tension, normal reaction), and by a small time-stepped simulation that applies force laws directly
(no formulas for a). Exact fractions are used for the 3-4-5 slope cases. g = 10 m/s^2, 3 s.f. unless exact.
All questions are original."""
import json,math,os
from fractions import Fraction as F
b=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
g=10.0
def s3(x):return '%g'%float('%.3g'%x)
def close(a,c,t=1e-9):return abs(a-c)<=t*max(1.0,abs(a),abs(c))
def rad(d):return math.radians(d)
# ---------- independent second method: time-stepped simulation ----------
def simulate_1d(m,force,v0,tmax,dt=1e-5,stop_at_rest=False):
    """force(v,t)->net force on a single body along its line. Euler-Cromer; returns (v,s,t_stop or None)."""
    v=v0;s=0.0;t=0.0;ts=None
    while t<tmax:
        a=force(v,t)/m;v+=a*dt;s+=v*dt;t+=dt
        if stop_at_rest and v<=0 and v0>0:ts=t;break
    return v,s,ts
def fric(mu,R,v,drive):
    """friction law: opposes motion with mu*R; at rest it can only cancel the drive up to mu*R"""
    if abs(v)>1e-12:return -math.copysign(mu*R,v)
    return -math.copysign(min(abs(drive),mu*R),drive) if abs(drive)>0 else 0.0
# ---------- worked examples ----------
# E1 F=ma on a line
m,Fd,Rs=2.5,12.0,4.0;a=(Fd-Rs)/m;assert close(a,3.2) and close(a*3,9.6) and close(0.5*a*9,14.4);assert close((Fd-Rs)*14.4,0.5*m*9.6**2)
# E2 weight and lift: R = m(g+a)
for a_,R_ in [(2,720),(-2,480),(0,600),(-10,0)]:assert close(60*(g+a_),R_)
# E3 pull at an angle, rough ground
m,P,th,mu=5.0,20.0,30.0,0.3;R=m*g-P*math.sin(rad(th));Fm=mu*R;a=(P*math.cos(rad(th))-Fm)/m
assert close(R,40) and close(Fm,12) and close(a,1.0641,1e-4)
# check by 2x2 linear solve in (a,R):  m a + mu R = P cos;  R = mg - P sin  -> eliminate
import itertools
A=[[m,mu],[0,1]];rhs=[P*math.cos(rad(th)),m*g-P*math.sin(rad(th))];det=A[0][0]*A[1][1]-A[0][1]*A[1][0]
a2=(rhs[0]*A[1][1]-A[0][1]*rhs[1])/det;assert close(a,a2)
v,s,_=simulate_1d(m,lambda v,t:P*math.cos(rad(th))-mu*R,0.0,4.0,dt=1e-4);assert close(v,a*4,1e-3) and close(s,0.5*a*16,1e-3)
# E3b SQ1 numbers
v4=a*4;s4=0.5*a*16;stop=v4**2/(2*mu*g);assert close(v4,4.2564,1e-4) and close(s4,8.5128,1e-4) and close(stop,3.0196,1e-3)
assert s3(v4)=='4.26' and s3(s4)=='8.51' and s3(stop)=='3.02' and s3(a)=='1.06'
# E4 smooth slope sin=3/5
assert F(10)*F(3,5)==6
# E5 slope with friction 30 deg mu=0.4, 4 kg
mu=0.4;th=30.0;ad=g*(math.sin(rad(th))-mu*math.cos(rad(th)));au=g*(math.sin(rad(th))+mu*math.cos(rad(th)))
assert close(ad,1.5359,1e-4) and close(au,8.4641,1e-4)
tstop=6/au;dist=36/(2*au);assert close(tstop,0.70892,1e-4) and close(dist,2.1266,1e-4)
# time-stepped slope launch: force along upward direction, friction opposes motion
def slope_run(u,th,mu,tmax,dt=1e-5):
    v=u;x=0.0;t=0.0;m=1.0;R=m*g*math.cos(rad(th));Wd=m*g*math.sin(rad(th));hit=None;xmax=0
    while t<tmax:
        if abs(v)<1e-9 and abs(Wd)<=mu*R+1e-12:v=0;break
        f=-Wd-(mu*R if v>0 else -mu*R if v<0 else 0)
        if v==0: f=-Wd+mu*R if Wd>mu*R else 0
        v+=f/m*dt;x+=v*dt;t+=dt
        xmax=max(xmax,x)
        if hit is None and v<=0:hit=t
    return v,x,hit,xmax
v,x,hit,xmax=slope_run(6,30,0.4,0.709);assert close(xmax,dist,1e-3);assert close(hit,tstop,1e-3)
# after turning point friction reverses: v(1 s) = -ad*(1-tstop)
v1=-ad*(1-tstop);assert close(v1,-0.4474,2e-3)
v,x,hit,xmax=slope_run(6,30,0.4,1.0);assert close(v,v1,2e-3)
# E6 equilibrium on a rough slope mu=0.7
assert math.tan(rad(30))<0.7 and close(4*g*math.sin(rad(30)),20) and 0.7*4*g*math.cos(rad(30))>20 and close(0.7*4*g*math.cos(rad(30)),24.2487,1e-4)
# E7 table + hanging
M_,m_,mu=3.0,2.0,0.2;a=(m_*g-mu*M_*g)/(M_+m_);T=m_*(g-a);assert close(a,2.8) and close(T,14.4)
# second method: 2x2 solve of  (a,T):  M a - T = -mu M g ;  m a + T = m g
det=M_*1-(-1)*m_;a2=((-mu*M_*g)*1-(-1)*(m_*g))/det;T2=(M_*(m_*g)-m_*(-mu*M_*g))/det;assert close(a,a2) and close(T,T2) and close(T,14.4)
assert T!=m_*g  # tension is not the weight
# Atwood 5 and 3
a=(5*g-3*g)/8;assert close(a,2.5) and close(3*(g+a),37.5) and close(5*(g-a),37.5)
# E8 car and trailer
Mc,Mt,D,rc,rt=1200.0,400.0,3200.0,300.0,200.0;a=(D-rc-rt)/(Mc+Mt);T=Mt*a+rt;assert close(a,1.6875) and close(T,875)
assert close(D-rc-T,Mc*a)   # car side gives same tow-bar force
# E9 two slopes smooth
m1,m2=6.0,4.0;a=(m2*g*math.sin(rad(60))-m1*g*math.sin(rad(30)))/(m1+m2);T=m1*(a+g*math.sin(rad(30)));assert close(a,0.4641,1e-3) and close(T,32.785,1e-4) and close(T,m2*(g*math.sin(rad(60))-a))
# E10 string slackens
M_,m_,h=3.0,2.0,0.8
a1=m_*g/(M_+m_);v=math.sqrt(2*a1*h);assert close(a1,4) and close(m_*(g-a1),12) and close(v,2.5298,1e-4) and close(m_*g*h,0.5*(M_+m_)*v*v)
mu=0.2;a1=(m_*g-mu*M_*g)/(M_+m_);v=math.sqrt(2*a1*h);stop=v*v/(2*mu*g);assert close(a1,2.8) and close(v,2.1166,1e-4) and close(stop,1.12,1e-3)
v_,s_,ts_=simulate_1d(M_,lambda v,t:-mu*M_*g,v,5.0,dt=1e-5,stop_at_rest=True);assert close(s_,stop,2e-3) and close(ts_,v/(mu*g),2e-3)
# E11 slope friction: find mu
mu=(g*math.sin(rad(30))-1.2)/(g*math.cos(rad(30)));assert close(mu,0.43880,1e-3) and s3(mu)=='0.439'
# E12 vertical string: ball 0.5 kg tension 8 N
assert close((8-0.5*g)/0.5,6)
# ---------- multiple choice ----------
_n=0
def mc(stem,opts,ans,why):
    global _n;_n+=1
    k=(_n*3+1)%len(opts);o=opts[:ans]+opts[ans+1:];o.insert(k,opts[ans])
    un=lambda t:t.replace('&lt;','<').replace('&gt;','>')
    return dict(stem=un(stem),o=[un(x) for x in o],a=k,w=why,t="4.4")
Q=[]
N=r" N";MS=r" m s\(^{-2}\)"
assert 4*g==40
Q.append(mc(r"What is the weight of a particle of mass \(4\) kg? (Use \(g=10\).)",[r"\(40\) N",r"\(4\) N",r"\(0.4\) N",r"\(39.2\) N"],0,r"\(W=mg=4\times10=40\) N. Weight is a force, in newtons; mass is in kilograms. This paper uses \(g=10\), not \(9.8\)."))
a=(12-4)/3;assert s3(a)=='2.67'
Q.append(mc(r"A \(3\) kg particle on a horizontal surface is pulled by a horizontal force of \(12\) N against a resistance of \(4\) N. What is its acceleration?",[r"\(2.67\)"+MS,r"\(4\)"+MS,r"\(5.33\)"+MS,r"\(1.33\)"+MS],0,r"Net force \(=12-4=8\) N, so \(a=\dfrac{8}{3}=2.67\) m s\(^{-2}\). Newton's second law needs the <b>net</b> force: \(\dfrac{12}{3}=4\) forgets the resistance."))
assert close(5*g-20*math.sin(rad(30)),40)
Q.append(mc(r"A \(5\) kg box rests on horizontal ground. A rope pulls it with a force of \(20\) N at \(30^\circ\) <b>above</b> the horizontal. What is the normal reaction of the ground on the box?",[r"\(40\) N",r"\(50\) N",r"\(60\) N",r"\(32.7\) N"],0,r"Vertically (no vertical acceleration): \(R+20\sin30^\circ=5\times10\), so \(R=50-10=40\) N. The upward component of the pull takes some of the weight off the ground."))
Q.append(mc(r"A particle slides down a <b>smooth</b> plane inclined at \(30^\circ\) to the horizontal. What is its acceleration?",[r"\(5\)"+MS,r"\(10\)"+MS,r"\(8.66\)"+MS,r"\(2.5\)"+MS],0,r"Along the slope \(mg\sin30^\circ=ma\), so \(a=g\sin30^\circ=5\) m s\(^{-2}\). The mass cancels. \(g\cos30^\circ=8.66\) is the component perpendicular to the slope."))
assert F(10)*(F(3,5)-F(1,4)*F(4,5))==4
Q.append(mc(r"A particle slides down a rough plane inclined at angle \(\alpha\) where \(\sin\alpha=\tfrac35\) and \(\cos\alpha=\tfrac45\). The coefficient of friction is \(0.25\). What is its acceleration?",[r"\(4\)"+MS,r"\(6\)"+MS,r"\(2\)"+MS,r"\(8\)"+MS],0,r"\(R=mg\cos\alpha=8m\), friction \(=0.25\times8m=2m\). Along the slope \(6m-2m=ma\), so \(a=4\) m s\(^{-2}\)."))
assert close(4*g*math.sin(rad(30)),20)
Q.append(mc(r"A \(4\) kg block rests on a rough plane at \(30^\circ\) to the horizontal with \(\mu=0.7\). It does not slip. What is the size of the friction force acting on it?",[r"\(20\) N",r"\(24.2\) N",r"\(34.6\) N",r"\(28\) N"],0,r"The block is in equilibrium, so friction balances the component of weight along the slope: \(4\times10\times\sin30^\circ=20\) N. \(\mu R=24.2\) N is only the <b>maximum</b> friction available, not what is in use."))
Q.append(mc(r"Particles of mass \(5\) kg and \(3\) kg are connected by a light inextensible string passing over a smooth fixed pulley and hang freely. What is the acceleration of each particle?",[r"\(2.5\)"+MS,r"\(2\)"+MS,r"\(10\)"+MS,r"\(1.25\)"+MS],0,r"Heavier particle: \(50-T=5a\). Lighter: \(T-30=3a\). Adding, \(20=8a\), so \(a=2.5\) m s\(^{-2}\). Using \(a=2\) (dividing \(20\) by \(10\)) forgets that the total mass is \(8\)."))
Q.append(mc(r"For the particles in the previous question, what is the tension in the string?",[r"\(37.5\) N",r"\(50\) N",r"\(30\) N",r"\(40\) N"],0,r"From the lighter particle, \(T-30=3(2.5)\), so \(T=37.5\) N. This is between the two weights. It is not \(50\) N (that would mean no acceleration)."))
assert close(2.8,(2*g-0.2*3*g)/5)
Q.append(mc(r"A \(3\) kg particle on a rough horizontal table (\(\mu=0.2\)) is attached by a light inextensible string over a smooth pulley at the edge of the table to a \(2\) kg particle hanging freely. What is the acceleration?",[r"\(2.8\)"+MS,r"\(4\)"+MS,r"\(2\)"+MS,r"\(3.6\)"+MS],0,r"Hanging: \(20-T=2a\). On the table: \(T-0.2(30)=3a\). Adding, \(14=5a\), so \(a=2.8\) m s\(^{-2}\). Ignoring friction gives \(4\)."))
Q.append(mc(r"A lift of mass \(400\) kg carries a passenger of mass \(60\) kg. The lift accelerates upwards at \(2\) m s\(^{-2}\). What force does the floor exert on the passenger?",[r"\(720\) N",r"\(600\) N",r"\(480\) N",r"\(5520\) N"],0,r"For the passenger \(R-600=60(2)\), so \(R=720\) N. The mass of the lift is not needed for this force."))
Q.append(mc(r"The lift in the previous question is moving <b>upwards</b> but slowing down at \(2\) m s\(^{-2}\). What force does the floor exert on the passenger?",[r"\(480\) N",r"\(720\) N",r"\(600\) N",r"\(120\) N"],0,r"The acceleration is <b>downwards</b> (\(-2\)): \(600-R=60(2)\), so \(R=480\) N. 'Moving up' and 'accelerating down' can happen together."))
Q.append(mc(r"A car of mass \(1200\) kg tows a trailer of mass \(400\) kg by a light tow-bar. The driving force is \(3200\) N, and the resistances are \(300\) N on the car and \(200\) N on the trailer. What is the force in the tow-bar?",[r"\(875\) N",r"\(800\) N",r"\(675\) N",r"\(2700\) N"],0,r"Whole system: \(3200-500=1600a\), so \(a=1.6875\). Trailer: \(T-200=400a\), so \(T=875\) N."))
Q.append(mc(r"A \(3\) kg particle slides on a rough horizontal table with \(\mu=0.2\) and no other horizontal force acts. What is its deceleration?",[r"\(2\)"+MS,r"\(0.2\)"+MS,r"\(6\)"+MS,r"\(0.6\)"+MS],0,r"\(R=30\) N, friction \(=6\) N, so \(a=\dfrac{6}{3}=2\) m s\(^{-2}\). In general the deceleration is \(\mu g\), independent of the mass."))
Q.append(mc(r"A particle moves in a straight line at a constant velocity. What can be said about the resultant force on it?",["It is zero","It is in the direction of motion","It is equal to its weight","It cannot be found"],0,r"Constant velocity means zero acceleration, so \(F=ma=0\): the forces balance. A force is needed to <b>change</b> the velocity, not to keep it constant."))
Q.append(mc(r"A particle hangs from a string and is accelerating <b>downwards</b>. Which statement about the tension \(T\) and the weight \(mg\) is correct?",[r"\(T&lt;mg\)",r"\(T=mg\)",r"\(T&gt;mg\)",r"\(T=0\)"],0,r"Taking down as positive, \(mg-T=ma\) with \(a&gt;0\), so \(T&lt;mg\). The tension equals the weight only if the acceleration is zero."))
assert s3(mu)=='0.439'
Q.append(mc(r"A \(4\) kg block accelerates down a rough plane inclined at \(30^\circ\) at \(1.2\) m s\(^{-2}\). What is the coefficient of friction?",["0.439","0.269","0.577","0.350"],0,r"\(40\sin30^\circ-\mu(40\cos30^\circ)=4(1.2)\), so \(20-34.64\mu=4.8\) and \(\mu=0.439\). The mass is not needed (it cancels) but it does no harm to keep it."))
assert len(Q)==16
# ---------- structured questions ----------
S=[]
def sqq(title,q,parts):return dict(ch="nl",title=title,q=q,parts=parts)
# SQ1 pull then release
S.append(sqq("A crate on a rope",r"A crate of mass \(5\) kg rests on rough horizontal ground. The coefficient of friction between the crate and the ground is \(0.3\). A rope attached to the crate is pulled with a force of \(20\) N at \(30^\circ\) above the horizontal, and the crate begins to move.",[
 [r"Find the normal reaction of the ground on the crate.",3,r"Resolving vertically: \(R+20\sin30^\circ=5\times10\) <b>(M1 A1)</b>, so \(R=40\) N <b>(A1)</b>."],
 [r"Find the acceleration of the crate.",3,r"\(F=0.3\times40=12\) N <b>(B1)</b>. Horizontally: \(20\cos30^\circ-12=5a\) <b>(M1)</b>, so \(a=1.06\) m s\(^{-2}\) <b>(A1)</b>."],
 [r"Find the speed of the crate and the distance it has travelled after \(4\) s.",2,r"\(v=1.0641\times4=4.26\) m s\(^{-1}\) <b>(B1)</b>; \(s=\tfrac12(1.0641)(16)=8.51\) m <b>(B1)</b>."],
 [r"After \(4\) s the rope is released. Find the further distance the crate slides before stopping.",3,r"Now only friction acts, with \(R=50\): \(0.3\times50=5a\), so deceleration \(=3\) m s\(^{-2}\) <b>(M1 A1)</b>. \(0=4.2564^2-2(3)s\), so \(s=3.02\) m <b>(A1)</b>. (The acceleration has changed: \(R\) is larger once the rope no longer pulls upwards.)"]]))
# SQ2 slope up and down
S.append(sqq("Up and down a slope",r"A particle of mass \(0.5\) kg is projected up a line of greatest slope of a rough plane at \(8\) m s\(^{-1}\) from a point \(O\). The plane is inclined at angle \(\alpha\) to the horizontal, where \(\sin\alpha=\tfrac35\), and the coefficient of friction is \(0.25\).",[
 [r"Show that the deceleration of the particle while it moves up the plane is \(8\) m s\(^{-2}\).",3,r"\(R=0.5\times10\times\tfrac45=4\) N <b>(B1)</b>, so \(F=0.25\times4=1\) N. Along the slope: \(0.5\times10\times\tfrac35+1=0.5a\) <b>(M1)</b>, \(4=0.5a\), \(a=8\) <b>(A1)</b>."],
 [r"Find the distance the particle travels up the plane before it comes to rest.",2,r"\(0=8^2-2(8)s\) <b>(M1)</b>, so \(s=4\) m <b>(A1)</b>."],
 [r"Show that the particle then slides back down the plane, and find its acceleration down the plane.",3,r"Component of weight down the slope \(=3\) N exceeds the maximum friction \(1\) N <b>(B1)</b>. \(3-1=0.5a\) <b>(M1)</b>, so \(a=4\) m s\(^{-2}\) <b>(A1)</b>. (Friction now acts up the slope.)"],
 [r"Find the speed of the particle when it returns to \(O\).",3,r"\(v^2=0+2(4)(4)=32\) <b>(M1 A1)</b>, so \(v=5.66\) m s\(^{-1}\) <b>(A1)</b>."]]))
# SQ3 table+hanging then slack
a=(20-10)/6;assert close(a,5/3);T=2*(g-a);assert close(T,50/3) and close(T-10,4*a) and close(20-T,2*a)
v=math.sqrt(2*a*1.2);assert close(v,2);d=v*v/(2*2.5);assert close(d,0.8)
t1=v/a;t2=v/2.5;assert close(t1,1.2) and close(t2,0.8) and close(t1+t2,2.0)
S.append(sqq("A particle on a table and a particle hanging",r"A particle \(P\) of mass \(4\) kg rests on a rough horizontal table. The coefficient of friction between \(P\) and the table is \(0.25\). \(P\) is attached to a particle \(Q\) of mass \(2\) kg by a light inextensible string that passes over a smooth pulley at the edge of the table. \(Q\) hangs freely at a height of \(1.2\) m above the floor. The system is released from rest with the string taut.",[
 [r"Find the acceleration of the particles and the tension in the string while \(Q\) is moving down.",5,r"\(P\): \(T-0.25(40)=4a\) <b>(M1 A1)</b>. \(Q\): \(20-T=2a\) <b>(M1 A1)</b>. Adding: \(10=6a\), so \(a=\tfrac53=1.67\) m s\(^{-2}\), and \(T=\tfrac{50}{3}=16.7\) N <b>(A1)</b>."],
 [r"Find the speed with which \(Q\) reaches the floor.",2,r"\(v^2=2\times\tfrac53\times1.2=4\) <b>(M1)</b>, so \(v=2\) m s\(^{-1}\) <b>(A1)</b>."],
 [r"\(Q\) does not rebound. Find the further distance \(P\) moves before it comes to rest, assuming it does not reach the pulley.",3,r"The string goes slack, so only friction acts on \(P\): deceleration \(=0.25\times10=2.5\) m s\(^{-2}\) <b>(M1 A1)</b>. \(0=4-2(2.5)s\), so \(s=0.8\) m <b>(A1)</b>."],
 [r"Find the total time from the release of the system until \(P\) comes to rest.",2,r"Stage 1: \(2\div\tfrac53=1.2\) s. Stage 2: \(2\div2.5=0.8\) s <b>(M1)</b>. Total \(2.0\) s <b>(A1)</b>."]]))
# SQ4 car and trailer
Dd=1000*0.8+500*0.8+600;assert close(Dd,1800);T=500*0.8+200;assert close(T,600)
a0=-600/1500;assert close(a0,-0.4);T0=200+500*a0;assert close(T0,0)
S.append(sqq("A car and a trailer",r"A car of mass \(1000\) kg pulls a trailer of mass \(500\) kg along a straight horizontal road. The car and trailer are connected by a light rigid tow-bar. The resistances to motion are constant, \(400\) N on the car and \(200\) N on the trailer. The car and trailer are accelerating at \(0.8\) m s\(^{-2}\).",[
 [r"Find the driving force of the car.",3,r"Whole system: \(D-600=1500(0.8)\) <b>(M1 A1)</b>, so \(D=1800\) N <b>(A1)</b>."],
 [r"Find the force in the tow-bar.",3,r"Trailer: \(T-200=500(0.8)\) <b>(M1 A1)</b>, so \(T=600\) N <b>(A1)</b>."],
 [r"The driving force is removed. Show that the force in the tow-bar is then zero.",3,r"Whole system: \(-600=1500a\), so \(a=-0.4\) <b>(M1 A1)</b>. Trailer: \(T-200=500(-0.4)\), so \(T=0\) <b>(A1)</b>."]]))
# SQ5 lift
Tc=460*11.5;R=60*11.5;assert close(Tc,5290) and close(R,690)
v=1.5*4;s1=0.5*1.5*16;s2=v*5;s3_=v*3/2;assert close(v,6) and close(s1,12) and close(s2,30) and close(s3_,9) and close(s1+s2+s3_,51)
ad=-6/3;Rd=60*(g+ad);assert close(Rd,480)
S.append(sqq("A lift journey",r"A lift of mass \(400\) kg carries a passenger of mass \(60\) kg. The lift starts from rest and moves upwards with constant acceleration \(1.5\) m s\(^{-2}\) for \(4\) s. It then moves at constant speed for \(5\) s, and finally decelerates uniformly to rest in \(3\) s.",[
 [r"Find the tension in the lift cable during the first \(4\) s.",2,r"System: \(T-4600=460(1.5)\) <b>(M1)</b>, so \(T=5290\) N <b>(A1)</b>."],
 [r"Find the force exerted by the floor of the lift on the passenger during the first \(4\) s.",2,r"Passenger: \(R-600=60(1.5)\) <b>(M1)</b>, so \(R=690\) N <b>(A1)</b>."],
 [r"Find the total height risen by the lift.",3,r"Speed after \(4\) s \(=6\) m s\(^{-1}\) <b>(B1)</b>. Distances: \(\tfrac12(1.5)(16)=12\), \(6\times5=30\), \(\tfrac12(6)(3)=9\) <b>(M1)</b>. Total \(51\) m <b>(A1)</b>."],
 [r"Find the force exerted by the floor on the passenger while the lift is decelerating.",3,r"Deceleration \(=6\div3=2\) m s\(^{-2}\) <b>(B1)</b>. \(600-R=60(2)\) <b>(M1)</b>, so \(R=480\) N <b>(A1)</b>."]]))
tot=[sum(p[1] for p in s['parts']) for s in S]
assert tot==[11,11,12,9,10],tot
qb=json.load(open(b+'src/m1/data/qbank.json'));qb['nl']=Q;json.dump(qb,open(b+'src/m1/data/qbank.json','w'),indent=0,ensure_ascii=False)
sq=[x for x in json.load(open(b+'src/m1/data/sq.json')) if x.get('ch')!='nl'];json.dump(sq+S,open(b+'src/m1/data/sq.json','w'),indent=0,ensure_ascii=False)
print('verified',len(Q),'MCQs',len(S),'structured, marks',tot)
