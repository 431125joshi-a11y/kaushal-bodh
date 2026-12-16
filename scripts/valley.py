"""Draw the layered pixel landscape used on the introduction page with Pillow."""
from PIL import Image, ImageDraw
from math import sin,cos,pi,exp
import random
random.seed(52)
choice,rand,unif=random.choice,random.randint,random.uniform
W,H=600,248
im=Image.new('RGB',(W,H),'#fff9dd')
d=ImageDraw.Draw(im)
def rgb(s):return bytes.fromhex(s)
def blend(a,b,t):
    return tuple(round(a[i]+(b[i]-a[i])*min(1,max(0,t))) for i in range(3))
def box(x,y,w,h,col):
    if w>0 and h>0:d.rectangle((x,y,x+w-1,y+h-1),fill='#'+col)
def oval(x,y,w,h,col):d.ellipse((x-w,y-h,x+w,y+h),fill='#'+col)
def poly(points,col):d.polygon(points,fill='#'+col)
def line(points,col,width=1):d.line(points,fill='#'+col,width=width,joint='curve')
def curve(*p):
    pts=[]
    for i in range(121):
        t=i/120
        pts.append(tuple(round(a*(1-t)**3+3*b*(1-t)**2*t+3*c*(1-t)*t*t+e*t**3) for a,b,c,e in zip(*p)))
    return pts
def sky(x,y):
    a=blend(rgb('aadfdc'),rgb('fff9d8'),y/129)
    a=blend(a,rgb('fff8cc'),1.15-((x-417)**2+(y-66)**2)**.5/108)
    return blend(a,rgb('f5f8e9'),.97-(x-194)/215)
for x in range(W):
    for y in range(H): im.putpixel((x,y),sky(x,y))
for r,col in [(51,'fff6c9'),(44,'fff4b8'),(37,'ffe493'),(34,'ffde83')]:
    oval(421,68,r,r,col)
def cloud(x,y,size):
    c='fffef1'
    for a,b,r in [(0,0,9),(12,-4,12),(22,-9,13),(32,-2,10),(44,0,6)]:
        oval(x+int(a*size),y+int(b*size),int((r+4)*size),int(r*size),c)
    box(x-int(20*size),y,int(size*84),int(5*size),c)
    box(x-int(35*size),y+int(2*size),int(size*100),int(2*size),c)
    box(x+int(56*size),y+int(8*size),int(23*size),1,c)
cloud(313,55,.72);cloud(446,85,1.05);cloud(275,102,.86);cloud(167,17,.45);cloud(85,174,.7)
def ridge(nodes,color,shade,noise,light):
    points=[]
    for (a,b),(c,e) in zip(nodes,nodes[1:]):
        for x in range(a,c):
            y=round(b+(e-b)*(x-a)/(c-a)+noise*(.6*sin(.27*x)+.4*sin(.68*x)+unif(-.5,.5)))
            points.append(y)
            box(x,y,1,H-y,color)
    for x,y in enumerate(points):
        if rand(0,5)==0:
            n=rand(3,14)
            line([(x,y+2),(x-n,y+n*2)],light,rand(1,3))
        if x>3 and y>=points[x-3] and rand(0,2)>0:
            n=rand(5,21)
            line([(x,y+2),(x+int(n/3),y+n)],shade,rand(1,3))
    return points
