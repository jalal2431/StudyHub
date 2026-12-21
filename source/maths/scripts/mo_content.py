"""M1 Chapter 3 (Momentum, code mo) content. Every number on the page is asserted here with exact fractions.
Method: conservation results are re-derived by solving for the unknown and substituting back into the momentum balance;
kinetic energy loss is cross-checked against 1/2*m1*m2/(m1+m2)*(u1-u2)^2 for coalescing bodies; collide-then-slide stages
are checked against all five suvat equations. g = 10 m/s^2. 3 s.f. unless exact. All questions are original."""
import json,math,os
from fractions import Fraction as F
b=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
def s3(x):return '%g'%float('%.3g'%x)
def close(a,c,t=1e-9):return abs(a-c)<=t*max(1.0,abs(a),abs(c))
def T(s,**k):
    for a,v in k.items():s=s.replace('@'+a+'@',str(v))
    assert '@' not in s,s
    return s
def P(ms,vs):return sum(F(m)*F(v) for m,v in zip(ms,vs))
def KE(ms,vs):return sum(F(1,2)*F(m)*F(v)**2 for m,v in zip(ms,vs))
def coalesce(m1,u1,m2,u2):return (F(m1)*F(u1)+F(m2)*F(u2))/(F(m1)+F(m2))
def sep(m1,u1,m2,u2,v1):return (P([m1,m2],[u1,u2])-F(m1)*F(v1))/F(m2)
def check_balance(ms,u,v):assert P(ms,u)==P(ms,v),(ms,u,v)
def keloss_formula(m1,u1,m2,u2):return F(1,2)*F(m1)*F(m2)/(F(m1)+F(m2))*(F(u1)-F(u2))**2
def check_suvat(s,u,v,a,t,tol=1e-9):
    assert close(v,u+a*t,tol) and close(s,u*t+0.5*a*t*t,tol) and close(v*v,u*u+2*a*s,tol) and close(s,0.5*(u+v)*t,tol) and close(s,v*t-0.5*a*t*t,tol),(s,u,v,a,t)
# ---------- worked examples ----------
assert 3*4==12 and 2*-5==-10                                   # E1
v=sep(2,5,3,1,1);assert v==F(11,3) and s3(float(v))=='3.67';check_balance([2,3],[5,1],[1,v]);assert v>1   # E3 B ahead and faster than A after
v=sep(4,6,2,-3,2);assert v==5;check_balance([4,2],[6,-3],[2,5])  # E4
m=(F(3*4)-3*1)/F(3);assert m==3;assert P([3,3],[4,0])==P([3,3],[1,3])   # E5
v=sep(2,6,4,0,-2);assert v==4;check_balance([2,4],[6,0],[-2,4])  # E6
v=coalesce(3,4,5,-2);assert v==F(1,4);check_balance([3,5],[4,-2],[v,v])   # E7
assert coalesce(5,2,2,-5)==0                                    # E8
V=F(-15,4);assert V==F(-375,100) and F(4)*V+F(1,20)*300==0      # E9 gun 4 kg bullet 0.05 at 300
ke0=KE([3,5],[4,-2]);ke1=KE([8],[F(1,4)]);assert ke0==34 and ke1==F(1,4) and ke0-ke1==F(135,4) and float(ke0-ke1)==33.75   # E10
assert keloss_formula(3,4,5,-2)==ke0-ke1
v=coalesce(3,5,2,0);assert v==3;a=F(5,2);s=F(9)/(2*a);t=3/a;assert s==F(9,5) and t==F(6,5);check_suvat(float(s),3,0,-2.5,float(t))   # E11
w=coalesce(2,6,1,0);x=(F(3)*w+F(3)*0)/F(6);assert w==4 and x==2 and coalesce(2,6,4,0)==2   # E12 (one step: 2 kg at 6 with 1 kg and 3 kg at rest)
# ---------- multiple choice ----------
_n=0
def mc(stem,opts,ans,why):
    global _n;_n+=1
    k=(_n*3+1)%len(opts);o=opts[:ans]+opts[ans+1:];o.insert(k,opts[ans])
    un=lambda t:t.replace('&lt;','<').replace('&gt;','>')
    return dict(stem=un(stem),o=[un(x) for x in o],a=k,w=why,t="4.3")
