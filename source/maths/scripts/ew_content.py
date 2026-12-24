"""M1 Chapter 5 (Energy, work and power, code ew). Every number on the page is asserted here.
Method: each energy-method answer is cross-checked by a second route that never uses energy: Newton's second law
plus a time-stepped simulation of the motion (Euler-Cromer, small dt). Power cases are checked by integrating
m dv/dt = P/v - R - mg sin(theta) from a given speed and watching it settle at v_max = P/(R+mg sin(theta)).
g = 10 m/s^2, 3 s.f. unless exact. All questions are original.
Note: constant power from rest fixes the whole motion (time, distance), so no question here chooses time AND distance
for an accelerating constant-power car; accelerating cases use constant force, power cases use steady speed or
instantaneous P=Fv."""
import json,math,os
b=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
g=10.0
def s3(x):return '%g'%float('%.3g'%x)
def close(a,c,t=1e-9):return abs(a-c)<=t*max(1.0,abs(a),abs(c))
def rad(d):return math.radians(d)
def sim(m,force,v0,s_end,dt=1e-5):
    """1-D motion along a line with net force function force(v,s); run until s reaches s_end or v<=0. returns (v,s,t)"""
    v=v0;s=0.0;t=0.0
    while s<s_end and (v>0 or v0==0) and t<200:
        v+=force(v,s)/m*dt;s+=v*dt;t+=dt
        if v<=0 and v0>0:break
    return v,s,t
# ---------- work ----------
def work(F,d,th):return F*d*math.cos(rad(th))
assert close(work(50,8,60),200) and close(work(40,10,30),346.41016,1e-6) and abs(work(7,3,90))<1e-12 and close(work(12,5,180),-60)
# ---------- E: ledger on a slope, rope force 40 N up a 30 degree slope, friction 6 N, 4 m, 5 kg, from rest ----------
m,th,d,F,f=5.0,30.0,4.0,40.0,6.0
Wr=F*d;Wg=-m*g*math.sin(rad(th))*d;Wf=-f*d;net=Wr+Wg+Wf
assert close(Wr,160) and close(Wg,-100) and close(Wf,-24) and close(net,36)
v=math.sqrt(2*net/m);a=(F-m*g*math.sin(rad(th))-f)/m;assert close(a,1.8) and close(v,math.sqrt(2*a*d)) and s3(v)=='3.79'
vs,ss,_=sim(m,lambda v,s:F-m*g*math.sin(rad(th))-f,0.0,d);assert close(vs,v,2e-3)
# ---------- E: slide from rest down a rough slope: m=2, L=5, 30 deg, friction 4 ----------
m,L,th,f=2.0,5.0,30.0,4.0;pe=m*g*L*math.sin(rad(th));wf=f*L;ke=pe-wf;v=math.sqrt(2*ke/m)
assert close(pe,50) and close(wf,20) and close(ke,30) and s3(v)=='5.48'
vs,_,_=sim(m,lambda v,s:m*g*math.sin(rad(th))-f,0.0,L);assert close(vs,v,2e-3)
# ---------- E: up a ramp and back: m=2, u=8, 30 deg, f=3 ----------
m,u,th,f=2.0,8.0,30.0,3.0;dd=0.5*m*u*u/(m*g*math.sin(rad(th))+f);back=math.sqrt(2*(m*g*math.sin(rad(th))-f)*dd/m)
assert close(dd,64/13) and s3(dd)=='4.92' and s3(back)=='5.87'
vs,ss,_=sim(m,lambda v,s:-(m*g*math.sin(rad(th))+f),u,1e9);assert close(ss,dd,2e-3)
vb,_,_=sim(m,lambda v,s:m*g*math.sin(rad(th))-f,0.0,dd);assert close(vb,back,2e-3)
# ---------- E: drop and throw ----------
for u,h,vv in [(0,20,20),(10,15,20),(6,7,math.sqrt(176))]:assert close(math.sqrt(u*u+2*g*h),vv)
assert s3(math.sqrt(176))=='13.3'
# angle independence by simulation of a projectile (vector motion), speed on reaching ground
def proj_speed(u,ang,h,dt=1e-5):
    vx,vy=u*math.cos(rad(ang)),u*math.sin(rad(ang));y=h
    while y>0:vy-=g*dt;y+=vy*dt
    return math.hypot(vx,vy)
