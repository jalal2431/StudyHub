"""Chapter 7 (Differentiation) content. Every number on the page is asserted here before the JSON is written.
Method: expressions are sums of c*x^p with exact Fraction c and p; the symbolic derivative is c*p*x^(p-1).
Each derivative is cross-checked with a central difference at several points; stationary points are found by exact
rational roots and cross-checked by a fine scan; optimisation answers are checked against a scan of 200k points.
All questions are original to this project."""
import json,math,os
from fractions import Fraction as F
b=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
def T(*terms):return [(F(c),F(p)) for c,p in terms]
def ev(e,x):return sum(float(c)*x**float(p) for c,p in e)
def d(e):return [(c*p,p-1) for c,p in e if p!=0]
def num_d(e,x,h=1e-6):return (ev(e,x+h)-ev(e,x-h))/(2*h)
def chk(e,pts=(0.7,1.3,2.1,3.4)):
    de=d(e)
    for x in pts:
        assert abs(ev(de,x)-num_d(e,x))<=1e-5*max(1,abs(ev(de,x))),(e,x,ev(de,x),num_d(e,x))
def evx(e,x):return sum(c*x**int(p) for c,p in e)   # exact, integer powers only
def close(a,c,t=1e-9):return abs(a-c)<=t*max(1.0,abs(a),abs(c))
def s3(x):return float('%.3g'%x)
def stat_scan(f,lo,hi,n=200001):
    best=None
    for i in range(n):
        x=lo+(hi-lo)*i/(n-1);v=f(x)
        if best is None or v>best[1]:best=(x,v)
    return best

# ---------- limit idea ----------
assert F((2+1)**3-8)/1==19 and [(((2+h)**3-8)/h) for h in (F(1),F(1,10),F(1,100))]==[19,F(1261,100),F(120601,10000)]
for h in (F(1,10),F(1,100),F(-1,10),F(1,1000)):assert ((2+h)**3-8)/h==12+6*h+h*h
assert abs((((2+1e-6)**3-8)/1e-6)-12)<1e-4
for h in (F(1,10),F(1,100),F(1,1000)):assert ((3+h)**2-9)/h==6+h          # E2
# ---------- power rule examples ----------
e=T((4,5),(-3,2),(7,1),(-2,0));chk(e);assert d(e)==T((20,4),(-6,1),(7,0))
e=T((1,F(1,2)),(6,-2));chk(e);assert d(e)==T((F(1,2),F(-1,2)),(-12,-3))
e=T((1,1),(5,-1));chk(e);assert d(e)==T((1,0),(-5,-2)) and evx(d(e),F(1))==-4          # (x^2+5)/x
for x in (F(1,2),F(3),F(-2)):assert (x*x+5)/x==x+5/x
assert [c*(1) for c,p in d(T((2,2),(5,1),(-3,0)))]==[4,5]                              # (2x-1)(x+3)=2x^2+5x-3
for x in (F(1,3),F(-2),F(5)):assert (2*x-1)*(x+3)==2*x*x+5*x-3
e=T((F(3,2),F(-1,2)));chk(e);assert d(e)==T((F(-3,4),F(-3,2)))
e=T((1,3),(-6,2),(9,1));chk(e);assert evx(d(e),F(2))==-3==3*4-24+9
e=T((4,F(-1,3)));chk(e);assert d(e)==T((F(-4,3),F(-4,3)))
# gradient at a point for sqrt: y=sqrt(x) at x=9 -> 1/6
assert F(1,2)/3==F(1,6) and abs(num_d(T((1,F(1,2))),9)-1/6)<1e-8
# ---------- chain rule ----------
def ch(k,u,n):   # y=k*u^n, u=sum c x^p (integer powers)
    return lambda x:k*evx(u,x)**n
def ch_d(k,u,n):
    du=d(u);return lambda x:k*n*evx(u,x)**(n-1)*evx(du,x)