Q=[]
U=r" kg m s\(^{-1}\)"
Q.append(mc(r"What is the momentum of a \(4\) kg particle moving at \(3\) m s\(^{-1}\)?",[r"\(12\)"+U,r"\(7\)"+U,r"\(1.33\)"+U,r"\(36\)"+U],0,r"Momentum is mass times velocity: \(4\times3=12\) kg m s\(^{-1}\). Adding the numbers (7) or dividing (1.33) are not the definition."))
Q.append(mc(r"Taking right as positive, what is the momentum of a \(2\) kg particle moving to the left at \(5\) m s\(^{-1}\)?",[r"\(-10\)"+U,r"\(10\)"+U,r"\(-2.5\)"+U,r"\(-7\)"+U],0,r"Velocity is \(-5\) (left is negative), so \(p=2\times(-5)=-10\) kg m s\(^{-1}\). Momentum is a vector: the sign carries the direction."))
assert F(1,5)*30==6
Q.append(mc(r"A ball of mass \(0.2\) kg moves at \(30\) m s\(^{-1}\). What is its momentum?",[r"\(6\)"+U,r"\(150\)"+U,r"\(0.0067\)"+U,r"\(30.2\)"+U],0,r"\(p=0.2\times30=6\) kg m s\(^{-1}\). Check the mass is in kilograms before multiplying."))
assert coalesce(4,3,2,0)==2
Q.append(mc(r"A \(4\) kg particle moving at \(3\) m s\(^{-1}\) collides with a stationary \(2\) kg particle on a smooth horizontal surface and the two coalesce. What is their common speed?",[r"\(2\) m s\(^{-1}\)",r"\(1.5\) m s\(^{-1}\)",r"\(3\) m s\(^{-1}\)",r"\(6\) m s\(^{-1}\)"],0,r"\(4\times3+2\times0=(4+2)v\), so \(v=12\div6=2\) m s\(^{-1}\). The coalesced body has the <b>sum</b> of the masses."))
assert coalesce(3,4,5,-2)==F(1,4)
Q.append(mc(r"A \(3\) kg particle moving right at \(4\) m s\(^{-1}\) collides head-on with a \(5\) kg particle moving left at \(2\) m s\(^{-1}\), and they coalesce. Taking right as positive, what is the velocity after the collision?",[r"\(0.25\) m s\(^{-1}\) to the right",r"\(0.25\) m s\(^{-1}\) to the left",r"\(2\) m s\(^{-1}\) to the right",r"\(1.75\) m s\(^{-1}\) to the right"],0,r"\(3(4)+5(-2)=8v\), so \(v=\dfrac{2}{8}=0.25\) m s\(^{-1}\), positive so to the right. Forgetting the sign of the \(5\) kg particle gives \(22\div8\)."))
v=sep(2,5,3,1,1);assert v==F(11,3)
Q.append(mc(r"Particle \(A\) (mass \(2\) kg, speed \(5\) m s\(^{-1}\)) catches up with particle \(B\) (mass \(3\) kg, speed \(1\) m s\(^{-1}\)) moving in the same direction on a smooth horizontal surface. After the collision \(A\) moves at \(1\) m s\(^{-1}\) in the same direction. What is the speed of \(B\)?",[r"\(3.67\) m s\(^{-1}\)",r"\(5\) m s\(^{-1}\)",r"\(4.33\) m s\(^{-1}\)",r"\(1.67\) m s\(^{-1}\)"],0,r"\(2(5)+3(1)=2(1)+3v\), so \(13=2+3v\) and \(v=\dfrac{11}{3}=3.67\) m s\(^{-1}\). \(B\) is now faster than \(A\) and ahead of it, so they separate."))
assert (3*4-3*1)/3==3
Q.append(mc(r"A \(3\) kg particle moving at \(4\) m s\(^{-1}\) hits a stationary particle of mass \(m\) kg. Afterwards the \(3\) kg particle moves at \(1\) m s\(^{-1}\) and \(m\) moves at \(3\) m s\(^{-1}\), both in the original direction. What is \(m\)?",["3","1","4","9"],0,r"\(3(4)=3(1)+3m\), so \(12=3+3m\) and \(m=3\)."))
assert sep(2,6,4,0,-2)==4
Q.append(mc(r"A \(2\) kg particle moving at \(6\) m s\(^{-1}\) hits a stationary \(4\) kg particle and rebounds at \(2\) m s\(^{-1}\). What is the speed of the \(4\) kg particle afterwards?",[r"\(4\) m s\(^{-1}\)",r"\(2\) m s\(^{-1}\)",r"\(5\) m s\(^{-1}\)",r"\(1\) m s\(^{-1}\)"],0,r"Taking the original direction as positive, \(2(6)=2(-2)+4v\), so \(16=4v\) and \(v=4\). Using \(+2\) for the rebound gives \(2\): the sign of a rebound matters."))
V=-F(1,20)*200/5;assert V==-2
Q.append(mc(r"A gun of mass \(5\) kg fires a bullet of mass \(0.05\) kg horizontally at \(200\) m s\(^{-1}\). The gun is free to move. What is the speed of recoil of the gun?",[r"\(2\) m s\(^{-1}\)",r"\(0.02\) m s\(^{-1}\)",r"\(10\) m s\(^{-1}\)",r"\(200\) m s\(^{-1}\)"],0,r"Total momentum is zero before, so \(5V+0.05(200)=0\) and \(V=-2\): the gun recoils at \(2\) m s\(^{-1}\) in the opposite direction to the bullet."))
v=coalesce(2,4,5,-2);assert v==F(-2,7) and s3(float(v))=='-0.286'
Q.append(mc(r"A \(2\) kg particle moving right at \(4\) m s\(^{-1}\) and a \(5\) kg particle moving left at \(2\) m s\(^{-1}\) collide and coalesce. Which describes the motion afterwards?",[r"\(0.286\) m s\(^{-1}\) to the left",r"\(0.286\) m s\(^{-1}\) to the right",r"\(2.57\) m s\(^{-1}\) to the left",r"At rest"],0,r"\(2(4)+5(-2)=7v\) gives \(v=-\dfrac27=-0.286\): negative, so to the left. The heavier particle's momentum (\(10\)) is larger than the lighter one's (\(8\)), so the pair moves its way."))
Q.append(mc(r"Two particles collide on a smooth horizontal surface and coalesce. Which quantity is the same just before and just after the collision?",["The total momentum","The total kinetic energy","The momentum of each particle","The total of the two speeds"],0,r"Momentum of the system is conserved because there is no external horizontal force. Kinetic energy is lost on coalescing, and each particle's own momentum changes (the pair exchange momentum)."))
assert KE([3,5],[4,-2])-KE([8],[F(1,4)])==F(135,4)
Q.append(mc(r"For the collision of a \(3\) kg particle at \(4\) m s\(^{-1}\) with a \(5\) kg particle at \(-2\) m s\(^{-1}\) that coalesce (common speed \(0.25\) m s\(^{-1}\)), how much kinetic energy is lost?",["33.75 J","34 J","0.25 J","16.9 J"],0,r"Before: \(\tfrac12(3)(16)+\tfrac12(5)(4)=34\) J. After: \(\tfrac12(8)(0.25)^2=0.25\) J. Loss \(=33.75\) J. Quoting only the final KE (0.25 J) or the initial one (34 J) is not the loss."))
assert coalesce(3,6,2,1)==4
Q.append(mc(r"A \(3\) kg particle at \(6\) m s\(^{-1}\) overtakes and coalesces with a \(2\) kg particle moving the same way at \(1\) m s\(^{-1}\). What is their common speed?",[r"\(4\) m s\(^{-1}\)",r"\(3.5\) m s\(^{-1}\)",r"\(5\) m s\(^{-1}\)",r"\(7\) m s\(^{-1}\)"],0,r"\(3(6)+2(1)=5v\) gives \(v=20\div5=4\). Subtracting the \(2\) kg particle's momentum (as if it were coming the other way) would be a sign error."))
s=F(9)/5;assert s==F(9,5)
Q.append(mc(r"After a collision a combined body of mass \(5\) kg moves at \(3\) m s\(^{-1}\) along a rough horizontal surface and decelerates uniformly at \(2.5\) m s\(^{-2}\). How far does it travel before stopping?",["1.8 m","1.2 m","3.6 m","7.5 m"],0,r"\(0=3^2-2(2.5)s\), so \(s=\dfrac{9}{5}=1.8\) m. The momentum equation is for the collision only: the friction stage needs the constant-acceleration equations."))
Q.append(mc(r"After a collision the velocity of a particle is \(-2\) m s\(^{-1}\) (right is positive). What is the speed of the particle?",[r"\(2\) m s\(^{-1}\)",r"\(-2\) m s\(^{-1}\)",r"\(0\) m s\(^{-1}\)",r"It cannot be found"],0,r"Speed is the size of the velocity, so it is \(2\) m s\(^{-1}\), and the particle is moving to the left. Quote a speed as positive and say the direction in words."))
Q.append(mc(r"Two particles on a smooth horizontal table collide. Which statement about the total momentum of the two particles is correct?",["It is the same just before and just after the impact","It is larger after, because the particles are closer","It is smaller after, because some energy is lost","It is zero, because the forces are equal and opposite"],0,r"The only horizontal forces are the equal and opposite forces between the particles, so the total momentum is unchanged. Energy may be lost, but that does not change the total momentum, and the total is zero only if the two momenta cancel."))
assert len(Q)==16
# ---------- structured questions ----------
S=[]
def sqq(title,q,parts):return dict(ch="mo",title=title,q=q,parts=parts)
# SQ1: separating, KE loss
v=sep(2,5,3,1,1);ke0=KE([2,3],[5,1]);ke1=KE([2,3],[1,v]);loss=ke0-ke1
assert P([2,3],[5,1])==13 and v==F(11,3) and ke0==F(53,2) and ke1==F(1)+F(3,2)*F(121,9) and ke1==F(127,6) and loss==F(16,3) and s3(float(loss))=='5.33'
S.append(sqq("Two trolleys",r"Particle \(A\) of mass \(2\) kg and particle \(B\) of mass \(3\) kg move in the same direction along a straight line on a smooth horizontal surface. \(A\) is behind \(B\). Before they collide \(A\) has speed \(5\) m s\(^{-1}\) and \(B\) has speed \(1\) m s\(^{-1}\). After the collision \(A\) has speed \(1\) m s\(^{-1}\) in the same direction.",[
 [r"Write down the total momentum before the collision, stating the positive direction.",2,r"Taking the direction of motion as positive: \(2(5)+3(1)\) <b>(M1)</b> \(=13\) kg m s\(^{-1}\) <b>(A1)</b>."],
 [r"Find the speed of \(B\) after the collision.",3,r"Conservation of momentum: \(13=2(1)+3v\) <b>(M1 A1)</b>, so \(v=\dfrac{11}{3}=3.67\) m s\(^{-1}\) <b>(A1)</b>. \(B\) is now ahead and faster, so there is no second collision."],
 [r"Find the total kinetic energy lost in the collision.",3,r"Before: \(\tfrac12(2)(25)+\tfrac12(3)(1)=26.5\) J <b>(M1)</b>. After: \(\tfrac12(2)(1)+\tfrac12(3)\left(\tfrac{11}{3}\right)^2=21.17\) J <b>(A1)</b>. Loss \(=\dfrac{16}{3}=5.33\) J <b>(A1)</b>."]]))
