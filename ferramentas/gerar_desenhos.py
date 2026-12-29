"""Gera todos os desenhos da app (img/ e icones).

Uso, na raiz do projeto:
    pip install cairosvg pillow
    python ferramentas/gerar_desenhos.py            (todos)
    python ferramentas/gerar_desenhos.py tigre      (so os indicados)
"""
import io,os,re,sys
from PIL import Image
# ---------- Penteados: pecas de base e primeiros sete ----------
import math, random, cairosvg
H='#E2A24A';D='#A8681F';L='#F4CB85';SK='#EDBD98';SD='#D69A72';PK='#E0218A';PL='#5B2A6E';BG=['#FFF0F6','#F3EEFF']
W=480;HT=480
def P(d,f='none',s='none',w=0,x=''):return f'<path d="{d}" fill="{f}" stroke="{s}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round" {x}/>'
def E(x,y,a,b,f,s='none',w=0,x_=''):return f'<ellipse cx="{x}" cy="{y}" rx="{a}" ry="{b}" fill="{f}" stroke="{s}" stroke-width="{w}" {x_}/>'
def base(front=False):
    s=P('M212 235 L212 312 Q205 335 150 345 Q105 355 98 420 L382 420 Q375 355 330 345 Q275 335 268 312 L268 235Z',SK,SD,3)
    s+=P('M98 420 Q92 455 112 455 L368 455 Q388 455 382 420Z',PK)
    s+=E(150,185,13,22,SK,SD,3)+E(330,185,13,22,SK,SD,3)
    return s
def cap(tie,part=False,n=30):
    s=E(240,165,90,103,H,D,3.5)
    for i in range(n):
        a=2*math.pi*(i+.5)/n;x=240+88*math.cos(a);y=165+101*math.sin(a)
        ts=tie if isinstance(tie,list) else [tie]
        t=ts[0] if len(ts)==1 or x<240 else ts[1]
        mx=(x+t[0])/2+(x-240)*.12;my=(y+t[1])/2+(y-165)*.12-4
        s+=P(f'M{x:.0f} {y:.0f} Q{mx:.0f} {my:.0f} {t[0]} {t[1]}',s=D if i%2 else L,w=2)
    if part and isinstance(tie,list):
        for i in range(1,11):
            y=66+i*18.5
            for j,t in enumerate(tie):
                x=240+(-3 if j==0 else 3)
                s+=P(f'M{x} {y:.0f} Q{(x+t[0])/2:.0f} {(y+t[1])/2-14:.0f} {t[0]} {t[1]}',s=D if i%2 else L,w=2)
    if part:s+=partl()
    return s
def partl():return P('M240 63 L240 266',s='#fff',w=7)+P('M240 63 L240 266',s=SD,w=2.5,x='stroke-dasharray="7 7"')
def loose(top=True,part=False,end=400):
    s=P(f'M240 60 C340 60 338 150 338 220 C340 300 352 340 340 {end} Q290 {end+16} 240 {end+8} Q190 {end+16} 140 {end} C128 340 140 300 142 220 C142 150 140 60 240 60Z',H,D,3.5)
    for i in range(-9,10):
        if i==0 and part: continue
        x=240+i*10.2
        s+=P(f'M{240+i*2.2:.0f} {66+abs(i)*1.3:.0f} C{240+i*9.5:.0f} {90+abs(i)*4} {x-i*.4:.0f} 200 {x:.0f} {end-4}',s=D if i%2 else L,w=2)
    return s
def tail(x,y,ln,w=34,dx=0,top=8):
    e=(x+dx,y+ln)
    s=P(f'M{x-top} {y} C{x-w-6} {y+ln*.25} {x-w+dx*.5} {y+ln*.7} {e[0]-5} {e[1]} Q{e[0]} {e[1]+6} {e[0]+5} {e[1]} C{x+w+dx*.5} {y+ln*.7} {x+w+6} {y+ln*.25} {x+top} {y}Z',H,D,3.5)
    for i in range(-3,4):
        k=i/4
        s+=P(f'M{x+k*top:.0f} {y+3} C{x+k*(w+4):.0f} {y+ln*.27:.0f} {x+k*(w-2)+dx*.5:.0f} {y+ln*.68:.0f} {e[0]+k*4:.0f} {e[1]-6}',s=D if i%2 else L,w=2)
    return s
def el(x,y,w=26,c=PK,r=0):return f'<rect x="{x-w/2}" y="{y-7}" width="{w}" height="14" rx="7" fill="{c}" stroke="#8E0F55" stroke-width="2.5" transform="rotate({r} {x} {y})"/>'
def bow(x,y,k=1,c=PK):
    return f'<g transform="translate({x} {y}) scale({k})">'+P('M-4 6 L-30 62 L-14 56 L-6 66 L6 10Z',c,'#8E0F55',3)+P('M4 6 L30 62 L14 56 L6 66 L-6 10Z',c,'#8E0F55',3)+P('M0 0 C-20 -40 -66 -36 -62 0 C-66 36 -20 34 0 0Z',c,'#8E0F55',3)+P('M0 0 C20 -40 66 -36 62 0 C66 36 20 34 0 0Z',c,'#8E0F55',3)+P('M-14 -2 Q-34 -12 -48 -6M14 -2 Q34 -12 48 -6',s='#FF8CC6',w=4)+E(0,0,13,14,c,'#8E0F55',3)+'</g>'
def arrow(d,tip,ang,w=7,c=PL):
    x,y=tip;a=math.radians(ang)
    def p(l,o):return f'{x+l*math.cos(a+o):.1f} {y+l*math.sin(a+o):.1f}'
    return P(d,s='#fff',w=w+6)+P(f'M{p(16,0)} L{p(14,2.2)} L{p(14,-2.2)}Z','#fff','#fff',6)+P(d,s=c,w=w)+P(f'M{p(16,0)} L{p(14,2.2)} L{p(14,-2.2)}Z',c,c,2)
def sample(pts,n=400):
    # catmull-rom
    q=[pts[0]]+pts+[pts[-1]];o=[]
    for i in range(1,len(q)-2):
        for j in range(60):
            t=j/60;a,b,c,d=q[i-1:i+3]
            o.append(tuple(.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t**3) for k in(0,1)))
    o.append(pts[-1])
    L_=[0]
    for a,b in zip(o,o[1:]):L_.append(L_[-1]+math.dist(a,b))
    r=[];j=0
    for i in range(n+1):
        t=L_[-1]*i/n
        while j<len(o)-2 and L_[j+1]<t:j+=1
        f=(t-L_[j])/((L_[j+1]-L_[j]) or 1);r.append((o[j][0]+(o[j+1][0]-o[j][0])*f,o[j][1]+(o[j+1][1]-o[j][1])*f))
    return r,L_[-1]