def numck(f,x,h=1e-6):return (f(x+h)-f(x-h))/(2*h)
for (k,u,n) in [(1,T((3,1),(1,0)),5),(1,T((2,2),(-3,0)),4),(1,T((2,1),(-3,0)),-2),(6,T((4,1),(1,0)),F(-1,2))]:
    f=lambda x,k=k,u=u,n=n:float(k)*float(evx(u,F(x)) if False else sum(float(c)*x**int(p) for c,p in u))**float(n)
    g=lambda x,k=k,u=u,n=n:float(k)*float(n)*(sum(float(c)*x**int(p) for c,p in u))**(float(n)-1)*sum(float(c)*float(p)*x**(int(p)-1) for c,p in u if p!=0)
    for x in (0.8,1.7,2.4):assert abs(numck(f,x)-g(x))<1e-4*max(1,abs(g(x))),(k,n,x)
assert 5*3==15 and 4*4==16 and 2*(-2)==-4 and 6*F(-1,2)*4==-12                    # E9..E12 coefficients
assert F(-1,2)-1==F(-3,2)
# ---------- tangent / normal ----------
f=lambda x:x**3-2*x+1;assert f(2)==5 and 3*2**2-2==10
assert 5==10*2-15 and 2+10*5==52                                                  # y=10x-15, x+10y-52=0
f=lambda x:(2*x-1)**3;assert f(1)==1 and 6*(2*1-1)**2==6 and 1==6*1-5 and 1+6*1==7  # y=6x-5; x+6y-7=0
f=lambda x:x*x-4*x+5;assert f(3)==2 and 2*3-4==2 and 2*3-4==2 and F(1,2)*2*4==4     # y=2x-4, intercepts (2,0),(0,-4), area 4
assert 3*3**2-6*3==9 and 3*(-1)**2-6*(-1)==9 and (3**3-3*9,(-1)**3-3*1)==(0,-4)  # E16 points (3,0),(-1,-4)
assert math.sqrt(4)==2 and F(1,2)/2==F(1,4) and -1/F(1,4)==-4 and 2+(-4)*(0-4)==18 and F(18,4)==F(9,2)
assert -4*F(9,2)+18==0 and -4*4+18==2
# ---------- increasing / decreasing ----------
fp=lambda x:3*x*x-6*x-9;assert fp(3)==0 and fp(-1)==0 and fp(0)<0 and fp(4)>0 and fp(-2)>0
assert all((3*x*x+3)>=3 for x in range(-50,51))
for k in range(-6,7):                                                              # f'=3x^2+2kx+3 >=0 for all x iff 4k^2-36<=0
    ok=4*k*k-36<=0;mn=min(3*x*x+2*k*x+3 for x in [F(i,100) for i in range(-1000,1001)]);assert ok==(mn>=0),k
