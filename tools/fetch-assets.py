import urllib.request as u,json,sys,os
from concurrent.futures import ThreadPoolExecutor as T
H={'User-Agent':'street-prototype/0.1'}
g=lambda x:u.urlopen(u.Request(x,headers=H),timeout=45).read()
D=sys.argv[1]
acg=['Asphalt015','Asphalt031','Grass004','Ground037','Bark001','Bark007','LeafSet004','LeafSet012','LeafSet017','LeafSet021','PavingStones042','PavingStones129','Plaster001','Concrete034','Bricks059','Granite002A','ScatteredLeaves001']
jobs=[(f'https://ambientcg.com/get?file={a}_1K-JPG.zip',f'{D}/{a}.zip') for a in acg]
jobs+=[('https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/2k/kloofendal_48d_partly_cloudy_puresky_2k.hdr',f'{D}/sky.hdr')]
def d(j):
  if os.path.exists(j[1]): return j[1],'have'
  try: b=g(j[0]);open(j[1],'wb').write(b);return j[1],len(b)
  except Exception as e: return j[1],repr(e)
with T(5) as t:
  for r in t.map(d,jobs):print(*r)