ridge([(0,175),(179,189),(279,130),(303,116),(319,118),(333,95),(345,94),(362,111),(376,120),(409,93),(421,96),(440,113),(478,83),(485,84),(544,126),(600,77)],'bfded0','b6dbcb',1.8,'d1e7d3')
ridge([(0,144),(98,180),(183,190),(257,160),(281,141),(312,146),(350,114),(367,120),(387,134),(405,121),(445,141),(493,87),(502,87),(520,119),(572,109),(600,124)],'96cdc1','8bc5bc',2.4,'a7d5c5')
def pine(x,y,h,c):
    box(x,y-h,1,h,c)
    for i in range(3):
        t=y-h+i*h//5
        w=round(h*(.11+.038*i))
        poly([(x,t),(x-w,t+h//2),(x+w,t+h//2)],c)
def forest(ybase,c1,c2,amp,seed):
    for x in range(W):
        y=round(ybase+sin(x*.026+seed)*amp+sin(x*.099)*2)
        box(x,y,1,H-y,c1)
        if rand(1,3)==1:pine(x,y+2,rand(5,18),choice([c1,c1,c2]))
forest(167,'77b8a9','7cbdaf',10,1)
forest(181,'5fa695','63aa98',7,6)
for y in range(181,236):
    color=blend(rgb('8cd3c0'),rgb('d5e7ba'),(y-181)/36)
    d.line([(0,y),(600,y)],color)
for i in range(150):
    box(rand(138,540),rand(181,222),rand(1,19),1,choice(['a1d9c2','d0e6bf','e8ebc7']))
# Sunlit basalt cliffs above the water.
def bluff(x0,ybase,x1):
    for x in range(x0,x1):
        y=round(ybase+4*sin(x/18)+1.7*sin(x/5))
        if x<x0+9:y+=x0+9-x
        if x==x0 or rand(0,6)==0:c=choice(['548e79','427e70','4c8776','699777'])
        box(x,y,1,205-y,c)
        if rand(0,5)==1:box(x,y+rand(1,10),1,rand(3,32),'7fa779')
        box(x,y-4,1,rand(6,10),'345f53')
        box(x,y-6,1,rand(5,8),'80b563')
        box(x,y-6,1,rand(2,4),'b5d76a')
bluff(463,127,600)
for x in range(473,502):
    y=119+round(2*sin((x-469)/7))
    box(x,y,1,189-y,choice(['8adae0','84d0d4','b7e9d9','a5e4df']))
    box(x,y,1,rand(1,5),'e0f6d9')
    if rand(1,3)==1:box(x,y+rand(3,22),1,rand(5,28),'d9f3df')
for i in range(38):
    oval(rand(471,505),rand(182,190),rand(2,8),rand(1,5),choice(['b4eddd','e3f4d9','d4f3dc']))
# A distant, long-necked herbivore among the trees.
def dinosaur():
    c='478d7c'
    shade='377869'
    for x in [395,406,428,437]:
        poly([(x,169),(x+8,171),(x+3,199),(x-3,199)],shade if x in [406,437] else c)
    poly(curve((418,151),(458,150),(453,182),(509,169))+curve((509,169),(481,181),(448,170),(420,178)),c)
    oval(416,163,32,17,c)
    poly(curve((359,104),(377,98),(378,146),(409,149))+[(401,175)]+curve((401,175),(377,169),(374,103),(358,111)),c)
    oval(357,106,8,5,c);box(345,106,13,5,c);box(346,105,9,2,c)
    box(354,104,2,2,'225e56')
    line(curve((360,104),(375,99),(381,153),(409,148)),'6da575',2)
    line(curve((408,148),(424,144),(436,150),(445,156)),'83b16e',2)
    for x,y,r in [(390,149,1),(396,154,2),(404,153,2),(411,157,3),(421,154,2),(429,158,3),(437,159,1),(384,142,1)]:oval(x,y,r,r,'79a971')
dinosaur()
# Staggered clusters of foliage are drawn from the shaded underside up.
def leaves(x,y,r,palette):
    a,b,c,e=palette
    oval(x,y,r,int(r*.64),a)
    for j in range(10):
        w=rand(max(2,r//4),max(3,r//2))
        oval(x+rand(-r,r),y+rand(-r//3,r//3),w,int(.83*w),a)
    for j in range(24):
        u=unif(-1,1)
        off=rand(-r//2,0)
        w=rand(max(2,r//5),max(3,r//2))
        oval(x+int(u*r),y+off+int(abs(u)*3),w,int(.67*w),b if j<18 else c)
    for j in range(r*3):
        u=unif(-1.18,1.18)
        px=x+int(u*r)
        py=y+rand(-r//2-2,r//3)
        box(px,py,rand(1,4),rand(1,3),choice([b,c,c,a]))
    for j in range(r):
        px=x+rand(-r,r)
        py=y-r//2+rand(-3,2)
        box(px,py,rand(1,4),rand(1,2),choice([e,c,c]))
moss=('488c67','63a55f','84bd64','c0d971')
for i in range(21):leaves(rand(500,613),rand(97,113),rand(8,19),moss)
for i in range(13):leaves(rand(263,337),rand(168,184),rand(6,15),moss)
# Veil behind the text leaves the distant scenery faintly visible.
for x in range(391):
    for y in range(H):
        opacity=min(1,max(0,(359-x)/123))*min(1,max(0,(203-y)/60))
        im.putpixel((x,y),blend(im.getpixel((x,y)),sky(x,y),opacity*.98))
# Old rainforest tree, right edge.
bark='325c52'
poly(curve((600,-15),(574,33),(542,88),(546,123))+[(525,139),(561,137),(600,124)],bark)
for x in range(558,611,7):
    line(curve((x+29,-2),(x+3,67),(x-19,89),(x-2,132)),choice(['406e57','43694f','244f48','31534c']),rand(3,6))
for start,t1,t2,end,r in [((571,107),(560,49),(503,83),(488,19),11),((572,86),(513,76),(533,44),(504,38),6),((538,70),(508,76),(485,53),(466,53),4),((568,67),(564,44),(543,34),(526,-5),8),((587,91),(572,71),(605,49),(610,30),12)]:
    line(curve(start,t1,t2,end),bark,r)
    line([(x,y-3) for x,y in curve(start,t1,t2,end)],'548254',max(1,r//4))
def vine(x,y,h,c):
    for j in range(h):
        a=x+round(1.6*sin(j/7))
        box(a,y+j,1,1,c)
        if j%4==2:
            s=choice([-1,1])
            box(a+s*2-1,y+j,3,2,c)
            box(a+s*3,y+j+2,1,1,c)
for x in [455,462,479,484,511,518,523,532,548,575]:
    vine(x,20,rand(36,79),'487f52')
deep=('1c5849','286b4a','418750','73ab51')
light=('336d46','4a9045','75ad4a','aecd5b')
for x,y,r in [(600,38,69),(549,10,60),(501,21,38),(462,13,23),(444,-2,22),(534,-31,66),(608,-10,52)]:
    leaves(x,y,r,deep)
for x,y,r in [(468,0,18),(491,23,21),(514,8,22),(540,24,28),(574,8,34),(565,45,16),(594,29,26)]:
    leaves(x,y,r,light)
for x,y,r in [(452,10,16),(480,11,14),(505,-5,18),(527,21,19),(578,-3,30)]:
    leaves(x,y,r,moss)
for x,y in [(482,34),(499,38),(574,69),(545,34),(466,28),(543,39),(561,47)]:
    vine(x,y,rand(10,35),'7ca544')
# Three small flying reptiles.
for x,y,r in [(371,48,9),(355,60,6),(392,40,5)]:
    line([(x-r,y-2),(x-r//2,y-1),(x,y+2),(x+2,y-1),(x+r,y-4)],'427d70',2 if r>6 else 1)
    box(x-2,y,5,2,'427d70')
# Grassy banks.
for x in range(W):
    high=round(201+sin(x*.028+1)*6+sin(.089*x)*2-29*exp(-((x-610)/94)**2))
    box(x,high,1,H-high,'79b66c')
    box(x,high,1,5,'a9cd67')
    if rand(0,3)==0:box(x,high-2,1,4,'9ac26b')
for x in range(-6,625,10):
    y=213+round(6*sin(.042*x))-max(0,(x-444)//4)-max(0,(60-x)//3)
    r=rand(9,17)
    leaves(x,y,r,choice([moss,light]))
for x,y,r in [(553,183,29),(594,153,38),(613,122,23),(495,205,25),(23,210,23),(-1,182,26)]:leaves(x,y,r,deep)
def fern(x,y,w,p):
    for s in [-1,1]:
        for j in range(5):
            end=(x+s*int(w*(.32+j*.18)),y-int(w*(1-j*.2)))
            pts=curve((x,y),(x,y-w//2),(end[0],end[1]-w//3),end)
            line(pts,p[0])
            for t in range(15,114,7):
                a,b=pts[t];c,e=pts[t+7]
                ang=__import__('math').atan2(e-b,c-a)
                for k in [-1,1]:
                    length=(.08+.13*sin(t/120*pi))*w
                    u,v=int(a+length*cos(ang+k*.86)),int(b+length*sin(ang+k*.86))
                    poly([(a,b),(c,e),(u,v)],p[1] if k*s<0 else p[2])
for x,y,r in [(490,217,27),(556,218,55),(599,200,66),(12,214,46),(547,128,26),(304,215,23),(569,170,29),(78,219,16)]:fern(x,y,r,deep)
for x,y,r in [(41,218,29),(583,208,44),(518,212,25),(328,215,16)]:fern(x,y,r,light)
for x in range(W):
    h=round(214+sin(x*.025)*3+sin(x*.107)*2)
    box(x,h,1,248-h,'a9cd69')
    if rand(1,2)==1:box(x,h+rand(1,9),rand(1,5),1,'c7df79')
    if rand(1,4)==1:box(x,h-rand(1,5),1,6,'95c359')
for i in range(36):
    x=rand(1,599);y=rand(208,218)
    box(x,y+1,1,5,'619744')
    box(x-1,y-1,3,3,choice(['fff5c5','ffca5d','fff8da']));box(x,y,1,1,'e69c41')
im.save('public/intro/valley.png')