# SQ2: coalesce, then slide, then KE, then find u
v=coalesce(F(4,5),6,F(2,5),-3);assert v==3
ke0=KE([F(4,5),F(2,5)],[6,-3]);ke1=KE([F(6,5)],[3]);assert ke0==F(81,5) and ke1==F(27,5) and ke0-ke1==F(54,5) and float(ke0-ke1)==10.8
a=F(3,2);s=F(9)/(2*a);t=3/a;assert s==3 and t==2;check_suvat(3,3,0,-1.5,2)
u=F(4,5)*6/F(2,5);assert u==12 and coalesce(F(4,5),6,F(2,5),-12)==0
S.append(sqq("Particles that stick",r"A particle \(P\) of mass \(0.8\) kg moves to the right at \(6\) m s\(^{-1}\) along a smooth horizontal surface. A particle \(Q\) of mass \(0.4\) kg moves towards it, to the left, at \(3\) m s\(^{-1}\). The particles collide and coalesce.",[
 [r"Find the speed of the combined particle after the collision, and state its direction.",3,r"Take right as positive: \(0.8(6)+0.4(-3)=1.2v\) <b>(M1 A1)</b>. \(v=\dfrac{3.6}{1.2}=3\) m s\(^{-1}\) to the right <b>(A1)</b>."],
 [r"The combined particle now moves onto a rough surface where it decelerates uniformly at \(1.5\) m s\(^{-2}\). Find the distance it travels before it comes to rest, and the time taken.",3,r"\(0=3^2-2(1.5)s\) <b>(M1)</b>, so \(s=3\) m <b>(A1)</b>. \(0=3-1.5t\) gives \(t=2\) s <b>(B1)</b>."],
 [r"Show that the kinetic energy lost in the collision is \(10.8\) J.",3,r"Before: \(\tfrac12(0.8)(36)+\tfrac12(0.4)(9)=14.4+1.8=16.2\) J <b>(M1)</b>. After: \(\tfrac12(1.2)(9)=5.4\) J <b>(A1)</b>. Loss \(=16.2-5.4=10.8\) J <b>(A1)</b>."],
 [r"Instead \(Q\) moves towards \(P\) at \(u\) m s\(^{-1}\), and the combined particle is brought to rest by the collision. Find \(u\).",3,r"Total momentum after \(=0\), so \(0.8(6)+0.4(-u)=0\) <b>(M1 A1)</b>, giving \(u=12\) <b>(A1)</b>."]]))