# ---------- rates ----------
assert close(2*math.pi*5*0.2,2*math.pi) and s3(2*math.pi)==6.28
assert close(36/(4*math.pi*9),1/math.pi) and s3(1/math.pi)==0.318
assert F(12)/36==F(1,3) and math.pi*36/math.pi==36                                 # cone half-angle 45: V=pi h^3/3
assert (2*2+3)*F(1,2)==F(7,2)
# simulate E22 numerically
r=3.0;dt=1e-6
V=lambda r:4/3*math.pi*r**3;target=V(3)+36*dt;r2=(target*3/(4*math.pi))**(1/3);assert abs((r2-r)/dt-1/math.pi)<1e-4
# ---------- stationary points ----------
e=T((1,3),(-6,2),(9,1),(1,0))
assert evx(e,F(1))==5 and evx(e,F(3))==1 and [evx(d(e),F(x)) for x in (1,3)]==[0,0]
assert evx(d(d(e)),F(1))==-6 and evx(d(d(e)),F(3))==6
for x in (-0.5,0.5,1.5,2.5):assert (3*x*x-12*x+9>0)==(x<1 or x>3)
# x^4 and x^3 at 0
assert all(x**4>0 for x in (-0.1,0.1)) and (-0.1)**4==0.1**4 and 12*0**2==0 and (-0.1)**3<0<0.1**3
# y = x+4/x
assert 1-4/2**2==0 and 2+4/2==4 and 8/2**3==1
for x in [i/1000 for i in range(500,6000)]:assert x+4/x>=4-1e-12
# unknown constant: y=x^3+ax^2+9x stationary at x=1
a=F(-6);assert 3+2*a+9==0 and (3*3**2+2*a*3+9)==0
# ---------- optimisation ----------
V=lambda x:x*(12-2*x)**2;assert V(2)==128 and F(2)*12**3/27==128
best=stat_scan(V,0,6);assert abs(best[0]-2)<1e-4 and abs(best[1]-128)<1e-6
assert 12*4-96*2+144==0 or 12*2**2-96*2+144==0 and 24*2-96==-48
for x in (1,3):assert V(x)<128
A=lambda x:2*x*x+4000/x;assert A(10)==600 and 4*10-4000/10**2==0 and 4+8000/10**3==12
best=min((A(0.5+i*0.0001),0.5+i*0.0001) for i in range(0,300000));assert abs(best[1]-10)<1e-3 and abs(best[0]-600)<1e-4
# sketch: y=x^3-3x^2: stationary (0,0) max,(2,-4) min; crosses axis at 0,3
assert 3*0-0==0 and 3*2**2-6*2==0 and 2**3-3*2**2==-4 and 6*0-6==-6 and 6*2-6==6 and 3**3-3*3**2==0
# worked chain: y=x^2+16/x
y=lambda x:x*x+16/x;assert y(2)==12 and 2*2-16/4==0 and 2+32/8==6 and y(1)==17 and 2*1-16==-14
assert 17+14*1==31 and 17*14==238 and 1-238*0==1 and 238-1==237
best=min((y(0.2+i*0.0001),0.2+i*0.0001) for i in range(0,200000));assert abs(best[1]-2)<1e-3 and abs(best[0]-12)<1e-4
for x in (2.5,3,10):assert 2*x-16/x**2>0
# ---------- detective items (corrected values) ----------
assert 5*3==15
assert abs(num_d(T((1,F(1,2))),4)-0.25)<1e-8 and F(1,2)*4**F(-1,2)==F(1,4)
assert -1/F(2)==F(-1,2) and -2!=-1/2
assert 3*0**2-12*0==0 and 3*4**2-12*4==0 and 6**2*(6-6)==0
assert 3*2**2-12==0 and 3*(-2)**2-12==0
assert F(3,2)**2-3*F(3,2)==F(-9,4)
assert F(32)/(4*math.pi*4)==F(32)/(16*math.pi) and close(32/(16*math.pi),2/math.pi)
# ---------- MCQ checks ----------
assert d(T((5,3),(-2,1)))==T((15,2),(-2,0))
assert d(T((3,-2)))==T((-6,-3))
assert 2*1-4==-2 and 2*3-4==2
assert evx([(F(8),F(1))],F(1))==8
assert -1/F(4)==F(-1,4) and 1*(2*2)==4 and 4*2-3==5                                   # tangent y=x^2+1 at x=2: y=4x-3
for x in (-2,-1.5,1.5,2,0):assert (3*x*x-3>0)==(abs(x)>1)
assert [x for x in range(-3,4) if 3*x*x-3==0]==[-1,1]
assert 2*3-6==0 and 2>0
assert 2*math.pi*3*2==12*math.pi
for k in (-1,0,1,2):                                                                  # x^3+kx increasing always iff k>=0
    assert (min(3*x*x+k for x in [i/10 for i in range(-50,51)])>=0)==(k>=0)
assert 5*(10-5)==25
assert d(T((1,1),(5,-1)))==T((1,0),(-5,-2))
assert 2*1+4==6
Q=[];_n=0
def mc(stem,opts,ans,why):
    global _n;_n+=1
    k=(_n*3+1)%len(opts);o=opts[:ans]+opts[ans+1:];o.insert(k,opts[ans])
    un=lambda t:t.replace('&lt;','<').replace('&gt;','>')
    return dict(stem=un(stem),o=[un(x) for x in o],a=k,w=why,t="1.7")