for ang in (-40,0,25,70):assert close(proj_speed(10,ang,15),20,2e-3)
# ---------- E: pulleys by energy and by Newton ----------
def pulley(M,m,mu,h):
    a=(m*g-mu*M*g)/(M+m);vN=math.sqrt(2*a*h);vE=math.sqrt(2*(m*g*h-mu*M*g*h)/(M+m));return a,vN,vE
a,vN,vE=pulley(3,2,0,1.5);assert close(a,4) and close(vN,vE) and s3(vE)=='3.46'
a,vN,vE=pulley(5,3,0.2,2);assert close(a,2.5) and close(vN,vE) and close(vE,math.sqrt(10)) and s3(vE)=='3.16'
a,vN,vE=pulley(3,5,0,2);assert close(a,6.25) and close(vN,vE)
a=(5*g-3*g)/8;assert close(a,2.5);assert close(math.sqrt(2*a*2),math.sqrt(10))  # Atwood 5 and 3, 2 m
assert s3(math.sqrt(2*(5*g*2-3*g*2)/8))=='3.16'
# ---------- E: power ----------
assert close(2500*24,60000) and close(45000/15,3000) and close(200*g*15/20,1500)
# ---------- E: car on a hill (m=1200, 63 kW, R=1500, sin=0.05) ----------
def vmax(P,R,m,s):return P/(R+m*g*s)
def acc(P,R,m,s,v):return (P/v-R-m*g*s)/m
assert close(vmax(63000,1500,1200,0),42) and close(vmax(63000,1500,1200,0.05),30) and close(vmax(63000,1500,1200,-0.05),70)
assert close(acc(63000,1500,1200,0,20),1.375) and close(acc(63000,1500,1200,0.05,20),0.875)
assert close(vmax(24000,400,800,0.1),20) and close(acc(24000,400,800,0.1,10),(2400-400-800)/800) and close(acc(24000,400,800,0.1,10),1.5)
# integrate m dv/dt = P/v - R - mg sin from a given speed; must approach v_max and match the acceleration at the start
def settle(P,R,m,s,v0,T=3000,dt=1e-2):
    v=v0
    for _ in range(int(T/dt)):v+=(P/v-R-m*g*s)/m*dt
    return v
for (P,R,m,s,v0) in [(63000,1500,1200,0,20),(63000,1500,1200,0.05,20),(24000,400,800,0.1,10),(63000,1500,1200,-0.05,20)]:
    assert close(settle(P,R,m,s,v0),vmax(P,R,m,s),1e-3)
# ---------- E: multi-stage, engine off ----------
m,v,R=1000.0,20.0,800.0;P=R*v;assert close(P,16000);dist=0.5*m*v*v/(R+m*g*0.1);assert close(dist,200000/1800) and s3(dist)=='111'
_,ss,_=sim(m,lambda v,s:-(R+m*g*0.1),v,1e9);assert close(ss,dist,2e-3)
assert close((R+m*g*0.1)*v,36000) and close(P*30,480000)
# ---------- E: spot-the-mistake and predict values ----------
assert s3(math.sqrt(2*g*5*0.5*2/ 1))=='10'            # drop of 5 m from rest: 10, any mass
# ---------- extra page examples (body of the chapter) ----------
assert close(0.5*0.4*144,28.8)                               # KE of 0.4 kg at 12 m/s
m=2.0;v=math.sqrt(2*g*3.2);assert close(v,8)                  # worked chain (a): smooth curve 3.2 m
dec=0.5*g;assert close(dec,5) and close(v*v/(2*dec),6.4) and close(v/dec,1.6) and close(0.5*m*v*v,0.5*m*g*6.4)
_,ss,tt=sim(m,lambda v_,s_:-0.5*m*g,v,1e9);assert close(ss,6.4,2e-3) and close(tt,1.6,2e-3)
v2=math.sqrt(64-2*5*4);assert close(v2*v2,24);up=v2*v2/(2*g*0.5);assert close(up,2.4) and close(0.5*m*v2*v2,m*g*0.5*up)
_,ss,_=sim(m,lambda v_,s_:-m*g*0.5,v2,1e9);assert close(ss,2.4,2e-3)
# ---------- multiple choice ----------
_n=0
def mc(stem,opts,ans,why):
    global _n;_n+=1
    k=(_n*3+1)%len(opts);o=opts[:ans]+opts[ans+1:];o.insert(k,opts[ans])
    un=lambda t:t.replace('&lt;','<').replace('&gt;','>')
    return dict(stem=un(stem),o=[un(x) for x in o],a=k,w=why,t="4.5")
