// Events between the modules.
export function createBus(){const m=new Map();return{on(n,f){let a=m.get(n);a||m.set(n,a=[]);a.push(f);return()=>{const i=a.indexOf(f);if(i>=0)a.splice(i,1)}},emit(n,p={}){for(const f of[...(m.get(n)||[]),...(m.get('*')||[])])try{f(p,n)}catch(e){console.error('bus',n,e)}}}}
