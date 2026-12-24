"""Step 1: Kazakhstan extract -> $CITY_CACHE/osm.pkl with everything in the box of Almaty.
osm.pkl = {ids: sorted node ids, xz: float64 [n,2] metres, tagged: [(node index, tags)], ways: [(id, tags, int32 node indices)], rels: [(id, tags, [(way id, role)])]}
Plain passes, about 700 MB of memory; no osmium area assembler, no location index of the whole country."""
import os,time,pickle,math,array,numpy as np,osmium
C=os.path.expanduser(os.environ.get('CITY_CACHE','~/.cache/almaty-city'));SRC=C+'/kazakhstan-latest.osm.pbf'
BOX=(76.715,43.015,77.185,43.425)  # lon0,lat0,lon1,lat1: boundary plus about 2 km
LA,LO=43.2588,76.9532;KX=111320*math.cos(LA*math.pi/180);KZ=110574
ADMIN=(2465058,3072001,3072130,3072216,3072217,3072807,3072808,3390291,5460063)
KEEP={'highway','building','building:part','barrier','landuse','natural','leisure','railway','waterway','amenity','shop','aerialway','man_made','place','water','craft','office','tourism','military','aeroway','historic'}
def main():
    t=time.time();x0,y0,x1,y1=BOX;ids=array.array('q');lon=array.array('d');lat=array.array('d');tagged=[]
    for n in osmium.FileProcessor(SRC,osmium.osm.NODE):
        l=n.location;a=l.lon
        if x0<a<x1:
            b=l.lat
            if y0<b<y1:
                ids.append(n.id);lon.append(a);lat.append(b)
                if len(n.tags):tagged.append((n.id,dict(n.tags)))
    print('nodes in box',len(ids),round(time.time()-t),flush=True);ns=set(ids);pend=[]
    # relations first: their member ways are needed even without tags of their own
    rels=[]
    for r in osmium.FileProcessor(SRC,osmium.osm.RELATION):
        g=r.tags
        if g.get('type')=='multipolygon' and any(k in g for k in KEEP) or r.id in ADMIN:rels.append((r.id,dict(g),[(m.ref,m.role) for m in r.members if m.type=='w']))
    memb={}
    for i,r in enumerate(rels):
        for w,_ in r[2]:memb.setdefault(w,[]).append(i)
    hit=set();store={}
    for w in osmium.FileProcessor(SRC,osmium.osm.WAY):
        m=memb.get(w.id)
        if not m and not any(k.k in KEEP for k in w.tags):continue
        refs=[q.ref for q in w.nodes]
        if any(q in ns for q in refs):
            store[w.id]=(dict(w.tags),refs)
            if m:hit.update(m)
        elif m:pend.append((w.id,dict(w.tags),refs))
    for i,g,refs in pend:
        if any(k in hit for k in memb[i]):store[i]=(g,refs)
    rels=[rels[i] for i in sorted(hit)];del pend,memb
    print('ways',len(store),'relations',len(rels),round(time.time()-t),flush=True)
    miss={q for _,refs in store.values() for q in refs if q not in ns};print('nodes outside',len(miss),flush=True)
    if miss:
        for n in osmium.FileProcessor(SRC,osmium.osm.NODE):
            if n.id in miss:l=n.location;ids.append(n.id);lon.append(l.lon);lat.append(l.lat)
    I=np.array(ids,dtype=np.int64);o=np.argsort(I);I=I[o];xz=np.column_stack([(np.array(lon)[o]-LO)*KX,-(np.array(lat)[o]-LA)*KZ])
    def ix(refs):
        a=np.array(refs,dtype=np.int64);k=np.searchsorted(I,a);return k[I[np.minimum(k,len(I)-1)]==a].astype(np.int32)
    W=[(i,g,ix(refs)) for i,(g,refs) in store.items()];tg=[(int(np.searchsorted(I,i)),g) for i,g in tagged]
    pickle.dump(dict(ids=I,xz=xz,tagged=tg,ways=W,rels=rels),open(C+'/osm.pkl','wb'),protocol=5);print('done',round(time.time()-t),os.path.getsize(C+'/osm.pkl'))
if __name__=='__main__':main()