Q=[
mc(r"What is \(\dfrac{dy}{dx}\) when \(y=5x^3-2x\)?",[r"\(15x^2-2\)",r"\(15x^3-2\)",r"\(5x^2-2\)",r"\(15x^2-2x\)"],0,r"Multiply by the power and reduce it by one: \(5\times3x^{2}=15x^2\). The term \(-2x\) differentiates to \(-2\), not \(-2x\)."),
mc(r"What is \(\dfrac{dy}{dx}\) when \(y=\dfrac3{x^2}\)?",[r"\(-\dfrac6{x^3}\)",r"\(\dfrac6{x^3}\)",r"\(-\dfrac{3}{2x}\)",r"\(-\dfrac6{x}\)"],0,r"Rewrite as \(3x^{-2}\). Then \(3\times(-2)x^{-3}=-6x^{-3}\). The power goes down by one, from \(-2\) to \(-3\), not up."),
mc(r"What is the gradient of the curve \(y=\sqrt x\) at the point where \(x=9\)?",[r"\(\dfrac16\)",r"\(\dfrac32\)",r"\(\dfrac13\)","6"],0,r"\(y=x^{1/2}\), so \(\dfrac{dy}{dx}=\tfrac12x^{-1/2}=\dfrac1{2\sqrt x}\). At \(x=9\) this is \(\dfrac1{2\times3}=\dfrac16\)."),
mc(r"What is \(\dfrac{d}{dx}(2x+5)^4\)?",[r"\(8(2x+5)^3\)",r"\(4(2x+5)^3\)",r"\(4(2x+5)^4\)",r"\(2(2x+5)^3\)"],0,r"Chain rule: \(4(2x+5)^3\times\)(derivative of the bracket, which is 2) \(=8(2x+5)^3\). The value \(4(2x+5)^3\) forgets the inner derivative."),
mc(r"The gradient of a tangent to a curve is 4. What is the gradient of the normal at that point?",[r"\(-\dfrac14\)",r"\(\dfrac14\)","-4","4"],0,r"The two gradients multiply to \(-1\), so the normal has gradient \(-\dfrac14\)."),
mc(r"What is the equation of the tangent to \(y=x^2+1\) at the point where \(x=2\)?",[r"\(y=4x-3\)",r"\(y=4x+1\)",r"\(y=2x+1\)",r"\(y=4x-7\)"],0,r"At \(x=2\), \(y=5\) and \(\dfrac{dy}{dx}=2x=4\). Then \(y-5=4(x-2)\), which gives \(y=4x-3\)."),
mc(r"For which values of \(x\) is \(f(x)=x^3-3x\) an increasing function?",[r"\(x&lt;-1\) or \(x&gt;1\)",r"\(-1&lt;x&lt;1\)",r"\(x&gt;1\) only",r"all real \(x\)"],0,r"\(f'(x)=3x^2-3=3(x-1)(x+1)\), which is positive when \(x&lt;-1\) or \(x&gt;1\)."),
mc(r"What are the \(x\)-coordinates of the stationary points of \(y=x^3-3x\)?",[r"\(-1\) and \(1\)",r"only \(1\)",r"\(0\) and \(\sqrt3\)",r"\(-3\) and \(3\)"],0,r"Set \(\dfrac{dy}{dx}=3x^2-3=0\). Then \(x^2=1\), so \(x=\pm1\). Taking only the positive root loses a point."),
mc(r"The curve \(y=x^2-6x+1\) has a stationary point at \(x=3\). What is its nature?",["a minimum","a maximum","neither","cannot be decided"],0,r"\(\dfrac{d^2y}{dx^2}=2&gt;0\), so it is a minimum."),
mc(r"For \(f(x)=x^4\), \(f'(0)=0\) and \(f''(0)=0\). Which statement is correct?",["x = 0 is a minimum; use the sign of f′ either side","x = 0 is not a turning point","x = 0 is a maximum","x = 0 is a point of inflexion"],0,r"\(f''=0\) proves nothing. \(f'(x)=4x^3\) is negative for \(x&lt;0\) and positive for \(x&gt;0\), so the gradient goes from negative to positive: a minimum."),
mc(r"The area of a circle is \(A=\pi r^2\). The radius increases at 2 cm/s. What is the rate of increase of the area when \(r=3\)?",[r"\(12\pi\) cm\(^2\)/s",r"\(6\pi\) cm\(^2\)/s",r"\(9\pi\) cm\(^2\)/s",r"\(3\pi\) cm\(^2\)/s"],0,r"\(\dfrac{dA}{dt}=\dfrac{dA}{dr}\times\dfrac{dr}{dt}=2\pi r\times2=2\pi(3)(2)=12\pi\)."),
mc(r"For which values of \(k\) is \(f(x)=x^3+kx\) increasing for all real \(x\)?",[r"\(k\ge0\)",r"\(k&lt;0\)","all \\(k\\)",r"\(k=0\) only"],0,r"\(f'(x)=3x^2+k\ge k\), and \(3x^2\) can be 0. So \(f'\ge0\) for all \(x\) exactly when \(k\ge0\)."),
mc(r"Two numbers add to 10. What is the greatest possible value of their product?",["25","10","50","5"],0,r"Let the numbers be \(x\) and \(10-x\). The product \(P=10x-x^2\) has \(P'=10-2x=0\) at \(x=5\), and \(P=25\). It is a maximum since \(P''=-2\)."),
mc(r"What is \(\dfrac{dy}{dx}\) when \(y=\dfrac{x^2+5}x\)?",[r"\(1-\dfrac5{x^2}\)",r"\(\dfrac{2x}{1}\)",r"\(1+\dfrac5{x^2}\)",r"\(2x-\dfrac5{x^2}\)"],0,r"Split first: \(y=x+5x^{-1}\). Then \(\dfrac{dy}{dx}=1-5x^{-2}\). Differentiating the top and bottom separately does not work."),
mc(r"The curve \(y=x^2+kx\) has gradient 6 at the point where \(x=1\). What is \(k\)?",["4","6","5","8"],0,r"\(\dfrac{dy}{dx}=2x+k\). At \(x=1\) this is \(2+k=6\), so \(k=4\)."),
mc(r"A point moves on the curve \(y=x^2+3x\) so that \(x\) increases at 0.5 units per second. How fast is \(y\) changing when \(x=2\)?",["3.5 units/s","7 units/s","2.5 units/s","0.5 units/s"],0,r"\(\dfrac{dy}{dt}=\dfrac{dy}{dx}\times\dfrac{dx}{dt}=(2x+3)\times0.5=7\times0.5=3.5\)."),
]
assert len(Q)==16