def braid(pts,w=13,cols=(H,H,H),n3=3,period=None,taper=.75,dark=D):
    n=360;r,l=sample(pts,n);period=period or w*5.2
    segs=[];step=4
    for k in range(n3):
        c=[]
        for i in range(n+1):
            th=2*math.pi*(l*i/n)/period+2*math.pi*k/n3
            a=r[max(0,i-2)];b=r[min(n,i+2)];m=math.dist(a,b) or 1
            nx,ny=-(b[1]-a[1])/m,(b[0]-a[0])/m
            tp=1-(1-taper)*i/n
            o=w*.95*math.sin(th)*tp;c.append((r[i][0]+nx*o,r[i][1]+ny*o,math.sin(2*th) if n3==3 else math.cos(th),tp))
        for i in range(0,n-step+1,step):segs.append((sum(c[j][2] for j in(i,i+step))/2,k,c,i))
    segs.sort(key=lambda s:s[0]);s=''
    for z,k,c,i in segs:
        ww=w*1.12*c[i][3]
        d='M'+' L'.join(f'{x:.1f} {y:.1f}' for x,y,_,_ in c[i:i+step+1])
        d1='M'+' L'.join(f'{x:.1f} {y:.1f}' for x,y,_,_ in c[max(0,i-1):i+step+2]);a=max(0,i-2);d2='M'+' L'.join(f'{x:.1f} {y:.1f}' for x,y,_,_ in c[a:i+step+3])
        s+=f'<path d="{d1}" fill="none" stroke="{dark}" stroke-width="{ww+5:.1f}"/><path d="{d2}" fill="none" stroke="{cols[k%len(cols)]}" stroke-width="{ww:.1f}"/>'
        if n3==2 or cols[0]==H:s+=f'<path d="{d2}" fill="none" stroke="{L}" stroke-width="{ww*.16:.1f}"/>'
    return s
def rope(pts,w=11,taper=.6):return braid(pts,w,(H,H),2,w*6,taper)
def tip(x,y,dx=0,c=H):return P(f'M{x-7} {y} Q{x-13} {y+18} {x+dx} {y+34} Q{x+13} {y+18} {x+7} {y}Z',c,D,3)
def bun(x,y,r):
    s=E(x,y,r,r*.92,H,D,3.5)
    d='';
    for i in range(100):
        t=i/99*2.6*2*math.pi;q=r*(.95-.85*i/99);d+=('M' if i==0 else 'L')+f'{x+q*math.cos(t+2):.1f} {y+q*.92*math.sin(t+2):.1f} '
    s+=P(d,s=D,w=3.5)
    for k in range(3):
        rr=r*(.8-.27*k);s+=P(f'M{x-rr*.7:.0f} {y-rr*.55:.0f} Q{x:.0f} {y-rr*1.1:.0f} {x+rr*.7:.0f} {y-rr*.5:.0f}',s=L,w=3)
    return s
def face(tie=None,part=True,hair=None):
    s=E(240,160,92,102,H,D,3.5)+E(240,186,76,88,SK,SD,3)
    # hairline
    s+=P('M158 200 C150 130 185 66 240 66 C295 66 330 130 322 200 C316 160 290 118 240 106 C190 118 164 160 158 200Z',H,D,3)
    for i in range(1,6):
        for q in(-1,1):s+=P(f'M{240+q*i*3} {70+i*2} Q{240+q*(20+i*11)} {84+i*10} {240+q*(38+i*8)} {116+i*13}',s=D if i%2 else L,w=2)
    s+=P('M240 66 L240 105',s=SD,w=3)
    for q in(-1,1):
        x=240+q*31
        s+=E(x,190,12,14,'#fff',PL,2.5)+E(x,192,7.5,10,'#3B7A9E')+E(x,192,3.5,5,'#222')+E(x+3,187,2.6,2.6,'#fff')
        s+=P(f'M{x-14} 184 Q{x} 168 {x+14} 184',s=PL,w=4)+P(f'M{x-13} 164 Q{x} 155 {x+13} 163',s=D,w=4)+E(240+q*48,220,11,7,'#F59BA8',x_='opacity=".6"')
    return s+P('M236 212 Q240 217 245 212',s=SD,w=3)+P('M222 236 Q240 254 258 236 Q240 241 222 236Z','#D6336C','#A8244F',2)
def flower(x,y,c='#fff',r=8):
    return ''.join(E(x+r*math.cos(a*1.2566),y+r*math.sin(a*1.2566),r*.75,r*.75,c,PK,1.5) for a in range(5))+E(x,y,r*.55,r*.55,'#FFC93C')
def spark(x,y,k=1):return P(f'M{x} {y-14*k} Q{x} {y} {x+14*k} {y} Q{x} {y} {x} {y+14*k} Q{x} {y} {x-14*k} {y} Q{x} {y} {x} {y-14*k}Z','#FFC93C')
SP=spark(60,150)+spark(420,120,1.3)+spark(405,300,.8)+spark(78,290,.8)
def comb(x,y,r=0):
    return f'<g transform="translate({x} {y}) rotate({r})">'+P('M-50 0 H50 V-20 Q0 -32 -50 -20Z','#7ED3D1','#2A8583',3)+''.join(P(f'M{i} 0 V26',s='#2A8583',w=5) for i in range(-46,50,11))+'</g>'
def pin(x,y,r):return f'<g transform="translate({x} {y}) rotate({r})">'+P('M-4 -16 V12 Q0 20 4 12 V-16',s='#333',w=3.5)+'</g>'
R={}
T=(240,150)
top=P('M144 185 C140 95 175 60 240 60 C305 60 340 95 336 185 Q300 165 240 160 Q180 165 144 185Z','#F7B7D6','none',0,'opacity=".55"')
def half():
    s=loose()+P('M143 190 C140 95 175 60 240 60 C305 60 340 95 337 190 Q290 182 246 160 L234 160 Q190 182 143 190Z',H,D,3.5)
    for i in range(12):
        a=math.pi+math.pi*(i+.5)/12;x=240+96*math.cos(a);y=172+110*math.sin(a)
        s+=P(f'M{x:.0f} {y:.0f} Q{(x+240)/2+(x-240)*.15:.0f} {(y+155)/2-8:.0f} 240 156',s=D if i%2 else L,w=2)
    return s+tail(240,160,150,24)
R['1']=[base()+loose()+comb(240,190)+arrow('M365 130 V270',(365,274),90),
 base()+loose()+top+P('M144 187 Q180 165 240 160 Q300 165 336 187',s=PL,w=4,x='stroke-dasharray="4 10"')+arrow('M120 110 Q160 120 196 136',(198,137),24)+arrow('M360 110 Q320 120 284 136',(282,137),156),
 base()+half()+el(240,160,30),base()+half()+bow(240,160,1.05)+SP]
lt=(240,240)
def low():return base()+cap(lt)
hole=E(240,206,24,13,'#7A4712',D,3)
def tw():
    return rope([(156,190),(185,222),(236,240)],10,.9)+rope([(324,190),(295,222),(244,240)],10,.9)
R['2']=[low()+tail(240,240,165)+el(240,244,32),
 low()+hole+tail(240,240,165)+el(240,244,32)+arrow('M222 184 Q195 172 172 180',(168,182),160)+arrow('M258 184 Q285 172 308 180',(312,182),20),
 low()+hole+P('M240 244 C262 330 372 330 366 220 C362 130 262 120 242 206',s=D,w=39,x='style="stroke-linecap:butt"')+P('M240 244 C262 330 372 330 366 220 C362 130 262 120 242 206',s=H,w=32)
  +P('M234 246 C252 342 382 342 377 220 C370 118 254 112 236 206',s=L,w=2)+P('M246 246 C270 318 362 318 356 220 C352 142 270 130 248 206',s=D,w=2)
  +P('M214 208 Q240 230 266 208 L262 226 Q240 236 218 226Z',H)+P('M216 208 Q240 229 264 208',s=D,w=3)+el(240,246,32)+arrow('M330 100 Q270 78 236 140',(234,144),112),
 low()+tail(240,240,168)+tw()+E(240,244,15,11,H,D,3)+P('M230 241 Q240 249 250 241',s=L,w=3)+arrow('M210 330 Q180 340 158 362',(155,365),135)+arrow('M270 330 Q300 340 322 362',(325,365),45)+SP]
