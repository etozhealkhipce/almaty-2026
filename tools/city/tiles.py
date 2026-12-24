"""Step 5: prep.pkl -> $CITY_CACHE/raw/<i>_<j>.pkl, one per tile. python tiles.py [i0 i1 j0 j1] [procs=N]"""
import pickle,sys,time,gc,math,zlib,collections,numpy as np,shapely
from shapely import STRtree
from lib import *
log=lambda *a:print(*a,flush=True)
G=pickle.load(open(C+'/prep.pkl','rb'));HGT=load_height();CITY=shapely.from_wkb(G['city']);S=G['segs'];gc.freeze()
wk=lambda L:shapely.from_wkb(np.array(L,object)) if len(L) else np.array([],object)
SL=np.array([shapely.LineString(s['P']*U) for s in S],object);SC=np.array([s['cls'] for s in S]);SF=np.array([s['f'] for s in S]);SW=np.array([s['w'] for s in S]);SE=np.array([s.get('e',-1) for s in S]);CORE=np.array([s.get('core',False) for s in S]);ST=STRtree(SL)
HS=G['houses'];HG=wk([h['g'] for h in HS]);HT=STRtree(HG);HM=np.array([h['min'] for h in HS]);HK=np.array([h['kind'] for h in HS]);HL=np.array([h['lv'] for h in HS])
for h in HS:h['g']=None
HC=np.array([shapely.get_coordinates(g.exterior)[:-1].mean(0) for g in HG])
CK=np.array([k for k,_ in G['cover']]);CG=wk([g for _,g in G['cover']]);CG=np.where(shapely.is_valid(CG),CG,shapely.make_valid(CG));CT=STRtree(CG)
FG=np.array([shapely.LineString(f[2]*U) for f in G['fences']],object);FT=STRtree(FG)
RG=wk([r[2] for r in G['rivers']]);RT=STRtree(RG);LG=wk([r[1] for r in G['rails']]);LT=STRtree(LG);WG=wk([r[1] for r in G['rows']]);WT=STRtree(WG)
arr=lambda L:np.array(L,float).reshape(-1,2)
TREEP=arr([p for p,_ in G['trees']]);TREEK=[k for _,k in G['trees']];JP=arr([p for p,_ in G['junc']]);JW=np.array([w for _,w in G['junc']]);GP=arr([g[0] for g in G['gates']]);SP=arr([p for _,p in G['shops']]);SHOPS=sorted({k for k,_ in G['shops']},key=lambda k:-sum(1 for q,_ in G['shops'] if q==k))[:255]
from scipy.spatial import cKDTree
SG=arr(G['signals']);jt=cKDTree(JP);JS=np.zeros(len(JP),bool);d,n=jt.query(SG,distance_upper_bound=38);JS[n[np.isfinite(d)]]=True;LONE=SG[~np.isfinite(d)]
# a junction with several nodes: all of them know about the lights
for a in np.nonzero(JS)[0].copy():JS[jt.query_ball_point(JP[a],18)]=True
cx0,cx1,cz0,cz1=CENTRE;CB=shapely.box(cx0,cz0,cx1,cz1)
inC=lambda x,z:(x>cx0)&(x<cx1)&(z>cz0)&(z<cz1)
hk=HT  # houses round a street decide whether it has pavements
PAVED=np.zeros(len(S),bool)
def pavements():
    q,h=HT.query(SL,predicate='dwithin',distance=42);tall=np.zeros(len(S));low=np.zeros(len(S));t=(HL[h]>=3)|np.isin(HK[h],[1,2,3,4,8]);np.add.at(tall,q[t],1);np.add.at(low,q[~t],1);P0=np.array([s['P'][0]*U for s in S]);near=(P0[:,0]>cx0-300)&(P0[:,0]<cx1+300)&(P0[:,1]>cz0-300)&(P0[:,1]<cz1+300)
    for i,s in enumerate(S):
        c=s['cls']
        if c>4 or s['f']&(LINK|UNPAVED):continue
        if near[i]:PAVED[i]=True;continue
        if c==0 or s['sw'] in('no','none','separate'):continue
        PAVED[i]=True if s['sw'] in('both','left','right','yes') else tall[i]+low[i]>0 if c<=3 else tall[i]>=2 and tall[i]>=low[i]
pavements();log('ready: segs',len(S),'with pavements',int(PAVED.sum()),'houses',len(HS))
def spans(s,lo,hi):
    """parts of a street piece whose height over the ground lies in lo..hi: [(points m, offsets, distance of the first point)]"""
    P=s['P']*U;o=s['off'];L=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))]
    if o is None:return[(P,np.zeros(len(P)),0.)] if lo<=0<=hi else []
    X=[];cur=[]
    def add(p,v,l):cur.append((p[0],p[1],v,l))
    for i in range(len(P)):
        if i:
            a,b=o[i-1],o[i];ts=sorted(t for t in((q-a)/(b-a) for q in(lo,hi)) if 0<t<1) if a!=b else []
            for t in ts:
                p=P[i-1]+(P[i]-P[i-1])*t;v=a+(b-a)*t;l=L[i-1]+(L[i]-L[i-1])*t;add(p,v,l)
                # does the way go in or out here
                m=a+(b-a)*min(1,t+1e-3) if t<1 else b
                if not lo<=m<=hi:X.append(cur);cur=[]
                else:cur=[cur[-1]]
        if lo-1e-9<=o[i]<=hi+1e-9:add(P[i],o[i],L[i])
    X.append(cur);R=[]
    for c in X:
        if len(c)>1 and c[-1][3]-c[0][3]>.05:a=np.array(c);R.append((a[:,:2],a[:,2],a[0,3]))
    return R
