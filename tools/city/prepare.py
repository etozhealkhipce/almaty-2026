"""Step 4: osm.pkl + height.npy -> $CITY_CACHE/prep.pkl: houses, street pieces with heights, the graph, fences, points. Whole city, one process."""
import pickle,re,heapq,time,zlib,sys,collections,numpy as np,shapely
from shapely import STRtree
from lib import *
t0=time.time();log=lambda *a:print(round(time.time()-t0),*a,flush=True)
CL={'motorway':0,'trunk':0,'primary':1,'secondary':2,'tertiary':3,'residential':4,'unclassified':4,'living_street':4,'road':4,'service':5,'pedestrian':6,'footway':7,'cycleway':8,'path':9,'bridleway':9,'steps':10,'track':11}
RAW={'unpaved','gravel','dirt','ground','earth','sand','compacted','fine_gravel','grass','mud','pebblestone','rock','soil','dirt/sand','stone','woodchips'}
def num(v):
    m=re.match(r'\s*(\d+(?:[.,]\d+)?)',v or '');return float(m[1].replace(',','.')) if m else 0.
def rnd(i,k=0):return zlib.crc32(b'%d/%d'%(i,k))/2**32
D=pickle.load(open(C+'/osm.pkl','rb'));XZ=D['xz'];WAY={i:(t,ix) for i,t,ix in D['ways']};H=load_height();log('loaded',len(WAY))
def mpoly(r):
    a=[];b=[]
    for w,role in r[2]:
        if w in WAY and len(WAY[w][1])>1:(b if role=='inner' else a).append(shapely.LineString(XZ[WAY[w][1]]))
    f=lambda L:shapely.union_all([g for g in shapely.polygonize(L).geoms]) if L else shapely.Polygon()
    o=f(a)
    if b and not o.is_empty:o=shapely.difference(o,f(b))
    return o
def poly(ix):
    p=shapely.Polygon(XZ[ix]);return p if p.is_valid else shapely.make_valid(p,method='structure')
closed=lambda ix:len(ix)>3 and ix[0]==ix[-1]
RELG=[(r,mpoly(r)) for r in D['rels']];log('relations',len(RELG))
ADMIN={r[0]:(r[1].get('name:ru') or r[1].get('name'),g) for r,g in RELG if r[1].get('boundary')=='administrative'};CITY=ADMIN[2465058][1];log('city km2',CITY.area/1e6)
# ---- street names
STREETS=[''];SID={}
def street(n):
    n=tidy(n)
    if not n:return 0
    k=n.lower().replace('ё','е')
    if k not in SID:SID[k]=len(STREETS);STREETS.append(n)
    return SID[k]
NM=lambda t:t.get('name:ru') or t.get('name')
GEN=re.compile(r'улиц|просп|переул|бульвар|шоссе|тракт|проезд|микрорайон|мкр|аллея|площадь|набережн|дорога|трасса|кольц|тупик|квартал|серпантин|тропа|терренкур|маршрут|объезд|көшесі|даңғылы|станци|пос[её]лок|село|разъезд',re.I)
def proper(n,cls=5):
    """names of streets only: yard drives are often named after companies"""
    return n if n and (cls<=4 and not re.search(r'[A-Za-z«"]',n) or GEN.search(n) and not re.search(r'[«"]|ЖК|ТРЦ|ТЦ|АЗС|ТОО|завод|рын|база',n)) else None
# ---- houses
PRIV={'house','detached','semidetached_house','bungalow','cabin','terrace','farm','static_caravan','allotment_house'};GAR={'garage','garages','carport','shed','hut','greenhouse','service','barn','toilets','transformer_tower','stable','sty','cowshed','container','kiosk'}
IND={'industrial','warehouse','factory','hangar','manufacture','works','fire_station','train_station','transportation','depot'};SCH={'school','kindergarten','university','college','hospital','clinic','public','civic','government','sports_hall','sports_centre'};REL={'mosque','church','cathedral','chapel','temple','synagogue','monastery','religious'}
RS={'flat':0,'hipped':1,'gabled':2,'dome':3,'pyramidal':4,'onion':3,'half-hipped':1,'gambrel':2,'mansard':1,'skillion':0,'round':0,'side_hipped':1}
bl=[];HOUSETAG=('building','building:part')
def addb(i,t,g):
    for q in(g.geoms if hasattr(g,'geoms') else [g]):
        if q.geom_type=='Polygon' and q.area>7:bl.append([i,t,q])
for i,(t,ix) in WAY.items():
    if closed(ix) and (t.get('building','no')!='no' or 'building:part' in t):addb(i,t,poly(ix))
for r,g in RELG:
    if (r[1].get('building','no')!='no' or 'building:part' in r[1]) and not g.is_empty:addb(-r[0],r[1],g)
