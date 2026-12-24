"""Step 3: Terrain Tiles z13 -> $CITY_CACHE/height.npy, 32 m grid, metres above BASE.
Spikes out, houses and trees smoothed away, the plane of the centre blended in, streets kept rideable, lakes level."""
import math,os,pickle,numpy as np
from PIL import Image
from scipy import ndimage as nd
from lib import *
Z=13;TX0,TX1,TY0,TY1=5841,5852,2996,3010
def fetch():
    import urllib.request
    d=C+'/terr';os.makedirs(d,exist_ok=True)
    for x in range(TX0,TX1+1):
        for y in range(TY0,TY1+1):
            f=f'{d}/{Z}_{x}_{y}.png'
            if not os.path.exists(f):urllib.request.urlretrieve(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{x}/{y}.png',f)
def smooth(h,s):return nd.gaussian_filter(h,s,mode='nearest')
def main():
    fetch();dem=np.zeros(((TY1-TY0+1)*256,(TX1-TX0+1)*256),np.float32)
    for x in range(TX0,TX1+1):
        for y in range(TY0,TY1+1):
            a=np.asarray(Image.open(f'{C}/terr/{Z}_{x}_{y}.png').convert('RGB')).astype(np.float32);dem[(y-TY0)*256:(y-TY0+1)*256,(x-TX0)*256:(x-TX0+1)*256]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
    for lim in(120,45):
        m=nd.median_filter(dem,9);bad=np.abs(dem-m)>lim;bad=nd.binary_dilation(bad,iterations=2)&(np.abs(dem-m)>lim*.4);dem=np.where(bad,m,dem);print('spikes',int(bad.sum()))
    # sample at 16 m
    S=16;xs=np.arange(X0-512,X1+513,S);zs=np.arange(Z0-512,Z1+513,S);lon=LO+xs/KX;lat=np.radians(LA-zs/KZ);n=2**Z
    u=((lon+180)/360*n-TX0)*256-.5;v=((1-np.arcsinh(np.tan(lat))/math.pi)/2*n-TY0)*256-.5
    g=nd.map_coordinates(dem,np.meshgrid(v,u,indexing='ij'),order=1,mode='nearest')-BASE;del dem
    # rough country keeps its shape, the flat city loses the noise of roofs and crowns
    a=smooth(g,1.2);b=smooth(g,5.5);c=smooth(g,9);sl=np.hypot(*np.gradient(smooth(g,6),S));k=np.clip((sl-.07)/.12,0,1);k2=np.clip((.045-sl)/.02,0,1);h=a*k+(b*(1-k2)+c*k2)*(1-k)
    # near streets the smooth version everywhere: the mountains stay sharp only where nobody rides
    D=pickle.load(open(C+'/osm.pkl','rb'));P=D['xz'];st=np.ones(g.shape,bool)
    for i,t,ix in D['ways']:
        if t.get('highway','steps') in('steps','path','track','construction','proposed','corridor') or len(ix)<2:continue
        p=P[ix];l=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))];d=np.arange(0,l[-1]+S,S);u=((np.interp(d,l,p[:,0])-xs[0])/S).round().astype(int);v=((np.interp(d,l,p[:,1])-zs[0])/S).round().astype(int);ok=(u>=0)&(v>=0)&(u<g.shape[1])&(v<g.shape[0]);st[v[ok],u[ok]]=False
    ds=nd.distance_transform_edt(st)*S;q=smooth(np.clip(1-(ds-60)/160,0,1),2);sm=smooth(g,5)*(1-k2)+c*k2;h=h*(1-q)+sm*q
    h=h[32:-32:2,32:-32:2].astype(np.float64);H,W=h.shape;gx,gz=np.meshgrid(X0+np.arange(W)*CELL,Z0+np.arange(H)*CELL);print('grid',W,H,h.min(),h.max())
    # streets in pieces of 20 m; push the grid until no piece is steeper than its class allows
    A=[];B=[];LIM=[];OFF={'construction','proposed','corridor','steps','elevator'};G1={'motorway':.07,'trunk':.07,'primary':.08,'secondary':.09,'tertiary':.1}
    for i,t,ix in D['ways']:
        hw=t.get('highway')
        if not hw or hw in OFF or len(ix)<2:continue
        g=G1.get(hw.replace('_link',''),.18 if hw in('footway','path','track','cycleway','pedestrian','bridleway') else .12 if hw=='service' else .11);p=P[ix];l=np.r_[0,np.cumsum(np.hypot(*np.diff(p,axis=0).T))];n_=max(1,round(l[-1]/20));d=np.linspace(0,l[-1],n_+1);q=np.column_stack([np.interp(d,l,p[:,0]),np.interp(d,l,p[:,1])]);A.append(q[:-1]);B.append(q[1:]);LIM.append(np.full(n_,g))
    A=np.concatenate(A);B=np.concatenate(B);LIM=np.concatenate(LIM);L=np.hypot(*(B-A).T);ok=(L>3)&(np.minimum(A,B)>(X0+40,Z0+40)).all(1)&(np.maximum(A,B)<(X1-40,Z1-40)).all(1);A,B,LIM,L=A[ok],B[ok],LIM[ok],L[ok]
    def wts(q):
        u=(q[:,0]-X0)/CELL;v=(q[:,1]-Z0)/CELL;i=u.astype(int);j=v.astype(int);f=u-i;g=v-j;k=j*W+i;m=f>=g;return np.column_stack([k,np.where(m,k+1,k+W),k+W+1]),np.column_stack([np.where(m,1-f,1-g),np.where(m,f-g,g-f),np.where(m,g,f)])
    ka,wa=wts(A);kb,wb=wts(B);K=np.concatenate([ka,kb],1);WW=np.concatenate([wa,-wb],1);den=(WW**2).sum(1)
    cx0,cx1,cz0,cz1=CENTRE;pl=SLOPE[0]*gx+SLOPE[1]*gz;d=np.hypot(np.maximum(0,np.maximum(cx0-gx,gx-cx1)),np.maximum(0,np.maximum(cz0-gz,gz-cz1)));f=np.clip((d-64)/520,0,1);f=f*f*(3-2*f);print('plane minus terrain at the rim',np.percentile((pl-h)[(d>0)&(d<500)],[0,50,100]))
    h=pl*(1-f)+h*f;fixed=(f<1).ravel();h0=h.copy();r=h.ravel()
    e=np.abs((r[K]*WW).sum(1));ok=(LIM<.15)|(e<.24*L);K,WW,den,L,LIM=K[ok],WW[ok],den[ok],L[ok],LIM[ok];print('hiking trails left alone',int((~ok).sum()))
    def relax(r,n_):
        for it in range(n_):
            if it%25==0:  # only what is steep or nearly so is watched in between
                e=np.abs((r[K]*WW).sum(1));act=np.nonzero(e>LIM*L*.8)[0];Ka,Wa,La,da=K[act],WW[act],(LIM*L)[act],den[act]
                if it%100==0:print('steep pieces',int((e>LIM*L).sum()),'of',len(L),'worst grade',round(float((e/L).max()),3),flush=True)
            e=(r[Ka]*Wa).sum(1);c=np.abs(e)-La;m=np.nonzero(c>0)[0]
            if len(m)<20:break
            lam=-np.sign(e[m])*(c[m]+.01)/(da[m]+.15);k=Ka[m].ravel();w=Wa[m];add=np.bincount(k,(lam[:,None]*w).ravel(),W*H);cnt=np.bincount(k,np.abs(w).ravel(),W*H);add/=np.maximum(cnt,.6);add[fixed]=0;r=r+add
        return r
    for rounds in range(9):
        r=relax(r,60 if rounds<6 else 150);dl=(r-h0.ravel()).reshape(H,W);r=(h0+smooth(dl,[4,4,3,3,2,2,1.4,1,.7][rounds])).ravel()
        r[fixed]=h0.ravel()[fixed]
    r=relax(r,900);h=r.reshape(H,W);print('moved by at most',np.abs(h-h0).max(),'99 %',np.percentile(np.abs(h-h0),99))
    # lakes are level
    import shapely
    for i,t,ix in D['ways']:
        if t.get('natural')=='water' and len(ix)>3:
            q=P[ix];
            if np.ptp(q[:,0])*np.ptp(q[:,1])<30000 or shapely.Polygon(q).area<15000 or t.get('water') in('river','stream','canal'):continue
            pg=shapely.Polygon(q).buffer(20);i0,i1=[int((v-X0)/CELL)for v in(q[:,0].min()-200,q[:,0].max()+230)];j0,j1=[int((v-Z0)/CELL)for v in(q[:,1].min()-200,q[:,1].max()+230)]
            if i0<0 or j0<0 or i1>=W or j1>=H or fixed.reshape(H,W)[j0:j1,i0:i1].any():continue
            sx,sz=gx[j0:j1,i0:i1],gz[j0:j1,i0:i1];inn=shapely.contains_xy(pg,sx,sz)
            if inn.sum()<4:continue
            lv=np.percentile(h[j0:j1,i0:i1][inn],45);d=shapely.distance(shapely.points(sx.ravel(),sz.ravel()),pg).reshape(sx.shape);f=np.clip(1-d/170,0,1);f=f*f*(3-2*f);h[j0:j1,i0:i1]+=(lv-h[j0:j1,i0:i1])*f;print('lake',t.get('name'),round(lv,1),int(inn.sum()))
    np.save(C+'/height.npy',np.round(h/.02)*.02);e=np.abs((h.ravel()[K]*WW).sum(1))/L;print('grade of streets 50 90 99 99.9 max',np.percentile(e[LIM<.15],[50,90,99,99.9,100]).round(3),'range',h.min(),h.max())
if __name__=='__main__':main()
