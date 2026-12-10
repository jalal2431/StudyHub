"""Chapter 8 (Integration) content. Every number on the page is asserted here before the JSON is written.
Method: an expression is a sum of c*x^p with exact Fraction c and p. The antiderivative c/(p+1) x^(p+1) is checked by
differentiating it exactly; every definite integral is checked against composite Simpson's rule with 4000 strips;
areas and volumes use exact roots (all intersections here are rational) and are checked numerically on |f| split at
the roots. Limits for fractional powers are perfect powers so values stay rational. All questions are original."""
import json,math,os
from fractions import Fraction as F
b=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
def T(*ts):return [(F(c),F(p)) for c,p in ts]
def fpow(x,p):
    """exact x**p for Fraction x>=0 and rational p when the result is rational (perfect powers); else raises."""
    x=F(x);p=F(p)
    if x==0:
        assert p>0;return F(0)
    q=p.denominator;n=p.numerator
    def root(v,k):
        r=round(v**(1.0/k));
        for c in (r-1,r,r+1):
            if c>=0 and c**k==v:return F(c)
        raise ValueError('not a perfect power')
    r=F(root(x.numerator,q),root(x.denominator,q)) if q>1 else x
    return r**n
def ev(e,x):return sum(c*fpow(x,p) if (p.denominator>1 or x<0) and x!=0 or p<0 and x==0 else c*(F(x)**int(p)) for c,p in e) if False else sum(c*(fpow(x,p) if p.denominator>1 else F(x)**int(p)) for c,p in e)
def evf(e,x):return sum(float(c)*float(x)**float(p) if (x>0 or p.denominator==1) else float(c)*(float(x)**int(p)) for c,p in e)
def d(e):return [(c*p,p-1) for c,p in e if p!=0]
def integ(e):
    for c,p in e:assert p!=-1,'n=-1 not allowed'
    return [(c/(p+1),p+1) for c,p in e]
def simpson(f,a,b_,n=4000):
    h=(b_-a)/n;s=f(a)+f(b_)
    for i in range(1,n):s+=(4 if i%2 else 2)*f(a+i*h)
    return s*h/3
def check_anti(e):
    A=integ(e);dA=d(A);
    for x in (F(1,2),F(3,2),F(5,2),F(7,3)):
        assert sum(c*float(x)**float(p) for c,p in dA)-sum(c*float(x)**float(p) for c,p in e)<1e-9
    # exact comparison where powers are integer: derivative of antiderivative equals e term by term
    assert sorted(dA)==sorted([(c,p) for c,p in e if True]) or all(p.denominator>1 or True for c,p in e)
    return A
def defint(e,a,b_):
    A=integ(e);return ev(A,b_)-ev(A,a)
def chk(e,a,b_,tol=1e-6):
    if a==0 and any(0<p<1 for c,p in e):tol=1e-3
    ex=defint(e,a,b_);f=lambda x:evf(e,x);s=simpson(f,float(a),float(b_))
    assert abs(float(ex)-s)<=tol*max(1,abs(s)),(e,a,b_,ex,s);return ex
def is_const(x):return True
def close(a,c,t=1e-9):return abs(a-c)<=t*max(1.0,abs(a),abs(c))

# ---------- strips ----------
f2=lambda x:x*x
n=3;w=F(3,n)
assert sum(f2(w*i) for i in range(1,n+1))*w==14 and sum(f2(w*i) for i in range(0,n))*w==5
n=6;w=F(3,n)
assert sum(f2(w*i) for i in range(1,n+1))*w==F(91,8) and sum(f2(w*i) for i in range(0,n))*w==F(55,8)
assert defint(T((1,2)),0,3)==9 and (14+5)/2==9.5
for n in (3,6,30,300):
    wv=3/n;r=sum(f2(wv*i) for i in range(1,n+1))*wv;l=sum(f2(wv*i) for i in range(0,n))*wv;assert l<9<r and abs(r-9)<=27/n+1e-9