bl=[b for b in bl if b[1].get('building') not in('construction','collapsed','ruins','demolished')];log('building outlines',len(bl))
isp=np.array(['building:part' in b[1] and 'building' not in b[1] for b in bl]);G=np.array([b[2] for b in bl],object);A=shapely.area(G);tr=STRtree(G);a,b=tr.query(G,predicate='intersects');k=a!=b;a=a[k];b=b[k]
I=shapely.area(shapely.intersection(G[a],G[b],grid_size=.01));cov=np.zeros(len(bl));m=~isp[a]&isp[b]&(I>.6*A[b]);np.add.at(cov,a[m],I[m]);drop=(~isp)&(cov>.5*A);log('outlines replaced by parts',int(drop.sum()))
mh=np.array([num(b_[1].get('min_height')) or num(b_[1].get('building:min_level'))*3.1 for b_ in bl]);roofish=np.array([b_[1].get('building') in('roof','canopy') for b_ in bl])
CC=shapely.get_coordinates(shapely.centroid(G));same=(np.hypot(*(CC[a]-CC[b]).T)<1.2)&(np.abs(A[a]-A[b])<.3*A[a])&(I>.05*A[a]);m=(isp[a]==isp[b])&((I>.35*np.minimum(A[a],A[b]))|same)&(mh[a]==0)&(mh[b]==0)&~roofish[a]&~roofish[b]
tall=np.array([num(b_[1].get('height')) or (num(b_[1].get('building:levels')) or 0)*3.15+1.1 for b_ in bl]);hosts={}
for x,y in zip(a[m],b[m]):
    if drop[x] or drop[y]:continue
    if isp[x] and isp[y] and abs(tall[x]-tall[y])>1:# a tower on its podium is no double; of two equal outlines the taller one counts
        if min(A[x],A[y])>.9*max(A[x],A[y]):drop[x if tall[x]<tall[y] else y]=True
        elif A[x]<A[y] and tall[x]<tall[y]:drop[x]=True
        elif A[x]<A[y]:hosts.setdefault(x,[]).append(y)
        continue
    if (A[x],bl[x][0])<(A[y],bl[y][0]):drop[x]=True
for x,L in hosts.items():# it starts at the roof of what it stands on, so that no walls lie in one another
    L=[y for y in L if not drop[y] and shapely.area(shapely.intersection(G[x],G[y]))>.97*A[x]]
    if L and not drop[x]:bl[x][1]=dict(bl[x][1],min_height=str(round(max(tall[y] for y in L)-.3,1)))
log('towers on podiums',sum(not drop[x] for x in hosts))
lonely=isp.copy();lonely[b[~isp[a]&isp[b]&(I>.3*A[b])]]=False  # parts without a house of their own stay as they are
log('dropped with doubles',int(drop.sum()))
PAL=['#dfd0a8','#d9c9a5','#e3d8bd','#cfc3a8','#d8b98a','#e0cdb0','#c9cbc4','#d5c1a0','#e6dfcd','#c8a98a'];PALP=['#e9e4d8','#d8c8a4','#b9795a','#c98f62','#e6d2a0','#cfd3cf','#a86f52','#efe9dc','#c9b48c','#bfc7c2'];RP=['#5d6b62','#7a4038','#6d7278','#4f6a5c'];RPP=RP+['#8a4a36','#6b3a30','#59626b','#3f5a4c','#7d7f80','#94553c'];FLAT='#77756f'
from matplotlib.colors import CSS4_COLORS
def col(v):
    v=(v or '').strip().lower().replace(' ','');v=CSS4_COLORS.get(v.replace('_',''),v).lower()
    if re.fullmatch('#[0-9a-f]{3}',v):v='#'+''.join(c*2 for c in v[1:])
    return v if re.fullmatch('#[0-9a-f]{6}',v) else None
houses=[]
def style(i,t,g,a,part):
    b=t.get('building','yes') if not part else t.get('building:part','yes');lv=num(t.get('building:levels'));h=num(t.get('height'));known=lv or h
    if b in('roof','canopy'):h=min(h or 4.6,12);return dict(kind=0,lv=1,h=h,min=max(2.6,h-.5),roof=0,flags=3,wall='#c9cbc4',roofc='#8a8d90')
    if b in PRIV or(b=='yes' and a<230 and lv<3 and h<9 and not part) or(b=='residential' and a<260 and lv<3):k=5
    elif b in GAR:k=6
    elif b in IND:k=7
    elif b in SCH or t.get('amenity') in SCH:k=8
    elif b in REL or t.get('amenity')=='place_of_worship':k=9
    elif b in('retail','supermarket','mall','shop'):k=1
    elif b in('apartments','residential','dormitory'):k=3
    else:k=4
    if k==5 and b=='yes' and a<30:k=6
    if not known:lv=1 if k==6 else(1 if a<115 or rnd(i)<.5 else 2) if k==5 else 1 if k==7 else 5 if b=='apartments' else 1 if a<120 else 2 if a<350 else(2 if rnd(i)<.5 else 3) if b=='yes' else 2 if k in(1,8) else 3
    if not h:h=2.9 if k==6 and lv<=1 else 7.2+rnd(i,1)*2 if k==7 and lv<=1 else lv*3.15+1.1
    h=min(h,380.);lv=int(lv or max(1,round((h-1)/3.15)));lv=min(lv,70);mn=num(t.get('min_height')) or num(t.get('building:min_level'))*3.15
    if mn>=h:mn=0
    if k in(3,4,5) and lv>=8:k=2
    s=RS.get(t.get('roof:shape'))
    if s is None:s=0 if part or k in(6,2) else(1 if rnd(i,2)<.6 else 2) if k==5 else 3 if b=='mosque' and a<900 else(2 if a<1500 and rnd(i,2)<.5 else 0) if k==7 else 1 if(lv<=2 and a<500) or(lv<=5 and b=='apartments' and a<1400) else 0
    p=PALP if k==5 else PAL;w=col(t.get('building:colour')) or p[int(rnd(i,3)*len(p))];r=col(t.get('roof:colour')) or(FLAT if s==0 else (RPP if k==5 else RP)[int(rnd(i,4)*(10 if k==5 else 4))])
    f=(1 if mn else 0)|(2 if part and mn else 0)|(4 if t.get('historic') in('manor','building','house') and lv<3 else 0)|(8 if t.get('building:material')=='glass' or(k==2 and b in('office','commercial') and rnd(i,5)<.6) else 0)
    return dict(kind=k,lv=lv,h=round(h,1),min=mn,roof=s,flags=f,wall=w,roofc=r)