def clip(P,o,s0,bx,hole=True):
    """cut a polyline at a box and leave out the centre"""
    x0,z0,x1,z1=bx;lx=[x0,x1];lz=[z0,z1]
    if hole and x0<cx1 and x1>cx0 and z0<cz1 and z1>cz0:lx+=[cx0,cx1];lz+=[cz0,cz1]
    else:hole=False
    R=[];cur=[];l=s0
    for i in range(len(P)-1):
        a,b=P[i],P[i+1];d=b-a;L=math.hypot(*d);ts=[0.,1.]
        for v in lx:
            if d[0] and 0<(v-a[0])/d[0]<1:ts.append((v-a[0])/d[0])
        for v in lz:
            if d[1] and 0<(v-a[1])/d[1]<1:ts.append((v-a[1])/d[1])
        ts.sort()
        for t,u in zip(ts[:-1],ts[1:]):
            if u-t<1e-9:continue
            m=a+d*(t+u)/2;ins=x0<=m[0]<x1 and z0<=m[1]<z1 and not(hole and inC(m[0],m[1]))
            if ins:
                if not cur:p=a+d*t;cur=[(p[0],p[1],o[i]+(o[i+1]-o[i])*t,l+L*t)]
                p=a+d*u;cur.append((p[0],p[1],o[i]+(o[i+1]-o[i])*u,l+L*u))
            elif cur:R.append(cur);cur=[]
        l+=L
    if cur:R.append(cur)
    return[np.array(c) for c in R if c[-1][3]-c[0][3]>.04]
EMPTY=shapely.Polygon();GS=.05
def only(g):  # overlays may leave points and lines behind
    if g.geom_type in('Polygon','MultiPolygon'):return g
    q=[p for p in getattr(g,'geoms',()) if p.geom_type in('Polygon','MultiPolygon') and not p.is_empty];return shapely.union_all(q) if q else EMPTY
uni=lambda L:only(shapely.union_all([only(g) for g in L],grid_size=GS)) if len(L) else EMPTY
dif=lambda a,b:a if b.is_empty or a.is_empty else only(shapely.difference(a,b,grid_size=GS))
itx=lambda a,b:EMPTY if a.is_empty or b.is_empty else only(shapely.intersection(a,b,grid_size=GS))
def polys(g,m=.4):return[p for p in(g.geoms if hasattr(g,'geoms') else [g]) if p.geom_type=='Polygon' and p.area>m]
clean=lambda g,m=.4:shapely.multipolygons(polys(g,m)) if polys(g,m) else EMPTY
buf=lambda g,r,**k:shapely.buffer(g,r,quad_segs=3,**k)
def rings(p):return[shapely.get_coordinates(p.exterior)[:-1]]+[shapely.get_coordinates(q)[:-1] for q in p.interiors]
def surfaces(bx,near):
    ox,oz=bx[0],bx[1];box=shapely.box(*bx);win=shapely.box(bx[0]-1,bx[1]-1,bx[2]+1,bx[3]+1);B=dif(box,CB) if box.intersects(CB) else box
    if B.is_empty:return None
    road=[];unp=[];foot=[];ring=[];maj=[];hole=[];deck=[];bz=[]
    for i in near:
        s=S[i];c=s['cls'];w=s['w']/2
        for P,o,_ in spans(s,-.03,.35):
            g=shapely.LineString(P)
            if s['f']&UNPAVED:unp.append(buf(g,w))
            elif c<=5:road.append(buf(g,w))
            else:foot.append(buf(g,w))
            if c<=4:
                maj.append((g,w))
                if PAVED[i]:ring.append((g,w))
            if s['f']&BRIDGE:bz.append(buf(g,w+6))
        if s['off'] is not None:
            for P,o,_ in spans(s,-99,-.03):
                if not s['f']&TUNNEL:hole.append(shapely.buffer(shapely.LineString(P),w+.25,cap_style='flat',join_style='mitre',mitre_limit=2))
            for P,o,_ in spans(s,.03,99):deck.append(shapely.buffer(shapely.LineString(P),w+.3,cap_style='square'))
    ci=CT.query(win,predicate='intersects');cv=collections.defaultdict(list)
    for i in ci:
        if CK[i]==101 and CG[i].intersects(CB):continue  # the centre has no asphalt there
        cv[int(CK[i])].append(shapely.intersection(CG[i],win,grid_size=GS))
    cp=shapely.points(G['cross'][(G['cross'][:,0]>bx[0]-14)&(G['cross'][:,0]<bx[2]+14)&(G['cross'][:,1]>bx[1]-14)&(G['cross'][:,1]<bx[3]+14)]);crossB=uni(list(buf(cp,11))) if len(cp) else EMPTY
    wat=[g for g in cv[5]];dit=[]
    for i in RT.query(win,predicate='intersects'):
        k,w,_,_=G['rivers'][i];(dit if k in('ditch','drain') else wat).append(buf(RG[i],w/2))
    hole=uni(hole);R=lambda g:clean(itx(g,B));road=R(uni(road+cv[1]));road=clean(dif(road,hole));foot=R(uni(foot+cv[2]))
    rg=lambda b:uni([buf(g,w+b) for g,w in ring]);inner=lambda a:uni([buf(g,w+a) for g,w in maj]);water0=R(uni(wat));dry=dif(water0,uni(bz))
    if ring:
        side=dif(R(dif(rg(5.2),inner(2.6))),dry);ar=dif(R(dif(rg(1.35),inner(.75))),dry);kerbz=itx(R(dif(rg(2.7),inner(0))),crossB)
    else:side=ar=kerbz=EMPTY
    park=clean(dif(R(uni(cv[101])),uni([foot,side,ar,hole])),4)
    road=clean(uni([road,park]));unp=clean(dif(R(uni(unp)),uni([road,hole])))
    pave=clean(dif(uni([foot,side,kerbz]),uni([road,unp,hole])));taken=uni([road,unp,pave,hole])
    ar=clean(dif(dif(uni([ar]+[R(g) for g in dit]),taken),dif(crossB,EMPTY)),.3);taken=uni([taken,ar]);L=[(1,road),(6,unp),(2,pave),(3,ar)]
    def nxt(code,g,m=1.):
        nonlocal taken
        g=clean(dif(g,taken),m)
        if not g.is_empty:L.append((code,g));taken=uni([taken,g])
    nxt(5,water0);li=[i for i in LT.query(win,predicate='intersects') if G['rails'][i][0]<2]
    if li:nxt(7,R(uni([buf(LG[i],2.2) for i in li])))
    for c in(8,12,11,10):
        if cv[c]:nxt(c,R(uni(cv[c])))
    L.append((0,clean(dif(B,taken),.05)));out=[]
    for c,g in L:
        pp=[]
        for p in polys(g,.02):
            p=shapely.orient_polygons(p);rr=[]
            for r in rings(p):
                q=np.round((r-(ox,oz))/U).astype(int);q=q[(q!=np.roll(q,1,0)).any(1)]
                if len(q)>2:rr.append(q)
                elif not rr:break
            if rr:pp.append(rr)
        if pp:out.append((c,pp))
    # kerbs
    nk=[]
    for c,pp in out:
        if c!=1:continue
        a=np.concatenate([r for p in pp for r in p]);b=np.concatenate([np.roll(r,-1,0) for p in pp for r in p]);x0,z0,x1,z1=[round(v/U) for v in(cx0-ox,cz0-oz,cx1-ox,cz1-oz)];f=np.zeros(len(a),bool)
        for k,v in((0,0),(0,TU),(1,0),(1,TU)):f|=(a[:,k]==v)&(b[:,k]==v)
        for k,v,m0,m1 in((0,x0,z0,z1),(0,x1,z0,z1),(1,z0,x0,x1),(1,z1,x0,x1)):f|=(np.abs(a[:,k]-v)<2)&(np.abs(b[:,k]-v)<2)&(a[:,1-k]>=m0-2)&(a[:,1-k]<=m1+2)
        m=shapely.points((a+b)/2*U+(ox,oz));z=uni(deck+([hole] if not hole.is_empty else []))
        for g,d in((unp,.09),(z,.1)):
            if not g.is_empty:shapely.prepare(g);f|=shapely.dwithin(m,g,d)
        nk=np.nonzero(f)[0].tolist()
    return out,nk