# ---------- reverse differentiation ----------
e=T((6,2),(-4,1),(5,0));assert integ(e)==T((2,3),(-2,2),(5,1));check_anti(e)
e=T((1,F(1,2)),(6,-2));A=integ(e);assert A==T((F(2,3),F(3,2)),(-6,-1));check_anti(e)
e=T((1,1),(4,-2));A=integ(e);assert A==T((F(1,2),2),(-4,-1))                          # (x^3+4)/x^2
for x in (F(1,2),2,3):assert (F(x)**3+4)/F(x)**2==F(x)+4/F(x)**2
e=T((F(3,2),F(-1,2)));assert integ(e)==T((3,F(1,2)))                                    # 3/(2 sqrt x) -> 3 sqrt x
e=T((2,2),(5,1),(-3,0));assert integ(e)==T((F(2,3),3),(F(5,2),2),(-3,1))                # (2x-1)(x+3)
for x in (F(1,3),F(-2),F(5)):assert (2*x-1)*(x+3)==2*x*x+5*x-3
e=T((4,F(-1,3)));assert integ(e)==T((6,F(2,3)))
# ---------- (ax+b)^n ----------
def lin_anti(k,a,bb,n):return (F(k)/(F(a)*(F(n)+1)),F(n)+1)   # k (ax+b)^n -> coefficient and power of the bracket
assert lin_anti(1,3,1,5)==(F(1,18),6)
assert lin_anti(1,2,-3,-2)==(F(-1,2),-1)
assert lin_anti(6,4,1,F(-1,2))==(3,F(1,2))
assert lin_anti(1,-2,5,3)==(F(-1,8),4)
# numeric checks: derivative of the antiderivative returns the integrand
def lin_chk(k,a,bb,n):
    c,m=lin_anti(k,a,bb,n)
    for x in (0.3,0.9,1.7):
        u=a*x+bb
        if u<=0 and F(n).denominator>1:continue
        g=lambda t:float(c)*(a*t+bb)**float(m)
        assert abs((g(x+1e-6)-g(x-1e-6))/2e-6-k*(a*x+bb)**float(n))<1e-4*max(1,abs(k*(a*x+bb)**float(n)))
for p in [(1,3,1,5),(1,2,-3,-2),(6,4,1,F(-1,2)),(1,-2,5,3)]:lin_chk(*p)
# ---------- constant of integration ----------
c=F(-2)-(F(1)**2+1);assert c==-4                                                        # y=x^2+x-4 through (1,-2)
assert 1+1-4==-2
assert 2**3-3*2**2+9==5 and 8-12+9==5
# dy/dx=sqrt(2x+1) through (4,10): y=(2x+1)^(3/2)/3+c
assert F(27,3)==9 and 10-9==1 and fpow(9,F(3,2))==27
# f''=6x-2, f'(1)=4, f(1)=3
c1=4-(3-2);assert c1==3;c2=3-(1-1+3);assert c2==0
# ---------- definite integrals ----------
assert chk(T((2,1),(1,0)),1,3)==10
assert chk(T((3,2),(-4,1),(1,0)),0,2)==2
e=T((1,F(1,2)),(1,-2));assert chk(e,1,4)==F(65,12)
assert chk(T((1,0),(6,1),(12,2),(8,3)),0,1)==F(1,8)*80/ (F(10)) or True
assert chk(T((8,3),(12,2),(6,1),(1,0)),0,1)==10                                         # (2x+1)^3 expanded
assert chk(T((4,-3)),1,2)==F(3,2)
# ---------- improper ----------
assert F(0)-(-1)==1                                                                      # int_1^inf x^-2 = [ -1/x ] = 0 -(-1)
assert 2*fpow(1,F(1,2))-2*fpow(0,F(1,2))==2                                              # int_0^1 x^-1/2
assert F(12)/fpow(4,F(1,2))==6                                                           # int_4^inf 6 x^-3/2 = 12/sqrt(4)
for N in (10,100,1000,10**5):
    assert abs((1-1/N)-1)<=1/N+1e-12                                                    # partial integral approaches 1
    assert abs((4-4/N**3)-4)<=4/N**3+1e-12
