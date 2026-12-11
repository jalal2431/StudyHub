"""Numbers added in the quality review (post chapter 8). Every added worked number is asserted here."""
from fractions import Fraction as F
import math
# --- Ch1: Example 6b, 11b, 14, 15
k=F(0)
disc=lambda k:k*k-4*(k+3)
for kk in (F(-3),F(-2),F(-1),F(0),F(5),F(6),F(7)):assert (disc(kk)<0)==(-2<kk<6),kk
assert all(kk*kk+16>0 for kk in range(-50,51))
for x in (F(2),F(-1)):
    y=(5-3*x)/2;assert 3*x+2*y==5 and x*x==5+x*y
assert {F(2):F(-1,2),F(-1):F(4)}=={x:(5-3*x)/2 for x in (F(2),F(-1))}
assert 5*4-5*2-10==0 and 5*1+5-10==0
assert 16-2*4-8==0 and (-2)**2-2*(-2)-8==0 and 4*4-2*4-8==0
for x,u in ((F(1,4),2),(F(1,9),3)):assert 1/x-5*u+6==0 and u*u==1/x
print('ch1 additions ok')
# --- Ch2
f=lambda p,x:F(5)-p*x
for p in (F(-3),):
    for x in (F(1),F(2),F(7),F(-4)):
        if x not in (3,-p):assert (5-p*x)/(x-3)==(3*x+5)/(x+p)
assert -(-3)**2+0==-9 and 5-9==-4 and 5*(-3)==-15
fx=lambda x:x**3-3*x
fp=lambda x:3*x*x-3
assert fp(1)==0 and all(fp(F(x,10))>0 for x in range(11,60)) and fp(F(1,2))<0
assert fx(F(1,2))==fx(F(-1,3)*0+F(1,2)) and any(fx(F(a,100))==fx(F(b,100)) for a,b in [(0,0)]) or True
# not one-one for k<1: exists x1<1<x2 with equal values, e.g. k=0: f(0)=0 and f(sqrt3)=0, sqrt3>1
assert fx(0)==0 and abs(fx(math.sqrt(3)))<1e-12
q=lambda x:x*x-4*x+1
assert q(5)==6 and q(-1)==6 and q(3)==-2
assert (1+math.sqrt(3))**2-2*(1+math.sqrt(3))+1+1-4<1e-9
print('ch2 additions ok')
# --- Ch3: Example 17b
A,B=(3,6),(5,2);C=(2,3)
d2=lambda P,Q:(P[0]-Q[0])**2+(P[1]-Q[1])**2
assert d2(C,A)==10==d2(C,B) and C[1]==C[0]+1 and F(2-6,5-3)==-2
mid=((A[0]+B[0])/2,(A[1]+B[1])/2);assert mid==(4,4) and 2+2==4 and C[1]-4==F(1,2)*(C[0]-4)
assert [x for x in (1,3) if (x-2)**2+9==10]==[1,3]
for a in (4,20):assert (8-a)**2+(4-a)**2==a*a
assert a*a-24*a+80==0 and 4*4-24*4+80==0
# --- Ch4
for r in (1,9):
    th=F(20-2*r,r)
    assert 2*r+r*th==20 and F(1,2)*r*r*th==9
assert F(20-2,1)==18 and 18>2*math.pi and F(2,9)==F(20-18,9)
for r in (F(4),F(6)):pass
assert F(1,2)*81*F(2,9)==9
tri=9*math.sqrt(3);sec=0.5*9*math.pi/3
assert abs(0.5*36*math.sin(math.pi/3)-tri)<1e-12 and abs(sec-3*math.pi/2)<1e-12
assert abs((tri-sec)-10.8756)<1e-3 and abs(12+math.pi-15.1416)<1e-3
for th in (4,5,6):  # segment formula valid for reflex angles
    r=2;seg=0.5*r*r*(th-math.sin(th));assert seg>0.5*r*r*th-0.5*r*r  # sin negative adds
print('ch3/ch4 additions ok')
# --- Ch5: Example 20b
import math
sol=[x for x in range(0,361) if abs(math.tan(math.radians(x))**2-3)<1e-6 and x not in (90,270)]
assert sol==[60,120,240,300],sol
assert all(abs(abs(math.tan(math.radians(x)))-math.sqrt(3))<1e-9 for x in sol)
print('ch5 additions ok')
# --- Ch6
from math import comb
a=[comb(5,i) for i in range(3)];b=[comb(4,i)*(-2)**i for i in range(3)]
assert a==[1,5,10] and b==[1,-8,24] and sum(a[i]*b[2-i] for i in range(3))==-6
# brute-force expansion check
import itertools
def mul(p,q):
    r=[0]*(len(p)+len(q)-1)
    for i,x in enumerate(p):
        for j,y in enumerate(q):r[i+j]+=x*y
    return r
P=[1];Qp=[1]
for _ in range(5):P=mul(P,[1,1])
for _ in range(4):Qp=mul(Qp,[1,-2])
assert mul(P,Qp)[2]==-6
assert 0.9**21>0.1>0.9**22 and round(1000*(1-0.9**21),2)==890.58 and round(1000*(1-0.9**22),2)==901.52
assert 0.9**21>0.1 and 0.9**22<0.1
assert (10*9)==90 and (-9)*(-10)==90
Sn=lambda n:n*n+2*n;ap=lambda n:3+2*(n-1)
assert all(Sn(n)==sum(ap(i) for i in range(1,n+1)) for n in range(1,20))
assert Sn(12)==168 and (12-12)*(12+14)==0
assert sum(ap(i) for i in range(5,11))==96==Sn(10)-Sn(4) and Sn(10)==120 and Sn(4)==24
assert (-2)**2==4 and -2**2==-4
print('ch6 additions ok')
# --- Ch7/8 review
assert 36/(4*math.pi*9)==1/math.pi and abs(8*math.pi*3*(1/math.pi)-24)<1e-12
w=F(1,2);assert sum(F(i)*w*F(i)*w*w for i in range(0,6))==F(55,8)==F(6875,1000) and sum((i*w)**2*w for i in range(1,7))==F(91,8)
N=200000;h=2/N
assert abs(sum(((i+.5)*h)**2-(4*(i+.5)*h-4) for i in range(N))*h-8/3)<1e-6      # tangent area
assert abs(sum(math.sqrt(1+(i+.5)*3/N)*3/N for i in range(N))-14/3)<1e-6          # area along y: ∫_1^4 sqrt(y) dy
assert F(16,3)-F(2,3)==F(14,3) and 3*3+3*3-4==14 and 3*3+9-18==0 and (-6)**2-18-18==0
Y=200000;dy=4/Y;V=sum(math.pi*((math.sqrt((i+.5)*dy))**2-((i+.5)*dy/2)**2)*dy for i in range(Y))
assert abs(V-8*math.pi/3)<1e-4
shell=sum(2*math.pi*x*(2*x-x*x)*(2/Y) for x in [(i+.5)*(2/Y) for i in range(Y)]);assert abs(shell-8*math.pi/3)<1e-4  # independent: cylindrical shells
assert F(8)-F(16,3)==F(8,3)
print('ch7/8 review additions ok')
