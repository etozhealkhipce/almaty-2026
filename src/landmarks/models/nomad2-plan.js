// Nomad 2, Tole bi street 189/3: what stands where on every wall, counted on photographs of the finished houses (tools/models/nomad2/README.md has the table).
// Plain data and no three: read by the worker of the game, by node and, through tools/models/nomad2/export.mjs, by Blender.
//  A wall is a list of columns from left to right as somebody sees it from outside, widths in metres:
//  G glazed strip over all storeys, W window, B box of an air conditioner, D the glazed middle (two wide strips over the ledge, four narrow ones on a bow below it),
//  P plain wall. P may stretch; what is left over goes to the outer piers (marked with a trailing *).
import {H2,TW,arc} from './nomad-data.js';
const{hypot,max,min}=Math;
/** levels over the floor of the ground storey: foot of the belt, first flat storey, storeys over it, brown storeys, storeys under the ledge */
export const HB=3.65,Y0=4.1,SH=3,NF=12,BROWN=3,LED=6,YB=Y0+BROWN*SH,TOP=Y0+NF*SH+.45;
/** window: sill over the floor, height; box of the air conditioner: foot over the floor, width, height, depth */
export const WY=.92,WH=1.5,AY=.9,AW=.95,AH=1.2,AD=.5;
/** strip: dark band at the floor, low pane; how far the bow of the middle stands out at its foot */
export const BAND=.55,LOW=.68,BOW=.95;
const rev=s=>s.split(' ').reverse().join(' ');
const wl='P.65* G1.7 P.35 B.95 P.25 W1.25 P1.3 W1.6 P.55',wm='P.4 W1.6 P1.35 B.95 P.5 D8.6 P.5 B.95 P1.35 W1.6 P.4',el='P.9 W1.2 P1.4 W1.6 P.1 B.95 P.15 G1.8 P1.2*',em='P.7 G1.7 P.15 B.95 P.05 W1.2 P.7 D8.6 P.7 W1.2 P.05 B.95 P.15 G1.7 P.7';
/** yard = the side of the lane along the fence (west), back = the side of the beds (east). Three parts of a long house, seen from outside from left to right, and how far the middle stands out */
export const LONG={yard:{parts:[wl,wm,rev(wl)],out:.9},back:{parts:[rev(el),em,el],out:1.2}};
export const SHORT={
 /** block 1 towards the yard: photograph 22 */north1:'P.35 G1.8 P.2 B.95 P.2 W1.3 P4.2 W1.3 P1.2 W1.3 B.95 P.1 G1.25 P.4 G1.65 P.5*',
 /** the cut corner between blocks 2 and 3 */corner:'B.95 G1.5 P.2 W1.15 P.3 W1.15 P.2 G1.5 B.95',
 /** the street side and the short east wall are on no photograph of the finished house: built from the same bays, by likeness */
 south1:'P.5* G1.65 P.4 G1.25 P.1 B.95 W1.3 P1.2 W1.3 P4.2 W1.3 P.2 B.95 P.2 G1.8 P.35',south2:'P.6* W1.6 P1.35 B.95 P.5 D8.6 P.5 B.95 P1.35 W1.6 P.6*',east2:'P.6* W1.6 P1.2 W1.2 P.9 G1.7 P.15 B.95 P.05 W1.2 P.6*',
 blank:'P1*'};
/** columns of a wall of length l: [kind, x, width] */
export function columns(s,l){const c=s.split(' ').map(q=>[q[0],parseFloat(q.slice(1)),q.endsWith('*')]),hard=c.reduce((a,q)=>a+(q[0]==='P'?0:q[1]),0),soft=c.reduce((a,q)=>a+(q[0]==='P'?q[1]:0),0),k=min(1.3,max(.2,(l-hard)/soft));let rest=l-hard-soft*k;const st=c.filter(q=>q[2]).length,all=c.filter(q=>q[0]==='P').length;let x=0;
 return c.map(([t,w,e])=>{let W=t==='P'?w*k:w;if(t==='P'&&rest>1e-6)W+=st?(e?rest/st:0):rest/all;const o=[t,x,W];x+=W;return o})}
const len=(A,B)=>hypot(A[0]-B[0],A[1]-B[1]);
/** share of a long wall that its outer parts take */
export const share=(L,l)=>{const w=s=>s.split(' ').reduce((a,q)=>a+parseFloat(q.slice(1)),0),m=min(w(L.parts[1])*1.09,l*.52);return[(l-m)/2,(l+m)/2]};
/** pieces of a long wall A → B (B on the left for somebody outside): [A, B, columns, what it is] */
export function pieces(A,B,L){const l=len(A,B),[a,b]=share(L,l),t=[(A[0]-B[0])/l,(A[1]-B[1])/l],n=[-t[1],t[0]],p=(u,k)=>[B[0]+t[0]*u+n[0]*k,B[1]+t[1]*u+n[1]*k],o=L.out,X=s=>s,Q=[];
 // from the left end to the right one, seen from outside
 const W=(P,R,s,kind)=>Q.push({A:R,B:P,l:len(P,R),cols:columns(X(s),len(P,R)),kind});
 W(p(0,0),p(a,0),L.parts[0],'end');W(p(a,0),p(a,o),o>1?'P.1* B.95 P.1*':'P1','side');W(p(a,o),p(b,o),L.parts[1],'mid');W(p(b,o),p(b,0),o>1?'P.1* B.95 P.1*':'P1','side');W(p(b,0),p(l,0),L.parts[2],'end');return Q}
/** houses that are drawn from this plan: index in H2, the edges of the outline (index of the first point) and what they are. The other edges are plain walls */
const E=['yard','blank','back','blank'];
const DR=arc(TW[2]);
export const HOUSES=[{i:0,ring:[[-4508.6,676.3],[-4491.5,674.7],[-4489.8,692.2],[-4506.9,693.8]],edges:['north1','hid','south1','blank']},{i:1,ring:[[-4491.5,674.7],[-4488.2,667.8],[-4462.8,665.1],...DR,[-4489.8,692.2]],edges:['corner','hid','east2',...DR.slice(1).map(()=>'drum'),'south2','hid']},{i:2,ring:[[-4488.2,667.8],[-4492,632.4],[-4466.6,629.5],[-4462.8,665.1]],edges:['yard','blank','back','hid']},{i:3,ring:[[-4487.6,632],[-4493.4,584.7],[-4468,581.6],[-4462.1,628.9]],edges:E},{i:4,ring:[[-4488.7,584.2],[-4493.6,548.1],[-4467,542.6],[-4462.5,580.8]],edges:E}].map(h=>({...h,door:H2[h.i].door}));
/** regions of the baked sheets, metres from the lower left corner. `trim` repeats along x every two metres, `parts` does not */
export const SIZE=[3,3,2.4,2,2];
export const LAY={cream:0,brown:1,stone:2,trim:3,parts:4};
export const TRIM={frame:[0,.07],sash:[.08,.14],sill:[.16,.3],span:[.32,.87],belt:[.9,1.35],mould:[1.38,1.6],cope:[1.62,1.82],white:[1.84,1.98]};
export const PART={front:[0,0,.95,1.2],side:[1,0,1.5,1.2],foot:[0,1.25,.95,1.75],top:[1,1.25,1.95,1.75],rad:[1.55,0,1.95,.3],grille:[1.55,.35,1.95,.75],bell:[1.55,.8,1.75,1.1],lamp:[1.8,.8,1.95,1.1]};