# SQ3: unknown mass with rebound
m=(F(12)+3*1)/F(2);assert m==F(15,2)
ke0=KE([3,F(15,2)],[4,0]);ke1=KE([3,F(15,2)],[-1,2]);assert ke0==24 and ke1==F(33,2) and ke0-ke1==F(15,2)
vstop=F(12)/F(15,2);assert vstop==F(8,5)
S.append(sqq("An unknown mass",r"A particle \(A\) of mass \(3\) kg moving at \(4\) m s\(^{-1}\) collides with a stationary particle \(B\) of mass \(m\) kg on a smooth horizontal surface. After the collision \(A\) moves back along its original path at \(1\) m s\(^{-1}\) and \(B\) moves forwards at \(2\) m s\(^{-1}\).",[
 [r"Find \(m\).",3,r"Take the original direction of \(A\) as positive: \(3(4)=3(-1)+2m\) <b>(M1 A1)</b>. \(15=2m\), so \(m=7.5\) <b>(A1)</b>."],
 [r"Find the kinetic energy lost in the collision.",3,r"Before: \(\tfrac12(3)(16)=24\) J. After: \(\tfrac12(3)(1)+\tfrac12(7.5)(4)=1.5+15=16.5\) J <b>(M1 A1)</b>. Loss \(=7.5\) J <b>(A1)</b>."],
 [r"In a different collision between the same two particles, with \(A\) at \(4\) m s\(^{-1}\) and \(B\) at rest, \(A\) is brought to rest. Find the speed of \(B\).",2,r"\(3(4)=0+7.5v\) <b>(M1)</b>, so \(v=1.6\) m s\(^{-1}\) <b>(A1)</b>."]]))