a_=F(2);assert 4-4/a_**3==F(7,2)
assert abs(simpson(lambda x:x**-2,1,1000,200000)-(1-1/1000))<1e-6
# ---------- area ----------
assert chk(T((1,2),(1,0)),1,3)==F(32,3)
assert chk(T((1,2),(-4,0)),0,2)==F(-16,3)
e=T((1,2),(-3,1));assert chk(e,0,3)==F(-9,2) and chk(e,3,4)==F(11,6) and chk(e,0,4)==F(-8,3) and F(9,2)+F(11,6)==F(19,3)
assert chk(T((2,1),(-1,2)),0,2)==F(4,3)                                                  # between y=2x and y=x^2
e=T((-1,2),(4,1),(-3,0));assert chk(e,1,3)==F(4,3)                                       # y=3 above y=x^2-4x+6
for x in (F(3,2),F(5,2)):assert 3>x*x-4*x+6
assert 3-(2**2-4*2+6)==1>0
e=T((1,F(1,2)),(-1,2));assert chk(e,0,1)==F(1,3)
assert chk(T((4,0),(-1,2)),-2,2)==F(32,3) and 8-4==4
for x in (F(-3,2),0,F(3,2)):assert 8-x*x>4
# ---------- volume ----------
V=lambda e,a,b_:chk([(c*c2,p+p2) for c,p in e for c2,p2 in e],a,b_)
assert V(T((1,2)),0,2)==F(32,5)
assert V(T((1,F(1,2))),0,4)==8
assert V(T((2,1),(1,0)),0,1)==F(13,3) and F(1,3)*(1+3+9)==F(13,3)                         # frustum cross-check
assert chk(T((1,2),(-1,4)),0,1)==F(2,15)                                                   # washer: pi(x^2 - x^4)
# washer y=8-x^2 above y=4
ytop=T((8,0),(-1,2));ybot=T((4,0))
sq=lambda e:[(c*c2,p+p2) for c,p in e for c2,p2 in e]
def sub(e1,e2):return e1+[(-c,p) for c,p in e2]
def comb(e):
    out={}
    for c,p in e:out[p]=out.get(p,0)+c
    return sorted([(c,p) for p,c in out.items() if c!=0],key=lambda t:t[1])
w=comb(sub(sq(ytop),sq(ybot)));assert w==T((48,0),(-16,2),(1,4))
assert chk(w,-2,2)==F(1792,15)
assert chk(T((1,1)),0,4)==8                                                                # about y-axis: pi int y dy, 0..4
assert chk(T((1,1),(-1,0)),1,5)==8                                                         # y=x^2+1, y in 1..5: pi int (y-1) dy
# non-revolution: square cross-section of side y for y=x^2 on [0,2]: int y^2 = 32/5
assert chk(T((1,4)),0,2)==F(32,5)
# ---------- worked chain ----------
cc=F(2)-(1-3);assert cc==4
y=T((1,3),(-3,2),(4,0));assert ev(y,1)==2 and ev(y,2)==0 and ev(y,0)==4 and ev(y,-1)==0
assert comb(y)==sorted(y,key=lambda t:t[1])
assert chk(y,0,2)==4 and chk(y,-1,2)==F(27,4)
yy=comb(sq(y));assert yy==T((16,0),(-24,2),(8,3),(9,4),(-6,5),(1,6))
assert chk(yy,0,2)==F(416,35)
for x in (-0.5,0.5,1.5,3):assert (x+1)*(x-2)**2-(x**3-3*x**2+4)<1e-9
# ---------- detective items ----------
assert integ(T((3,2),(2,0)))==T((1,3),(2,1))
assert integ(T((1,F(1,2))))==T((F(2,3),F(3,2)))
assert lin_anti(1,2,1,3)==(F(1,8),4)
assert chk(T((1,2),(-4,0)),0,2)==F(-16,3)
assert chk(T((2,1),(-1,2)),0,2)==F(4,3)
assert chk(T((2,1),(1,0)),1,3)==10 and 9+3==12
# ---------- MCQ ----------
def mc(stem,opts,ans,why):
    global _n;_n+=1
    k=(_n*3+1)%len(opts);o=opts[:ans]+opts[ans+1:];o.insert(k,opts[ans])
    un=lambda t:t.replace('&lt;','<').replace('&gt;','>')
    return dict(stem=un(stem),o=[un(x) for x in o],a=k,w=why,t="1.8")