def tile(i,j):
    ox,oz=i*T,j*T;bx=(ox,oz,ox+T,oz+T);box=shapely.box(*bx);near=ST.query(shapely.box(ox-20,oz-20,ox+T+20,oz+T+20),predicate='intersects');near=np.sort(near)
    own=np.nonzero((HC[:,0]>=ox)&(HC[:,0]<ox+T)&(HC[:,1]>=oz)&(HC[:,1]<oz+T)&~inC(HC[:,0],HC[:,1]))[0];wild=len(own)==0 and not any(SC[near]<=5)
    r=surfaces(bx,near)
    if r is None:return None
    surf,nk=r
    if wild and len(near)==0 and all(c in(0,10) for c,_ in surf):return None
    if wild:  # mountains: coarse outlines are enough
        pass
    sec={};b=Buf();b.v(len(surf))
    for c,pp in surf:
        b.u8(c).v(len(pp))
        for p in pp:
            b.v(len(p))
            for q in p:b.run(q.tolist())
    sec[1]=b;b=Buf().v(len(nk));l=0
    for k in nk:b.v(k-l);l=k
    sec[2]=b;loc=lambda x,z:(round((x-ox)/U),round((z-oz)/U))
    lines=[];strips=[]
    for k in near:
        s=S[k]
        for lo,hi,st in((-.03,.03,0),(.03,99,1),(-99,-.03,2)):
            if st and s['off'] is None:continue
            for P,o,s0 in spans(s,lo,hi):
                for q in clip(P,o,s0,bx):(strips if st else lines).append((s,q,st))
    def head(b,s,q):b.u8(s['cls']).u8(s['f']).v(round(s['w']*10)).u8(s['lanes']).v(s['street']).v(s.get('e',-1)+1).v(round(q[0,3]*10))
    lines.sort(key=lambda e:(e[0]['cls'],e[0]['street']));b=Buf().v(len(lines))
    for s,q,_ in lines:head(b,s,q);b.run([loc(x,z) for x,z in q[:,:2]])
    sec[3]=b;b=Buf().v(len(strips))
    for s,q,st in strips:
        b.u8((1 if s['up'] else 0) if st==1 else(3 if s['f']&TUNNEL else 2));head(b,s,q);b.v(len(q));y=HGT(q[:,0],q[:,1])+q[:,2]
        for (x,z),h in zip(q[:,:2],y):b.pt(*loc(x,z));h=round(float(h)/U);b.s(h-b.y);b.y=h
    sec[4]=b
    # ---- raster .5 m for trees and posts, 60 cells round it are unknown
    R=.5;N=1024;ras=np.full((N,N),9,np.uint8)
    for c,pp in surf:stamp(ras,[q*U for p in pp for q in p],0,0,R,c)
    hi=HT.query(shapely.box(ox-130,oz-130,ox+T+130,oz+T+130),predicate='intersects');hs=hi[HM[hi]<2.5];hbox=[h for h in hs if HG[h].intersects(box)]
    for h in hbox:stamp(ras,[r-(ox,oz) for r in rings(HG[h])],0,0,R,4)
    def at(x,z):
        a=int((x-ox)/R);c=int((z-oz)/R);return ras[c,a] if 0<=a<N and 0<=c<N else 9
    # ---- houses
    own=own[np.argsort([zlib.crc32(b'') or (int((HC[h,1]-oz)//64)*8+int((HC[h,0]-ox)//64)) for h in own],kind='stable')] if len(own) else own;b=Buf().v(len(own));P_=[]
    for h in own:
        e=HS[h];g=shapely.orient_polygons(HG[h]);b.u8(e['flags']).u8(e['kind']).u8(e['lv']).v(round(e['h']*10)).u8(e['roof']).u8(e['wc']).u8(e['rc']).v(e['sid']).str(e['num'])
        if e['flags']&1:b.v(round(e['min']*10))
        rr=rings(g);rr=[np.round((r-(ox,oz))/U).astype(int) for r in rr];b.v(len(rr));P_.append(rr[0]*U+(ox,oz))
        for r in rr:b.run(r.tolist())
    sec[5]=b;fo=[]
    ownset=set(own.tolist())
    for h in hbox:
        if h not in ownset:fo+=polys(shapely.intersection(HG[h],box),.3)
    b=Buf().v(len(fo))
    for p in fo:
        rr=rings(p);b.v(len(rr))
        for r in rr:b.run([loc(*q) for q in r])
    sec[6]=b
    # ---- fences, gates
    fi=FT.query(shapely.box(ox-130,oz-130,ox+T+130,oz+T+130),predicate='intersects');fe=[]
    for f in fi:
        k,h,P=G['fences'][f]
        if FG[f].intersects(box):
            for q in clip(P*U,np.zeros(len(P)),0,bx):fe.append((k,h,q))
    b=Buf().v(len(fe))
    for k,h,q in fe:b.u8(k).u8(h).run([loc(x,z) for x,z in q[:,:2]])
    sec[7]=b;ins=lambda A,m=0:np.nonzero((A[:,0]>=ox-m)&(A[:,0]<ox+T+m)&(A[:,1]>=oz-m)&(A[:,1]<oz+T+m)&~inC(A[:,0],A[:,1]))[0]
    gi=ins(GP);b=Buf().v(len(gi))
    for g in gi:p,u,k,w,op=G['gates'][g];b.pt(*loc(*p)).ang(*u).u8(k).u8(w*10).u8(op)
    sec[8]=b
    # ---- junctions, zebras, stops
    ji=ins(JP);lo=LONE[ins(LONE)];b=Buf().v(len(ji)+len(lo))
    for g in ji:b.pt(*loc(*JP[g])).u8((JW[g]/2+9)*5).u8(JS[g])
    for p in lo:b.pt(*loc(*p)).u8(0).u8(1)
    sec[12]=b;sw=[SL[k] for k in near if SC[k]>5 and SC[k]!=10 and SE[k]>=0];sw=shapely.multilinestrings(sw) if sw else shapely.MultiLineString();mj=[k for k in near if SC[k]<=4];mt=STRtree(SL[mj]) if mj else None;jn_=JP[(JP[:,0]>ox-40)&(JP[:,0]<ox+T+40)&(JP[:,1]>oz-40)&(JP[:,1]<oz+T+40)]
    nearJ=lambda p,d:len(jn_) and (np.hypot(jn_[:,0]-p[0],jn_[:,1]-p[1])<d).any()
    def proj(p,dmax):
        if mt is None:return None
        k=mt.query_nearest(shapely.points(p),max_distance=dmax)
        if not len(k):return None
        k=mj[k[0]];l=SL[k];d=l.project(shapely.Point(p));a=l.interpolate(max(0,d-.6));c=l.interpolate(min(l.length,d+.6));q=l.interpolate(d);n=math.hypot(c.x-a.x,c.y-a.y) or 1;o=S[k]['off'];return k,(q.x,q.y),((c.x-a.x)/n,(c.y-a.y)/n),math.hypot(q.x-p[0],q.y-p[1]),0 if o is None else np.abs(o).max()
    zb=[]
    for g in ins(G['cross']):
        s=proj(G['cross'][g],1.5)
        if s and s[4]<.3 and not S[s[0]]['f']&UNPAVED and not any(math.hypot(z[0][0]-s[1][0],z[0][1]-s[1][1])<5 for z in zb):zb.append((s[1],s[2],SW[s[0]]))
    b=Buf().v(len(zb))
    for p,u,w in zb:b.pt(*loc(*p)).ang(*u).v(round(w*10))
    sec[11]=b;bs=[]
    for g in ins(G['stops'],-1):
        p=G['stops'][g];s=proj(p,22)
        if not s or s[4]>.3 or SW[s[0]]<6:continue
        _,q,u,_,_=s;sd=-1 if (p[0]-q[0])*-u[1]+(p[1]-q[1])*u[0]<0 else 1;o=SW[s[0]]/2+1.55;x,z=q[0]-u[1]*o*sd,q[1]+u[0]*o*sd
        if nearJ(q,SW[s[0]]/2+11) or any(math.hypot(z_[0]-q[0],z_[1]-q[1])<7 for z_,_,_ in zb) or any(math.hypot(c[0]-x,c[1]-z)<14 for c in bs) or any(at(x+u[0]*k,z+u[1]*k) in(1,4,5,9) for k in(-1.9,0,1.9)):continue
        if shapely.dwithin(shapely.LineString([(x-u[0]*1.9,z-u[1]*1.9),(x+u[0]*1.9,z+u[1]*1.9)]),sw,1.75):continue  # never across a pavement one rides on
        bs.append((x,z,u[0]*sd,u[1]*sd))
    b=Buf().v(len(bs))
    for x,z,u,v in bs:b.pt(*loc(x,z)).ang(u,v)
    sec[13]=b
    # ---- trees
    rng=np.random.default_rng((i+999)*4001+j+999);cell={};trees=[];CAP=260 if wild else 1900
    A8=[(math.cos(a*.785),math.sin(a*.785)) for a in range(8)];soft=(0,10,11)
    def free(x,z,r):
        if at(x,z) not in soft:return False
        for c,s in A8:
            v=at(x+r*c,z+r*s)
            if v==4 or(v==1 and r>1) or at(x+.45*c,z+.45*s)==2:return False
        return True
    hgt=lambda k:(13+rng.random()*7,17+rng.random()*7,15+rng.random()*7,11+rng.random()*8)[k]
    def tree(x,z,k,r,h=0,gap=3.4,cap=None):
        if len(trees)>=(cap or CAP) or not(ox<=x<ox+T and oz<=z<oz+T) or inC(x,z) or not free(x,z,r):return
        a,c=int((x-ox)//3.6),int((z-oz)//3.6)
        for d in(-1,0,1):
            for e in(-1,0,1):
                for q in cell.get((a+d,c+e),()):
                    if math.hypot(q[0]-x,q[1]-z)<gap:return
        if any(math.hypot(b_[0]-x,b_[1]-z)<3 for b_ in bs):return
        cell.setdefault((a,c),[]).append((x,z));trees.append((x,z,h or hgt(k),k))
    pk=lambda park:(lambda q:(2 if q<.36 else 3 if q<.5 else 0) if park else(1 if q<.1 else 3 if q<.14 else 2 if q<.17 else 0))(rng.random())
    ti=ins(TREEP)
    for t in ti:k=TREEK[t] if TREEK[t]>=0 else pk(False);tree(*TREEP[t],k,.8)
    for w in WT.query(box,predicate='intersects'):
        k=3 if G['rows'][w][0] else(1 if rng.random()<.12 else 0);l=WG[w];d=0
        while d<l.length:p=l.interpolate(d);tree(p.x+(rng.random()-.5)*.5,p.y+(rng.random()-.5)*.5,k,.8);d+=6.2+rng.random()*1.6
    for k in mj:
        if not PAVED[k]:continue
        for P,o,_ in spans(S[k],-.03,.03):
            o=SW[k]/2+1.95
            for a,c in zip(P[:-1],P[1:]):
                d=c-a;L=math.hypot(*d)
                if L<.1 or max(a[0],c[0])<ox-10 or min(a[0],c[0])>ox+T+10 or max(a[1],c[1])<oz-10 or min(a[1],c[1])>oz+T+10:continue
                s=3.
                while s<L:
                    for g in(-1,1):
                        x=a[0]+d[0]*s/L-d[1]/L*o*g;z=a[1]+d[1]*s/L+d[0]/L*o*g
                        if not nearJ((x,z),14):tree(x,z,0,.35)
                    s+=7.5+rng.random()*2
    ci=CT.query(box,predicate='intersects');inpark=[]
    y0=float(HGT(ox+256,oz+256))
    for q in ci:
        c=CK[q]
        if c not in(0,11):continue
        g=shapely.intersection(CG[q],box);
        if c==0:inpark.append(CG[q])
        if g.is_empty:continue
        n=int(g.area/(420 if wild else 60 if c==11 else 95));n=min(n,2600);pt=np.column_stack([ox+rng.random(n*3)*0,oz+rng.random(n*3)*0]) if 0 else None;x0,z0,x1,z1=g.bounds;n2=int(n*min(8,(x1-x0)*(z1-z0)/max(1,g.area)));xs=x0+rng.random(n2)*(x1-x0);zs=z0+rng.random(n2)*(z1-z0);m=shapely.contains_xy(g,xs,zs)
        for x,z in zip(xs[m],zs[m]):
            k=(3 if rng.random()<min(.95,(y0-500)/500) else 0) if y0>550 else pk(c==0 or rng.random()<.5);tree(x,z,k,1.2,cap=1500)
    if not wild:
        dens=min(1,len(own)/60);n=int(520*dens);xs=ox+rng.random(n)*T;zs=oz+rng.random(n)*T
        for x,z in zip(xs,zs):k=pk(False);tree(x,z,k,2.2,h=0 if rng.random()<.5 else 5+rng.random()*5)
    trees.sort(key=lambda t:(int((t[1]-oz)//32),int((t[0]-ox)//32)*(1 if int((t[1]-oz)//32)%2 else -1)));b=Buf().v(len(trees))
    for x,z,h,k in trees:b.pt(*loc(x,z)).u8(min(255,h*10)).u8(k)
    sec[9]=b
    # ---- lamps
    lamps=[];pu=shapely.union_all(inpark) if inpark else EMPTY
    def lamp(x,z,ux,uz,k):
        if not(ox<=x<ox+T and oz<=z<oz+T) or inC(x,z) or at(x,z) in(1,2,4,5,6,9) or any(math.hypot(l[0]-x,l[1]-z)<13 for l in lamps) or any(math.hypot(t[0]-x,t[1]-z)<.9 for t in cell.get((int((x-ox)//3.6),int((z-oz)//3.6)),())):return
        lamps.append((x,z,ux,uz,k))
    for p in G['lamps'][ins(G['lamps'])]:
        s=proj(p,25);d=(s[1][0]-p[0],s[1][1]-p[1]) if s else(1,0);lamp(p[0],p[1],d[0],d[1],1)
    for k in near:
        c=SC[k];M=c<=4 and not SF[k]&UNPAVED and(c<=2 or PAVED[k] or SF[k]&LIT);F=c in(6,7) and not pu.is_empty
        if not(M or F) or(F and not SL[k].intersects(pu)):continue
        o=SW[k]/2+(.45 if M else .5);st=32 if M else 24;d=st/2;l=SL[k];g=1;off=S[k]['off']
        if off is not None and np.abs(off).max()>.3:continue
        while d<l.length:
            p=l.interpolate(d);q=l.interpolate(min(l.length,d+.5));a=l.interpolate(max(0,d-.5));n=math.hypot(q.x-a.x,q.y-a.y) or 1;ux,uz=(q.x-a.x)/n,(q.y-a.y)/n;x,z=p.x-uz*o*g,p.y+ux*o*g
            if M or shapely.contains_xy(pu,x,z):lamp(x,z,uz*g,-ux*g,int(M))
            g=-g;d+=st
    b=Buf().v(len(lamps))
    for x,z,u,v,k in lamps:b.pt(*loc(x,z)).ang(u,v).u8(k)
    sec[10]=b;ra=[]
    for k in LT.query(box,predicate='intersects'):
        P=shapely.get_coordinates(LG[k]);ra+=[(G['rails'][k][0],q) for q in clip(P,np.zeros(len(P)),0,bx)]
    b=Buf().v(len(ra))
    for k,q in ra:b.u8(k).run([loc(x,z) for x,z in q[:,:2]])
    sec[16]=b;doors,fronts=access(i,j,own,P_,hs,fi,near)
    far=[]
    for h in own:
        e=HS[h];g=HG[h]
        if (e['h']>=9 or g.area>=600) and not e['flags']&2:
            q=shapely.get_coordinates(shapely.oriented_envelope(g))[:4]
            if len(q)<4:continue
            a,c=q[1]-q[0],q[2]-q[1];la,lc=np.hypot(*a),np.hypot(*c);u=a if la>=lc else c;m=q.mean(0);far.append((m[0],m[1],max(la,lc)/2,min(la,lc)/2,u[0],u[1],e['h'],e['wc']))
    return dict(sec={k:bytes(v.b) for k,v in sec.items() if not(len(v.b)==1 and v.b[0]==0)},doors=doors,fronts=fronts,houses=len(own),far=far,n=dict(trees=len(trees),lamps=len(lamps),lines=len(lines),strips=len(strips),fences=len(fe),zebras=len(zb),stops=len(bs)))
def access(i,j,own,PP,hs,fi,near):
    """doors, shop fronts and the proof that a bike gets there: 1 m raster, 128 m round the tile"""
    if not len(own):return[],[]
    M=128;N=T+2*M;ox,oz=i*T-M,j*T-M;bad=np.zeros((N,N),bool);wb=shapely.box(ox,oz,ox+N,oz+N);sg=ST.query(wb,predicate='intersects')
    for q in CT.query(wb,predicate='intersects'):
        if CK[q]==5:
            for p in polys(shapely.intersection(CG[q],wb)):stamp(bad,[r-(ox,oz) for r in rings(p)],0,0,1,True)
    for q in RT.query(wb,predicate='intersects'):
        if G['rivers'][q][0] in('river','canal'):
            for p in polys(buf(RG[q],G['rivers'][q][1]/2)):stamp(bad,[r-(ox,oz) for r in rings(p)],0,0,1,True)
    seed=[]
    for k in sg:
        s=S[k];w=s['w']/2
        for P,o,_ in spans(s,-.03,.35):
            for p in polys(buf(shapely.LineString(P),w)):stamp(bad,[r-(ox,oz) for r in rings(p)],0,0,1,False)
    for k in sg:
        s=S[k]
        if s['off'] is not None:
            for lo,hi in((.45,99),(-99,-.03)):
                for P,o,_ in spans(s,lo,hi):
                    if s['f']&TUNNEL or(s['up'] and hi==99):continue
                    for p in polys(shapely.buffer(shapely.LineString(P),s['w']/2+.2,cap_style='flat')):stamp(bad,[r-(ox,oz) for r in rings(p)],0,0,1,True)
    for h in hs:stamp(bad,[r-(ox,oz) for r in rings(HG[h])],0,0,1,True)
    def line(P):
        for a,c in zip(P[:-1],P[1:]):
            n=max(1,int(math.hypot(*(c-a))/.3));q=a+(c-a)*np.linspace(0,1,n+1)[:,None]-(ox,oz);q=np.floor(q).astype(int);q=q[((q>=0)&(q<N)).all(1)];bad[q[:,1],q[:,0]]=True
    for f in fi:line(G['fences'][f][2]*U)
    for g in np.nonzero((GP[:,0]>ox)&(GP[:,0]<ox+N)&(GP[:,1]>oz)&(GP[:,1]<oz+N))[0]:
        p,u,k,w,op=G['gates'][g]
        if not op:u=np.array(u);line(np.array([p-u*(w/2+.3),p+u*(w/2+.3)]))
    dist=np.full(N*N,1e9,np.float32);src=np.full(N*N,-1,np.int32);sE=[];sO=[];free=~bad.ravel()
    for k in sg:
        if not CORE[k]:continue  # no address hangs on a trail
        for P,o,s0 in spans(S[k],-.3,.3):
            L=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];d=np.arange(0,L[-1]+.01,1.);x=np.interp(d,L,P[:,0])-ox;z=np.interp(d,L,P[:,1])-oz;ok=(x>=0)&(z>=0)&(x<N)&(z<N);c=(z[ok].astype(int)*N+x[ok].astype(int));b=len(sE);sE+=[int(SE[k])]*int(ok.sum());sO+=(d[ok]+s0).tolist();m=free[c]&(src[c]<0);src[c[m]]=b+np.nonzero(m)[0];dist[c[m]]=0
    fr=np.nonzero(src>=0)[0];F=free.reshape(N,N).copy();F[0]=F[-1]=False;F[:,0]=F[:,-1]=False;F=F.ravel();fr=fr[F[fr]]
    for step in range(105):  # wave of 8 neighbours, corners are not cut
        cand=[];cs=[];cd=[]
        for d,l in((1,1),(-1,1),(N,1),(-N,1)):
            q=fr+d;m=F[q]&(dist[q]>dist[fr]+l);cand.append(q[m]);cs.append(src[fr[m]]);cd.append(dist[fr[m]]+l)
        for dx in(1,-1):
            for dz in(N,-N):q=fr+dx+dz;m=F[q]&F[fr+dx]&F[fr+dz]&(dist[q]>dist[fr]+1.414);cand.append(q[m]);cs.append(src[fr[m]]);cd.append(dist[fr[m]]+1.414)
        q=np.concatenate(cand);s=np.concatenate(cs);d=np.concatenate(cd)
        if not len(q):break
        o=np.lexsort((d,q));q=q[o];s=s[o];d=d[o];m=np.r_[True,q[1:]!=q[:-1]];q=q[m];s=s[m];d=d[m];dist[q]=d;src[q]=s;fr=q
    def reach(x,z,nx,nz):
        for d in(1.3,1.8,2.4,3.1):
            a=int(x+nx*d-ox);c=int(z+nz*d-oz)
            if 0<a<N-1 and 0<c<N-1 and free[c*N+a]:
                k=c*N+a
                if src[k]>=0 and dist[k]<=120:
                    # within reach only if nothing stands between the wall and that cell
                    return sE[src[k]],sO[src[k]],float(dist[k])+d
                return None
        return None
    # walls of all houses: middle, normal, length, distance to the nearest rideable way
    W=[];own_=own.tolist()
    for n,(h,P) in enumerate(zip(own_,PP)):
        if HM[h]>2.4 or HK[h] in(0,6):continue
        Q=np.roll(P,-1,0);d=Q-P;L=np.hypot(d[:,0],d[:,1])
        for a,e,l in zip(P,d,L):
            if l>1.4:W.append((n,a[0],a[1],e[0]/l,e[1]/l,l))
    doors=[];fronts=[]
    if not W:return doors,fronts
    W=np.array(W);wn=W[:,0].astype(int);mx=W[:,1]+W[:,3]*W[:,5]/2;mz=W[:,2]+W[:,4]*W[:,5]/2;nx=W[:,4];nz=-W[:,3];gd=sg[CORE[sg]];D=np.full(len(W),200.)
    if len(gd):
        yard=gd[SC[gd]>=4];t=STRtree(SL[yard if len(yard) else gd]);a,d=t.query_nearest(shapely.points(mx+nx*1.5,mz+nz*1.5),return_distance=True,all_matches=False);D[a[0]]=d
    en=G['entr'];en=en[(en[:,0]>ox)&(en[:,0]<ox+N)&(en[:,1]>oz)&(en[:,1]<oz+N)];idx=collections.defaultdict(list)
    for k,n in enumerate(wn):idx[n].append(k)
    for n,ks in idx.items():
        h=own_[n];e=HS[h];ks=np.array(ks);c=[]
        for p in en[np.abs(en-HC[h]).max(1)<90] if len(en) else []:
            t=(p[0]-W[ks,1])*W[ks,3]+(p[1]-W[ks,2])*W[ks,4];dd=np.abs((p[0]-W[ks,1])*nx[ks]+(p[1]-W[ks,2])*nz[ks])+np.maximum(0,np.maximum(-t,t-W[ks,5]));m=int(np.argmin(dd))
            if dd[m]<.5:c.append((p[0],p[1],nx[ks[m]],nz[ks[m]]))
        if not c:
            L=W[ks,5]
            if e['kind'] in(2,3) and L.max()>20:
                m=ks[L>.6*L.max()];m=m[np.argmin(D[m])];l=W[m,5];q=max(1,round(l/22));c=[(W[m,1]+W[m,3]*l*(r+.5)/q,W[m,2]+W[m,4]*l*(r+.5)/q,nx[m],nz[m]) for r in range(q)]
            else:m=ks[np.argmin(D[ks]+np.where(L<3,15,0)-np.minimum(L,12)*.3)];c=[(mx[m],mz[m],nx[m],nz[m])]
        best=None;v=[]
        for x,z,a,b in c:
            g=reach(x,z,a,b)
            if g is None and len(c)==1 and e['num']:  # another wall may be open
                for m in ks[np.argsort(D[ks])][:6]:
                    if W[m,5]<1.8:continue
                    g=reach(mx[m],mz[m],nx[m],nz[m])
                    if g:x,z,a,b=mx[m],mz[m],nx[m],nz[m];break
            v.append((x,z,a,b,g))
            if g and e['num'] and e['sid']and(best is None or g[2]<v[best][4][2]):best=len(v)-1
        for q,(x,z,a,b,g) in enumerate(v):doors.append((n,x,z,a,b,(e['sid'],e['num'])+g if q==best else None))
        if e['num'] and best is None:doors.append((n,0,0,0,0,'lost'))
    X=np.nonzero((SP[:,0]>ox+M-30)&(SP[:,0]<ox+M+T+30)&(SP[:,1]>oz+M-30)&(SP[:,1]<oz+M+T+30))[0];tall=W[:,5]>4.5
    for s in X:
        p=SP[s];t=np.clip((p[0]-W[:,1])*W[:,3]+(p[1]-W[:,2])*W[:,4],np.minimum(3,W[:,5]/2),np.maximum(W[:,5]-3,W[:,5]/2));qx=W[:,1]+W[:,3]*t;qz=W[:,2]+W[:,4]*t;d=np.hypot(qx-p[0],qz-p[1])+D*.25+np.where(tall,0,50);m=int(np.argmin(d))
        if np.hypot(qx[m]-p[0],qz[m]-p[1])>25 or d[m]>45:continue
        if any(math.hypot(f[1]-qx[m],f[2]-qz[m])<5.5 for f in fronts):continue
        kd=G['shops'][s][0];kd=SHOPS.index(kd) if kd in SHOPS else 0;g=reach(qx[m],qz[m],nx[m],nz[m]);e=HS[own_[wn[m]]];sid=e['sid'] or near_street(qx[m],qz[m]);fronts.append((int(wn[m]),qx[m],qz[m],nx[m],nz[m],kd,(sid,e['num'])+g if g else None))
    return doors,fronts
NAMED=np.nonzero((np.array([s['street'] for s in S])>0)&(SC<=5))[0];NTr=STRtree(SL[NAMED])
def near_street(x,z):
    k=NTr.query_nearest(shapely.points(x,z),max_distance=250,all_matches=False);return S[NAMED[k[0]]]['street'] if len(k) else 0
# ---- palettes and street ids of the houses, the same in every run
def tables():
    import re
    GEN=re.compile(r'улиц|просп|переул|бульвар|шоссе|тракт|проезд|микрорайон|мкр|аллея|площадь|дорога|трасса|кольц|тупик|квартал|станци|пос[её]лок|село|разъезд',re.I);base=['#dfd0a8','#d9c9a5','#e3d8bd','#cfc3a8','#d8b98a','#e0cdb0','#c9cbc4','#d5c1a0','#e6dfcd','#c8a98a','#e9e4d8','#d8c8a4','#b9795a','#c98f62','#e6d2a0','#cfd3cf','#a86f52','#efe9dc','#c9b48c','#bfc7c2'];rb=['#77756f','#5d6b62','#7a4038','#6d7278','#4f6a5c','#8a4a36','#6b3a30','#59626b','#3f5a4c','#7d7f80','#94553c','#8a8d90'];out=[]
    for key,b in(('wall',base),('roofc',rb)):
        c=collections.Counter(h[key] for h in HS);P=b+[k for k,n in c.most_common() if k not in b][:200];P=P[:len(b)+60];rgb=np.array([[int(p[q:q+2],16) for q in(1,3,5)] for p in P],float);m={k:int(np.argmin(((rgb-[int(k[q:q+2],16) for q in(1,3,5)])**2).sum(1))) for k in c};out.append((P,m))
    ST_=list(G['streets']);low={s.lower().replace('ё','е'):i for i,s in enumerate(ST_)};last=collections.defaultdict(set)
    for i,s in enumerate(ST_):
        if s and any(w in s.lower() for w in('улица','проспект','переулок','бульвар','шоссе')):last[' '.join(sorted(w for w in s.lower().replace('ё','е').split() if w not in('улица','проспект','переулок','бульвар','шоссе','ул.','имени')))].add(i)
    miss=0
    for h,c in zip(HS,HC):
        h['wc']=out[0][1][h['wall']];h['rc']=out[1][1][h['roofc']];n=tidy(h['street']);sid=0
        if n:
            k=n.lower().replace('ё','е');sid=low.get(k)
            if sid is None:
                q=last.get(' '.join(sorted(w for w in k.split() if w not in('улица','проспект','переулок','бульвар','шоссе','ул.','имени'))))
                sid=next(iter(q)) if q and len(q)==1 else len(ST_) if GEN.search(n) and not re.search(r'[«"]|ЖК|ТРЦ|ТЦ|АЗС|ТОО',n) else near_street(*c)
                if sid==len(ST_):ST_.append(n);miss+=1
                low[k]=sid
        elif h['num']:sid=near_street(*c)
        h['sid']=sid
    log('street names',len(ST_),'only in addresses',miss);return out[0][0],out[1][0],ST_
WALLC,ROOFC,STREETS=tables()
def run(t):
    try:
        t0=time.time();r=tile(*t);f=f'{RAW}/{t[0]}_{t[1]}.pkl'
        if r is None:
            if os.path.exists(f):os.remove(f)
        else:pickle.dump(r,open(f,'wb'),protocol=5)
        return t,time.time()-t0,None if r is None else(sum(map(len,r['sec'].values())),r['houses'],r['n'])
    except Exception as e:
        import traceback;return t,-1,traceback.format_exc()
if __name__=='__main__':
    a=[x for x in sys.argv[1:] if '=' not in x];pr=int(dict(x.split('=') for x in sys.argv[1:] if '=' in x).get('procs',1));os.makedirs(RAW,exist_ok=True);pickle.dump(dict(wall=WALLC,roof=ROOFC,streets=STREETS,shops=SHOPS),open(C+'/tables.pkl','wb'))
    area=shapely.buffer(CITY,250,quad_segs=2);shapely.prepare(area);i0,i1,j0,j1=map(int,a) if a else(X0//T,X1//T-1,Z0//T,Z1//T-1);todo=[(i,j) for j in range(j0,j1+1) for i in range(i0,i1+1) if area.intersects(shapely.box(i*T,j*T,i*T+T,j*T+T))];todo.sort(key=lambda t:t[0]**2+t[1]**2);log('tiles',len(todo));gc.collect();gc.freeze();t0=time.time();bad=0
    from multiprocessing import get_context
    it=map(run,todo) if pr==1 else get_context('fork').Pool(pr,maxtasksperchild=150).imap_unordered(run,todo,chunksize=2)
    for n,(t,s,r) in enumerate(it):
        if s<0:bad+=1;log('FAILED',t,r)
        elif n%50==0 or len(todo)<50:log(n,t,round(s,1),r,round(time.time()-t0))
    log('finished',round(time.time()-t0),'failed',bad)