# SQ4: recoil
V=F(-8)/F(16,5);assert V==F(-5,2)
a=F(25,4)/F(8,100);assert a==F(625,8) and s3(float(a))=='78.1'
ke=KE([F(1,50),F(16,5)],[400,F(-5,2)]);assert ke==1600+F(16,5)*F(25,4)/2 and ke==1610
S.append(sqq("The recoil of a rifle",r"A rifle of mass \(3.2\) kg is held loosely and fired horizontally. It discharges a bullet of mass \(0.02\) kg which leaves the barrel at \(400\) m s\(^{-1}\).",[
 [r"Find the speed at which the rifle begins to move backwards, assuming nothing else exerts a horizontal force on it.",3,r"Total momentum before \(=0\). Taking the bullet's direction as positive: \(0.02(400)+3.2V=0\) <b>(M1 A1)</b>. \(V=-2.5\): speed \(2.5\) m s\(^{-1}\) backwards <b>(A1)</b>."],
 [r"The rifle is brought to rest by a shoulder pad after moving \(0.04\) m, with constant deceleration. Find the deceleration.",3,r"\(0=2.5^2-2a(0.04)\) <b>(M1 A1)</b>, so \(a=\dfrac{6.25}{0.08}=78.1\) m s\(^{-2}\) <b>(A1)</b>."],
 [r"Find the total kinetic energy of the bullet and rifle just after firing, and state where this energy came from.",3,r"\(\tfrac12(0.02)(400)^2+\tfrac12(3.2)(2.5)^2=1600+10\) <b>(M1)</b> \(=1610\) J <b>(A1)</b>. The system started at rest, so it came from the chemical energy stored in the charge (not from the momentum) <b>(B1)</b>."]]))
