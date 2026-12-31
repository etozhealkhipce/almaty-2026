// Trees of a tile as numbers. Apart from jobs.js, which must not be loaded on the page: it swaps the Geo class of util.js for its own.
import {rng} from '../util.js';
/** which of the four broad trees of src/trees.js: f 0…1 falls into elm, oak, old street elm, birch */
export const FORM={elm:.12,oak:.37,street:.62,birch:.87};
/** summer green of the four: dusty elm, dark oak, greyer old elm, light birch; every tree a little different */
const LEAF=[[[.15,.18,.07],[.22,.235,.095]],[[.105,.145,.052],[.155,.19,.068]],[[.155,.175,.078],[.225,.228,.108]],[[.18,.215,.078],[.255,.275,.108]]];
/** autumn colours, the same choice as in src/trees.js */
function tint(k,r,tone){const m=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),q=r(),t=r();if(k===4){r();return tone===2?m([.42,.1,.05],[.55,.2,.05],r()):tone===1?m([.42,.4,.07],[.6,.46,.07],r()):m([.165,.255,.065],[.255,.35,.09],r())}if(k===2)return m([.17,.235,.085],[.24,.285,.11],t);if(k===3)return m([.075,.14,.075],[.12,.185,.135],t);if(k===1)return q<.5?m([.24,.32,.06],[.42,.42,.07],t):m([.5,.43,.06],[.78,.55,.07],t);
 if(q<.5)return m([.15,.235,.05],[.27,.33,.065],t);if(q<.78)return m([.34,.36,.06],[.56,.46,.065],t);if(q<.94)return m([.66,.47,.055],[.82,.53,.07],t);return m([.7,.33,.05],[.62,.22,.045],t)}
/** broad trees grow up to where the city is green in life, crowns at the third and fourth storey: the low ones most, the tall ones hardly, saplings (under 8 m) not at all */
export const grown=h=>{const q=Math.min(1,Math.max(0,(h-8)/3)),k=q*q*(3-2*q);return Math.max(h,h+(12.5+(h-6)*.5-h)*k)};
/** metres: from here on a bush is a tall one, the third form of src/trees.js */
export const TALL=1.6;
export const TREE=10;// x y z height kind r g b random form
export function treesOf(T,hg,X,Z){const S=[0,0,0];const n=T.trees.length,a=new Float32Array(n*TREE);T.trees.forEach((t,i)=>{const r=rng((t[0]*73+t[1]*179+X*3+Z*7|0)+1);r();const f=t[5]??r();if(t[5]!==undefined)r();let c=tint(t[3],r,t[4]);const o=i*TREE;if(t[3]===0&&c[0]/c[1]<.86){const L=LEAF[Math.min(3,f*4|0)],q=r(),w=.86+r()*.28;c=S.map((_,k)=>(L[0][k]+(L[1][k]-L[0][k])*q)*w)}a[o]=t[0];a[o+1]=t[6]?hg.y(t[6][1],t[6][2])+t[6][0]:hg.y(t[0]+X,t[1]+Z);a[o+2]=t[1];a[o+3]=t[3]===0?grown(t[2]):t[2];a[o+4]=t[3];a[o+5]=c[0];a[o+6]=c[1];a[o+7]=c[2];a[o+8]=r();a[o+9]=f});return a}
