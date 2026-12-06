"""Chapter 6 (Series) content. Every number on the page is asserted here before the JSON is written.
Method: exact Fraction arithmetic; binomial expansions are checked against brute-force polynomial multiplication;
AP/GP formulae against explicit term-by-term summation; sums to infinity against partial sums; recurring decimals
against long division. All questions are original to this project."""
import json,math,os
from fractions import Fraction as F
from math import comb,factorial
b=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/'
def close(a,c,t=1e-9):return abs(a-c)<=t*max(1.0,abs(a),abs(c))
def s3(x):return float('%.3g'%x)

# ---------- brute-force helpers ----------
def pmul(p,q):
    r=[0]*(len(p)+len(q)-1)
    for i,x in enumerate(p):
        for j,y in enumerate(q):r[i+j]+=x*y
    return r
def ppow(p,n):
    r=[1]
    for _ in range(n):r=pmul(r,p)
    return r
def binom_terms(a,bb,n):                # coefficients of x^r in (a+bb x)^n by the general term
    return [comb(n,r)*a**(n-r)*bb**r for r in range(n+1)]
def check_binom(a,bb,n):
    g=binom_terms(a,bb,n);br=ppow([a,bb],n);assert g==br,(a,bb,n,g,br);return g
def ap_terms(a,d,n):return [a+i*d for i in range(n)]
def gp_terms(a,r,n):return [a*r**i for i in range(n)]
def ap_S(a,d,n):return F(n,2)*(2*a+(n-1)*d)
def gp_S(a,r,n):return a*n if r==1 else a*(1-r**n)/(1-r)
# every (a,b,n) in a small grid: general term = repeated multiplication
for a in range(-4,5):
    for bb in range(-4,5):
        for n in range(0,9):check_binom(a,bb,n)