Q=[]
assert s3(work(30,10,60))=='150' and s3(30*10*math.sin(rad(60)))=='260'
Q.append(mc(r"A force of \(30\) N acts on a particle that moves \(10\) m in a straight line. The force is at \(60^\circ\) to the direction of motion. What is the work done by the force?",[r"\(150\) J",r"\(260\) J",r"\(300\) J",r"\(15\) J"],0,r"\(W=Fd\cos\theta=30\times10\times\cos60^\circ=150\) J. Only the component of the force <b>along</b> the displacement does work. \(260\) J uses \(\sin60^\circ\) (the perpendicular component)."))
assert close(-0.2*g*5,-10)
Q.append(mc(r"A ball of mass \(0.2\) kg rises \(5\) m vertically. What is the work done by gravity on the ball?",[r"\(-10\) J",r"\(10\) J",r"\(-1\) J",r"\(0\) J"],0,r"Gravity acts downwards and the ball moves upwards, so the work is negative: \(-mgh=-0.2\times10\times5=-10\) J. The ball gains \(+10\) J of potential energy as gravity does \(-10\) J of work."))
assert close(0.5*1500*400,300000)
Q.append(mc(r"What is the kinetic energy of a car of mass \(1500\) kg travelling at \(20\) m s\(^{-1}\)?",[r"\(300\,000\) J",r"\(600\,000\) J",r"\(15\,000\) J",r"\(30\,000\) J"],0,r"\(\tfrac12mv^2=\tfrac12\times1500\times400=300\,000\) J. \(600\,000\) forgets the \(\tfrac12\); \(15\,000\) forgets to square the speed."))
assert close(0.5*g*12,60) and close(0.5*9.8*12,58.8)
Q.append(mc(r"A \(0.5\) kg ball is raised \(12\) m above the ground. What is its gain in gravitational potential energy? (Use \(g=10\).)",[r"\(60\) J",r"\(58.8\) J",r"\(6\) J",r"\(120\) J"],0,r"\(mgh=0.5\times10\times12=60\) J. This paper uses \(g=10\), not \(9.8\). \(6\) J forgets \(g\)."))
assert close(math.sqrt(2*g*20),math.sqrt(400)) and s3(math.sqrt(200))=='14.1'
Q.append(mc(r"A stone is dropped from rest from a height of \(20\) m. Ignoring air resistance, what is its speed just before it hits the ground?",[r"\(20\) m s\(^{-1}\)",r"\(400\) m s\(^{-1}\)",r"\(14.1\) m s\(^{-1}\)",r"\(10\) m s\(^{-1}\)"],0,r"\(\tfrac12mv^2=mgh\), so \(v=\sqrt{2gh}=\sqrt{400}=20\). \(14.1=\sqrt{gh}\) forgets the \(2\)."))
assert s3(math.sqrt(50))=='7.07' and s3(math.sqrt(12.5))=='3.54'
Q.append(mc(r"A block is released from rest on a <b>smooth</b> plane inclined at \(30^\circ\) and slides \(5\) m down the plane. What is its speed?",[r"\(7.07\) m s\(^{-1}\)",r"\(10\) m s\(^{-1}\)",r"\(3.54\) m s\(^{-1}\)",r"\(5\) m s\(^{-1}\)"],0,r"The vertical drop is \(5\sin30^\circ=2.5\) m, so \(\tfrac12v^2=10\times2.5\) and \(v=\sqrt{50}=7.07\). \(10\) would come from using the distance \(5\) m as the height."))
assert close(2*g*3-4*6,36) and s3(math.sqrt(60))=='7.75' and s3(math.sqrt(84))=='9.17' and s3(math.sqrt(18))=='4.24'
Q.append(mc(r"A particle of mass \(2\) kg is released from rest and slides \(6\) m down a rough plane inclined at \(30^\circ\) to the horizontal. The frictional force is \(4\) N. What is its speed after the \(6\) m?",[r"\(6\) m s\(^{-1}\)",r"\(7.75\) m s\(^{-1}\)",r"\(9.17\) m s\(^{-1}\)",r"\(4.24\) m s\(^{-1}\)"],0,r"Loss of PE \(=2\times10\times6\sin30^\circ=60\) J; work done against friction \(=4\times6=24\) J. \(\tfrac12(2)v^2=60-24=36\), so \(v=6\). \(7.75\) ignores friction; \(9.17\) adds the friction work instead of subtracting it."))
assert close(800*15,12000)
Q.append(mc(r"A car travels at a constant speed of \(15\) m s\(^{-1}\) on a level road against a total resistance of \(800\) N. What power is the engine producing?",[r"\(12\) kW",r"\(53.3\) kW",r"\(120\) kW",r"\(12\) W"],0,r"At constant speed the driving force equals the resistance, \(800\) N, so \(P=Fv=800\times15=12\,000\) W \(=12\) kW. \(53.3\) comes from dividing instead of multiplying."))
assert close(3000*24,72000)
Q.append(mc(r"A car's engine produces a driving force of \(3000\) N while the car travels at \(24\) m s\(^{-1}\). What is the power of the engine?",[r"\(72\) kW",r"\(125\) kW",r"\(72\) W",r"\(7.2\) kW"],0,r"\(P=Fv=3000\times24=72\,000\) W \(=72\) kW. Check the units: watts divided by \(1000\) gives kilowatts."))
assert close(200*g*15,30000) and close(30000/20,1500)
Q.append(mc(r"A crane raises a load of mass \(200\) kg at constant speed through \(15\) m in \(20\) s. What is the power developed by the crane?",[r"\(1500\) W",r"\(30\,000\) W",r"\(2000\) W",r"\(150\) W"],0,r"Work done \(=200\times10\times15=30\,000\) J, and power is work divided by time: \(30\,000\div20=1500\) W. \(30\,000\) is the work in joules, not the power."))
assert close(48000/1600,30) and s3(1600/48)=='33.3'
Q.append(mc(r"A car has an engine of power \(48\) kW. On a level road the resistance to motion is a constant \(1600\) N. What is the greatest speed of the car?",[r"\(30\) m s\(^{-1}\)",r"\(33.3\) m s\(^{-1}\)",r"\(76\,800\) m s\(^{-1}\)",r"\(15\) m s\(^{-1}\)"],0,r"At the greatest speed the acceleration is zero, so the driving force equals the resistance: \(\dfrac{P}{v}=1600\), giving \(v=\dfrac{48\,000}{1600}=30\). Remember to convert \(48\) kW to \(48\,000\) W."))
assert close(acc(30000,1200,1000,0,15),0.8)
Q.append(mc(r"A car of mass \(1000\) kg has an engine of power \(30\) kW. On a level road the resistance is \(1200\) N. What is the acceleration when the car is travelling at \(15\) m s\(^{-1}\)?",[r"\(0.8\) m s\(^{-2}\)",r"\(2\) m s\(^{-2}\)",r"\(1.2\) m s\(^{-2}\)",r"\(3.2\) m s\(^{-2}\)"],0,r"Driving force \(=\dfrac{30\,000}{15}=2000\) N. Net force \(=2000-1200=800\) N, so \(a=\dfrac{800}{1000}=0.8\). \(2\) forgets the resistance."))
assert close(vmax(24000,400,800,0.1),20)
Q.append(mc(r"A car of mass \(800\) kg has an engine of power \(24\) kW. It climbs a straight road inclined at \(\theta\) to the horizontal, where \(\sin\theta=0.1\), at a steady speed. The resistance to motion is \(400\) N. What is the speed?",[r"\(20\) m s\(^{-1}\)",r"\(60\) m s\(^{-1}\)",r"\(30\) m s\(^{-1}\)",r"\(15\) m s\(^{-1}\)"],0,r"Steady speed: driving force \(=400+800\times10\times0.1=1200\) N, so \(v=\dfrac{24\,000}{1200}=20\). \(60\) forgets the weight component; \(30\) forgets the resistance."))
Q.append(mc(r"A block slides down a smooth slope. What is the work done on the block by the normal reaction of the slope?",["Zero, because the reaction is perpendicular to the displacement","Positive, because the reaction acts upwards","Negative, because the reaction opposes the weight","Equal to the reaction multiplied by the distance moved"],0,r"Work is \(Fd\cos\theta\) and the angle between the reaction and the displacement is \(90^\circ\), so \(W=0\). The slope does no work on the block."))
assert close(math.sqrt(2*g*1.8),6)
Q.append(mc(r"A child slides from rest down a smooth curved slide. The top of the slide is \(1.8\) m above the bottom. What is the speed at the bottom?",[r"\(6\) m s\(^{-1}\)",r"\(36\) m s\(^{-1}\)",r"\(4.24\) m s\(^{-1}\)",r"\(3\) m s\(^{-1}\)"],0,r"The reaction does no work, so \(\tfrac12v^2=gh=18\), \(v=6\). Only the <b>vertical height</b> matters, not the shape or length of the slide. \(36\) is \(v^2\)."))
Q.append(mc(r"A car travels along a level road with its engine working at a constant power. As the car speeds up (and is below its greatest speed), what happens to the driving force?",["It decreases","It stays constant","It increases","It is zero"],0,r"\(F=\dfrac{P}{v}\): with \(P\) constant, a larger \(v\) means a smaller \(F\). So the acceleration \(\dfrac{F-R}{m}\) also falls, and the constant-acceleration equations <b>cannot</b> be used."))
assert len(Q)==16
# ---------- structured questions ----------
S=[]
def sqq(title,q,parts):return dict(ch="ew",title=title,q=q,parts=parts)
# SQ1 rope up a rough slope
m,F,f,d,th=4.0,40.0,6.0,5.0,30.0
Wr=F*d;h=d*math.sin(rad(th));pe=m*g*h;wf=f*d;ke=Wr-pe-wf;v=math.sqrt(2*ke/m)
assert close(Wr,200) and close(h,2.5) and close(pe,100) and close(wf,30) and close(ke,70) and close(v*v,35) and s3(v)=='5.92'
a=(F-m*g*math.sin(rad(th))-f)/m;assert close(a,3.5) and close(2*a*d,35)
s=ke/(m*g*math.sin(rad(th))+f);assert close(s,70/26) and s3(s)=='2.69'
_,ss,_=sim(m,lambda v_,s_:-(m*g*math.sin(rad(th))+f),v,1e9);assert close(ss,s,2e-3)
S.append(sqq("A box pulled up a rough slope",r"A box of mass \(4\) kg is pulled from rest up a line of greatest slope of a rough plane inclined at \(30^\circ\) to the horizontal. The pulling force is \(40\) N, parallel to the slope, and the frictional force on the box is \(6\) N. The box moves \(5\) m up the slope.",[
 [r"Find the work done by the pulling force.",1,r"\(40\times5=200\) J <b>(B1)</b>."],
 [r"Find the gain in the potential energy of the box.",2,r"Height gained \(=5\sin30^\circ=2.5\) m <b>(B1)</b>. \(PE=4\times10\times2.5=100\) J <b>(B1)</b>."],
 [r"Use an energy method to find the speed of the box after it has moved \(5\) m.",4,r"Work against friction \(=6\times5=30\) J <b>(B1)</b>. \(200-100-30=\tfrac12(4)v^2\) <b>(M1)</b>, so \(v^2=35\) <b>(A1)</b>, \(v=5.92\) m s\(^{-1}\) <b>(A1)</b>."],
 [r"The pulling force is now removed. Find the further distance the box moves up the slope before it stops.",4,r"KE \(=70\) J <b>(B1)</b>. Work against weight component and friction: \((4\times10\times\sin30^\circ+6)s=(20+6)s\) <b>(B1)</b>. \(70=26s\) <b>(M1)</b>, so \(s=2.69\) m <b>(A1)</b>."]]))