ht=(240,112)
def high():return base()+cap(ht)
def bub(y0,y1,w):
    s=P(f'M233 {y0} C{240-w*1.35} {y0+8} {240-w*1.35} {y1-8} 233 {y1} H247 C{240+w*1.35} {y1-8} {240+w*1.35} {y0+8} 247 {y0}Z',H,D,3.5)
    for i in range(-3,4):s+=P(f'M{240+i} {y0+4} C{240+i*w*.33:.0f} {y0+12} {240+i*w*.33:.0f} {y1-12} {240+i} {y1-4}',s=D if i%2 else L,w=2)
    return s
C2=['#E0218A','#7ED3D1','#FFC93C','#9B6BDF','#E0218A']
R['3']=[high()+tail(240,112,300,36)+el(240,112,34),
 high()+bub(112,205,27)+tail(240,205,205,30)+el(240,112,34)+el(240,205,28,C2[1])+P('M312 118 V200 M302 118 H322 M302 200 H322',s=PL,w=4),
 high()+bub(112,200,48)+tail(240,200,210,30)+el(240,112,34)+el(240,200,28,C2[1])+arrow('M192 156 H158',(154,156),180)+arrow('M288 156 H322',(326,156),0),
 high()+bub(112,192,47)+bub(192,268,43)+bub(268,338,38)+bub(338,398,32)+tail(240,398,42,13)+''.join(el(240,y,28,c) for y,c in zip((112,192,268,338,398),C2))+SP]
tt=[(168,92),(312,92)]
def two():return base()+cap(tt,True)
def st(q,ln=190):  # side tail
    x=240+q*78;return tail(x,88,ln,28,q*30)
R['4']=[base()+loose(part=True)+P('M240 60 V404',s='#fff',w=8)+P('M240 60 V404',s=SD,w=3,x='stroke-dasharray="8 8"')+arrow('M375 90 V260',(375,264),90)+comb(240,60,0),
 two()+st(-1)+st(1)+el(163,90,28,PK,-35)+el(317,90,28,PK,35),
 two()+st(1)+el(317,90,28,PK,35)+rope([(176,108),(150,140),(112,150),(88,185),(84,240)],12,.6)+bun(158,84,37)+arrow('M66 215 Q48 120 96 58',(99,54),-50),
 base()+bun(158,62,43)+bun(322,62,43)+face()+el(180,92,26,PK,-40)+el(300,92,26,PK,40)+SP]
A,B,C=('#F48FBF','#FFD166','#6FB8E8')
def sw(d,c):return P(d,s=PL,w=33)+P(d,s=c,w=27)+P(d,s='#fff',w=2.5,x='opacity=".7"')
R['5']=[low()+sw('M232 248 C190 290 160 330 140 410',A)+sw('M248 248 C290 290 320 330 340 410',C)+sw('M240 248 V416',B)+el(240,244,36),
 low()+sw('M232 248 C190 280 165 330 145 410',A)+sw('M240 248 C240 300 320 320 335 410',B)+sw('M250 248 C330 290 262 320 240 414',C)+el(240,244,36)+arrow('M385 285 Q352 325 300 345',(296,347),160),
 low()+sw('M240 248 C330 280 322 330 338 410',B)+sw('M250 248 C300 285 170 310 142 410',C)+sw('M230 248 C140 300 215 330 240 414',A)+el(240,244,36)+arrow('M92 285 Q118 330 172 350',(176,352),20),
 low()+braid([(240,246),(240,320),(240,408)],15,(A,B,C),3,82,.8,PL)+tip(240,410,0,A)+el(240,244,36)+el(240,410,26)+SP]
def hb(r=48):return base()+cap(ht)
R['6']=[high()+tail(240,112,300,36)+el(240,112,34)+arrow('M120 215 Q124 150 165 112',(168,109),-42)+arrow('M360 215 Q356 150 315 112',(312,109),-138),
 high()+rope([(240,112),(240,250),(240,400)],16,.5)+el(240,112,34)+arrow('M190 300 C190 335 290 335 292 300',(292,296),-90),
 high()+rope([(215,130),(250,160),(305,158),(345,190),(356,255)],15,.6)+bun(240,104,48)+arrow('M385 225 Q400 105 322 58',(317,55),-150),
 high()+bun(240,96,56)+P('M187 118 Q240 178 293 118',s='#8E0F55',w=15)+P('M187 118 Q240 178 293 118',s=PK,w=10)+bow(240,152,.62)+pin(180,86,-60)+pin(300,86,60)+SP]
bl=[(150,200),(128,280),(135,390)];br=[(330,200),(352,280),(345,390)]
def side(q):
    p=bl if q<0 else br
    return braid(p,12,taper=.75)+tip(p[-1][0],392)+el(p[-1][0],392,24)
def arc(k=0,rev=False):
    p=[(150,190-k*4),(158,120-k*12),(195,72-k*16),(240,58-k*18),(285,72-k*16),(322,120-k*12),(330,185-k*4)]
    return p[::-1] if rev else p
b=lambda k,rev=False:braid(arc(k,rev),11.5,taper=.85)
R['7']=[base()+cap([(150,205),(330,205)],True)+side(-1)+side(1),
 base()+side(1)+face()+b(0)+pin(322,160,20)+arrow('M66 190 Q74 90 150 40',(154,38),-28),
 base()+b(1.35,True)+face()+b(0)+pin(158,160,-20)+arrow('M414 190 Q406 80 330 24',(326,22),-150),
 base()+b(1.35,True)+face()+b(0)+''.join(flower(x,y,c,9) for x,y,c in[(153,150,'#fff'),(180,84,'#FFD9EC'),(240,56,'#fff'),(300,84,'#FFD9EC'),(327,150,'#fff')])+SP]

CAB=dict(R)
RABO_VIRADO_FINAL=low()+tail(240,240,168)+tw()+E(240,244,15,11,H,D,3)+P('M230 241 Q240 249 250 241',s=L,w=3)
# ---------- Penteados: mais seis ----------
R={};H2='#F6D08C'
def drop(x,y):return P(f'M{x} {y} Q{x-8} {y+13} {x} {y+17} Q{x+8} {y+13} {x} {y}Z','#6FB8E8','#2F7CB0',2)
def spray(x,y):return f'<g transform="translate({x} {y})">'+P('M-18 0 Q-22 60 -20 78 H20 Q22 60 18 0Z','#7ED3D1','#2A8583',3)+P('M-9 0 V-14 H9 V0Z','#fff','#2A8583',3)+P('M-28 -14 V-28 H12 L16 -14Z',PK,'#8E0F55',3)+P('M4 -14 Q14 -4 20 2',s='#8E0F55',w=4)+'</g>'
def wavy():
    def side(q):
        return [(240+q*(98+9*math.sin((y-170)/17)+(y-170)*.05),y) for y in range(170,401,6)]
    l=side(-1);r=side(1)
    pt=lambda a:' L'.join(f'{x:.1f} {y:.1f}' for x,y in a)
    s=P(f'M240 60 C340 60 338 130 {r[0][0]:.0f} 170 L{pt(r)} Q290 416 240 408 Q190 416 {l[-1][0]:.0f} 400 L{pt(l[::-1])} C142 130 140 60 240 60Z',H,D,3.5)
    for i in range(-8,9):
        q=1 if i>0 else -1
        a=[(240+i*11.3+(8*math.sin((y-170)/17))*q,y) for y in range(170,397,6)]
        s+=P(f'M{240+i*2.2:.0f} {66+abs(i)*1.3:.0f} C{240+i*9:.0f} {90+abs(i)*4} {a[0][0]:.0f} 140 {pt(a)}',s=D if i%2 else L,w=2.3)
    return s