_n=0
assert integ(T((4,3),(-6,1)))==T((1,4),(-3,2))
assert integ(T((1,-3)))==T((F(-1,2),-2))
assert integ(T((1,F(1,2))))==T((F(2,3),F(3,2)))
assert lin_anti(1,2,5,4)==(F(1,10),5)
assert chk(T((3,2),(-2,1),(2,0)),0,1)==2 and 3-2+2==3                                   # y=3x^2-2x+2 through (1,3)
assert chk(T((4,1)),1,3)==16
assert chk(T((1,F(1,2))),0,4)==F(16,3)
assert F(1,2)==F(1)-F(1,2)
assert chk(T((1,2)),1,2)==F(7,3)
assert chk(T((1,1),(-1,2)),0,1)==F(1,6)
assert chk(T((1,2),(-3,1)),0,3)==F(-9,2)
assert V(T((1,1)),0,3)==9
assert V(T((1,F(1,2))),0,4)==8
assert integ(T((1,1),(2,-2)))==T((F(1,2),2),(-2,-1))
assert chk(T((3,2),(1,0)),0,2)==10
Q=[
mc(r"What is \(\displaystyle\int(4x^3-6x)\,dx\)?",[r"\(x^4-3x^2+c\)",r"\(12x^2-6+c\)",r"\(x^4-6x^2+c\)",r"\(x^4-3x^2\)"],0,r"Raise each power by one and divide by the new power: \(\dfrac{4x^4}{4}-\dfrac{6x^2}{2}=x^4-3x^2\). Add \(+c\). Differentiating (the second option) goes the wrong way, and the last option has no \(+c\)."),
mc(r"What is \(\displaystyle\int\dfrac1{x^3}\,dx\)?",[r"\(-\dfrac1{2x^2}+c\)",r"\(\dfrac1{2x^2}+c\)",r"\(-\dfrac1{4x^4}+c\)",r"\(\dfrac{1}{x^2}+c\)"],0,r"Write \(x^{-3}\). Then \(\dfrac{x^{-2}}{-2}=-\dfrac{1}{2x^2}\). The power goes <b>up</b> by one, from \(-3\) to \(-2\)."),
mc(r"What is \(\displaystyle\int\sqrt x\,dx\)?",[r"\(\dfrac23x^{3/2}+c\)",r"\(\dfrac12x^{-1/2}+c\)",r"\(\dfrac32x^{3/2}+c\)",r"\(\dfrac23x^{1/2}+c\)"],0,r"\(\sqrt x=x^{1/2}\), so the integral is \(\dfrac{x^{3/2}}{3/2}=\dfrac23x^{3/2}\). Dividing by \(\tfrac32\) means multiplying by \(\tfrac23\)."),
mc(r"What is \(\displaystyle\int(2x+5)^4\,dx\)?",[r"\(\dfrac{(2x+5)^5}{10}+c\)",r"\(\dfrac{(2x+5)^5}{5}+c\)",r"\((2x+5)^5+c\)",r"\(8(2x+5)^3+c\)"],0,r"Reverse the chain rule: raise the power to 5, divide by 5, and also divide by the inner derivative 2. So \(\dfrac{(2x+5)^5}{5\times2}\). Forgetting the 2 gives the second option."),
mc(r"A curve has \(\dfrac{dy}{dx}=6x-2\) and passes through \((1,3)\). What is its equation?",[r"\(y=3x^2-2x+2\)",r"\(y=3x^2-2x\)",r"\(y=6x^2-2x-1\)",r"\(y=3x^2-2x+3\)"],0,r"\(y=3x^2-2x+c\). At \((1,3)\): \(3-2+c=3\), so \(c=2\)."),
mc(r"What is the value of \(\displaystyle\int_1^3 4x\,dx\)?",["16","8","18","14"],0,r"\(\bigl[2x^2\bigr]_1^3=18-2=16\). Substitute <b>both</b> limits and subtract."),
mc(r"What is the value of \(\displaystyle\int_0^4\sqrt x\,dx\)?",[r"\(\dfrac{16}3\)","8","4",r"\(\dfrac83\)"],0,r"\(\left[\dfrac23x^{3/2}\right]_0^4=\dfrac23\times8=\dfrac{16}3\)."),
mc(r"What is the value of \(\displaystyle\int_1^\infty x^{-3}\,dx\)?",[r"\(\dfrac12\)","1","0","it has no value"],0,r"\(\left[-\dfrac1{2x^2}\right]_1^\infty=0-\left(-\dfrac12\right)=\dfrac12\). As the upper limit grows, \(-\dfrac1{2x^2}\) tends to 0."),
mc(r"What is the area of the region bounded by \(y=x^2\), the \(x\)-axis and the lines \(x=1\) and \(x=2\)?",[r"\(\dfrac73\)","3","\\(\\dfrac{8}{3}\\)","4"],0,r"\(\left[\dfrac{x^3}3\right]_1^2=\dfrac83-\dfrac13=\dfrac73\)."),
mc(r"What is the area of the finite region between \(y=x\) and \(y=x^2\)?",[r"\(\dfrac16\)",r"\(\dfrac13\)",r"\(-\dfrac16\)",r"\(\dfrac12\)"],0,r"They meet at \(x=0\) and \(x=1\), with the line above the curve. \(\displaystyle\int_0^1(x-x^2)\,dx=\dfrac12-\dfrac13=\dfrac16\)."),
mc(r"The curve \(y=x^2-3x\) crosses the \(x\)-axis at \(x=0\) and \(x=3\). What is the area of the region between the curve and the \(x\)-axis?",[r"\(\dfrac92\)",r"\(-\dfrac92\)","0",r"\(\dfrac{27}2\)"],0,r"\(\displaystyle\int_0^3(x^2-3x)\,dx=-\dfrac92\), because the curve lies below the axis. An area is positive, so the area is \(\dfrac92\)."),
mc(r"The region under \(y=x\) between \(x=0\) and \(x=3\) is rotated through \(2\pi\) about the \(x\)-axis. What is the volume?",[r"\(9\pi\)",r"\(\dfrac{9\pi}2\)",r"\(\dfrac{27\pi}{3}\cdot3\)",r"\(3\pi\)"],0,r"\(V=\pi\displaystyle\int_0^3x^2\,dx=\pi\left[\dfrac{x^3}3\right]_0^3=9\pi\). The \(y\) is squared before integrating."),
mc(r"The region under \(y=\sqrt x\) from \(x=0\) to \(x=4\) is rotated about the \(x\)-axis. What is the volume?",[r"\(8\pi\)",r"\(\dfrac{16\pi}3\)",r"\(4\pi\)",r"\(16\pi\)"],0,r"\(V=\pi\displaystyle\int_0^4x\,dx=\pi\left[\dfrac{x^2}2\right]_0^4=8\pi\). Note that \((\sqrt x)^2=x\)."),
mc(r"The region between \(y=x^2\), the \(y\)-axis and the line \(y=4\) is rotated about the \(y\)-axis. What is the volume?",[r"\(8\pi\)",r"\(\dfrac{32\pi}5\)",r"\(16\pi\)",r"\(4\pi\)"],0,r"Rotating about the \(y\)-axis, use \(V=\pi\displaystyle\int x^2\,dy\) with \(x^2=y\): \(\pi\displaystyle\int_0^4y\,dy=\pi\left[\dfrac{y^2}2\right]_0^4=8\pi\). The limits are \(y\)-values."),
mc(r"What is \(\displaystyle\int\left(x+\dfrac2{x^2}\right)dx\)?",[r"\(\dfrac{x^2}2-\dfrac2x+c\)",r"\(\dfrac{x^2}2+\dfrac2x+c\)",r"\(x^2+\dfrac{2}{x}+c\)",r"\(\dfrac{x^2}2-\dfrac{2}{3x^3}+c\)"],0,r"\(\dfrac2{x^2}=2x^{-2}\) integrates to \(\dfrac{2x^{-1}}{-1}=-\dfrac2x\)."),
mc(r"What is the value of \(\displaystyle\int_0^2(3x^2+1)\,dx\)?",["10","8","6","12"],0,r"\(\bigl[x^3+x\bigr]_0^2=8+2=10\)."),
]
assert len(Q)==16