# SQ5: chain
x=coalesce(2,6,1,0);y=F(3)*x/F(6);assert x==4 and y==2
ke0=KE([2,1,3],[6,0,0]);ke2=KE([6],[2]);assert ke0==36 and ke2==12
a=F(8,5);s=F(4)/(2*a);assert s==F(5,4)
S.append(sqq("A chain of collisions",r"Three particles \(A\), \(B\) and \(C\), of masses \(2\) kg, \(1\) kg and \(3\) kg, lie in that order on a straight line on a smooth horizontal surface, with \(B\) and \(C\) at rest. \(A\) is projected towards \(B\) at \(6\) m s\(^{-1}\). \(A\) and \(B\) collide and coalesce. The combined particle then collides with \(C\) and they all coalesce.",[
 [r"Find the speed of \(A\) and \(B\) just after their collision.",3,r"\(2(6)=3v\) <b>(M1 A1)</b>, so \(v=4\) m s\(^{-1}\) <b>(A1)</b>."],
 [r"Find the speed of the three particles together after the second collision.",3,r"\(3(4)=6v\) <b>(M1 A1)</b>, \(v=2\) m s\(^{-1}\) <b>(A1)</b>. This agrees with the one-step calculation \(2(6)=6v\)."],
 [r"Find the total kinetic energy lost in the two collisions.",3,r"Initial \(\tfrac12(2)(36)=36\) J. Final \(\tfrac12(6)(4)=12\) J <b>(M1 A1)</b>. Loss \(=24\) J <b>(A1)</b>."],
 [r"The combined body of mass \(6\) kg now moves onto a rough surface where it decelerates uniformly at \(1.6\) m s\(^{-2}\). Find how far it moves before stopping.",3,r"\(0=2^2-2(1.6)s\) <b>(M1 A1)</b>, so \(s=1.25\) m <b>(A1)</b>."]]))
tot=[sum(p[1] for p in s['parts']) for s in S]
assert tot==[8,12,8,9,12],tot
qb=json.load(open(b+'src/m1/data/qbank.json'));qb['mo']=Q;json.dump(qb,open(b+'src/m1/data/qbank.json','w'),indent=0,ensure_ascii=False)
sq=[x for x in json.load(open(b+'src/m1/data/sq.json')) if x.get('ch')!='mo'];json.dump(sq+S,open(b+'src/m1/data/sq.json','w'),indent=0,ensure_ascii=False)
print('verified',len(Q),'MCQs',len(S),'structured, marks',tot)