from scipy.spatial import cKDTree
small=np.array([(b_[1].get('building') in PRIV or b_[1].get('building')=='yes' and x<230 and 'building:levels' not in b_[1]) for b_,x in zip(bl,A)]);nn=cKDTree(CC[~drop]).query(CC,k=13,distance_upper_bound=120)[1];sm=np.r_[small[~drop],True];VILLA=sm[nn].mean(1)>.7
for j,(i,t,g) in enumerate(bl):
    if drop[j]:continue
    if VILLA[j] and t.get('building')=='yes' and 229<A[j]<430 and not num(t.get('building:levels')) and not num(t.get('height')) and 'shop' not in t and 'amenity' not in t:t=dict(t,building='house')
    g=shapely.simplify(g,.12);h=style(i,t,g,A[j],bool(isp[j]));sn=t.get('addr:street') or t.get('addr:place');h.update(id=i,g=g,a=float(A[j]),street=sn,num=(t.get('addr:housenumber') or '').strip()[:14] if h['flags']&2==0 else '',shop=t.get('shop') or t.get('amenity'))
    houses.append(h)
del bl,G,a,b,I;log('houses',len(houses),collections.Counter(KINDS[h['kind']] for h in houses))
# address points lying in houses without a number
HG=np.array([h['g'] for h in houses],object);htree=STRtree(HG);an=[(n,t) for n,t in D['tagged'] if 'addr:housenumber' in t]
if an:
    q,h_=htree.query(shapely.points(XZ[[n for n,_ in an]]),predicate='within');c=0
    for x,y in zip(q,h_):
        if not houses[y]['num']:t=an[x][1];houses[y]['num']=t['addr:housenumber'].strip()[:14];houses[y]['street']=t.get('addr:street') or t.get('addr:place') or houses[y]['street'];c+=1
    log('numbers from points',c,'of',len(an))
# ---- ways
cxx=(CENTRE[0]-300,CENTRE[1]+300,CENTRE[2]-300,CENTRE[3]+300)
def width(h,t,cls,link,near):
    l=num(t.get('lanes'));one=t.get('oneway') in('yes','-1','1') or h in('motorway','motorway_link')
    if link:return max(4.5,l*3.35) if l else 5.
    if cls<=3:
        if l:return 7.5 if l<=2 else min(l,10)*3.35
        return {0:14,1:14,2:14,3:13}[cls] if near or not one else 10.5
    if h=='residential':return (7.5 if l<=2 else l*3.35) if l else 7.
    if h=='living_street':return 6.
    if cls==4:return 7.5 if l else 7.
    return {5:4.4,6:7.,7:2.6,8:2.4,9:1.8,10:2.6,11:3.}[cls]
WS=[];areas=[]  # areas: (code, polygon)
for i,(t,ix) in WAY.items():
    h=t.get('highway')
    if not h or len(ix)<2:continue
    link=h.endswith('_link');cls=CL.get(h[:-5] if link else h)
    if cls is None or t.get('indoor')=='yes' or 'building:part' in t:continue
    if t.get('area')=='yes' and closed(ix):areas.append((1 if cls in(4,5) else 2,poly(ix)));continue
    tun=t.get('tunnel','no');pas=tun in('building_passage','passage') or t.get('covered') in('yes','arcade') and t.get('covered')!='arcade';tun=tun not in('no','building_passage','passage')
    if tun and cls>4:continue
    br=t.get('bridge','no') not in('no','');p=XZ[ix[0]];near=cxx[0]<p[0]<cxx[1] and cxx[2]<p[1]<cxx[3]
    one=t.get('oneway') in('yes','-1','1') or h in('motorway','motorway_link') or t.get('junction') in('roundabout','circular')
    if t.get('oneway')=='-1':ix=ix[::-1]
    sf=t.get('surface');raw=sf in RAW or(sf is None and cls in(9,11)) or t.get('tracktype') in('grade2','grade3','grade4','grade5');acc=t.get('access')
    priv=(acc in('private','no') and t.get('bicycle') not in('yes','designated','permissive') and t.get('foot') not in('yes','designated','permissive')) or t.get('motor_vehicle')=='private' and t.get('foot') in('no','private')
    f=(ONEWAY if one and cls<=5 else 0)|(LINK if link else 0)|(UNPAVED if raw else 0)|(LIT if t.get('lit')=='yes' else 0)|(PRIVATE if priv else 0)|(FOOT if cls>=6 and cls!=11 else 0)
    w=min(width(h,t,cls,link,near),25.);WS.append(dict(id=i,cls=cls,f=f,w=w,lanes=max(1,round(w/3.35)) if cls<=4 else 1,street=street(proper(NM(t),cls)) if cls<=9 else 0,ix=ix,br=br,tun=tun,pas=pas,layer=int(num(t.get('layer','').lstrip('-')))*(-1 if t.get('layer','').startswith('-') else 1),sw=t.get('sidewalk')))
