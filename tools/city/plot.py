"""Pictures of the baked files (read with the same layout as decode.mjs, through node). python plot.py city|i0,i1,j0,j1 out.png"""
import sys,json,subprocess,numpy as np
from lib import *
import matplotlib;matplotlib.use('Agg');import matplotlib.pyplot as plt
from matplotlib.collections import PolyCollection,LineCollection
from matplotlib.path import Path;from matplotlib.patches import PathPatch
J=r'''
import fs from 'node:fs';import zlib from 'node:zlib';import * as d from '%s/tools/city/decode.mjs';const D='%s',rd=f=>new Uint8Array(zlib.gunzipSync(fs.readFileSync(D+'/'+f)));const a=process.argv.slice(2);
if(a[0]==='city'){const h=d.decodeHeight(rd('height.bin'));console.log(JSON.stringify({o:d.decodeOverview(rd('overview.bin')),far:d.decodeFar(rd('far.bin')),addr:(q=>({d:q.doors.map(o=>[o.x,o.z]),f:q.fronts.map(o=>[o.x,o.z])}))(d.decodeAddr(rd('addr.bin'))),h:[h.W,h.H,h.x0,h.z0,Array.from(h.h,v=>Math.round(v))]}))}
else{const[i0,i1,j0,j1]=a.map(Number),o=[];for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++)try{o.push([i,j,d.decodeTile(rd(`t/${i}_${j}.bin`))])}catch(e){}console.log(JSON.stringify(o))}
'''
def node(*a):
    f=C+'/plot.mjs';open(f,'w').write(J%(ROOT,OUT));return json.loads(subprocess.run(['node',f,*map(str,a)],capture_output=True,check=True).stdout)
def patch(rings,ox=0,oz=0,**k):
    v=[];c=[]
    for r in rings:p=np.array(r,float).reshape(-1,2)+(ox,oz);v+=p.tolist()+[p[0].tolist()];c+=[Path.MOVETO]+[Path.LINETO]*(len(p)-1)+[Path.CLOSEPOLY]
    return PathPatch(Path(v,c),lw=0,**k)
def main():
    out=sys.argv[2];fig=plt.figure(figsize=(16,19) if sys.argv[1]=='city' else (16,16));ax=fig.add_axes([0,0,1,1]);ax.set_aspect('equal')
    if sys.argv[1]=='city':
        d=node('city');W,H,x0,z0,h=d['h'];h=np.array(h).reshape(H,W);ax.imshow(h,extent=(x0,x0+W*32,z0+H*32,z0),cmap='terrain',alpha=.35,vmin=-300,vmax=3000);ax.contour(x0+np.arange(W)*32,z0+np.arange(H)*32,h,levels=np.arange(-300,3300,100),colors='#0003',linewidths=.5)
        for a in d['o']['areas']:ax.add_patch(patch(a['rings'],color=['#7fbf6a','#3a7fd5','#4c8f4a','#e9d9b8'][a['kind']],zorder=1+(a['kind']!=3),alpha=.8))
        for r in d['o']['rivers']:p=np.array(r['P']).reshape(-1,2);ax.plot(p[:,0],p[:,1],color='#1f6fd0',lw=.4+r['w']*.08,zorder=3)
        cl=['#d02020','#e06a10','#e0a010','#806030','#777'];ax.add_collection(LineCollection([np.array(r['P']).reshape(-1,2) for r in d['o']['roads']],colors=[cl[r['cls']] for r in d['o']['roads']],linewidths=[[2.4,1.8,1.3,.9,.3][r['cls']] for r in d['o']['roads']],zorder=4))
        for r in d['o']['rails']:p=np.array(r).reshape(-1,2);ax.plot(p[:,0],p[:,1],'k--',lw=1,zorder=5)
        f=np.array([q[:2] for q in d['far'] if q[5]>25]);ax.plot(f[:,0],f[:,1],'s',ms=1.2,color='#603080',zorder=5)
        for q in d['o']['districts']:p=np.array(q['rings'][0]).reshape(-1,2);ax.plot(np.r_[p[:,0],p[0,0]],np.r_[p[:,1],p[0,1]],color='#a0a',lw=1,zorder=6);ax.text(q['x'],q['z'],q['name'],fontsize=13,zorder=7,color='#707')
        ax.set_xlim(-17900,17900);ax.set_ylim(25500,-16800)
    else:
        i0,i1,j0,j1=map(int,sys.argv[1].split(','));CO={0:'#a9c58c',1:'#5b5d61',2:'#cfc6ba',3:'#6d5a3a',5:'#3f86d8',6:'#b99a6a',7:'#8d7f74',8:'#d98b5a',10:'#d5cf96',11:'#6f9f63',12:'#b5b0a5'}
        for i,j,t in node(i0,i1,j0,j1):
            ox,oz=i*T,j*T
            for s in t['surfaces']:
                for p in s['polys']:ax.add_patch(patch(p,ox,oz,color=CO[s['code']]))
            K=['#999','#c33','#7a5bb0','#b9683c','#c9a13c','#d9b08a','#8a8a8a','#6f7f95','#3f9f9f','#e0c020']
            for q in t['houses']:ax.add_patch(patch(q['rings'],ox,oz,facecolor=K[q['kind']],alpha=.55 if q['min'] else 1,zorder=3))
            tr=np.array([q[:2] for q in t['trees']]).reshape(-1,2);ax.plot(tr[:,0]+ox,tr[:,1]+oz,'o',ms=1.6,color='#1d6b22',alpha=.5,zorder=4)
            for q in t['fences']:p=np.array(q['P']).reshape(-1,2);ax.plot(p[:,0]+ox,p[:,1]+oz,color='#800',lw=.8,zorder=5)
            for q in t['strips']:p=np.array(q['P']).reshape(-1,3);ax.plot(p[:,0]+ox,p[:,1]+oz,color=['#fa0','#f0f','#0ff','#088'][q['kind']],lw=2.5,zorder=6)
            for q in t['lines']:
                if q['edge']>=0:p=np.array(q['P']).reshape(-1,2);ax.plot(p[:,0]+ox,p[:,1]+oz,color='#fff',lw=.35,zorder=5)
            for q in t['zebras']:ax.plot(q[0]+ox,q[1]+oz,'w_',ms=4,zorder=6)
            dd=np.array([[q['x'],q['z'],q['addr']] for q in t['doors']]).reshape(-1,3);m=dd[:,2]>=0;ax.plot(dd[m,0]+ox,dd[m,1]+oz,'.',color='#00f',ms=3,zorder=7);ax.plot(dd[~m,0]+ox,dd[~m,1]+oz,'.',color='#000',ms=1.5,zorder=7)
            ff=np.array([[q['x'],q['z']] for q in t['fronts']]).reshape(-1,2);ax.plot(ff[:,0]+ox,ff[:,1]+oz,'^',color='#f0f',ms=4,zorder=7);gg=np.array([[q['x'],q['z']] for q in t['gates']]).reshape(-1,2);ax.plot(gg[:,0]+ox,gg[:,1]+oz,'x',color='#f00',ms=5,zorder=7)
            ax.plot([ox,ox+T,ox+T,ox,ox],[oz,oz,oz+T,oz+T,oz],color='#0006',lw=.4,zorder=8)
        ax.set_xlim(i0*T,(i1+1)*T);ax.set_ylim((j1+1)*T,j0*T)
    ax.axis('off');fig.savefig(out,dpi=100)
if __name__=='__main__':main()
