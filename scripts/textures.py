"""Generate the original surface maps. Run from the project root with numpy, scipy and Pillow."""
import numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates
np.random.seed(99)
N=1024
v,u=np.mgrid[0:1:complex(N),0:1:complex(N)]
def noise(freq, x=u, y=v, ratio=1):
    return map_coordinates(np.random.randn(int(freq*ratio)+2,int(freq)+2),
        [y*freq*ratio, x*freq],mode='grid-wrap',order=1 if freq>150 else 3)
def mix(a,b,f):
    return np.array(a)+(np.array(b)-np.array(a))*np.clip(f,0,1)[...,None]
def save(name,arr):
    Image.fromarray(np.uint8(np.clip(arr,0,255))).save('public/textures/'+name+'.webp',quality=90)
def leaf(name,amount,lily=False):
    x=abs(u-.5)*1.1
    y=v*1.3-.25
    # The lateral veins branch from the midrib, then sweep toward the tip.
    axis=(y-.54*x-.52*x*x+.03*x*noise(4)) / (1+1.25*x)
    freq=15 if lily else 9
    axis+=.003*noise(10)*x+.004*np.sin(30*y+5*x)
    d=abs((axis*freq+.5)%1-.5)
    subt=abs((axis*freq*6+.04*noise(30)+.5)%1-.5)
    vein=np.exp(-d*d*650)
    fine=np.exp(-subt*subt*180)
    ridge=np.cos(axis*freq*np.pi*2)
    rib=np.exp(-(x/(.005-.003*y))**2)
    grain=noise(450)
    streaks=noise(70,u,axis,3)
    color=noise(4)*.53+.35*noise(10)+.24*noise(22,u,axis,2)+.14*noise(44,u,axis,2)+.09*noise(90)+.10*streaks+.05*grain
    tint=.42+(.20*color+.07*noise(6)+.06*noise(25)+.024*streaks+.018*grain)-.1*y
    green=mix([14,58,21],[106,158,49] if not lily else [64,138,52],tint)
    gold=mix([135,177,40],[250,241,147],.36+color*.38+streaks*.11)
    marble=noise(3)*.64+noise(9,u,axis,1.3)*.45+noise(17,u,axis,2.7)*.3+noise(40,u,axis,3)*.24+streaks*.13+noise(200)*.09
    col=mix(green,gold, (marble+amount)*3)
    veins=vein*.31+fine*.063+.035*ridge+.12*np.exp(-d*d*53)
    col=mix(col,[193,214,101],veins*(1-1.2*x))
    col=mix(col,[202,221,119],rib*.86)
    save(name,col)
    if name in ('leaf0','lily'):
        bump=120+rib*72+vein*24-ridge*21+fine*8+grain*3+noise(68)*5+noise(15)*10
        save(name+'-relief',bump)
for i,amount in enumerate([-.72,-1.18,-.39,-1.47,-10]):
    leaf('leaf'+str(i),amount)
leaf('lily',-10,True)
h=noise(280)
grain=noise(640)
clay=noise(6)*3+noise(18)*2+noise(52)*2+h*4+grain*7+noise(4,u,v,60)*2
clay+=np.where(grain>2,30,np.where(h<-1.9,-28,0))
save('clay',np.array([199,109,71])+clay[...,None]*[1,1,.88])
save('clay-relief',130+clay*2)
soil=noise(90)*.4+noise(150)*.24+noise(310)*.24+grain*.18
save('soil',mix([28,14,8],[144,102,61],soil*.6+.4))

# A diffuse shadow of foliage falling across the background.
from PIL import ImageDraw, ImageFilter
shadow=Image.new("L",(1024,1024))
draw=ImageDraw.Draw(shadow)
def frond(x,y,dx,dy,w):
    t=np.linspace(0,1,64)
    curve=np.sin(np.pi*t)
    radius=curve**.84*w/np.hypot(dx,dy)
    xx=x+dx*t-curve*w*.4
    yy=y+dy*t-curve*w*.65
    draw.polygon(list(zip(np.r_[xx+radius*dy,(xx-radius*dy)[::-1]],np.r_[yy-radius*dx,(yy+radius*dx)[::-1]])),210)
for args in [(-120,270,275,-305,69),(-30,440,136,-287,46),(-65,50,439,-86,62),(-25,86,326,110,57),(-50,75,510,-9,52),(1040,820,-108,-222,49),(1080,763,-39,-329,80),(1110,959,-266,-201,65),(1140,1050,-466,-116,60)]:
    frond(*args)
shadow.filter(ImageFilter.GaussianBlur(26)).save('public/textures/shade.webp')

# Spinach has a pale midrib and a network of secondary veins.
np.random.seed(184)
x=abs(u-.5)*1.1
y=v*1.3-.25
axis=(y-.53*x-.8*x*x+.02*x*noise(4))/(1+.82*x)
d=abs((axis*7+.5)%1-.5)
rib=np.exp(-(x/(.013-.011*y))**2)
veins=np.exp(-d*d*260)*np.clip(1-2.15*x,0,1)
cells=noise(23,u,axis,1.35)
net=np.exp(-((cells+.22*noise(49))**2)*23)
speck=noise(310)
texture=.38+.07*noise(6)+.04*cells+.05*noise(45)+.03*speck+.13*np.sin(d*3)
color=mix([15,61,24],[80,166,62],texture)
color=mix(color,[178,206,110],veins*.64+net*.07+rib*.86)
save('spinach-blade',color)
save('spinach-blade-relief',134+rib*58+veins*24-net*14+cells*12+speck*4+noise(60)*5)