for r,g in RELG:
    if 'highway' in r[1] and not g.is_empty:areas.append((2 if CL.get(r[1]['highway'],7) not in(4,5) else 1,g))
log('ways',len(WS),'streets named',len(STREETS))
# ---- streets off the ground
STEP=5.8;WL=np.array([shapely.LineString(XZ[w['ix']]) for w in WS],object);wtree=STRtree(WL)
RAIL=[(0 if t['railway'] in('rail','light_rail','narrow_gauge','preserved') else 1,shapely.LineString(XZ[ix])) for i,(t,ix) in WAY.items() if t.get('railway') in('rail','light_rail','tram','narrow_gauge') and t.get('tunnel','no')=='no' and len(ix)>1]
rtree=STRtree([g for _,g in RAIL]);br=[k for k,w in enumerate(WS) if w['br']];tn=[k for k,w in enumerate(WS) if w['tun']];over=collections.defaultdict(set);railx=set()
def realx(a,b):  # crossing away from shared nodes
    p=shapely.intersection(WL[a],WL[b]);s=np.intersect1d(WS[a]['ix'],WS[b]['ix'])
    if p.is_empty:return False
    return len(s)==0 or shapely.distance(p,shapely.multipoints(XZ[s]))>1 or (hasattr(p,'geoms') and len(p.geoms)>len(s))
for k in br:
    for j in wtree.query(WL[k],predicate='crosses'):
        o=WS[j]
        if j!=k and(o['cls']<=5) and not o['tun'] and not(o['br'] and o['layer']>=WS[k]['layer']) and realx(k,j):over[k].add(int(j))
    if len(rtree.query(WL[k],predicate='crosses')):railx.add(k)
lev={}
def level(k,d=0):
    if k not in lev:lev[k]=0;lev[k]=max([1+level(j,d+1) if WS[j]['br'] else 1 for j in over[k]]+([1] if k in railx else [0])) if d<6 else 1
    return lev[k]
for k in br:level(k)
def chains(L):  # ways joined end to end
    e=collections.defaultdict(list);par={k:k for k in L}
    def f(x):
        while par[x]!=x:x=par[x]
        return x
    for k in L:
        for n in(WS[k]['ix'][0],WS[k]['ix'][-1]):e[int(n)].append(k)
    for v in e.values():
        for q in v[1:]:par[f(q)]=f(v[0])
    o=collections.defaultdict(list)
    for k in L:o[f(k)].append(k)
    return list(o.values())
up={};down={}
for c in chains(br):
    m=max(lev[k] for k in c)
    if m:
        for k in c:up[k]=STEP
for _ in range(4):  # a bridge over a raised bridge goes one floor higher, with its neighbours of the same layer
    ch=0
    for c in chains(br):
        for k in c:
            if k in up:
                need=max([up.get(j,0)+STEP for j in over[k] if WS[j]['br']],default=0)
                if need>up[k]+.1:
                    for q in c:
                        if WS[q]['layer']==WS[k]['layer'] and up.get(q,0)<need:up[q]=need;ch+=1
    if not ch:break
for c in chains(tn):
    if any(any(WS[j]['cls']<=5 and not WS[j]['tun'] and realx(k,j) for j in wtree.query(WL[k],predicate='crosses') if j!=k) or len(rtree.query(WL[k],predicate='crosses')) for k in c) and sum(WL[k].length for k in c)<900:
        for k in c:down[k]=5.2
    else:
        for k in c:WS[k]['cls']=99  # long or senseless tunnels are not drawn
log('bridges',len(br),'raised',len(up),'tunnels',len(tn),'cuttings',len(down),'max level',max(up.values(),default=0)/STEP)
cat=np.concatenate([w['ix'] for w in WS]);own=np.repeat(np.arange(len(WS)),[len(w['ix']) for w in WS]);pos=np.concatenate([np.arange(len(w['ix'])) for w in WS]);o=np.argsort(cat,kind='stable');cs,os_,ps=cat[o],own[o],pos[o]
def at(n):
    a,b=np.searchsorted(cs,[n,n+1]);return zip(os_[a:b].tolist(),ps[a:b].tolist())
GR=lambda c:.05 if c<=4 else .08 if c==5 or c==11 else .5 if c==10 else .1
def spread(src,cls):
    off={};h=[]
    for k,v in src.items():
        for n in WS[k]['ix'].tolist():
            if off.get(n,0)<v:off[n]=v;heapq.heappush(h,(-v,n))
    while h:
        v,n=heapq.heappop(h);v=-v
        if off[n]>v:continue
        for k,p in at(n):
            w=WS[k]
            if w['cls']>cls or w['tun']!=(src is down) and w['tun']:continue
            for q in(p-1,p+1):
                if 0<=q<len(w['ix']):
                    m=int(w['ix'][q]);d=float(np.hypot(*(XZ[m]-XZ[n])));u=v-d*GR(w['cls'])
                    if u>.02 and off.get(m,0)<u-1e-6:off[m]=u;heapq.heappush(h,(-u,m))
    return off
def pins(pairs,src):
    """the street that passes under a bridge or over a tunnel stays on the ground there: both ends of the crossing segment"""
    own_=set(int(n) for k in src for n in WS[k]['ix']);pin=set()
    for k,j in pairs:
        ix=WS[j]['ix'];P=XZ[ix];g=shapely.linestrings(np.stack([P[:-1],P[1:]],1))
        for q in np.nonzero(shapely.intersects(g,WL[k]))[0]:pin|={int(ix[q]),int(ix[q+1])}
    return pin-own_