def four():
    s=base()+cap([(175,205),(305,205)],True)
    for x0,x1 in((165,128),(212,202),(268,278),(315,352)):
        s+=braid([(x0,205),((x0+x1)/2-(4 if x1<240 else -4),290),(x1,385)],9,taper=.8)+tip(x1,386)+el(x1,386,20)
    return s
moon=P('M405 50 A40 40 0 1 0 440 110 A32 32 0 0 1 405 50Z','#FFC93C','#C98F0A',3)
R['ondas']=[base()+loose()+spray(415,110)+''.join(drop(x,y) for x,y in[(362,78),(345,100),(366,120),(338,140),(362,160)]),
 four(),four()+moon+spark(350,48,.7)+spark(90,140,.7)+spark(440,170,.6),base()+wavy()+SP]
hc=(H2,H2)
def hr(pts,t=.7):return braid(pts,11,hc,2,62,t,'#8A5212')
hl=[(236,168),(205,142),(168,158),(168,205),(200,250),(238,288)]
hrr=[(480-x,y) for x,y in hl]
def nh():return half().replace('','')
def half0():
    k=half();t=tail(240,160,150,24);assert k.endswith(t);return k[:-len(t)]
R['coracao']=[base()+half()+el(240,160,30),
 base()+half0()+E(240,132,20,11,'#7A4712',D,3)+tail(240,160,150,24)+el(240,160,30)+arrow('M285 260 C350 230 335 90 262 118',(256,121),158),
 base()+half0()+hr([(238,164),(215,190),(180,215),(150,270)])+hr([(242,164),(265,190),(300,215),(330,270)])+E(240,162,15,11,H,D,3)+arrow('M205 285 Q180 300 165 325',(163,329),118)+arrow('M275 285 Q300 300 315 325',(317,329),62),
 base()+half0()+hr(hl)+hr(hrr)+E(240,164,14,11,H,D,3)+tail(240,290,70,13)+el(240,290,28)+SP]
h1,h3=(H,H2)
R['fita']=[low()+sw('M232 248 C190 290 160 330 140 410',h1)+sw('M248 248 C290 290 320 330 340 410',h3)+sw('M240 248 V416',PK)+el(240,244,36),
 low()+sw('M232 248 C190 280 165 330 145 410',h1)+sw('M240 248 C240 300 320 320 335 410',PK)+sw('M250 248 C330 290 262 320 240 414',h3)+el(240,244,36)+arrow('M385 285 Q352 325 300 345',(296,347),160),
 low()+sw('M240 248 C330 280 322 330 338 410',PK)+sw('M250 248 C300 285 170 310 142 410',h3)+sw('M230 248 C140 300 215 330 240 414',h1)+el(240,244,36)+arrow('M92 285 Q118 330 172 350',(176,352),20),
 low()+braid([(240,246),(240,320),(240,402)],15,(h1,PK,h3),3,82,.8,PL)+tip(240,404)+el(240,244,36)+bow(240,402,.6)+SP]
def fish(y0,y1,w):
    s='';n=int((y1-y0)/9)
    for i in range(n):
        y=y0+i*9;k=w*(1-.35*i/n)*min(1,.6+i*.12);q=-1 if i%2 else 1
        d=f'M{240+q*k:.1f} {y:.1f} Q{240+q*k*.8:.1f} {y+13:.1f} {240-q*4} {y+22:.1f}'
        s+=P(d,s=D,w=15)+P(d,s=H,w=10)+P(d,s=L,w=2)
    return s
def two2(a='',b=''):return low()+tail(228,246,170,24,-45)+tail(252,246,170,24,45)
thin=lambda d:P(d,s=PL,w=15)+P(d,s='#FFD166',w=10)
R['espinha']=[two2()+el(240,244,38),
 two2()+thin('M262 250 C300 275 300 300 262 318 C225 336 205 350 200 395')+el(240,244,38)+arrow('M385 265 Q360 300 312 312',(306,313),168),
 two2()+thin('M218 250 C180 275 180 300 218 318 C255 336 275 350 280 395')+el(240,244,38)+arrow('M95 265 Q120 300 168 312',(174,313),12),
 low()+fish(250,385,21)+tip(240,408)+el(240,244,36)+el(240,408,26)+SP]
def loop(cx,cy,a,b,rot=0):
    s=E(0,0,a,b,H,D,3.5)
    for k in(.72,.44):s+=E(0,0,a*k,b*k,'none',L if k>.5 else D,2.5)
    return f'<g transform="translate({cx} {cy}) rotate({rot})">{s}</g>'
def side2(q):
    x=lambda v:240+q*v
    s=P(f'M240 108 C{x(20)} 60 {x(92)} 38 {x(94)} 84 C{x(96)} 150 {x(28)} 152 240 116Z',H,D,3.5)
    for k in(.35,.6,.82):s+=P(f'M{x(8)} 111 C{x(30)} {112-46*k:.0f} {x(84)} {104-52*k:.0f} {x(86)} {96-8*k:.0f}',s=D if k==.6 else L,w=2.3)
    for k in(.3,.65):s+=P(f'M{x(8)} 114 C{x(32)} {116+28*k:.0f} {x(80)} {112+30*k:.0f} {x(88)} {98+4*k:.0f}',s=D if k==.3 else L,w=2.3)
    return s
R['laco']=[high()+tail(240,112,300,36)+el(240,112,34),
 high()+loop(240,68,40,46)+tail(240,112,130,20)+el(240,112,34)+arrow('M320 175 Q352 110 300 62',(296,59),-140),
 high()+tail(240,112,130,20)+side2(-1)+side2(1)+el(240,112,34)+arrow('M172 52 Q145 40 118 58',(114,61),145)+arrow('M308 52 Q335 40 362 58',(366,61),35),
 high()+side2(-1)+side2(1)+P('M226 88 Q240 80 254 88 L256 136 Q240 144 224 136Z',H,D,3.5)+P('M234 88 V136',s=L,w=2.5)+P('M245 87 V137',s=D,w=2.5)+pin(240,152,0)+SP]
def fcap():
    s=E(240,165,90,103,H,D,3.5)
    for i in range(17):
        a=math.radians(-80+i*9.7);
        for q in(-1,1):
            x=240+q*88*math.cos(a);y=165+101*math.sin(a);ty=min(262,y+34+max(0,(120-y)*.2))
            s+=P(f'M{x:.0f} {y:.0f} Q{(x+240)/2+q*8:.0f} {y+2:.0f} 240 {ty:.0f}',s=D if i%2 else L,w=2)
    return s
def lk(q):
    x=lambda v:240+q*v
    d=f'M{x(92)} 176 Q{x(60)} 172 {x(10)} 196'
    return P(d,s=PL,w=24)+P(d,s='#9BD8A8',w=18)
def three(y,k=1,ln=120):return sw(f'M{240-6} {y} C{240-20*k} {y+30} {240-55*k} {y+60} {240-62*k} {y+ln}',A)+sw(f'M{240+6} {y} C{240+20*k} {y+30} {240+55*k} {y+60} {240+62*k} {y+ln}',C)+sw(f'M240 {y} V{y+ln+4}',B)
R['embutida']=[base()+loose()+three(88)+P('M176 100 Q240 60 304 100',s=PL,w=4,x='stroke-dasharray="4 10"'),
 base()+half0()+lk(-1)+lk(1)+three(180,.9,110)+braid([(240,84),(240,130),(240,190)],16,(A,B,C),3,82,1,PL)+arrow('M88 150 Q110 160 138 170',(142,171),18)+arrow('M392 150 Q370 160 342 170',(338,171),162),
 base()+fcap()+three(240,1,150)+braid([(240,84),(240,160),(240,250)],16,(A,B,C),3,82,1,PL)+arrow('M96 225 Q130 240 165 232',(170,230),-15)+arrow('M384 225 Q350 240 315 232',(310,230),195),
 base()+fcap()+braid([(240,80),(240,240),(240,402)],16,taper=.7)+tip(240,404)+el(240,404,26)+SP]