# ---------- structured questions ----------
# SQ1: y=x^3-6x^2-15x+10
e=T((1,3),(-6,2),(-15,1),(10,0))
assert d(e)==T((3,2),(-12,1),(-15,0)) and [3*x*x-12*x-15 for x in (5,-1)]==[0,0]
assert evx(e,F(-1))==18 and evx(e,F(5))==-90 and 6*(-1)-12==-18 and 6*5-12==18
assert all((3*x*x-12*x-15<0)==(-1<x<5) for x in (-3,-0.5,2,4.5,6))
# SQ2: y=(2x-3)^4 at x=2
assert (2*2-3)**4==1 and 8*(2*2-3)**3==8 and 1==8*2-15 and 2+8*1-10==0 and F(15,8)*15/2==F(225,16) and 225/16==14.0625
# SQ3: open tank
assert 32/4**2==2 and 4**2+128/4==48 and 2*4-128/4**2==0 and 2+256/4**3==6
Atank=lambda x:x*x+128/x;best=min((Atank(0.5+i*0.0001),0.5+i*0.0001) for i in range(0,200000));assert abs(best[1]-4)<1e-3 and abs(best[0]-48)<1e-4
# SQ4: cone, r=h/2: V=pi h^3/12
assert close(math.pi*6**2/4,9*math.pi) and close(5/(9*math.pi),0.17683882565766146) and s3(5/(9*math.pi))==0.177
h0=6.0;Vc=lambda h:math.pi*h**3/12;dt=1e-7;h1=(( Vc(h0)+5*dt)*12/math.pi)**(1/3);assert abs((h1-h0)/dt-5/(9*math.pi))<1e-5
# SQ5: f=x^3+ax^2+bx
assert 3*0**2+2*3*0-9==-9 and 3+2*3-9==0 and 1+3-9==-5 and (-27+27+27)==27 and 6*1+6==12 and 6*(-3)+6==-12
assert all((3*x*x+6*x-9<0)==(-3<x<1) for x in (-4,-2,0,0.5,2))
def sqq(title,q,parts):return dict(ch="di",title=title,q=q,parts=parts)
S=[
sqq("A cubic curve",r"A curve has equation \(y=x^3-6x^2-15x+10\).",[
 [r"Find \(\dfrac{dy}{dx}\).",2,r"\(\dfrac{dy}{dx}=3x^2-12x-15\) <b>(B1 B1)</b>."],
 [r"Find the coordinates of the stationary points.",4,r"\(3x^2-12x-15=0\) <b>(M1)</b>, so \(x^2-4x-5=0\) and \((x-5)(x+1)=0\), \(x=5\) or \(x=-1\) <b>(A1)</b>. Substitute: \(y=-90\) when \(x=5\) and \(y=18\) when \(x=-1\) <b>(M1)</b>. The points are \((5,-90)\) and \((-1,18)\) <b>(A1)</b>. Both coordinates are needed."],
 [r"Find \(\dfrac{d^2y}{dx^2}\) and hence determine the nature of each stationary point.",3,r"\(\dfrac{d^2y}{dx^2}=6x-12\) <b>(B1)</b>. At \(x=5\) it is \(18&gt;0\): a minimum <b>(A1)</b>. At \(x=-1\) it is \(-18&lt;0\): a maximum <b>(A1)</b>."],
 [r"Find the set of values of \(x\) for which \(y\) is decreasing.",3,r"Decreasing when \(\dfrac{dy}{dx}&lt;0\) <b>(M1)</b>: \(3(x-5)(x+1)&lt;0\) <b>(M1)</b>, so \(-1&lt;x&lt;5\) <b>(A1)</b>."]]),
sqq("Tangent and normal with the chain rule",r"A curve has equation \(y=(2x-3)^4\). The point \(P\) on the curve has \(x\)-coordinate 2.",[
 [r"Find the gradient of the curve at \(P\).",3,r"\(\dfrac{dy}{dx}=4(2x-3)^3\times2=8(2x-3)^3\) <b>(B1 B1)</b>. At \(x=2\) the gradient is \(8\) <b>(B1)</b>."],
 [r"Find the equation of the tangent at \(P\).",2,r"\(y=1\) at \(P\), so \(y-1=8(x-2)\) <b>(M1)</b>, that is \(y=8x-15\) <b>(A1)</b>."],
 [r"Find the equation of the normal at \(P\), and the \(x\)-coordinate of the point where it meets the \(x\)-axis.",3,r"Normal gradient \(-\dfrac18\) <b>(B1)</b>: \(y-1=-\dfrac18(x-2)\), that is \(x+8y-10=0\) <b>(M1)</b>. Meets the \(x\)-axis when \(y=0\): \(x=10\) <b>(A1)</b>."],
 [r"Find the area of the triangle formed by the tangent at \(P\) and the two coordinate axes.",2,r"The tangent meets the axes at \(\left(\dfrac{15}8,0\right)\) and \((0,-15)\) <b>(M1)</b>. Area \(=\tfrac12\times\dfrac{15}8\times15=\dfrac{225}{16}\) <b>(A1)</b>."]]),
sqq("An open tank",r"An open tank is in the shape of a cuboid with a square base of side \(x\) metres and height \(h\) metres. Its volume is 32 m\(^3\).",[
 [r"Express \(h\) in terms of \(x\), and show that the total outside surface area \(A\) m\(^2\) of the tank is \(A=x^2+\dfrac{128}{x}\).",3,r"\(x^2h=32\), so \(h=\dfrac{32}{x^2}\) <b>(B1)</b>. The base is \(x^2\) and the four sides total \(4xh\) <b>(M1)</b>, so \(A=x^2+4x\times\dfrac{32}{x^2}=x^2+\dfrac{128}{x}\) <b>(A1)</b>."],
 [r"Find the value of \(x\) for which \(A\) is a minimum.",3,r"\(\dfrac{dA}{dx}=2x-128x^{-2}\) <b>(B1)</b>. Set to 0 <b>(M1)</b>: \(x^3=64\), so \(x=4\) <b>(A1)</b>."],
 [r"Find this minimum value of \(A\) and show that it is a minimum.",3,r"\(A=16+\dfrac{128}4=48\) <b>(B1)</b>. \(\dfrac{d^2A}{dx^2}=2+256x^{-3}\) <b>(M1)</b>, which at \(x=4\) is \(6&gt;0\), so it is a minimum <b>(A1)</b>."]]),
sqq("Filling a cone",r"Water is poured into a container in the shape of an inverted cone. At depth \(h\) cm the radius of the water surface is \(\dfrac h2\) cm. The volume of a cone is \(\tfrac13\pi r^2h\). Water is poured at a constant rate of 5 cm\(^3\) per second.",[
 [r"Show that the volume of water is \(V=\dfrac{\pi h^3}{12}\).",2,r"\(V=\tfrac13\pi\left(\dfrac h2\right)^2h\) <b>(M1)</b> \(=\dfrac{\pi h^3}{12}\) <b>(A1)</b>."],
 [r"Find \(\dfrac{dV}{dh}\).",1,r"\(\dfrac{dV}{dh}=\dfrac{\pi h^2}{4}\) <b>(B1)</b>."],
 [r"Find the rate at which the depth is increasing when \(h=6\), correct to 3 significant figures.",4,r"\(\dfrac{dh}{dt}=\dfrac{dV}{dt}\div\dfrac{dV}{dh}\) <b>(M1)</b>. When \(h=6\), \(\dfrac{dV}{dh}=9\pi\) <b>(B1)</b>. \(\dfrac{dh}{dt}=\dfrac5{9\pi}\) <b>(M1)</b> \(=0.177\) cm/s <b>(A1)</b>."]]),
sqq("A cubic with unknowns",r"The curve \(y=x^3+ax^2+bx\) has gradient \(-9\) at the origin, and a stationary point at \(x=1\).",[
 [r"Find the values of \(a\) and \(b\).",4,r"\(\dfrac{dy}{dx}=3x^2+2ax+b\) <b>(B1)</b>. At \(x=0\) the gradient is \(b=-9\) <b>(B1)</b>. At \(x=1\): \(3+2a-9=0\) <b>(M1)</b>, so \(a=3\) <b>(A1)</b>."],
 [r"Find the coordinates of both stationary points and determine their nature.",4,r"\(\dfrac{dy}{dx}=3(x-1)(x+3)\) so the other stationary point has \(x=-3\) <b>(M1)</b>. \(y=-5\) at \(x=1\) and \(y=27\) at \(x=-3\) <b>(A1)</b>. \(\dfrac{d^2y}{dx^2}=6x+6\) is \(12&gt;0\) at \(x=1\): minimum <b>(A1)</b>; \(-12&lt;0\) at \(x=-3\): maximum <b>(A1)</b>."],
 [r"State the set of values of \(x\) for which \(y\) is decreasing.",2,r"\(3(x-1)(x+3)&lt;0\) <b>(M1)</b>, so \(-3&lt;x&lt;1\) <b>(A1)</b>."]])
]
tot=[sum(p[1] for p in s['parts']) for s in S]
assert tot==[12,10,9,7,10],tot
qb=json.load(open(b+'src/data/qbank.json'));qb['di']=Q;json.dump(qb,open(b+'src/data/qbank.json','w'),indent=0,ensure_ascii=False)
sq=[x for x in json.load(open(b+'src/data/sq.json')) if x.get('ch')!='di'];json.dump(sq+S,open(b+'src/data/sq.json','w'),indent=0,ensure_ascii=False)
print('verified',len(Q),'MCQs',len(S),'structured, marks',tot)