def held(off,pin):
    """heights go down to 0 at the pinned nodes, evenly over the way that is left"""
    d={n:0. for n in pin};h=[(0.,n) for n in pin];heapq.heapify(h)
    while h:
        v,n=heapq.heappop(h)
        if d[n]<v or v>160:continue
        for k,p in at(n):
            w=WS[k]
            for q in(p-1,p+1):
                if 0<=q<len(w['ix']):
                    m=int(w['ix'][q]);u=v+float(np.hypot(*(XZ[m]-XZ[n])))
                    if m in off and u<d.get(m,1e9):d[m]=u;heapq.heappush(h,(u,m))
    c=0
    for n in list(off):
        if n in d and off[n]<=STEP:
            b=(STEP-off[n])/.05;v=STEP*d[n]/(d[n]+b+1e-6)
            if v<off[n]:off[n]=v;c+=1
    return c
UP=spread(up,11);DN=spread(down,4)
PU=pins([(k,j) for k in up for j in over[k] if j not in up],up);PD=pins([(k,int(j)) for k in down for j in wtree.query(WL[k],predicate='crosses') if j!=k and WS[j]['cls']<=5 and not WS[j]['tun'] and realx(k,j)],down);NU={int(n) for k in up for n in WS[k]['ix']};ND={int(n) for k in down for n in WS[k]['ix']};PU|=ND-NU;PD|=NU-ND;log('pinned',len(PU),len(PD),'lowered to them',held(UP,PU),held(DN,PD))
ease=lambda v:np.where(v>0,STEP*(np.floor(v/STEP)+(lambda f:f*f*(3-2*f))(v/STEP-np.floor(v/STEP))),0.)
log('nodes raised',len(UP),'lowered',len(DN))
def profile(k,ix):
    """points and offsets over the ground; extra points where the height changes"""
    P=XZ[ix];w=WS[k]
    U_=np.array([UP.get(int(n),0.) for n in ix]);D_=np.array([DN.get(int(n),0.) if w['cls']<=4 else 0. for n in ix])
    if not U_.any() and not D_.any():return P,None
    if k in up:return P,ease(np.full(len(P),up[k]))
    if k in down:return P,-ease(np.full(len(P),STEP))*5.2/STEP
    X=[P[0]];O=[(U_[0],D_[0])];g=GR(w['cls'])
    for i in range(len(P)-1):
        L=float(np.hypot(*(P[i+1]-P[i])));m=max(1,int(np.ceil(L/7))) if U_[i:i+2].any() or D_[i:i+2].any() else 1
        for s in range(1,m+1):
            d=L*s/m;X.append(P[i]+(P[i+1]-P[i])*s/m);O.append(tuple(V[i]+(V[i+1]-V[i])*s/m if abs(V[i]-V[i+1])>g*L else max(0.,V[i]-g*d,V[i+1]-g*(L-d)) for V in(U_,D_)))
    O=np.array(O);return np.array(X),ease(O[:,0])-ease(O[:,1]*STEP/5.2)*5.2/STEP
# ---- gates
SHUT={'kissing_gate','turnstile','stile','full-height_turnstile','hampshire_gate'};gates=[];shut=set()
for n,t in D['tagged']:
    b=t.get('barrier')
    if b in('gate','swing_gate','sally_port','wicket_gate','lift_gate','bollard','block','sliding_gate','height_restrictor') or b in SHUT:
        k=1 if b in('lift_gate','height_restrictor') else 2 if b in('bollard','block') else 3 if b in SHUT or b=='wicket_gate' else 0
        op=not(b in SHUT or(k in(0,3) and(t.get('access') in('private','no') or t.get('locked')=='yes')))
        gates.append([n,k,op])
        if not op:shut.add(n)
# ---- pieces between crossings
use=np.zeros(len(XZ),np.int16);np.add.at(use,cat,1);S=[]
for k,w in enumerate(WS):
    if w['cls']==99:continue
    ix=w['ix'];ix=ix[np.r_[True,ix[1:]!=ix[:-1]]]
    if len(ix)<2:continue
    c=[0]+[i for i in range(1,len(ix)-1) if use[ix[i]]>1 or int(ix[i]) in shut]+[len(ix)-1]
    for a,b in zip(c[:-1],c[1:]):
        P,off=profile(k,ix[a:b+1]);Q=np.round(P/U).astype(np.int32);keep=np.r_[True,(np.diff(Q,axis=0)!=0).any(1)];Q=Q[keep];off=None if off is None or not np.abs(off).max()>.03 else off[keep]
        if len(Q)<2:continue
        na=(int(ix[a]),k) if int(ix[a]) in shut else int(ix[a]);nb=(int(ix[b]),k) if int(ix[b]) in shut else int(ix[b])
        S.append(dict(k=k,P=Q,off=off,a=na,b=nb,cls=w['cls'],f=w['f']|(BRIDGE if w['br'] else 0)|(TUNNEL if w['tun'] else 0),w=w['w'],lanes=w['lanes'],street=w['street'],sw=w['sw'],pas=w['pas'],up=k in up,down=k in down))
