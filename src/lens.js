// The picture of the action camera (camera.js, key B): a cheap small lens and a video file instead of an eye. Three pieces of the final pass of grade.js, compiled in only while the camera is on him.
// What makes it look filmed: the picture smears with the movement of the lens as at 1/50 of a second, the sky burns out, black is never black, colours are pale,
// edges are soft and then sharpened too much, the corners are dark and bent, the dark crawls with noise.
/** uLens = bend, width by height, strength, a number new with every picture; uWas = from the view of this picture to the clip space of the one before; uShut = how long the shutter is open, in pictures */
export const LENS_HEAD=`
  uniform vec4 uLens;uniform mat4 uWas;uniform float uShut;
  vec2 bend(vec2 u){vec2 p=(u*2.-1.)*vec2(uLens.y,1.);float k=uLens.x;return(u-.5)*(1.+k*dot(p,p))/(1.+k*(uLens.y*uLens.y+1.))+.5;}
  float hash(vec2 p){return fract(sin(dot(mod(p,512.)+uLens.w,vec2(12.9898,78.233)))*43758.5453);}
  vec3 four(vec2 u,vec2 o){return(max(texture2D(tPic,u+o).rgb,0.)+max(texture2D(tPic,u-o).rgb,0.)+max(texture2D(tPic,u+vec2(o.x,-o.y)).rgb,0.)+max(texture2D(tPic,u-vec2(o.x,-o.y)).rgb,0.))*.25;}`;
export const LENS_PIC=`
   {vec2 px=1./vec2(textureSize(tPic,0)),v=vec2(0.);float Z=dist(texture2D(tDepth,U).r);
    // his hands and the bars ride along with the lens, they stay sharp
    if(Z>1.3){vec4 q=uWas*vec4((U*2.-1.)*uTan*Z,-Z,1.);if(q.w>.05){v=(U-(q.xy/q.w*.5+.5))*uShut;v*=min(1.,.045/max(length(v),1e-5));}}
    float go=smoothstep(1.5,6.,length(v/px));vec3 a=four(U,px*.7),n=four(U,px*2.4);vec3 s=a+clamp((a-n)*.85,-a*.35,a*.5+.02);
    if(go>0.){vec3 b=vec3(0.);float j=hash(gl_FragCoord.xy)-.5;for(int i=0;i<10;i++)b+=min(max(texture2D(tPic,U+v*((float(i)+.5+j)/10.-.5)).rgb,0.),vec3(6.));s=mix(s,b/10.,go);}
    vec2 d=vU-.5,f=d*dot(d,d)*.006;{float e=1.-go;s.r+=(max(texture2D(tPic,U+f).r,0.)-max(texture2D(tPic,U).r,0.))*e;s.b+=(max(texture2D(tPic,U-f).b,0.)-max(texture2D(tPic,U).b,0.))*e;s=max(s,0.);}c=mix(c,s,uLens.z);}`;
export const LENS_TONE=`
   {vec3 k=max(c,0.)*1.5;float m=dot(k,vec3(.2126,.7152,.0722));k=mix(vec3(m),k,.72);k=min(k,1.);k=k*.975+vec3(.011,.014,.016);
    vec2 w=(vU*2.-1.)*vec2(uLens.y,1.);float r=length(w)/length(vec2(uLens.y,1.));k*=1.-.82*smoothstep(.60,1.03,r);
    float g=sqrt(clamp(m,0.,1.)),no=hash(floor(gl_FragCoord.xy/1.6))-.5,bl=hash(floor(gl_FragCoord.xy/12.)+7.)-.5;
    k+=(no*(.022+.05*uD.w)+bl*.008)*(.10+g)*(1.-.75*min(m,1.));c=mix(c,max(k,0.),uLens.z);}`;