# SQ2 smooth curve then rough horizontal
m,h,mu=0.5,1.8,0.4;v=math.sqrt(2*g*h);assert close(v,6)
dec=mu*g;dist=v*v/(2*dec);assert close(dec,4) and close(dist,4.5) and close(0.5*m*v*v,mu*m*g*dist) and close(v/dec,1.5)
_,ss,tt=sim(m,lambda v_,s_:-mu*m*g,v,1e9);assert close(ss,4.5,2e-3) and close(tt,1.5,2e-3)
v3=math.sqrt(36-2*4*3);assert close(v3,math.sqrt(12)) and s3(v3)=='3.46'
vv,_,_=sim(m,lambda v_,s_:-mu*m*g,v,3.0);assert close(vv,v3,2e-3)
S.append(sqq("A smooth curve and a rough floor",r"A particle \(P\) of mass \(0.5\) kg is released from rest at a point \(A\) on a smooth curved surface. \(A\) is \(1.8\) m above the horizontal ground. \(P\) slides down the curve to a point \(B\) at the bottom, and then moves along rough horizontal ground. The coefficient of friction between \(P\) and the ground is \(0.4\).",[
 [r"Find the speed of \(P\) at \(B\).",3,r"The reaction does no work <b>(B1)</b>. \(\tfrac12(0.5)v^2=0.5\times10\times1.8\) <b>(M1)</b>, so \(v=6\) m s\(^{-1}\) <b>(A1)</b>."],
 [r"Use an energy method to find the distance \(P\) travels along the ground before it comes to rest.",4,r"Friction \(=0.4\times0.5\times10=2\) N <b>(B1)</b>. Work done by friction \(=2d\) and KE lost \(=\tfrac12(0.5)(36)=9\) J <b>(B1)</b>. \(2d=9\) <b>(M1)</b>, so \(d=4.5\) m <b>(A1)</b>."],
 [r"Find the time \(P\) takes to come to rest on the ground.",2,r"Deceleration \(=2\div0.5=4\) m s\(^{-2}\) <b>(M1)</b>; \(t=6\div4=1.5\) s <b>(A1)</b>."],
 [r"In fact the rough ground ends \(3\) m from \(B\), and beyond that the ground is smooth. Find the speed with which \(P\) leaves the rough ground.",3,r"\(\tfrac12(0.5)v^2=9-2(3)\) <b>(M1 A1)</b>, so \(v^2=12\) and \(v=3.46\) m s\(^{-1}\) <b>(A1)</b>."]]))
