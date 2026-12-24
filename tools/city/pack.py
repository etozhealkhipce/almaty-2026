"""Step 6: raw tiles + prep.pkl -> public/city. python pack.py"""
import pickle,glob,re,json,datetime,shutil,sys,numpy as np,shapely
from shapely import STRtree
from lib import *
def main():
    G=pickle.load(open(C+'/prep.pkl','rb'));tb=pickle.load(open(C+'/tables.pkl','rb'));tiles=sorted((int(m[2]),int(m[1]),f) for f in glob.glob(RAW+'/*.pkl') for m in[re.search(r'(-?\d+)_(-?\d+)\.pkl$',f)])
    shutil.rmtree(OUT+'/t',ignore_errors=True);os.makedirs(OUT+'/t');q=lambda v:round(v/U);stuck={(round(x,1),round(z,1)) for f in glob.glob(C+'/stuck*.json') for x,z in json.load(open(f))};bad=lambda a,x,z:a and any((round(x+i*.05,1),round(z+j*.05,1)) in stuck for i in(-1,0,1) for j in(-1,0,1));A=Buf();F=Buf();na=nf=lost=lostf=deco=0;TL=[];far=[];cnt={};S=G['segs'];recs=[[],[]]
    for j,i,f in tiles:
        r=pickle.load(open(f,'rb'));ox,oz=i*T,j*T;sec=dict(r['sec']);b=Buf();n=0;d=[e for e in r['doors'] if e[5]!='lost'];lost+=len(r['doors'])-len(d);b.v(len(d))
        for h,x,z,u,v,a in d:
            b.v(h).pt(q(x-ox),q(z-oz)).ang(u,v)
            if bad(a,x,z):a=None;lost+=1
            if a:na+=1;b.v(na);recs[0].append((x,z,u,v,None)+a)
            else:b.v(0);deco+=1
        if d:sec[14]=b.b
        b=Buf().v(len(r['fronts']))
        for h,x,z,u,v,k,a in r['fronts']:
            b.v(h).pt(q(x-ox),q(z-oz)).ang(u,v).u8(k)
            if bad(a,x,z):a=None
            if a:nf+=1;b.v(nf);recs[1].append((x,z,u,v,k)+a)
            else:b.v(0);lostf+=1
        if r['fronts']:sec[15]=b.b
        z=pack('ACT1',sorted(sec.items()));open(f'{OUT}/t/{i}_{j}.bin','wb').write(z);TL.append([i,j,len(z),r['houses']]);far+=r['far']
        for k,v in r['n'].items():cnt[k]=cnt.get(k,0)+v
    def adr(L,kind):
        b=Buf().v(len(L))
        for x,z,u,v,k,sid,num,e,o,p in L:
            b.pt(q(x),q(z)).ang(u,v)
            if kind:b.u8(k)
            b.v(sid).str(num).v(e).v(round(o*10)).v(round(p*10))
        return b
    sizes={}
    def wr(n,d):open(OUT+'/'+n,'wb').write(d);sizes[n]=len(d)
    wr('addr.bin',pack('ACA1',[(1,adr(recs[0],0)),(2,adr(recs[1],1))]))
    # graph
    N=G['nodes'];b=Buf().v(len(N))
    for x,z in N.tolist():b.pt(x,z)
    e=Buf().v(len(G['edges']));la=0;km=0.
    for a,c,k in G['edges']:
        s=S[k];P=s['P'];L=float(np.hypot(*np.diff(P*U,axis=0).T).sum());km+=L;e.s(a-la).s(c-a).u8(s['cls']).u8(s['f']).v(round(s['w']*10)).u8(s['lanes']).v(s['street']).v(round(L*10)).v(len(P)-2);la=a
        for d in np.diff(P[:-1],axis=0).tolist():e.s(d[0]).s(d[1])
    t=Buf();TL_=[(n,S[k]['slope']) for n,(a,c,k) in enumerate(G['edges']) if S[k]['cls']==12];t.v(len(TL_));la=0
    for n,(m,g) in TL_:t.v(n-la).u8(m).u8(g);la=n
    t2=Buf();ON=[n for n,(a,c,k) in enumerate(G['edges']) if S[k]['cls']!=12 and not S[k].get('core')];t2.v(len(ON));la=0
    for n in ON:t2.v(n-la);la=n
    wr('graph.bin',pack('ACG1',[(1,b),(2,e),(3,t),(4,t2)]))
    h=np.round(np.load(C+'/height.npy')/.02).astype(np.int64);d=h.copy();d[:,1:]-=h[:,:-1];d[1:]-=h[:-1];d[1:,1:]+=h[:-1,:-1];b=Buf().v(h.shape[1]).v(h.shape[0]).s(X0).s(Z0).v(CELL)
    for v in d.ravel().tolist():b.s(v)
    wr('height.bin',pack('ACH1',[(1,b)]))
    # overview
    I=lambda g:np.round(shapely.get_coordinates(g)).astype(int).tolist();groups={};km_c={}
    for s in S:
        l=float(np.hypot(*np.diff(s['P']*U,axis=0).T).sum())/1000;km_c[CLASSES[s['cls']]]=km_c.get(CLASSES[s['cls']],0)+l
        if s['cls']<=4 and not s['f']&PRIVATE and ('e' in s or s['cls']<4):groups.setdefault((s['cls'],s['street']),[]).append(shapely.LineString(s['P']*U))
    ro=[]
    for (c,st),L in sorted(groups.items()):
        m=shapely.line_merge(shapely.multilinestrings(L))
        for g in(m.geoms if hasattr(m,'geoms') else [m]):
            if g.length>(120 if c==4 else 25):ro.append((c,st,I(shapely.simplify(g,6 if c<4 else 9))))
    b=Buf().v(len(ro))
    for c,s,P in ro:b.u8(c).v(s).run(P)
    ar=[]
    for k,code,mn,tol in((0,0,4000,8),(1,5,2500,6),(2,11,15000,15)):
        g=shapely.union_all([shapely.buffer(shapely.from_wkb(w),1) for c,w in G['cover'] if c==code]);ar+=[(k,shapely.simplify(p,tol)) for p in getattr(g,'geoms',[g]) if p.area>mn]
    cells=np.unique(np.array([np.floor(shapely.from_wkb(x['g']).centroid.coords[0]).astype(int)//64 for x in G['houses'] ]),axis=0);g=shapely.buffer(shapely.buffer(shapely.union_all([shapely.box(x*64,z*64,x*64+64,z*64+64) for x,z in cells]),48,join_style='mitre'),-48,join_style='mitre');ar+=[(3,shapely.simplify(shapely.Polygon(p.exterior,[r for r in p.interiors if shapely.Polygon(r).area>40000]),30)) for p in g.geoms if p.area>30000]
    a=Buf().v(len(ar))
    def rr(b,p):
        R=[p.exterior]+list(p.interiors);b.v(len(R))
        for r in R:b.run(I(r)[:-1])
    for k,p in ar:a.u8(k);rr(a,p)
    ri=[(w,I(shapely.simplify(shapely.from_wkb(g),8))) for k,w,g,n in G['rivers'] if k in('river','canal')];rv=Buf().v(len(ri))
    for w,P in ri:rv.v(max(1,round(w))).run(P)
    ds=[(n,shapely.from_wkb(g)) for i,(n,g) in G['admin'].items() if i!=2465058];dd=Buf().v(len(ds))
    for n,g in ds:
        g=max(getattr(g,'geoms',[g]),key=lambda p:p.area);c=max((shapely.intersection(g,shapely.box(-20000,-17000,20000,9000))).representative_point().coords);dd.str(n).s(round(c[0])).s(round(c[1]));rr(dd,shapely.simplify(g,25))
    m=shapely.line_merge(shapely.union_all([shapely.from_wkb(g) for k,g in G['rails'] if k==0]));L=[I(shapely.simplify(g,10)) for g in getattr(m,'geoms',[m]) if g.length>300];rl=Buf().v(len(L))
    for P in L:rl.run(P)
    wr('overview.bin',pack('ACO1',[(1,b),(2,a),(3,rv),(4,dd),(5,rl)]))
    b=Buf().v(len(far))
    for x,z,l,w,u,v,h_,c in far:b.pt(round(x),round(z)).v(round(l)).v(round(w)).ang(u,v).v(round(h_)).u8(c)
    wr('far.bin',pack('ACF1',[(1,b)]));open(OUT+'/streets.json','w').write(json.dumps(tb['streets'],ensure_ascii=False,separators=(',',':')))
    area=shapely.from_wkb(G['city']).area/1e6;tot=sum(t[2] for t in TL);cnt.update(houses=sum(t[3] for t in TL),graph_nodes=len(N),graph_edges=len(G['edges']),graph_km=round(km/1000),trails=len(TL_),trails_km=round(sum(float(np.hypot(*np.diff(S[k]['P']*U,axis=0).T).sum()) for a,c,k in G['edges'] if S[k]['cls']==12)/1000),doors=na,doors_dropped=lost,doors_plain=deco,fronts=nf,fronts_unreachable=lostf,far=len(far),city_km2=round(area,1),tiles=len(TL),tiles_bytes=tot,km={k:round(v) for k,v in km_c.items()})
    json.dump(dict(version=1,tile=T,U=U,base=round(BASE,3),slope=SLOPE,bounds=dict(x0=min(t[0] for t in TL)*T,x1=max(t[0] for t in TL)*T+T,z0=min(t[1] for t in TL)*T,z1=max(t[1] for t in TL)*T+T),centre=dict(zip(('x0','x1','z0','z1'),CENTRE)),classes=CLASSES,houseKinds=KINDS,roofs=['flat','hipped','gabled','dome','pyramid'],shops=tb['shops'],wall=tb['wall'],roof=tb['roof'],counts=cnt,sizes=sizes,date=datetime.date.today().isoformat(),attribution='© OpenStreetMap contributors, ODbL 1.0; elevation: Terrain Tiles (Mapzen, AWS open data; SRTM, GMTED2010)',tiles=TL),open(OUT+'/index.json','w'),ensure_ascii=False,separators=(',',':'))
    print(json.dumps(cnt,ensure_ascii=False));print(sizes,'largest tiles',sorted(TL,key=lambda t:-t[2])[:5],'median',int(np.median([t[2] for t in TL])),'total MB',round((tot+sum(sizes.values()))/1e6,1))
if __name__=='__main__':main()