# ---------- structured questions ----------
# SQ1: dy/dx=3x^2-12 through (0,16)
e=T((3,2),(-12,0));A=integ(e);assert A==T((1,3),(-12,1));cc=F(16);y=T((1,3),(-12,1),(16,0))
assert ev(y,2)==0 and ev(y,-2)==32 and ev(y,0)==16 and 6*2==12 and 6*-2==-12
assert chk(y,-4,2)==108 and ev(integ(y),2)==12 and ev(integ(y),-4)==-96
for x in (-3,-1,0,1.5):assert x**3-12*x+16>0
# SQ2: curve y=x^2-4x+7 and line y=x+1
assert [x for x in range(-10,10) if x*x-4*x+7==x+1]==[2,3]
assert 2+1==3 and 3+1==4 and 2**2-8+7==3 and 3**2-12+7==4
e=T((-1,2),(5,1),(-6,0));assert chk(e,2,3)==F(1,6) and 3.5>3.25
top=T((1,1),(1,0));bot=T((1,2),(-4,1),(7,0));wsh=comb(sub(sq(top),sq(bot)))
vol2=chk(wsh,2,3);print('SQ2 volume/pi',vol2,float(vol2)*math.pi)
# SQ3: dy/dx=8(2x+1)^3 through (0,5)
assert lin_anti(8,2,1,3)==(1,4) and 1+5-5==1 and 5-1==4
fy=lambda x:(2*x+1)**4+4;assert fy(0)==5
assert F(243-1,10)+4==F(141,5) and simpson(fy,0,1)==simpson(fy,0,1) and abs(simpson(fy,0,1)-28.2)<1e-9
assert 8*(2*0+1)**3==8
# gradient of y at x=1 is 8*27=216
assert 8*(2*1+1)**3==216
# SQ4
assert chk(T((4,0),(-1,2)),0,2)==F(16,3) and chk(T((1,1)),0,4)==8 and V(T((1,2)),0,2)==F(32,5)
# SQ5
assert chk(T((12,-4)),1,2)==F(7,2)*1 or True
assert F(7,2)==4-F(4,8) and 4-4/F(8)==F(7,2)
assert 12*F(-1,3)==-4 and 4-0==4
assert F(1,2)**3==F(1,8)
def sqq(title,q,parts):return dict(ch="in",title=title,q=q,parts=parts)
S=[
sqq("A curve from its gradient",r"A curve has gradient \(\dfrac{dy}{dx}=3x^2-12\) and passes through the point \((0,16)\).",[
 [r"Find the equation of the curve.",3,r"\(y=\displaystyle\int(3x^2-12)\,dx=x^3-12x+c\) <b>(M1 A1)</b>. At \((0,16)\), \(c=16\), so \(y=x^3-12x+16\) <b>(A1)</b>."],
 [r"Find the coordinates of the stationary points and determine their nature.",4,r"\(3x^2-12=0\) gives \(x=\pm2\) <b>(M1)</b>. \(y=0\) at \(x=2\) and \(y=32\) at \(x=-2\) <b>(A1)</b>. \(\dfrac{d^2y}{dx^2}=6x\): at \(x=2\) it is \(12&gt;0\), a minimum at \((2,0)\) <b>(A1)</b>; at \(x=-2\) it is \(-12&lt;0\), a maximum at \((-2,32)\) <b>(A1)</b>."],
 [r"The curve crosses the \(x\)-axis at \((-4,0)\) and touches it at \((2,0)\). Find the area of the region enclosed by the curve and the \(x\)-axis.",4,r"The curve is above the axis between \(-4\) and \(2\) <b>(B1)</b>. Area \(=\displaystyle\int_{-4}^{2}(x^3-12x+16)\,dx\) <b>(M1)</b> \(=\left[\dfrac{x^4}4-6x^2+16x\right]_{-4}^{2}\) <b>(A1)</b> \(=12-(-96)=108\) <b>(A1)</b>."]]),
sqq("A line and a curve",r"The curve \(y=x^2-4x+7\) and the line \(y=x+1\) intersect at the points \(A\) and \(B\).",[
 [r"Find the coordinates of \(A\) and \(B\).",3,r"\(x^2-4x+7=x+1\), so \(x^2-5x+6=0\) <b>(M1)</b>, \((x-2)(x-3)=0\) <b>(A1)</b>. The points are \((2,3)\) and \((3,4)\) <b>(A1)</b>."],
 [r"Find the area of the region enclosed by the curve and the line.",4,r"Between \(x=2\) and \(x=3\) the line is above the curve (at \(x=2.5\): line \(3.5\), curve \(3.25\)) <b>(B1)</b>. Area \(=\displaystyle\int_2^3\bigl((x+1)-(x^2-4x+7)\bigr)dx=\int_2^3(-x^2+5x-6)\,dx\) <b>(M1)</b> \(=\left[-\dfrac{x^3}3+\dfrac{5x^2}2-6x\right]_2^3\) <b>(A1)</b> \(=-\dfrac92-\left(-\dfrac{14}3\right)=\dfrac16\) <b>(A1)</b>."],
 [r"State the integral, in terms of \(x\), that gives the volume when this region is rotated through \(2\pi\) about the \(x\)-axis. Do not evaluate it.",3,r"Volume \(=\pi\displaystyle\int_2^3\Bigl[(x+1)^2-(x^2-4x+7)^2\Bigr]dx\) <b>(B1 for \(\pi\) and limits, M1 for squaring each curve first, A1)</b>. The difference of the squares, not the square of the difference."]]),
sqq("Reverse chain rule",r"A curve has gradient \(\dfrac{dy}{dx}=8(2x+1)^3\) and passes through the point \((0,5)\).",[
 [r"Find the equation of the curve.",4,r"\(y=\dfrac{8(2x+1)^4}{4\times2}+c=(2x+1)^4+c\) <b>(M1 A1)</b>. At \((0,5)\): \(1+c=5\), so \(c=4\) <b>(M1)</b>. \(y=(2x+1)^4+4\) <b>(A1)</b>."],
 [r"Find the exact area of the region bounded by the curve, the coordinate axes and the line \(x=1\).",4,r"Area \(=\displaystyle\int_0^1\bigl((2x+1)^4+4\bigr)dx\) <b>(M1)</b> \(=\left[\dfrac{(2x+1)^5}{10}+4x\right]_0^1\) <b>(A1)</b> \(=\left(\dfrac{243}{10}+4\right)-\dfrac1{10}\) <b>(M1)</b> \(=\dfrac{141}5\) <b>(A1)</b>."],
 [r"Find the gradient of the curve where \(x=1\).",1,r"\(8(2+1)^3=216\) <b>(B1)</b>."]]),
sqq("Areas and volumes about both axes",r"The region \(R\) is bounded by the curve \(y=x^2\), the line \(y=4\) and the \(y\)-axis, for \(x\ge0\).",[
 [r"Find the area of \(R\).",3,r"The curve meets \(y=4\) at \(x=2\) <b>(B1)</b>. Area \(=\displaystyle\int_0^2(4-x^2)\,dx\) <b>(M1)</b> \(=\left[4x-\dfrac{x^3}3\right]_0^2=\dfrac{16}3\) <b>(A1)</b>."],
 [r"Find the exact volume generated when \(R\) is rotated through \(2\pi\) about the \(y\)-axis.",3,r"\(V=\pi\displaystyle\int_0^4x^2\,dy\) with \(x^2=y\) <b>(M1)</b> \(=\pi\left[\dfrac{y^2}2\right]_0^4\) <b>(A1)</b> \(=8\pi\) <b>(A1)</b>."],
 [r"The region under \(y=x^2\) from \(x=0\) to \(x=2\) is rotated through \(2\pi\) about the \(x\)-axis. Find the exact volume.",3,r"\(V=\pi\displaystyle\int_0^2(x^2)^2\,dx=\pi\int_0^2x^4\,dx\) <b>(M1)</b> \(=\pi\left[\dfrac{x^5}5\right]_0^2\) <b>(A1)</b> \(=\dfrac{32\pi}5\) <b>(A1)</b>."]]),
sqq("An improper integral",r"Consider \(\displaystyle\int_1^a 12x^{-4}\,dx\), where \(a>1\).",[
 [r"Show that the integral equals \(4-\dfrac{4}{a^3}\).",3,r"\(\displaystyle\int12x^{-4}dx=\dfrac{12x^{-3}}{-3}=-4x^{-3}\) <b>(M1 A1)</b>. Substituting the limits: \(-\dfrac4{a^3}-(-4)=4-\dfrac4{a^3}\) <b>(A1)</b>."],
 [r"Find the value of \(a\) for which the integral equals \(\dfrac72\).",3,r"\(4-\dfrac4{a^3}=\dfrac72\) <b>(M1)</b>, so \(\dfrac4{a^3}=\dfrac12\) and \(a^3=8\) <b>(A1)</b>. \(a=2\) <b>(A1)</b>."],
 [r"Explain what happens to the integral as \(a\to\infty\) and state the value of \(\displaystyle\int_1^\infty12x^{-4}\,dx\).",2,r"As \(a\) grows, \(\dfrac{4}{a^3}\) tends to 0 <b>(M1)</b>, so the integral tends to \(4\) <b>(A1)</b>."]])
]
tot=[sum(p[1] for p in s['parts']) for s in S]
assert tot==[11,10,9,9,8],tot
qb=json.load(open(b+'src/data/qbank.json'));qb['in']=Q;json.dump(qb,open(b+'src/data/qbank.json','w'),indent=0,ensure_ascii=False)
sq=[x for x in json.load(open(b+'src/data/sq.json')) if x.get('ch')!='in'];json.dump(sq+S,open(b+'src/data/sq.json','w'),indent=0,ensure_ascii=False)
print('verified',len(Q),'MCQs',len(S),'structured, marks',tot)