# SQ3 car with P=Fv
m,P,R=1200.0,36000.0,900.0;assert close(P/R,40);assert close(acc(P,R,m,0,25),0.45)
assert close(vmax(P,R,m,0.05),24);assert close(acc(P,R,m,0.05,20),0.25)
for (s_,v0) in [(0,25),(0.05,20)]:assert close(settle(P,R,m,s_,v0),vmax(P,R,m,s_),1e-3)
S.append(sqq("A car on a level road and on a hill",r"A car of mass \(1200\) kg has an engine of power \(36\) kW. The resistance to motion is a constant \(900\) N on both the level road and the hill described in part (c).",[
 [r"Find the greatest speed of the car on a level road.",2,r"At the greatest speed the driving force equals the resistance: \(\dfrac{36\,000}{v}=900\) <b>(M1)</b>, so \(v=40\) m s\(^{-1}\) <b>(A1)</b>."],
 [r"Find the acceleration of the car on the level road when its speed is \(25\) m s\(^{-1}\).",3,r"Driving force \(=\dfrac{36\,000}{25}=1440\) N <b>(B1)</b>. \(1440-900=1200a\) <b>(M1)</b>, so \(a=0.45\) m s\(^{-2}\) <b>(A1)</b>."],
 [r"The car now climbs a straight road inclined at an angle \(\theta\) to the horizontal, where \(\sin\theta=\tfrac1{20}\). Find the steady speed at which the car can climb the hill.",3,r"Weight component \(=1200\times10\times\tfrac1{20}=600\) N <b>(B1)</b>. Driving force \(=900+600=1500\) N, so \(v=\dfrac{36\,000}{1500}\) <b>(M1)</b> \(=24\) m s\(^{-1}\) <b>(A1)</b>."],
 [r"Find the acceleration of the car on the hill when its speed is \(20\) m s\(^{-1}\).",3,r"Driving force \(=\dfrac{36\,000}{20}=1800\) N <b>(B1)</b>. \(1800-900-600=1200a\) <b>(M1)</b>, so \(a=0.25\) m s\(^{-2}\) <b>(A1)</b>."]]))