log('pieces',len(S))
# ---- streets against houses
SL=np.array([shapely.LineString(s['P']*U) for s in S],object);q,h_=htree.query(SL,predicate='intersects');dead=set();cut=collections.defaultdict(list);block=np.zeros(len(S),bool);n1=0
L=shapely.length(shapely.intersection(SL[q],HG[h_]))
for s,h,l in zip(q.tolist(),h_.tolist(),L):
    e=S[s];o=houses[h]
    if o['min']>2.4 or l<.6 or(e['off'] is not None and np.abs(e['off']).max()>2.5):continue
    if e['pas']:cut[h].append(s)
    elif e['cls']<=4 and not e['f']&PRIVATE:dead.add(h)
    else:block[s]=True
new=[]
for h,ss in cut.items():
    if h in dead:continue
    o=houses[h];b=shapely.union_all([shapely.buffer(SL[s],max(3.4,min(S[s]['w'],6.)+.4)/2,cap_style='square') for s in ss]);x=shapely.intersection(o['g'],b);y=shapely.difference(o['g'],b);dead.add(h);first=True;hi=min(4.,o['h']-.5)
    for g,part in((y,0),(x,1)):
        for p in(g.geoms if hasattr(g,'geoms') else [g]):
            if p.geom_type!='Polygon' or p.area<4:continue
            c=dict(o,g=p,a=float(p.area))
            if part:c.update(min=hi,flags=o['flags']|3,num='')
            elif not first:c['num']=''
            first=first and part;new.append(c)
houses=[h for i,h in enumerate(houses) if i not in dead]+new;HG=np.array([h['g'] for h in houses],object);htree=STRtree(HG);log('houses on streets dropped or cut',len(dead),'arches',len(cut),'blocked pieces',int(block.sum()),'houses now',len(houses))
# ---- graph
def grade(s):
    """steepest and mean slope over 20 m (8 m on ramps)"""
    P=s['P']*U;l=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];n=max(1,round(l[-1]/(20 if s['off'] is None else 8)));d=np.linspace(0,l[-1],n+1);y=H(np.interp(d,l,P[:,0]),np.interp(d,l,P[:,1]))
    if s['off'] is not None:y=y+np.interp(d,l,s['off'])
    g=np.abs(np.diff(y))/(l[-1]/n);return float(g.max()),float(g.mean())