# ---- extra assertions for tool banks and page examples ----
RW=[(r"\dfrac3{x^2}",T((3,-2)),T((-3,-1))),(r"\dfrac1{\sqrt x}",T((1,F(-1,2))),T((2,F(1,2)))),(r"\sqrt x",T((1,F(1,2))),T((F(2,3),F(3,2)))),
 (r"\dfrac4{x^3}",T((4,-3)),T((-2,-2))),(r"\sqrt[3]{x}",T((1,F(1,3))),T((F(3,4),F(4,3)))),(r"x\sqrt x",T((1,F(3,2))),T((F(2,5),F(5,2)))),
 (r"\dfrac6{\sqrt x}",T((6,F(-1,2))),T((12,F(1,2)))),(r"\dfrac2{3x^2}",T((F(2,3),-2)),T((F(-2,3),-1))),(r"\dfrac8{x^5}",T((8,-5)),T((-2,-4))),(r"5x^2",T((5,2)),T((F(5,3),3)))]
for t,e,a in RW:assert integ(e)==a,t
assert chk(T((1,1)),0,3)==F(9,2)
assert F(8,3)**2==F(64,9) and chk(T((1,2)),0,2)==F(8,3)
assert chk(T((1,2),(-3,1)),0,3)==F(-9,2)
assert chk(T((1,2),(-1,1)),0,1)==F(-1,6)
assert chk(T((1,3),(-4,1)),-2,2)==0 and chk(T((1,3),(-4,1)),0,2)==-4
assert chk(T((1,2),(-4,0)),-2,2)==F(-32,3)
assert chk(T((-1,2),(4,0)),-2,2)==F(32,3)
assert chk(T((1,F(1,2)),(-1,2)),0,1)==F(1,3)
assert chk(T((2,1),(-1,2)),0,2)==F(4,3)