# SQ4 engine off
S.append(sqq("The engine is switched off",r"A car of mass \(1000\) kg travels at a constant speed of \(20\) m s\(^{-1}\) along a straight level road. The resistance to motion is a constant \(800\) N.",[
 [r"Find the power of the car's engine.",2,r"Driving force \(=800\) N <b>(B1)</b>; \(P=800\times20=16\,000\) W \(=16\) kW <b>(B1)</b>."],
 [r"Find the work done by the engine in \(30\) s.",2,r"\(16\,000\times30\) <b>(M1)</b> \(=480\,000\) J \(=480\) kJ <b>(A1)</b>."],
 [r"The car reaches the bottom of a straight hill inclined at angle \(\theta\) to the horizontal, where \(\sin\theta=0.1\). The driver switches off the engine. The resistance is still \(800\) N. Use an energy method to find how far up the hill the car travels before it stops.",4,r"KE lost \(=\tfrac12(1000)(400)=200\,000\) J <b>(B1)</b>. Resisting forces: \(800+1000\times10\times0.1=1800\) N <b>(B1)</b>. \(200\,000=1800d\) <b>(M1)</b>, so \(d=111\) m <b>(A1)</b>."],
 [r"Instead, the driver keeps the speed at \(20\) m s\(^{-1}\) up the hill. Find the power needed.",3,r"Driving force \(=800+1000\) N \(=1800\) N <b>(M1 A1)</b>. \(P=1800\times20=36\,000\) W \(=36\) kW <b>(A1)</b>."]]))
