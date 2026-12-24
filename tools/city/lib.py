"""Shared bits: projection, constants, binary writer, scanline raster. See src/city/FORMAT.md."""
import os,math,gzip,json,struct,numpy as np
C=os.path.expanduser(os.environ.get('CITY_CACHE','~/.cache/almaty-city'))
ROOT=os.path.abspath(os.path.join(os.path.dirname(__file__),'../..'));OUT=os.environ.get('CITY_OUT',ROOT+'/public/city')
LA,LO=43.2588,76.9532;KX=111320*math.cos(LA*math.pi/180);KZ=110574
U=.05;T=512;TU=10240;CELL=32
X0,X1,Z0,Z1=-35*512,35*512,-33*512,50*512  # height grid
CENTRE=tuple(map(float,os.environ.get('CITY_CENTRE','-605,740,-620,575').split(',')));RAW=os.environ.get('CITY_RAW',C+'/raw')  # x0,x1,z0,z1: what stays hand-made
BASE=804.0751569407972;SLOPE=(0.003574845145407524,0.03175190167763893)
CLASSES=['trunk','primary','secondary','tertiary','residential','service','pedestrian','footway','cycleway','path','steps','track','trail']
ONEWAY,LINK,UNPAVED,BRIDGE,TUNNEL,LIT,PRIVATE,FOOT=1,2,4,8,16,32,64,128
KINDS=['plain','retail','tower','flat','office','private','garage','industrial','school','religious']
def tidy(n):
    """one spelling for a street: «Абая ул.» and «улица Абая» are the same"""
    import re
    n=re.sub(r'\s+',' ',n or '').strip();n=re.sub(r'^(.+?),? ул\.?$',r'улица \1',n);n=re.sub(r'^ул\.? ','улица ',n);n=re.sub(r'^([УПБМШ])(лица|роспект|ереулок|ульвар|икрорайон|оссе) ',lambda m:m[1].lower()+m[2]+' ',n)
    return '' if re.search(r'[A-Za-z«"]{3}|Kazakh|нефтебаз|промзон',n) else n
class Buf:
    """varint writer with a pen in units"""
    def __init__(s):s.b=bytearray();s.x=s.z=s.y=0
    def u8(s,v):s.b.append(max(0,min(255,int(v))));return s
    def v(s,v):
        v=int(v);b=s.b
        assert v>=0,v
        while v>127:b.append(v&127|128);v>>=7
        b.append(v);return s
    def s(s_,v):v=int(v);return s_.v(-2*v-1 if v<0 else 2*v)
    def str(s,t):
        e=t.encode()[:60]
        while True:
            try:e.decode();break
            except UnicodeDecodeError:e=e[:-1]
        s.b.append(len(e));s.b+=e;return s
    def pt(s,x,z):x=int(x);z=int(z);s.s(x-s.x);s.s(z-s.z);s.x=x;s.z=z;return s
    def run(s,P):
        s.v(len(P))
        for x,z in P:s.pt(x,z)
        return s
    def ang(s,x,z):return s.v(round(math.atan2(z,x)/(2*math.pi)*1024)%1024)
def pack(magic,secs):
    o=bytearray(magic.encode())
    for i,b in secs:
        d=b.b if isinstance(b,Buf) else b
        if len(d):o+=bytes([i])+struct.pack('<I',len(d))+d
    return gzip.compress(bytes(o),9,mtime=0)
def stamp(A,rings,x0,z0,R,val):
    """even-odd fill of a list of rings [n,2] (open or closed) into the array A[z,x]; cell centres are tested"""
    if not rings:return
    a=np.concatenate(rings);b=np.concatenate([np.concatenate((r[1:],r[:1])) for r in rings]);H,W=A.shape
    i0=max(0,int((a[:,0].min()-x0)/R)-1);i1=min(W,int((a[:,0].max()-x0)/R)+2);J0=max(0,int((a[:,1].min()-z0)/R)-1);J1=min(H,int((a[:,1].max()-z0)/R)+2);w,h=i1-i0,J1-J0
    if w<=0 or h<=0:return
    x0+=i0*R;z0+=J0*R;up=(a[:,1]>b[:,1])[:,None];lo=np.where(up,b,a);hi=np.where(up,a,b)
    j0=np.maximum(0,np.ceil((lo[:,1]-z0)/R-.5)).astype(int);j1=np.minimum(h,np.ceil((hi[:,1]-z0)/R-.5)).astype(int);n=np.maximum(0,j1-j0);k=np.repeat(np.arange(len(n)),n)
    if len(k)==0:return
    j=j0[k]+(np.arange(len(k))-np.repeat(np.cumsum(n)-n,n));z=(j+.5)*R+z0
    x=lo[k,0]+(z-lo[k,1])*(hi[k,0]-lo[k,0])/(hi[k,1]-lo[k,1]);i=np.clip(np.ceil((x-x0)/R-.5),0,w).astype(int)
    f=np.bincount(j*(w+1)+i,minlength=h*(w+1)).astype(np.uint8).reshape(h,w+1);A[J0:J1,i0:i1][(np.cumsum(f,1,dtype=np.uint8)[:,:w]&1).astype(bool)]=val
class Height:
    def __init__(s,h):s.h=h
    def __call__(s,x,z):
        x=np.asarray(x,float);z=np.asarray(z,float);H,W=s.h.shape;u=np.clip((x-X0)/CELL,0,W-1.001);v=np.clip((z-Z0)/CELL,0,H-1.001);i=u.astype(int);j=v.astype(int);f=u-i;g=v-j;h=s.h
        a,b,c,d=h[j,i],h[j,i+1],h[j+1,i],h[j+1,i+1];return np.where(f>=g,a+(b-a)*f+(d-b)*g,a+(d-c)*f+(c-a)*g)
def load_height():return Height(np.load(C+'/height.npy'))