GRD=np.array([grade(s) for s in S]);wild=np.array([s['cls'] in(6,7,8,9,11) and s['off'] is None for s in S])
# steep paths and tracks are a class of their own, 12: in the graph, with their slope, but no address depends on them
trail=wild&(GRD[:,0]>.23)&(GRD[:,0]<=float(os.environ.get('CITY_TRAIL_MAX','1')));cliff=wild&(GRD[:,0]>.23)&~trail
for i in np.nonzero(trail)[0]:S[i]['slope']=(round(GRD[i,0]*100),round(GRD[i,1]*100))
steep=cliff|np.array([s['off'] is not None and g>(.23 if s['cls'] in(6,7,8,9,11) else .28) for s,g in zip(S,GRD[:,0])]);log('trails',int(trail.sum()),'km',round(sum(float(SL[i].length) for i in np.nonzero(trail)[0])/1000),'too steep even for them',int(steep.sum()))
area=shapely.buffer(CITY,250,quad_segs=2);shapely.prepare(area);TB=shapely.union_all([shapely.box(i*T,j*T,i*T+T,j*T+T) for i in range(X0//T,X1//T) for j in range(Z0//T,Z1//T) if area.intersects(shapely.box(i*T,j*T,i*T+T,j*T+T))]);shapely.prepare(TB)  # the same tiles as in tiles.py: no routes where there is no map
ride=np.array([s['cls']!=10 and not s['f']&PRIVATE for s in S])&~block&~steep&shapely.contains(TB,SL);key={};E=[]
for i,s in enumerate(S):
    if ride[i]:E.append((key.setdefault(s['a'],len(key)),key.setdefault(s['b'],len(key)),i))
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
E=np.array(E);TR=trail[E[:,2]]
def main_part(m):
    n,lab=connected_components(coo_matrix((np.ones(int(m.sum())),(E[m,0],E[m,1])),shape=(len(key),)*2),directed=False);return lab==np.argmax(np.bincount(lab[E[m,0]]))
core=main_part(~TR);every=main_part(np.ones(len(E),bool));length=np.array([float(SL[i].length) for i in E[:,2]])/1000
ok=every[E[:,0]];base=core[E[:,0]]&~TR  # base: reached without a trail. Only from there to doors and shops
for i in E[base,2]:S[i]['core']=True
log('graph edges kept',int(ok.sum()),'of',len(E),'km',round(length[ok].sum()),'lost km',round(length[~ok].sum()),'| trails km',round(length[ok&TR].sum()),'only over trails km',round(length[ok&~TR&~base].sum()))
for i in E[ok&TR,2]:S[i]['cls']=12
E=E[ok]
def morton(x,z):
    x=int(x)+(1<<20);z=int(z)+(1<<20);r=0
    for i in range(21):r|=(x>>i&1)<<(2*i)|(z>>i&1)<<(2*i+1)
    return r
used=np.unique(E[:,:2]);co=np.zeros((len(key),2),np.int32)
for s,(a,b,i) in zip((S[i] for i in E[:,2]),E):co[a]=s['P'][0];co[b]=s['P'][-1]
order=sorted(used.tolist(),key=lambda n:morton(co[n][0]//64,co[n][1]//64));nid={n:i for i,n in enumerate(order)};nodes=co[order]
el=sorted(((nid[a],nid[b],i) for a,b,i in E.tolist()),key=lambda e:(e[0],e[1]));
for j,(a,b,i) in enumerate(el):S[i]['e']=j;S[i]['na']=a;S[i]['nb']=b
# ---- room for the rider: a wall is never nearer to the middle of a way of the graph than this
gi=np.array([i for i,s in enumerate(S) if 'e' in s]);half=np.array([1.7 if S[i]['cls']<=4 else 1.4 if S[i]['cls'] in(5,11) else 1.1 for i in gi]);q,h_=htree.query(SL[gi],predicate='dwithin',distance=half);by=collections.defaultdict(list)
for x,y in zip(q.tolist(),h_.tolist()):
    s=S[gi[x]];o=houses[y]
    if o['min']>2.4:continue
    if s['off'] is not None:
        P=s['P']*U;l=np.r_[0,np.cumsum(np.hypot(*np.diff(P,axis=0).T))];v=float(np.interp(SL[gi[x]].project(HG[y].centroid),l,s['off']))
        if v>o['h']-.3 or v<-3.5:continue
    by[y].append(shapely.buffer(SL[gi[x]],half[x]+.05,quad_segs=2))
new=[];gone=0
for y,b in by.items():
    o=houses[y];g=shapely.difference(o['g'],shapely.union_all(b));P=sorted((p for p in getattr(g,'geoms',[g]) if p.geom_type=='Polygon' and p.area>6),key=lambda p:-p.area)
    if sum(p.area for p in P)<.35*o['a']:gone+=1;continue
    for k,p in enumerate(P):
        p=shapely.simplify(p,.1);c=dict(o,g=p,a=float(p.area))
        if k:c['num']=''
        new.append(c)
houses=[h for i,h in enumerate(houses) if i not in by]+new;HG=np.array([h['g'] for h in houses],object);log('houses cut back from ways',len(by),'gone',gone,'now',len(houses))
# ---- lanes between private houses are as wide as the houses let them be: 3.5 m at least, one width for the whole way
wk_=collections.defaultdict(list)
for i,s in enumerate(S):
    if s['cls']==4 and s['w'] in(6.,7.) and s['off'] is None and not s['f']&LINK and not(cxx[0]<s['P'][0][0]*U<cxx[1] and cxx[2]<s['P'][0][1]*U<cxx[3]):wk_[s['k']].append(i)
low=np.array([h['min']<2.4 for h in houses]);lt=STRtree(HG[low]);narrow=0
for k,I in wk_.items():
    q=[]
    for i in I:l=float(SL[i].length);q.append(shapely.line_interpolate_point(SL[i],np.linspace(0,l,max(2,int(l/8)+1))))
    q=np.concatenate(q);a_,d=lt.query_nearest(q,max_distance=6,return_distance=True,all_matches=False);v=np.full(len(q),6.);v[a_[0]]=d;w=2*(float(np.percentile(v,12))-.7)
    if w<S[I[0]]['w']-.2:
        w=round(max(3.5,w),1);narrow+=1
        for i in I:S[i]['w']=w;S[i]['lanes']=max(1,round(w/3.35))
log('lanes narrowed between houses',narrow,'of',len(wk_))
# ---- fences: open where a way goes through or runs along
FK={'fence':0,'wall':1,'city_wall':1,'retaining_wall':1,'hedge':2,'guard_rail':3,'jersey_barrier':3,'handrail':3};FH={0:18,1:22,2:12,3:8,4:20};fl=[]
for i,(t,ix) in WAY.items():
    k=FK.get(t.get('barrier'))
    if k is None or len(ix)<2:continue
    if t.get('barrier')=='fence' and t.get('fence_type') in('metal','metal_sheet','corrugated_metal','concrete','wood','panel','brick'):k=4 if 'metal' in t['fence_type'] else 1
    h=num(t.get('height'));fl.append((k,int(min(60,h*10)) if h else FH[k],shapely.LineString(XZ[ix])))
FL=np.array([f[2] for f in fl],object);free=np.array([i for i in range(len(S)) if ride[i] and not(S[i]['off'] is not None and np.abs(S[i]['off']).min()>2.6)]);ft=STRtree(SL[free]);q,j=ft.query(FL,predicate='dwithin',distance=.9);by=collections.defaultdict(list)
for x,y in zip(q.tolist(),j.tolist()):by[x].append(int(free[y]))
gp={n:g for g in gates for n in[g[0]]};fences=[];opened=0
for i,(k,h,g) in enumerate(fl):
    if i in by:
        c=[shapely.buffer(SL[s],.9,cap_style='flat') for s in by[i]]
        for s in by[i]:
            p=shapely.intersection(SL[s],g)
            if not p.is_empty:c.append(shapely.buffer(p,max(1.3,S[s]['w']/2+.4)));opened+=1
        g=shapely.difference(g,shapely.union_all(c))
    for p in(g.geoms if hasattr(g,'geoms') else [g]):
        if p.length>.4:fences.append((k,h,np.round(shapely.get_coordinates(p)/U).astype(np.int32)))
log('fences',len(fl),'->',len(fences),'openings',opened)
# gates: direction across the way
sn=collections.defaultdict(list)
for i,s in enumerate(S):
    for e,n in((0,s['a']),(1,s['b'])):sn[n[0] if isinstance(n,tuple) else n].append((i,e))
wn={g[0]:g for g in gates};GT=[]
for n,k,op in gates:
    p=XZ[n];hit=[(o_,p_) for o_,p_ in at(n) if WS[o_]['cls']<=11]
    if hit:
        w=WS[hit[0][0]];i=hit[0][1];ix=w['ix'];a,b=XZ[ix[max(0,i-1)]],XZ[ix[min(len(ix)-1,i+1)]];d=b-a;l=np.hypot(*d) or 1;GT.append((p,(-d[1]/l,d[0]/l),k,min(25,max(1.2,w['w']+.4)),op))
# ---- the rest: cover, water, rails, points
cover=[(1 if c==1 else 2,g) for c,g in areas]
def kind(t):
    n,l,u,a=t.get('natural'),t.get('leisure'),t.get('landuse'),t.get('amenity')
    if n=='water' or t.get('waterway') in('riverbank','dock') or u in('reservoir','basin') or l=='swimming_pool':return 5
    if a=='parking' and t.get('parking','surface') in('surface','yes','street_side','lane') :return 101
    if t.get('place')=='square':return 2
    if l in('pitch','playground','track','fitness_station'):return 8
    if n in('wood',) or u in('forest','orchard'):return 11
    if n in('bare_rock','scree','sand','glacier','shingle','rock'):return 12
    if u in('farmland','meadow','brownfield','railway','quarry','landfill','construction','greenfield') or n in('grassland','heath','fell','tundra'):return 10
    if l in('park','garden') or u in('recreation_ground','village_green'):return 0
for i,(t,ix) in WAY.items():
    if closed(ix) and 'building' not in t and 'highway' not in t:
        k=kind(t)
        if k is not None:
            g=poly(ix)
            if not g.is_empty:cover.append((k,g))
for r,g in RELG:
    if 'building' not in r[1] and 'highway' not in r[1] and not g.is_empty:
        k=kind(r[1])
        if k is not None:cover.append((k,g))
rivers=[]
for i,(t,ix) in WAY.items():
    w=t.get('waterway')
    if w in('river','stream','canal','ditch','drain') and t.get('tunnel','no')=='no' and len(ix)>1:
        d={'river':9.,'stream':2.6,'canal':7.,'ditch':.8,'drain':.8}[w];rivers.append((w,min(60,num(t.get('width')) or d),shapely.LineString(XZ[ix]),NM(t)))
for i,(t,ix) in WAY.items():
    if t.get('aerialway') in('gondola','cable_car','chair_lift','mixed_lift') and len(ix)>1:RAIL.append((2,shapely.LineString(XZ[ix])))
rows=[(1 if t.get('leaf_type')=='needleleaved' else 0,shapely.LineString(XZ[ix])) for i,(t,ix) in WAY.items() if t.get('natural')=='tree_row' and len(ix)>1]
trees=[(n,3 if t.get('leaf_type')=='needleleaved' else -1) for n,t in D['tagged'] if t.get('natural')=='tree']
cross=[n for n,t in D['tagged'] if t.get('highway')=='crossing' or t.get('railway')=='crossing' and False];sig=[n for n,t in D['tagged'] if t.get('highway')=='traffic_signals' or t.get('crossing')=='traffic_signals'];stops=[n for n,t in D['tagged'] if t.get('highway')=='bus_stop'];lamps=[n for n,t in D['tagged'] if t.get('highway')=='street_lamp']
ent=[n for n,t in D['tagged'] if 'entrance' in t and t.get('entrance') not in('emergency','garage','exit')]
AM={'cafe','restaurant','fast_food','pharmacy','bank','bar','dentist','pub','ice_cream','post_office','fuel','clinic'};shops=[]
def sk(t):
    k=t.get('shop');return k if k and k not in('no','vacant','yes') else t.get('amenity') if t.get('amenity') in AM else 'convenience' if k=='yes' else None
for n,t in D['tagged']:
    if sk(t):shops.append((sk(t),XZ[n]))
for i,(t,ix) in WAY.items():
    if sk(t) and closed(ix):shops.append((sk(t),XZ[ix[:-1]].mean(0)))
jn=collections.defaultdict(lambda:[set(),0.,0])
for w in WS:
    if w['cls']<=4:
        for n in set(w['ix'].tolist()):
            if use[n]>1:j=jn[n];j[0].add(w['street'] or -w['id']);j[1]=max(j[1],w['w']);j[2]+=1
junc=[(n,j[1]) for n,j in jn.items() if len(j[0])>1]
ns=[g for h in houses for g in[(h['street'],h['num'])]];numb=sum(1 for s,n in ns if n);log('numbered',numb,'with street',sum(1 for s,n in ns if n and s),'cover',len(cover),'shops',len(shops),'stops',len(stops),'crossings',len(cross),'junctions',len(junc),'entrances',len(ent))
pickle.dump(dict(city=CITY.wkb,admin={i:(n,g.wkb) for i,(n,g) in ADMIN.items()},streets=STREETS,houses=[dict(h,g=h['g'].wkb) for h in houses],segs=S,nodes=nodes,edges=[(a,b,i) for a,b,i in el],fences=fences,gates=GT,cover=[(k,g.wkb) for k,g in cover],rivers=[(a,b,g.wkb,n) for a,b,g,n in rivers],rails=[(k,g.wkb) for k,g in RAIL],rows=[(k,g.wkb) for k,g in rows],trees=[(XZ[n],k) for n,k in trees],cross=XZ[cross],signals=XZ[sig],stops=XZ[stops],lamps=XZ[lamps],entr=XZ[ent],shops=shops,junc=[(XZ[n],w) for n,w in junc]),open(C+'/prep.pkl','wb'),protocol=5);log('prep.pkl',os.path.getsize(C+'/prep.pkl')>>20,'MB')