CAB.update(R)
# ---------- Cores das modelos ----------
hair=dict(louro=None,castanho=('#8A5230','#55301A','#B97C4E','#C99466','#3E2211'),preto=('#4A3840','#1D141A','#806672','#8D7480','#120B10'),ruivo=('#D2622A','#8E3A12','#F0935A','#F5B183','#6B2A0B'),rosa=('#F08DB8','#A93F70','#FFC3DA','#FFD3E4','#8C2F5A'),mar=('#4DB6AC','#1B746D','#9BE3DB','#B5EDE6','#0F524D'))
skin=dict(clara=None,palida=('#F8D8C4','#DDA588'),morena=('#C98A5E','#9A5E3B'),escura=('#8F5A39','#5F361D'))
acc=dict(rosa=None,verde=('#12908E','#075655','#8BE0DC'),ouro=('#F0B400','#8A6300','#FFE08A'),roxo=('#7B4BC9','#472383','#C3A5F2'),coral=('#F0563A','#8F2612','#FFB3A3'))
look=[('louro','clara','rosa','#9CD3F0'),('ruivo','palida','verde','#A9E0C6'),('preto','morena','ouro','#CDB9F5'),('castanho','escura','rosa','#FFCB4D'),('preto','palida','roxo','#FFA6C9'),('castanho','clara','verde','#FFAB8F'),('castanho','morena','rosa','#FFCB4D'),('preto','escura','ouro','#9CD3F0'),('rosa','clara','roxo','#A9E0C6'),('louro','morena','verde','#FFAB8F'),('mar','palida','coral','#CDB9F5'),('ruivo','clara','roxo','#A9E0C6'),('castanho','clara','coral','#9CD3F0')]
def tint(s,l):
    m={}
    for old,new in((('#E2A24A','#A8681F','#F4CB85','#F6D08C','#8A5212'),hair[l[0]]),(('#EDBD98','#D69A72'),skin[l[1]]),(('#E0218A','#8E0F55','#FF8CC6'),acc[l[2]])):
        if new:m.update(zip(old,new))
    return re.sub('|'.join(m) or 'ZZ',lambda x:m[x[0]],s)
# ---------- Maquilhagem: rosto de frente, em camadas ----------
BOCA='#CF8377'
def pares(f):return f(-1)+f(1)
def rosto(blush=None,sombra=(),risco=0,pestanas=0,boca=None,luz=0,sob='',extra='',cabelo_extra=''):
    s=P('M240 40 C96 40 78 180 86 300 C90 380 66 430 56 480 L424 480 C414 430 390 380 394 300 C402 180 384 40 240 40Z',H,D,4)
    for i in range(9):
        for q in(-1,1):s+=P(f'M{240+q*(122+i*4)} {200+i*8} C{240+q*(128+i*5)} 320 {240+q*(118+i*6)} 400 {240+q*(120+i*7)} 478',s=D if i%2 else L,w=2.5)
    s+=P('M204 340 V408 Q198 432 118 448 Q92 456 86 480 H394 Q388 456 362 448 Q282 432 276 408 V340Z',SK,SD,3.5)
    s+=P('M206 372 Q240 398 274 372 V392 Q240 414 206 392Z',SD,x='opacity=".55"')+P('M104 480 Q240 436 376 480Z',PK)
    s+=P('M240 88 C332 88 364 160 360 240 C356 322 290 380 240 382 C190 380 124 322 120 240 C116 160 148 88 240 88Z',SK,SD,3.5)
    if luz:s+=E(240,140,46,20,'#fff',x_='opacity=".16"')+P('M240 215 V268',s='#fff',w=9,x='opacity=".16"')+E(240,356,20,9,'#fff',x_='opacity=".16"')
    if blush:s+=pares(lambda q:E(240+q*76,284,30,20,blush,x_=f'opacity=".34" transform="rotate({-q*18} {240+q*76} 284)"')+E(240+q*78,282,18,12,blush,x_=f'opacity=".45" transform="rotate({-q*18} {240+q*78} 282)"'))
    s+=sob
    for c,h in sombra:
        s+=pares(lambda q:P(f'M{240+q*22} 234 C{240+q*24} {212-h} {240+q*66} {194-h*1.25:.0f} {240+q*98} {212-h*.8:.0f} Q{240+q*92} 226 {240+q*80} 228Z',c))
    def olho(q):
        x=240+q*54;X=lambda v:x+q*v
        a=P(f'M{X(-29)} 232 Q{X(-6)} 192 {X(28)} 220 Q{X(8)} 256 {X(-29)} 232Z','#fff',PL,2.5)
        a+=E(x,226,14,14,'#3B7A9E')+E(x,226,7,7,'#1c1c2b')+E(x+4,220,4,4,'#fff')
        a+=P(f'M{X(-29)} 232 Q{X(-6)} 192 {X(28)} 220',s='#2A1230',w=4 if not risco else 7)
        if risco:a+=P(f'M{X(18)} 212 Q{X(30)} 214 {X(47)} 202 Q{X(38)} 220 {X(26)} 224Z','#2A1230','#2A1230',2)
        if pestanas:
            for u,v,du,dv in((-14,212,-5,-12),(-2,207,0,-14),(10,208,6,-13),(20,213,11,-10)):a+=P(f'M{X(u)} {v} Q{X(u+du*.3)} {v+dv*.6} {X(u+du)} {v+dv}',s='#2A1230',w=3.6)
        return a+P(f'M{X(-28)} 184 Q{X(4)} 160 {X(36)} 180',s=D,w=7)
    s+=pares(olho)+P('M231 268 Q240 278 250 267',s=SD,w=4)
    b=boca or BOCA
    s+=P('M203 318 Q222 302 232 304 Q240 310 248 304 Q258 302 277 318 Q260 344 240 345 Q220 344 203 318Z',b,'#7A2B33' if boca else SD,2.5)+P('M205 318 Q240 328 275 318',s='#7A2B33' if boca else SD,w=2.5)
    if boca:s+=P('M228 334 Q240 338 250 334',s='#fff',w=4,x='opacity=".65"')
    s+=extra
    for q in(-1,1):
        X=lambda v:240+q*v
        s+=P(f'M240 58 C{X(94)} 54 {X(146)} 130 {X(134)} 270 C{X(116)} 210 {X(98)} 142 240 100Z',H,D,3.5)
        for i in range(4):s+=P(f'M{X(6)} {66+i*8} C{X(70-i*9)} {76+i*11} {X(112-i*4)} {130+i*10} {X(128-i*2)} {228-i*12}',s=D if i%2 else L,w=2.5)
    return s+P('M240 58 V100',s=SD,w=3)+cabelo_extra