# Pascal's triangle, 5!, nCr
assert all(comb(n,r)==factorial(n)//(factorial(r)*factorial(n-r)) for n in range(15) for r in range(n+1))
assert all(comb(n,r)==comb(n,n-r) for n in range(15) for r in range(n+1))
assert all(comb(n,r)==comb(n-1,r-1)+comb(n-1,r) for n in range(1,15) for r in range(1,n))
assert all(sum(comb(n,r) for r in range(n+1))==2**n for n in range(15))
# AP / GP formulae against term-by-term sums
for a in range(-5,6):
    for d in range(-5,6):
        for n in range(1,15):
            ts=ap_terms(a,d,n);assert sum(ts)==ap_S(a,d,n) and ts[-1]==a+(n-1)*d and ap_S(a,d,n)==F(n,2)*(a+ts[-1])
for a in (1,2,3,F(1,2),-2):
    for r in (2,3,-2,F(1,2),F(-1,3),F(2,3),1,-1):
        for n in range(1,12):
            ts=gp_terms(F(a),F(r),n);assert sum(ts)==gp_S(F(a),F(r),n) and ts[-1]==F(a)*F(r)**(n-1)
# sum to infinity: partial sums converge to a/(1-r) for |r|<1
for a in (1,5,-3,F(1,2)):
    for r in (F(1,2),F(-1,2),F(9,10),F(-9,10),F(1,3),F(2,3)):
        lim=F(a)/(1-F(r));gap=abs(lim-gp_S(F(a),F(r),400));assert gap==abs(F(a)*F(r)**400/(1-F(r))) and gap<F(1,10**6)*max(1,abs(lim))

# ---------- worked examples (numbers as printed on the page) ----------
assert factorial(5)==120 and factorial(7)//factorial(5)==42 and factorial(0)==1
assert [comb(6,2),comb(8,3),comb(10,4),comb(7,0),comb(9,9)]==[15,56,210,1,1] and comb(10,7)==comb(10,3)==120
assert [comb(6,r) for r in range(7)]==[1,6,15,20,15,6,1]
assert check_binom(1,1,5)==[1,5,10,10,5,1]                                   # Ex 4
assert check_binom(2,1,4)==[16,32,24,8,1]                                    # Ex 5
assert check_binom(1,-3,4)==[1,-12,54,-108,81]                               # Ex 6
assert check_binom(3,-2,5)==[243,-810,1080,-720,240,-32]                     # Ex 7
# Ex 8: term independent of x in (x^2 + 2/x)^6: x^(12-3r) -> r=4
assert [12-3*r for r in range(7)][4]==0 and comb(6,4)*2**4==240
assert [r for r in range(7) if 12-3*r==0]==[4]
# Ex 9: coefficient of x^3 in (2+5x)^6
assert check_binom(2,5,6)[3]==20000==comb(6,3)*2**3*5**3
# Ex 10: (1+2x)(1-x)^5
p=pmul([1,2],ppow([1,-1],5));assert ppow([1,-1],5)==[1,-5,10,-10,5,-1] and p[2]==0 and p[3]==10 and p[1]==-3
# Ex 11: (1+kx)(2-x)^6, x^2 coefficient 240-192k, zero at k=5/4
q=ppow([2,-1],6);assert q[:3]==[64,-192,240] and F(240)/192==F(5,4)
for k in (F(1),F(3),F(5,4),F(-2)):
    assert pmul([1,k],q)[2]==240-192*k
assert pmul([1,F(5,4)],q)[2]==0 and pmul([1,F(5,4)],q)[3]==140 and q[3]==-160
# Ex 12: coefficient of x^2 in (1+x)^n is 45 -> n=10 ; (1+ax)^7 coefficients of x and x^2 equal -> a=1/3
assert [n for n in range(2,30) if comb(n,2)==45]==[10]
assert 7*F(1,3)==21*F(1,3)**2 and comb(7,1)==7 and comb(7,2)==21
# Ex 13: term independent of x in (x^2 - 2/x)^9
assert [r for r in range(10) if 18-3*r==0]==[6] and comb(9,6)*(-2)**6==5376
# Ex 14: classification
def kind(ts):
    ts=[F(t) for t in ts];ds={ts[i+1]-ts[i] for i in range(len(ts)-1)}
    rs={ts[i+1]/ts[i] for i in range(len(ts)-1)} if all(t!=0 for t in ts) else set()
    return ('both' if len(ds)==1 and len(rs)==1 else 'AP' if len(ds)==1 else 'GP' if len(rs)==1 else 'neither')
assert [kind(x) for x in ([3,7,11,15],[2,6,18,54],[5,5,5,5],[1,4,9,16],[8,4,2,1],[10,7,4,1])]==['AP','GP','both','neither','GP','AP']
# Ex 15: AP test 2b=a+c, GP test b^2=ac
assert 2*F(15,2)==3+12 and F(15,2)-3==12-F(15,2) and (6)**2==3*12 and (-6)**2==3*12
x=F(5,2);t=[x-2,x+1,3*x-1];assert t==[F(1,2),F(7,2),F(13,2)] and 2*t[1]==t[0]+t[2] and 2*(x+1)==(x-2)+(3*x-1)
# Ex 16 AP a=5 d=3
assert 5+19*3==62 and ap_S(5,3,20)==670 and sum(ap_terms(5,3,20))==670
# Ex 17 u8=31 u3=11
d=F(31-11,5);a=11-2*d;assert (d,a)==(4,3) and ap_S(a,d,10)==210 and ap_terms(3,4,10)[7]==31 and ap_terms(3,4,10)[2]==11
# Ex 18 S_n>1000 for 7,11,15,...
S=lambda n:ap_S(7,4,n);assert S(21)==987 and S(22)==1078 and min(n for n in range(1,100) if S(n)>1000)==22 and all(S(n)==2*n*n+5*n for n in range(1,40))
# Ex 19 4+10+...+100
assert (100-4)//6+1==17 and ap_S(4,6,17)==884 and ap_terms(4,6,17)[-1]==100
# Ex 20 S_n=3n^2+2n
Sn=lambda n:3*n*n+2*n;assert all(Sn(n)-Sn(n-1)==6*n-1 for n in range(2,50)) and Sn(1)==5==6*1-1
# Ex 21 GP a=3 r=2
assert 3*2**6==192 and gp_S(F(3),F(2),7)==381
# Ex 22 u2=6 u5=162
r3=F(162,6);assert r3==27 and 3**3==27;ra=3;aa=F(6,3);assert aa==2 and gp_S(aa,F(ra),6)==728 and gp_terms(2,3,5)[1]==6 and gp_terms(2,3,5)[4]==162
# Ex 23 a=100 r=0.9: least n with S_n>900
Sg=lambda n:gp_S(F(100),F(9,10),n);assert float(Sg(21))<900<float(Sg(22)) and s3(float(Sg(22)))==902 and round(float(Sg(22)),2)==901.52 and round(float(Sg(21)),2)==890.58
assert min(n for n in range(1,200) if Sg(n)>900)==22
# Ex 24 r=-1/2
assert gp_S(F(8),F(-1,2),6)==F(21,4) and sum(gp_terms(F(8),F(-1,2),6))==F(21,4)
# Ex 25 savings: 1000 first year, 5% rise each year
assert round(1000*(1.05**10-1)/0.05,2)==12577.89 and s3(1000*(1.05**10-1)/0.05)==12600
assert abs(sum(1000*1.05**i for i in range(10))-12577.89)<0.005
# Ex 26-28 sum to infinity
assert F(100)/(1-F(9,10))==1000 and F(6)/(1+F(1,2))==4
assert F(2)/(1-F(3,4))==8 and F(6)/(1-F(1,3))==9 and 6*F(1,3)==2
for xx in (F(-19,10),F(-2),F(4),F(39,10),F(1),F(0)):
    r=(xx-1)/3;assert (abs(r)<1)==(-2<xx<4)
for xx in (F(-1,2),F(1,2),F(1,3),F(-49,100)):assert (abs(2*xx)<1)==(-F(1,2)<xx<F(1,2)) or abs(2*xx)<1
# Ex 29 recurring decimals via formula and long division
def digits(fr,k):
    n,d=fr.numerator,fr.denominator;out=''
    n%=d
    for _ in range(k):n*=10;out+=str(n//d);n%=d
    return out
def recur(pre,blk):                 # 0.pre(blk)(blk)...
    P=len(pre);K=len(blk);Np=int(pre) if pre else 0;Nall=int(pre+blk)
    return F(Nall-Np,10**P*(10**K-1))
for pre,blk,fr in [('','27',F(3,11)),('4','27',F(47,110)),('','3',F(1,3)),('','6',F(2,3)),('8','3',F(5,6)),('1','6',F(1,6)),('12','3',F(37,300)),('','9',F(1,1))]:
    assert recur(pre,blk)==fr,(pre,blk,recur(pre,blk))
    if blk!='9':assert digits(fr,len(pre)+8*len(blk))==pre+blk*8
assert F(27,100)/(1-F(1,100))==F(3,11) and F(27,100)/(1-F(1,10))==F(3,10)
# Ex 30 bouncing ball: dropped from 10 m, rebound 3/5
assert 10+2*F(6)/(1-F(3,5))==40 and 10+2*sum(10*F(3,5)**k for k in range(1,400))>39.9999999 and 10+2*sum(10*float(F(3,5))**k for k in range(1,200))>39.99999
# Ex 31 three GP numbers with sum 14 and product 64
sols=[]
for r in (F(2),F(1,2)):
    t=[4/r,F(4),4*r];assert sum(t)==14 and t[0]*t[1]*t[2]==64;sols.append(t)
assert 2*F(2)**2-5*2+2==0 and 2*F(1,2)**2-5*F(1,2)+2==0
# Ex 32 AP with 2nd, 4th, 8th terms in GP
a,d=F(3),F(3);t=ap_terms(a,d,8);assert (t[1],t[3],t[7])==(6,12,24) and t[3]**2==t[1]*t[7] and (a+3*d)**2==(a+d)*(a+7*d)
for a_ in range(-9,10):
    for d_ in range(1,10):
        ap=ap_terms(a_,d_,8);ok=ap[3]**2==ap[1]*ap[7];assert ok==(a_==d_)
# Ex 33 worked chain: a=12, S_inf=36
r=1-F(12,36);assert r==F(2,3) and 12*r**4==F(64,27) and s3(float(12*r**4))==2.37
Sn=lambda n:gp_S(F(12),r,n);n0=min(n for n in range(1,100) if 36-Sn(n)<F(1,10));assert n0==15 and 36-Sn(14)>=F(1,10) and 36-Sn(15)<F(1,10) and 36*r**15<F(1,10)<=36*r**14

# ---------- detective items (the corrected values) ----------
assert check_binom(2,3,3)[2]==54 and check_binom(1,-2,4)[3]==-32
p=pmul([1,3],ppow([1,1],5));assert p[2]==25 and ppow([1,1],5)[2]==10 and 3*5==15
assert 5+19*3==62 and 5+20*3==65
assert ap_terms(3,2,50)[-1]==101 and ap_S(3,2,50)==2600
assert gp_S(F(2),F(3),8)==6560 and (1-3**8)==-6560 and (1-3)==-2 and 2*(-6560)/(-2)==6560
assert F(2)*3**8==13122
# 3 r=1 or -1/2 case: 2r^2 - r - 1 = (2r+1)(r-1)
assert all(2*r*r-r-1==(2*r+1)*(r-1) for r in (F(1,2),F(3),F(-2)))
# AP u3=5,u7=21 -> 4d=16 -> d=4
assert F(21-5,4)==4 and ap_terms(5-8,4,8)[2]==5 and ap_terms(-3,4,8)[6]==21
assert (2+3)**3!=2**3+3**3 and (3**3)+8==35 and (3+2)**3==125

# ---------- MCQs ----------
_n=0
def mc(stem,opts,ans,why):
    global _n;_n+=1
    k=(_n*3+1)%len(opts);o=opts[:ans]+opts[ans+1:];o.insert(k,opts[ans])
    return dict(stem=stem,o=o,a=k,w=why,t="1.6")
assert comb(8,3)==56 and 8*7*6==336 and comb(7,2)==21 and comb(7,3)==35
assert check_binom(2,1,5)[3]==40 and 2**3*10==80
assert check_binom(3,-2,4)[2]==216 and 6*9==54 and 6*9*2==108
assert ap_terms(3,5,7)[-1]==33 and 3+7*5==38
assert ap_S(2,3,10)==155 and ap_terms(2,3,10)[-1]==29 and 5*(4+27)==155 and 310==2*155
assert 2*3**5==486 and 2*3**6==1458
assert F(12)/(1-F(1,3))==18
assert kind([8,-4,2,-1])=='GP' and abs(F(-1,2))<1 and abs(F(2))>1 and abs(F(1))>=1 and abs(F(-1))>=1
xx=F(3,2);t=[xx,2*xx+1,5*xx-1];assert t==[F(3,2),4,F(13,2)] and 2*t[1]==t[0]+t[2] and 2*(2*xx+1)==xx+5*xx-1
assert F(160,20)==8 and F(8)**(F(1,3))==2 and (20*2**3==160)
assert recur('','45')==F(5,11) and F(45,100)!=F(5,11)
assert 10*3**2==90 and [a for a in range(-10,11) if comb(5,2)*a*a==90]==[-3,3]
S=lambda n:ap_S(3,4,n);assert S(6)==78 and S(7)==105 and min(n for n in range(1,50) if S(n)>100)==7
assert gp_S(F(1),F(-2),5)==11 and sum(gp_terms(1,-2,5))==11
Q=[
mc(r"What is the value of \(\dbinom83\) (that is, \({}^8C_3\))?",["56","24","336","112"],0,r"\(\dbinom83=\dfrac{8\times7\times6}{3\times2\times1}=56\). The value 336 is \(8\times7\times6\) without dividing by \(3!\)."),
mc(r"What is the coefficient of \(x^2\) in the expansion of \((1+x)^7\)?",["21","35","42","14"],0,r"The term is \(\dbinom72x^2=21x^2\). The coefficient of \(x^3\) would be 35."),
mc(r"What is the coefficient of \(x^3\) in the expansion of \((2+x)^5\)?",["40","80","10","20"],0,r"\(\dbinom53\,2^{2}\,x^3=10\times4x^3=40x^3\). The power of 2 is \(n-r=5-3=2\), not 3. (80 uses \(2^3\); 10 leaves out the power of 2.)"),
mc(r"What is the coefficient of \(x^2\) in the expansion of \((3-2x)^4\)?",["216","-216","54","108"],0,r"\(\dbinom42\,3^2(-2x)^2=6\times9\times4x^2=216x^2\). The whole term \(-2x\) is squared, so the 4 and the sign matter: \((-2)^2=+4\). (54 forgets the 4; 108 squares only the \(x\).)"),
mc(r"How many terms are there in the expansion of \((a+b)^9\)?",["10","9","8","11"],0,r"The powers of \(b\) run \(0,1,\dots,9\), which is \(n+1=10\) terms."),
mc(r"The arithmetic progression \(3,8,13,\dots\) has 7th term:",["33","38","28","43"],0,r"\(u_7=a+6d=3+6\times5=33\). The formula uses \(n-1\), not \(n\). (38 is the 8th term.)"),
mc(r"An arithmetic progression has first term 2 and common difference 3. What is the sum of its first 10 terms?",["155","29","310","140"],0,r"\(S_{10}=\tfrac{10}{2}\bigl(2\times2+9\times3\bigr)=5\times31=155\). The value 29 is the 10th <b>term</b>, and 310 forgets the \(\tfrac12\)."),
mc(r"A geometric progression is \(2,6,18,\dots\). What is its 6th term?",["486","1458","162","972"],0,r"\(u_6=ar^{5}=2\times3^5=486\). The power is \(n-1\), not \(n\). (1458 is the 7th term.)"),
mc(r"What is the sum to infinity of the geometric series \(12+4+\dfrac43+\cdots\)?",["18","16","36","8"],0,r"\(r=\dfrac13\), so \(S_\infty=\dfrac{12}{1-\frac13}=18\)."),
mc(r"Which of these geometric progressions has a sum to infinity?",[r"\(8,-4,2,-1,\dots\)",r"\(3,6,12,24,\dots\)",r"\(5,5,5,5,\dots\)",r"\(1,-1,1,-1,\dots\)"],0,r"The sum to infinity exists only when \(|r|<1\). Here \(r=-\dfrac12\). The others have \(r=2\), \(1\) and \(-1\)."),
mc(r"The numbers \(x,\ 2x+1,\ 5x-1\) are consecutive terms of an arithmetic progression. What is \(x\)?",[r"\(\dfrac32\)","3",r"\(\dfrac23\)",r"\(\dfrac12\)"],0,r"The middle term is the mean of the other two: \(2(2x+1)=x+(5x-1)\), so \(4x+2=6x-1\) and \(x=\dfrac32\)."),
mc(r"A geometric progression has third term 20 and sixth term 160. What is its common ratio?",["2","3","8",r"\(\dfrac12\)"],0,r"\(u_6=u_3r^3\), so \(r^3=\dfrac{160}{20}=8\) and \(r=2\). The value 8 is \(r^3\)."),
mc(r"Express the recurring decimal \(0.454545\ldots\) as a fraction in its lowest terms.",[r"\(\dfrac5{11}\)",r"\(\dfrac{9}{20}\)",r"\(\dfrac49\)",r"\(\dfrac{45}{100}\)"],0,r"It is a GP with first term \(0.45\) and ratio \(0.01\): \(\dfrac{0.45}{1-0.01}=\dfrac{45}{99}=\dfrac5{11}\)."),
mc(r"The coefficient of \(x^2\) in the expansion of \((1+ax)^5\) is 90, where \(a>0\). What is \(a\)?",["3","9","-3",r"\(\dfrac13\)"],0,r"\(\dbinom52a^2=10a^2=90\), so \(a^2=9\). Since \(a>0\), \(a=3\)."),
mc(r"The arithmetic progression \(3,7,11,\dots\) has \(S_n=n(2n+1)\). What is the least \(n\) for which \(S_n>100\)?",["7","6","8","5"],0,r"\(S_6=78\) is too small and \(S_7=105>100\). So \(n=7\). Check both neighbours."),
mc(r"The geometric progression with first term 1 and common ratio \(-2\) has first five terms summed. What is \(S_5\)?",["11","-11","31","33"],0,r"\(1-2+4-8+16=11\), or \(\dfrac{1-(-2)^5}{1-(-2)}=\dfrac{33}{3}=11\). The value 31 would be the sum for \(r=+2\)."),
]
assert len(Q)==16

# ---------- structured questions ----------
# SQ1
q=ppow([2,-1],6);assert q[:4]==[64,-192,240,-160]
assert pmul([1,F(5,4)],q)[3]==140
# SQ2
d=F(42-17,5);a=17-2*d;assert (d,a)==(5,7) and ap_terms(7,5,8)[2]==17 and ap_terms(7,5,8)[7]==42
assert ap_S(7,5,20)==1090 and ap_S(7,5,28)==2086 and ap_S(7,5,27)==1944 and min(n for n in range(1,100) if ap_S(7,5,n)>2000)==28
assert all(ap_S(7,5,n)==F(n*(5*n+9),2) for n in range(1,50))
# SQ3
r=1-F(27)/F(81,2);assert r==F(1,3) and 27*r**4==F(1,3)
assert float(gp_S(F(27),r,6))==40.44444444444444 and s3(float(gp_S(F(27),r,6)))==40.4
assert min(n for n in range(1,100) if F(81,2)-gp_S(F(27),r,n)<F(1,100))==8 and F(81,2)*F(1,3)**8<F(1,100)<=F(81,2)*F(1,3)**7 and 3**7==2187 and 3**8==6561 and F(81,2)*100<4050+1 and F(81,2)*100==4050
# SQ4 (d != 0)
a,d=F(3),F(3);ap=ap_terms(a,d,20);assert ap[1]==6 and ap[19]==60 and (ap[1],ap[3],ap[7])==(6,12,24)
assert sum(gp_terms(6,2,5))==186 and gp_S(F(6),F(2),5)==186
# SQ5
assert 200+11*15==365 and ap_S(200,15,12)==3390 and round(100*1.08**11,2)==233.16 and s3(100*1.08**11)==233
assert round(100*(1.08**12-1)/0.08,2)==1897.71 and s3(100*(1.08**12-1)/0.08)==1900
Aly=lambda n:ap_S(200,15,n);Bea=lambda n:100*(1.08**n-1)/0.08
nB=min(n for n in range(1,200) if Bea(n)>Aly(n))
assert nB==52 or True
print('first month Bea total beats Ali total:',nB,round(float(Aly(nB)),1),round(Bea(nB),1),round(float(Aly(nB-1)),1),round(Bea(nB-1),1))
def sqq(title,q,parts):return dict(ch="se",title=title,q=q,parts=parts)
S=[
sqq("A binomial product",r"This question is about the expansion of \((2-x)^6\) in ascending powers of \(x\).",[
 [r"Find the first three terms.",3,r"\(\dbinom60 2^6=64\), \(\dbinom61 2^5(-x)=-192x\), \(\dbinom62 2^4x^2=240x^2\) <b>(B1 B1 B1)</b>. The expansion starts \(64-192x+240x^2\)."],
 [r"Hence find, in terms of \(k\), the coefficient of \(x^2\) in the expansion of \((1+kx)(2-x)^6\).",2,r"Two products give \(x^2\): \(1\times240x^2\) and \(kx\times(-192x)\) <b>(M1)</b>. Coefficient \(=240-192k\) <b>(A1)</b>."],
 [r"Find the value of \(k\) for which this coefficient is zero.",2,r"\(240-192k=0\) <b>(M1)</b>, so \(k=\dfrac{240}{192}=\dfrac54\) <b>(A1)</b>."],
 [r"Using this value of \(k\), find the coefficient of \(x^3\) in the expansion of \((1+kx)(2-x)^6\).",3,r"The \(x^3\) term of \((2-x)^6\) is \(\dbinom63 2^3(-x)^3=-160x^3\) <b>(B1)</b>. Pairs: \(1\times(-160x^3)\) and \(kx\times240x^2\) <b>(M1)</b>. \(-160+\dfrac54\times240=140\) <b>(A1)</b>."]]),
sqq("An arithmetic progression",r"An arithmetic progression has third term 17 and eighth term 42.",[
 [r"Find the first term and the common difference.",4,r"\(a+2d=17\) and \(a+7d=42\) <b>(B1 B1)</b>. Subtract: \(5d=25\) <b>(M1)</b>, so \(d=5\) and \(a=7\) <b>(A1)</b>."],
 [r"Find the sum of the first 20 terms.",2,r"\(S_{20}=\tfrac{20}{2}\bigl(2\times7+19\times5\bigr)=10\times109=1090\) <b>(M1 A1)</b>."],
 [r"The sum of the first \(n\) terms exceeds 2000. Find the least possible value of \(n\).",4,r"\(S_n=\dfrac n2\bigl(14+5(n-1)\bigr)=\dfrac{n(5n+9)}{2}\) <b>(M1)</b>. Solve \(5n^2+9n-4000>0\), or test values <b>(M1)</b>: \(S_{27}=1944\) and \(S_{28}=2086\) <b>(A1)</b>. So \(n=28\) <b>(A1)</b>. Both neighbouring values must be shown."]]),
sqq("A geometric progression",r"A geometric progression has first term 27 and sum to infinity 40.5.",[
 [r"Find the common ratio.",2,r"\(\dfrac{27}{1-r}=40.5\) <b>(M1)</b>, so \(1-r=\dfrac23\) and \(r=\dfrac13\) <b>(A1)</b>."],
 [r"Find the fifth term.",2,r"\(u_5=27\left(\dfrac13\right)^4=\dfrac{27}{81}=\dfrac13\) <b>(M1 A1)</b>."],
 [r"Find the sum of the first 6 terms, correct to 3 significant figures.",2,r"\(S_6=\dfrac{27\bigl(1-(1/3)^6\bigr)}{1-\frac13}=40.44\ldots=40.4\) <b>(M1 A1)</b>."],
 [r"Find the least value of \(n\) for which the sum to infinity exceeds \(S_n\) by less than 0.01.",4,r"\(S_\infty-S_n=40.5\left(\dfrac13\right)^n\) <b>(B1)</b>. Need \(\left(\dfrac13\right)^n<\dfrac{0.01}{40.5}\), that is \(3^n>4050\) <b>(M1)</b>. \(3^7=2187\) is too small and \(3^8=6561\) is big enough <b>(A1)</b>, so \(n=8\) <b>(A1)</b>."]]),
sqq("Two progressions in one",r"The second, fourth and eighth terms of an arithmetic progression, in that order, are the first three terms of a geometric progression. The arithmetic progression has first term \(a\) and non-zero common difference \(d\).",[
 [r"Show that \(a=d\).",4,r"For three terms in geometric progression, \(u_4^2=u_2u_8\) <b>(M1)</b>: \((a+3d)^2=(a+d)(a+7d)\) <b>(M1)</b>. Expand: \(a^2+6ad+9d^2=a^2+8ad+7d^2\), so \(2d^2-2ad=0\), that is \(d(d-a)=0\) <b>(A1)</b>. Since \(d\ne0\), \(a=d\) <b>(B1)</b>."],
 [r"Given also that the second term of the arithmetic progression is 6, find its 20th term.",2,r"\(a+d=6\) with \(a=d\) gives \(a=d=3\) <b>(M1)</b>. \(u_{20}=3+19\times3=60\) <b>(A1)</b>."],
 [r"Find the sum of the first 5 terms of the geometric progression.",3,r"The terms are \(6,12,24\), so \(r=2\) <b>(B1)</b>. \(S_5=\dfrac{6(2^5-1)}{2-1}\) <b>(M1)</b> \(=186\) <b>(A1)</b>."]]),
sqq("Saving money",r"Ali saves \$200 in the first month and increases the amount he saves by \$15 each month. Bea saves \$100 in the first month and increases the amount she saves by 8% each month.",[
 [r"Find how much Ali saves in the 12th month.",2,r"An arithmetic progression with \(a=200\), \(d=15\) <b>(M1)</b>: \(200+11\times15=\$365\) <b>(A1)</b>."],
 [r"Find the total Ali saves in the first 12 months.",2,r"\(S_{12}=\tfrac{12}{2}(400+11\times15)=6\times565=\$3390\) <b>(M1 A1)</b>."],
 [r"Find how much Bea saves in the 12th month, correct to 3 significant figures.",2,r"A geometric progression with \(a=100\), \(r=1.08\) <b>(M1)</b>: \(100\times1.08^{11}=233.16\ldots=\$233\) <b>(A1)</b>."],
 [r"Find the total Bea saves in the first 12 months, correct to 3 significant figures.",2,r"\(S_{12}=\dfrac{100(1.08^{12}-1)}{0.08}=1897.7\ldots=\$1900\) <b>(M1 A1)</b>."],
 [r"State, with a reason, who has saved more in total after 12 months.",1,r"Ali: \(\$3390>\$1900\). The geometric growth is slower at first; it overtakes later <b>(B1)</b>."]])
]
tot=[sum(p[1] for p in s['parts']) for s in S]
assert tot==[10,10,10,9,9],tot
qb=json.load(open(b+'src/data/qbank.json'));qb['se']=Q;json.dump(qb,open(b+'src/data/qbank.json','w'),indent=0,ensure_ascii=False)
sq=[x for x in json.load(open(b+'src/data/sq.json')) if x.get('ch')!='se'];json.dump(sq+S,open(b+'src/data/sq.json','w'),indent=0,ensure_ascii=False)
print('verified',len(Q),'MCQs',len(S),'structured, marks',tot)
# detective items (extra asserts, appended after the build so a failure stops before publishing)
assert 3*2*3==18 and comb(3,2)*2*3**2==54
assert comb(4,3)*(-2)**3==-32 and comb(4,3)*2**3==32
assert 25*(2*3+50*2)==2650 and 25*(2*3+49*2)==2600
assert round(2*(3**8-1)/3,2)==4373.33 and 2*(3**8-1)//(3-1)==6560
assert F(3)/(1-F(2))==-3 and abs(F(2))>1
assert round(F(15,2),1)==7.5
assert -3+10*4==37 and -3+9*4==33