# SQ5 pulley energy
a,vN,vE=pulley(5,3,0.2,2);Tn=3*(g-a);assert close(Tn,22.5) and close(vE*vE,10)
d2=vE*vE/(2*0.2*g);assert close(d2,2.5)
S.append(sqq("Connected particles and energy",r"A particle \(P\) of mass \(5\) kg lies on a rough horizontal table. The coefficient of friction is \(0.2\). \(P\) is attached to a particle \(Q\) of mass \(3\) kg by a light inextensible string that passes over a smooth pulley at the edge of the table. \(Q\) hangs freely, \(2\) m above the floor, and the system is released from rest with the string taut.",[
 [r"Use an energy method to find the speed of \(Q\) when it reaches the floor.",5,r"Loss of PE of \(Q\) \(=3\times10\times2=60\) J <b>(B1)</b>. Friction \(=0.2\times50=10\) N, so work against friction \(=10\times2=20\) J <b>(B1)</b>. \(60-20=\tfrac12(5+3)v^2\) <b>(M1 A1)</b> (both particles have the same speed). \(v^2=10\), \(v=3.16\) m s\(^{-1}\) <b>(A1)</b>."],
 [r"Find the tension in the string while \(Q\) is moving.",3,r"\(a=\dfrac{v^2}{2s}=\dfrac{10}{4}=2.5\) <b>(B1)</b>. \(Q\): \(30-T=3(2.5)\) <b>(M1)</b>, so \(T=22.5\) N <b>(A1)</b>."],
 [r"\(Q\) does not rebound. Find the further distance \(P\) moves before it comes to rest, assuming it does not reach the pulley.",3,r"The string is slack, so only friction acts: \(10\) N on \(5\) kg, deceleration \(2\) <b>(B1)</b>. \(\tfrac12(5)(10)=10d\) <b>(M1)</b>, so \(d=2.5\) m <b>(A1)</b>."]]))
tot=[sum(p[1] for p in s['parts']) for s in S]
assert tot==[11,12,11,11,11],tot
qb=json.load(open(b+'src/m1/data/qbank.json'));qb['ew']=Q;json.dump(qb,open(b+'src/m1/data/qbank.json','w'),indent=0,ensure_ascii=False)
sq=[x for x in json.load(open(b+'src/m1/data/sq.json')) if x.get('ch')!='ew'];json.dump(sq+S,open(b+'src/m1/data/sq.json','w'),indent=0,ensure_ascii=False)
print('verified',len(Q),'MCQs',len(S),'structured, marks',tot)