def cabo(x,y,r,corpo):return f'<g transform="translate({x} {y}) rotate({r})">{corpo}</g>'
def pincel(x,y,r,c):return cabo(x,y,r,P('M0 0 C-20 -14 -20 -38 -11 -50 H11 C20 -38 20 -14 0 0Z',c,PL,3)+P('M-10 -50 H10 V-74 H-10Z','#D9D3E2',PL,3)+P('M-8 -74 H8 L5 -150 Q0 -158 -5 -150Z','#fff',PL,3))
def fino(x,y,r,c):return cabo(x,y,r,P('M0 0 Q-7 -12 -5 -26 H5 Q7 -12 0 0Z',c,PL,2.5)+P('M-6 -26 H6 V-44 H-6Z','#D9D3E2',PL,2.5)+P('M-6 -44 H6 L4 -140 Q0 -146 -4 -140Z','#fff',PL,2.5))
def batom(x,y,r,c):return cabo(x,y,r,P('M-12 -6 L12 -20 V-52 H-12Z',c,PL,3)+P('M-16 -52 H16 V-72 H-16Z','#FFD25E',PL,3)+P('M-20 -72 H20 V-122 H-20Z','#fff',PL,3))
def esponja(x,y):return P(f'M{x} {y-34} C{x+30} {y-12} {x+32} {y+34} {x} {y+34} C{x-32} {y+34} {x-30} {y-12} {x} {y-34}Z','#FFC2DA',PL,3)
def rimel(x,y,r):return cabo(x,y,r,P('M0 0 V-52',s='#2A1230',w=5)+''.join(P(f'M-7 {-4-i*7} H7',s='#2A1230',w=3) for i in range(7))+P('M-10 -52 H10 V-118 H-10Z','#E0218A',PL,3))
def ponto(x,y,c,r=4):return E(x,y,r,r,c,PL,1.5)
def brilho(n,cs,semente=1):
    g=random.Random(semente);s=''
    for i in range(n):
        q=1 if i%2 else -1;x=240+q*g.uniform(30,98);y=g.uniform(182,206)-abs(x-240)*.05
        s+=spark(round(x),round(y),.32) if i%3 else E(round(x),round(y),2.4,2.4,cs[i%len(cs)])
    return s
def quatro(*passos):
    # cada passo junta opcoes ao anterior; o ultimo elemento e a ferramenta
    o={};r=[]
    for op,f in passos:
        for k,v in op.items():o[k]=o[k]+v if k in('sob','extra','cabelo_extra') and k in o else v
        r.append(rosto(**o)+f)
    return r+[rosto(**o)]
M={}
M['natural']=quatro(({'luz':1},esponja(372,300)+esponja(108,300).replace('#FFC2DA','#FFE3F0')),({'blush':'#F2668B'},pincel(330,292,55,'#F2668B')),({'pestanas':1},rimel(346,206,62)),({'boca':'#E98199'},batom(286,322,118,'#E98199')))
M['batom-vermelho']=quatro(({'luz':1},esponja(372,300)),({'boca':'#E98888','extra':P('M203 318 Q222 302 232 304 Q240 310 248 304 Q258 302 277 318 Q260 344 240 345 Q220 344 203 318Z','none','#C4122F',5)},fino(284,322,118,'#C4122F')),({'boca':'#D3142F'},batom(286,324,118,'#D3142F')),({'risco':1,'pestanas':1},fino(342,204,62,'#2A1230')))
M['festa']=quatro(({'sombra':(('#F2C14E',10),)},pincel(338,204,55,'#F2C14E')),({'sombra':(('#C9871F',18),('#F2C14E',7)),'pestanas':1},pincel(344,192,55,'#C9871F')),({'extra':brilho(18,('#fff','#FFE9A8'))},fino(334,196,55,'#FFE08A')),({'boca':'#C2185B','blush':'#F2668B'},batom(286,324,118,'#C2185B')))
def petala(q):
    x=240+q*92;return flower(x,250,'#fff',9)+flower(x-q*18,274,'#FFB3D1',8)+flower(x+q*3,226,'#FFE08A',7)
def folhas(q):
    x=240+q*92;return ''.join(P(f'M{a} {b} q{q*10} -9 {q*16} 0 q{-q*8} 8 {-q*16} 0Z','#5BAF6A','#2F6E3C',1.5) for a,b in((x-q*4,262),(x-q*30,284),(x-q*2,238)))
M['primavera']=quatro(({'sombra':(('#F7A8C9',12),)},pincel(338,202,55,'#F7A8C9')),({'extra':pares(folhas)},fino(330,266,60,'#5BAF6A')),({'extra':pares(petala)},fino(334,250,60,'#FFB3D1')),({'boca':'#E8638F','pestanas':1},batom(286,324,118,'#E8638F')))
M['arco-iris']=quatro(({'sombra':(('#4E9BE8',8),)},pincel(338,206,55,'#4E9BE8')),({'sombra':(('#FFD23F',17),('#4E9BE8',7))},pincel(344,196,55,'#FFD23F')),({'sombra':(('#F0567A',26),('#FFD23F',16),('#4E9BE8',7))},pincel(350,186,55,'#F0567A')),({'risco':1,'pestanas':1,'boca':'#F0567A'},fino(342,204,62,'#2A1230')))
def bigode(q):return ''.join(P(f'M{240+q*48} {296+i*11} Q{240+q*82} {288+i*13} {240+q*112} {282+i*19}',s='#2A1230',w=4) for i in range(3))+''.join(E(240+q*a,b,2.6,2.6,'#2A1230') for a,b in((24,292),(34,298),(25,303)))
foc=E(218,296,27,20,'#fff',x_='opacity=".9"')+E(262,296,27,20,'#fff',x_='opacity=".9"')
nariz=P('M227 262 Q240 256 253 262 Q250 277 240 281 Q230 277 227 262Z','#F0567A','#2A1230',3)+P('M240 281 V303',s='#2A1230',w=3)
orelhas=P('M118 122 Q240 -8 362 122',s='#2A1230',w=11)+pares(lambda q:P(f'M{240+q*52} 66 L{240+q*108} 14 L{240+q*112} 96Z','#2A1230','#2A1230',6)+P(f'M{240+q*70} 66 L{240+q*99} 38 L{240+q*101} 80Z','#FFA6C9'))
M['gatinho']=quatro(({'sob':foc},esponja(376,330)),({'extra':nariz},fino(256,268,75,'#F0567A')),({'extra':pares(bigode)},fino(352,300,70,'#2A1230')),({'risco':1,'pestanas':1,'cabelo_extra':orelhas},fino(346,202,62,'#2A1230')))
def escamas(q,cs):
    s=''
    for l in range(4):
        for c in range(4-l%2):
            x=240+q*(112-c*17-(l%2)*8-l*2);y=254+l*13
            s+=P(f'M{x-9:.0f} {y} A9 10 0 0 0 {x+9:.0f} {y}',cs[(l+c)%len(cs)],'#0F6A72',2)
    return s
perolas=pares(lambda q:''.join(ponto(240+q*a,b,'#fff',c) for a,b,c in((36,256,3.5),(50,261,4.5),(66,259,3.5),(108,200,4),(102,186,3))))
M['sereia']=quatro(({'sombra':(('#7B6BD6',22),('#3FC1B8',11))},pincel(346,194,55,'#3FC1B8')),({'extra':pares(lambda q:escamas(q,('#8FE3DA','#3FC1B8','#A99BEF')))},fino(330,270,65,'#3FC1B8')),({'extra':perolas},fino(310,262,60,'#fff')),({'boca':'#8E6BD0','pestanas':1},batom(286,324,118,'#8E6BD0')))
def asa(q,cheio):
    X=lambda v:240+q*v
    c1,c2=('#F28C28','#FFD25E') if cheio else ('none','none')
    s=P(f'M{X(16)} 226 C{X(24)} 158 {X(92)} 124 {X(110)} 160 C{X(124)} 196 {X(114)} 236 {X(92)} 246 C{X(64)} 256 {X(30)} 252 {X(16)} 226Z',c1,'#2A1230',5)
    s+=P(f'M{X(18)} 246 C{X(46)} 256 {X(78)} 256 {X(98)} 250 C{X(110)} 276 {X(88)} 312 {X(62)} 302 C{X(38)} 292 {X(24)} 268 {X(18)} 246Z',c2,'#2A1230',5)
    return s
def pintas(q):
    X=lambda v:240+q*v
    return ''.join(E(X(a),b,r,r,'#fff') for a,b,r in((84,164,5),(96,176,4),(100,192,3.5),(68,166,4),(76,290,4),(88,276,3.5)))+P(f'M{X(62)} 296 L{X(50)} 262 M{X(84)} 296 L{X(74)} 262',s='#2A1230',w=3)
corpo=P('M240 188 C247 204 247 246 240 264 C233 246 233 204 240 188Z','#2A1230')+pares(lambda q:P(f'M240 192 Q{240+q*8} 160 {240+q*20} 152',s='#2A1230',w=4)+E(240+q*20,152,4,4,'#2A1230'))
M['borboleta']=quatro(({'sob':pares(lambda q:asa(q,0))},fino(350,170,55,'#2A1230')),({'sob':pares(lambda q:asa(q,1))},fino(330,280,62,'#FFD25E')),({'sob':pares(pintas)},fino(342,184,55,'#fff')),({'sob':corpo,'boca':'#D9542B','pestanas':1},fino(252,250,75,'#2A1230')))
# ---------- Mais sete maquilhagens ----------
sardas=''.join(E(240+q*a,b,r,r,'#A8552E',x_='opacity=".8"') for q in(-1,1) for a,b,r in((12,252,3),(26,262,3.2),(40,270,3),(54,262,3),(66,274,3.4),(80,266,2.8),(50,284,3.2),(74,290,3),(92,278,2.8),(32,278,2.8)))
def sol(x,y,r=12):
    return ''.join(P(f'M{x+math.cos(a)*(r+5):.1f} {y+math.sin(a)*(r+5):.1f} L{x+math.cos(a)*(r+13):.1f} {y+math.sin(a)*(r+13):.1f}',s='#E08A00',w=5) for a in(i*math.pi/4 for i in range(8)))+E(x,y,r,r,'#FFC21A','#E08A00',3)
M['sardas-e-sol']=quatro(({'luz':1},esponja(372,300)),({'blush':'#F2704E'},pincel(330,292,55,'#F2704E')),({'extra':sardas},fino(322,280,62,'#A8552E')),({'extra':sol(334,252),'boca':'#E8806B','pestanas':1},fino(346,240,55,'#FFC21A')))
J=lambda q:240+q*74
M['joaninha']=quatro(({'extra':pares(lambda q:E(J(q),286,29,27,'#E0261F','#7A0F0F',2.5))},pincel(336,300,55,'#E0261F')),({'extra':pares(lambda q:P(f'M{J(q)-20} 268 Q{J(q)} 236 {J(q)+20} 268 Q{J(q)} 276 {J(q)-20} 268Z','#2A1230')+P(f'M{J(q)} 270 V312',s='#2A1230',w=4)+P(f'M{J(q)-8} 254 q-4 -10 -12 -12 M{J(q)+8} 254 q4 -10 12 -12',s='#2A1230',w=3))},fino(320,312,62,'#2A1230')),({'extra':pares(lambda q:''.join(E(J(q)+a,b,4.6,4.6,'#2A1230') for a,b in((-14,282),(14,282),(-12,299),(12,299))))},fino(330,298,62,'#2A1230')),({'extra':E(240,264,13,11,'#2A1230')+E(236,260,3.5,3,'#fff'),'boca':'#D3142F','pestanas':1},fino(252,262,75,'#2A1230')))
def cor(x,y,k,f,s='#A3123F',w=3):return P(f'M{x} {y+20*k} C{x-34*k} {y-2*k} {x-20*k} {y-26*k} {x} {y-10*k} C{x+20*k} {y-26*k} {x+34*k} {y-2*k} {x} {y+20*k}Z',f,s,w)
M['coracoes']=quatro(({'blush':'#F58FB0'},pincel(330,292,55,'#F58FB0')),({'extra':pares(lambda q:cor(J(q),284,1.15,'none',w=4))},fino(326,290,62,'#A3123F')),({'extra':pares(lambda q:cor(J(q),284,1.15,'#EE2F63')+P(f'M{J(q)-13} 276 q3 -7 9 -5',s='#fff',w=3.5))},pincel(328,292,58,'#EE2F63')),({'extra':pares(lambda q:cor(240+q*103,246,.42,'#FF8FB3',w=2)+cor(240+q*98,322,.4,'#FF8FB3',w=2)),'boca':'#EE2F63','pestanas':1},batom(286,324,118,'#EE2F63')))
dentes=P('M228 331 H239.500 V353 Q234 357 228 353Z','#fff','#2A1230',2.5)+P('M240.500 331 H252 V353 Q246 357 240.500 353Z','#fff','#2A1230',2.5)
def lebre(q):
    X=lambda v:240+q*v
    return P(f'M{X(34)} 62 C{X(44)} -4 {X(122)} -8 {X(150)} 52 C{X(172)} 100 {X(172)} 158 {X(150)} 172 C{X(126)} 168 {X(124)} 104 {X(104)} 70 C{X(94)} 54 {X(84)} 62 {X(80)} 84Z','#fff','#2A1230',5)+P(f'M{X(62)} 48 C{X(78)} 14 {X(120)} 22 {X(136)} 62 C{X(150)} 96 {X(154)} 132 {X(148)} 150 C{X(136)} 130 {X(134)} 92 {X(116)} 62 C{X(102)} 42 {X(80)} 38 {X(62)} 48Z','#FFB3CC')
def fios(q):return ''.join(P(f'M{240+q*50} {298+i*10} Q{240+q*80} {294+i*11} {240+q*106} {290+i*16}',s='#2A1230',w=3) for i in range(2))+''.join(E(240+q*a,b,2.6,2.6,'#2A1230') for a,b in((24,294),(35,300)))
M['coelhinha']=quatro(({'sob':foc},esponja(376,330)),({'extra':P('M226 260 Q240 253 254 260 Q252 274 240 279 Q228 274 226 260Z','#FF8FB3','#2A1230',3)+P('M240 279 V302',s='#2A1230',w=3)},fino(256,268,75,'#FF8FB3')),({'extra':dentes+pares(fios)},fino(254,346,75,'#fff')),({'blush':'#F58FB0','pestanas':1,'cabelo_extra':P('M112 128 Q240 -4 368 128',s='#2A1230',w=11)+pares(lebre)},pincel(332,296,58,'#F58FB0')))
def floco(x,y,r):
    d=''
    for i in range(6):
        a=i*math.pi/3+math.pi/6;c,s=math.cos(a),math.sin(a);d+=f'M{x} {y} L{x+c*r:.1f} {y+s*r:.1f} '
        for t in(-.6,.6):d+=f'M{x+c*r*.58:.1f} {y+s*r*.58:.1f} L{x+c*r*.58+math.cos(a+t)*r*.36:.1f} {y+s*r*.58+math.sin(a+t)*r*.36:.1f} '
    return P(d,s='#2F7CB0',w=6)+P(d,s='#fff',w=3)
M['rainha-do-gelo']=quatro(({'sombra':(('#BFE3FA',11),)},pincel(338,204,55,'#BFE3FA')),({'sombra':(('#3E8FD9',23),('#BFE3FA',11))},pincel(348,190,55,'#3E8FD9')),({'extra':pares(lambda q:floco(240+q*82,276,20)+floco(240+q*50,300,10))},fino(326,288,62,'#fff')),({'extra':floco(240,146,17)+pares(lambda q:''.join(ponto(240+q*a,b,'#fff',c) for a,b,c in((24,150,4),(42,156,3.2),(58,164,2.6)))),'boca':'#6F9FE0','pestanas':1},batom(286,324,118,'#6F9FE0')))
def nuvem(q):
    X=lambda v:240+q*v
    return P(f'M{X(98)} 190 C{X(116)} 226 {X(114)} 276 {X(84)} 306 C{X(58)} 318 {X(38)} 296 {X(50)} 274 C{X(64)} 258 {X(84)} 250 {X(98)} 190Z','#2B2A7A')+P(f'M{X(100)} 226 C{X(108)} 262 {X(96)} 288 {X(76)} 298 C{X(60)} 300 {X(54)} 288 {X(66)} 276 C{X(82)} 264 {X(94)} 252 {X(100)} 226Z','#7A3FC0')
def estrela(x,y,r,c='#fff'):
    return P('M'+' L'.join(f'{x+(r if i%2==0 else r*.45)*math.sin(i*math.pi/5):.1f} {y-(r if i%2==0 else r*.45)*math.cos(i*math.pi/5):.1f}' for i in range(10))+'Z',c)
astros=pares(lambda q:estrela(240+q*92,262,8)+estrela(240+q*66,290,6)+estrela(240+q*84,190,6)+''.join(E(240+q*a,b,2.2,2.2,'#fff') for a,b in((104,236),(80,276),(54,282),(84,302),(60,182),(100,280),(40,190))))
M['galaxia']=quatro(({'sombra':(('#A04FD0',13),)},pincel(340,202,55,'#A04FD0')),({'sombra':(('#2B2A7A',26),('#A04FD0',13)),'sob':pares(nuvem)},pincel(336,290,58,'#2B2A7A')),({'extra':astros},fino(334,272,60,'#fff')),({'extra':P('M246 122 A19 19 0 1 0 258 152 A15 15 0 0 1 246 122Z','#FFD23F','#B07A00',2.5),'boca':'#7A3FC0','pestanas':1},batom(286,324,118,'#7A3FC0')))
cara_l=P('M240 90 C330 90 362 160 358 240 C354 321 289 378 240 380 C191 378 126 321 122 240 C118 160 150 90 240 90Z','#F7943A')
brancos=pares(lambda q:E(240+q*56,212,43,36,'#fff')+E(240+q*24,298,32,24,'#fff')+P(f'M{240+q*113} 264 C{240+q*92} 290 {240+q*86} 326 {240+q*66} 346 C{240+q*86} 332 {240+q*104} 302 {240+q*113} 264Z','#fff'))+E(240,356,34,20,'#fff')
def risca(x1,y1,x2,y2,w,c=0):
    # afila da base (x1,y1) para a ponta (x2,y2)
    dx,dy=x2-x1,y2-y1;l=math.hypot(dx,dy);nx,ny=-dy/l*w/2,dx/l*w/2;mx,my=(x1+x2)/2+nx*c,(y1+y2)/2+ny*c
    return P(f'M{x1+nx:.1f} {y1+ny:.1f} Q{mx+nx:.1f} {my+ny:.1f} {x2} {y2} Q{mx-nx:.1f} {my-ny:.1f} {x1-nx:.1f} {y1-ny:.1f}Z','#2A1230')
riscas=risca(240,104,240,176,13)+pares(lambda q:risca(240+q*34,124,240+q*8,150,10,q)+risca(240+q*60,146,240+q*14,170,10,q)+risca(240+q*122,252,240+q*72,264,13,q)+risca(240+q*120,280,240+q*66,286,13,q)+risca(240+q*108,310,240+q*62,308,12,q)+risca(240+q*88,342,240+q*54,330,10,q))
M['tigre']=quatro(({'sob':cara_l},esponja(376,320).replace('#FFC2DA','#F7943A')),({'sob':brancos},esponja(376,330).replace('#FFC2DA','#fff')),({'extra':riscas},fino(330,268,62,'#2A1230')),({'extra':P('M224 258 Q240 250 256 258 Q253 274 240 280 Q227 274 224 258Z','#F28AA0','#2A1230',3.5)+P('M240 280 V303',s='#2A1230',w=3.5)+pares(lambda q:''.join(E(240+q*a,b,2.8,2.8,'#2A1230') for a,b in((22,292),(33,298),(23,303)))),'risco':1,'pestanas':1,'boca':'#8C3A3A'},fino(256,268,75,'#2A1230')))
TM={'natural':('castanho','morena','rosa','#A9E0C6'),'batom-vermelho':('preto','palida','coral','#9CD3F0'),'festa':('preto','escura','ouro','#CDB9F5'),'primavera':('ruivo','palida','verde','#FFE08A'),'arco-iris':('rosa','clara','roxo','#A9E0C6'),'gatinho':('louro','clara','roxo','#FFAB8F'),'sereia':('mar','clara','coral','#FFA6C9'),'borboleta':('preto','morena','coral','#9CD3F0'),
'sardas-e-sol':('ruivo', 'clara', 'verde', '#9CD3F0'),
'joaninha':('castanho', 'clara', 'verde', '#FFE08A'),
'coracoes':('louro', 'palida', 'rosa', '#CDB9F5'),
'coelhinha':('preto', 'morena', 'rosa', '#A9E0C6'),
'rainha-do-gelo':('louro', 'escura', 'roxo', '#9CD3F0'),
'galaxia':('mar', 'morena', 'ouro', '#FFA6C9'),
'tigre':('castanho', 'morena', 'coral', '#A9E0C6')}

# ---------- Exportar ----------
IDS=['meio-preso','rabo-virado','rabo-de-bolhas','dois-carrapitos','tranca-classica','carrapito-bailarina','coroa-de-trancas','ondas','coracao','tranca-com-fita','espinha-de-peixe','laco-de-cabelo','tranca-embutida']
RAIZ=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..')
def guarda(p,nome,lado,dy=0,fundo=''):
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 480 480">{fundo}<g transform="translate(0 {dy})">{p}</g></svg>'
    im=Image.open(io.BytesIO(cairosvg.svg2png(bytestring=svg.encode(),output_width=lado)))
    f=os.path.join(RAIZ,nome);os.makedirs(os.path.dirname(f),exist_ok=True)
    im.save(f,**({} if f.endswith('png') else dict(quality=80,method=6)))
if __name__=='__main__':
    so=sys.argv[1:]
    for id_,chave,tom in zip(IDS,CAB,look):
        if so and id_ not in so:continue
        ps=[tint(p,tom) for p in CAB[chave]]
        for i,p in enumerate(ps[:3],1):guarda(p,f'img/cabelo/{id_}-{i}.webp',400,25)
        if id_=='rabo-virado':guarda(ps[3],f'img/cabelo/{id_}-4.webp',400,25);ps[3]=tint(RABO_VIRADO_FINAL,tom)
        guarda(ps[3].replace(SP,''),f'img/cabelo/{id_}-final.webp',640,25)
    for id_,ps in M.items():
        if so and id_ not in so:continue
        for i,p in enumerate(ps[:4],1):guarda(tint(p,TM[id_]),f'img/maquilhagem/{id_}-{i}.webp',400)
        guarda(tint(ps[4],TM[id_]),f'img/maquilhagem/{id_}-final.webp',640)
    for n in(() if so else (192,512)):guarda(f'<g transform="translate(24 62) scale(.9)">{tint(M["natural"][4],TM["natural"])}</g>',f'img/icone-{n}.png',n,0,'<rect width="480" height="480" fill="#FF8FBC"/>')
