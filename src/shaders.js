// Everything the robot is lit with lives here, so head, body and hands always match.
const light = `
precision highp float;
uniform vec3 uKey, uBack, uEye, uGold; uniform float uExp, uCharge, uTime; uniform vec2 uCur, uPalm; uniform float uCurAmt;
varying vec2 vW;
float goldOf(vec3 c){ return smoothstep(.05,.24,c.r-c.b); }
// c = premultiplied colour, s1/s2 = blurred samples used for the rim light and the glow
vec4 lightUp(vec4 c, vec4 s1, vec4 s2, float amb){
  vec3 base = c.rgb/max(c.a,.001);
  float g = goldOf(base);
  float l = dot(base,vec3(.3,.5,.2));
  vec3 metal = pow(base,vec3(.86))*mix(vec3(1.),uKey,.8)*uExp*amb;
  float d = distance(vW,uCur);
  metal += l*uKey*exp(-d*d*9.)*1.5*uCurAmt;
  float edge = clamp(1.-s2.a,0.,1.); edge*=edge;
  metal += uBack*edge*(.18+l*3.4);
  float r = distance(vW,uPalm);
  float reach = uCharge*2.2;
  float fill = smoothstep(reach,reach-.22,r)*step(.001,uCharge);
  float front = exp(-pow((r-reach)*9.,2.))*step(.001,uCharge)*(1.-smoothstep(.9,1.,uCharge));
  float hum = .85+.15*sin(uTime*7.-r*16.);
  vec3 gold = base*(.55+uExp*.75) + uGold*(fill*(.95*hum)+front*1.5);
  vec3 o = mix(metal,gold,g);
  float halo = clamp((s1.r-s1.b)*1.1+(s2.r-s2.b)*2.,0.,1.);
  vec3 add = uGold*halo*(fill*.75*hum+front);
  return vec4(o*c.a+add*max(c.a,.55),c.a);
}`;

export const headVert = `
attribute vec2 a, dL, dR, dD; attribute vec2 squeeze;
uniform float uYaw, uPit, uTalk; uniform vec2 uCrop, uCropSize;
varying vec2 vF, vL, vR, vD, vA, vS, vW;
const float TH=.70;
float turn(float x, float d, float t){            // true rotation about the neck, not a slide
  float X=x-1288.; float Z=(X+d-X*cos(TH))/sin(TH); float th=t*TH;
  return X*cos(th)+Z*sin(th)-X;
}
void main(){
  float l=max(-uYaw,0.), r=max(uYaw,0.);
  vec2 p=a;
  p.x+=turn(a.x,dL.x,l)+turn(a.x,dR.x,r);
  p.y+=dL.y*sin(l*TH)/sin(TH)+dR.y*sin(r*TH)/sin(TH);
  p+=dD*uPit;
  // the jaw plate drops while it speaks
  float jw=smoothstep(845.,856.,a.y)*(1.-smoothstep(112.,150.,abs(a.x-1288.)-max(0.,a.y-930.)*-.35))*(1.-smoothstep(1010.,1060.,a.y)*.4);
  p.y+=jw*uTalk*13.;
  vA=a; vS=squeeze;
  vF=(a-uCrop)/uCropSize; vL=(a+dL-uCrop)/uCropSize; vR=(a+dR-uCrop)/uCropSize; vD=(a+dD-uCrop)/uCropSize;
  vec4 w=modelMatrix*vec4((p.x-1288.)/1449.,(1433.-p.y)/1449.,0.,1.); vW=w.xy;
  gl_Position=projectionMatrix*viewMatrix*w;
}`;

export const headFrag = light + `
uniform sampler2D tF,tL,tR,tD; uniform float uYaw,uPit,uLid,uWink,uTalk,uEyeOn; uniform vec2 uGaze;
varying vec2 vF, vL, vR, vD, vA, vS;
vec4 T(sampler2D t, vec2 u, float b){ return texture2D(t,vec2(u.x,1.-u.y),b); }
vec4 views(float b, float wy, float wd){
  vec4 c=T(tF,vF,b);
  if(wy>0.) c=mix(c, uYaw<0.?T(tL,vL,b):T(tR,vR,b), wy);
  if(wd>0.) c=mix(c, T(tD,vD,b), wd);
  return c;
}
float ring(vec2 p, vec2 e, float lid, out float glow, out float lens){
  vec2 q=p-e;
  float open=mix(33.,2.,lid);
  lens=smoothstep(1.08,.86,length(vec2(q.x/68.,(q.y-(33.-open)*.35)/open)));
  vec2 c=q-uGaze*vec2(24.,11.);
  float d=length(c);
  glow=exp(-d/34.);
  float r=exp(-pow((d-17.)/3.6,2.))+.95*exp(-pow(d/5.5,2.))+.30*exp(-pow((d-26.)/2.2,2.));
  return r;
}
void main(){
  // where the turned photo would be squashed, hold on to the front photo longer
  float t=abs(uYaw), s=uYaw<0.?vS.x:vS.y;
  float lo=clamp(.62-.5*s,0.,.5);
  float wy=smoothstep(lo,lo+.5,t);
  float wd=smoothstep(.45,.95,uPit);
  vec4 c=views(0.,wy,wd);
  vec4 o=lightUp(c,views(4.5,wy,wd),views(5.2,wy,wd),1.);
  float g1,g2,l1,l2;
  float r1=ring(vA,vec2(1150.,551.),uLid,g1,l1), r2=ring(vA,vec2(1427.,551.),max(uLid,uWink),g2,l2);
  float on=uEyeOn*(1.-uLid*.8); r2*=1.-uWink; g2*=1.-uWink*.9;
  float mouth=exp(-pow((vA.y-850.)/3.4,2.))*(1.-smoothstep(60.,118.,abs(vA.x-1288.)))*uTalk;
  o.rgb=mix(o.rgb,uEye*.62*o.a,clamp(mouth*1.2,0.,1.)); o.rgb+=uEye*.16*exp(-pow((vA.y-850.)/26.,2.))*(1.-smoothstep(60.,170.,abs(vA.x-1288.)))*uTalk*o.a;
  o.rgb+=uEye*(r1*l1+r2*l2)*1.25*on*c.a;
  o.rgb+=uEye*((g1*l1+g2*l2)*.42+(g1+g2)*.17)*on*c.a;
  gl_FragColor=o;
}`;

export const bodyVert = `
varying vec2 vU, vW;
void main(){ vU=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xy; gl_Position=projectionMatrix*viewMatrix*w; }`;
export const bodyFrag = light + `
uniform sampler2D tB; varying vec2 vU;
void main(){
  vec4 c=texture2D(tB,vU);
  float neck=mix(1.,.5,smoothstep(.45,.95,vU.y)*smoothstep(.13,.0,abs(vU.x-.5)));  // the chin shades the neck
  gl_FragColor=lightUp(c,texture2D(tB,vU,4.),texture2D(tB,vU,5.),neck);
}`;

export const handVert = `
attribute vec2 a, d; uniform float uFist; varying vec2 vO, vC, vW;
void main(){
  vec2 p=a+d*uFist; vO=a/vec2(980.,1389.); vC=(a+d)/vec2(980.,1389.);
  vec4 w=modelMatrix*vec4((p.x-548.)/1449.,(840.-p.y)/1449.,0.,1.); vW=w.xy;
  gl_Position=projectionMatrix*viewMatrix*w;
}`;
export const handFrag = light + `
uniform sampler2D tO,tC; uniform float uFist,uAlpha,uDim; varying vec2 vO, vC;
vec4 H(float b){ vec2 o=vec2(vO.x,1.-vO.y), c=vec2(vC.x,1.-vC.y); return mix(texture2D(tO,o,b),texture2D(tC,c,b),smoothstep(.4,.72,uFist)); }
void main(){
  vec4 o=lightUp(H(0.),H(4.2),H(5.),uDim);
  float f=smoothstep(1.,.80,vO.y)*uAlpha;
  gl_FragColor=o*f;
}`;

// Light bursting out behind him when a clap wakes him: two rings that run outward and rays between them. uT is the time since the burst.
export const burstFrag = `
precision highp float; varying vec2 vU; uniform vec2 uC; uniform float uAsp,uT;
float h(float n){ return fract(sin(n*91.7)*437.5); }
void main(){
  vec2 p=(vU-.5)*vec2(uAsp,1.)-uC; float r=length(p), a=atan(p.y,p.x)/6.28318+.5, go=1.-exp(-uT*1.9), f=exp(-uT*1.5)*smoothstep(0.,.05,uT);
  float r1=go*1.7, r2=max(0.,uT-.16); r2=(1.-exp(-r2*1.6))*1.45;
  float ring=exp(-abs(r-r1)*46.)*1.5+exp(-abs(r-r1)*9.)*.35, ring2=exp(-abs(r-r2)*80.)*step(.16,uT);
  float rays=0.; for(int i=0;i<2;i++){ float N=i==0?84.:190., c=a*N, id=floor(c), s=h(id+float(i)*37.), run=uT*(1.1+1.5*s)+s*.35-.25, d=r-run; rays+=smoothstep(.5,.1,abs(fract(c)-.5))*step(.45,s)*smoothstep(-.42,0.,d)*step(d,0.)*step(.12,r)*(i==0?.75:.4); }
  float core=exp(-r*r*7.)*exp(-uT*3.2)*1.5;
  vec3 blue=vec3(.20,.55,1.), gold=vec3(1.,.62,.20);
  gl_FragColor=vec4((blue*(ring+rays*mix(1.,.5,r))+gold*(ring2+core+rays*.35))*f,0.);
}`;
export const fogVert = `varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,1.,1.); }`;
export const fogFrag = `
precision highp float; varying vec2 vU;
uniform vec3 uBack; uniform vec2 uC; uniform float uTime,uAsp,uPow;
float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float n(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
float fbm(vec2 p){ return n(p)*.5+n(p*2.1+7.)*.27+n(p*4.3+3.)*.14; }
void main(){
  vec2 p=(vU-.5)*vec2(uAsp,1.); vec2 q=p-uC;
  float m=fbm(p*2.6+vec2(uTime*.05,-uTime*.03)+fbm(p*1.7-uTime*.04));
  float b=exp(-dot(q*vec2(1.15,1.5),q*vec2(1.15,1.5))*3.4)*(.35+m*1.35);
  vec3 c=vec3(.010,.012,.017)+uBack*b*uPow*.62;
  c+=(h(gl_FragCoord.xy+fract(uTime))-.5)*.012;
  gl_FragColor=vec4(c,1.);
}`;

export const cableVert = `attribute vec2 k; varying vec2 vK; varying vec3 vP; void main(){ vK=k; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`;
export const cableFrag = `
precision highp float; varying vec2 vK; varying vec3 vP; uniform vec3 uBack; uniform float uPow;
void main(){
  float e=abs(vK.x); float a=smoothstep(1.,.86,e);
  float rib=.8+.2*sin(vK.y*420.);
  vec3 c=vec3(.012,.013,.017)+uBack*uPow*(.05+pow(e,4.)*.42)*rib+vec3(.05)*exp(-pow((vK.x+.35)*5.,2.))*rib;
  gl_FragColor=vec4(c*a,a);
}`;

export const sparkVert = `attribute float life; attribute float size; varying float vL; uniform float uPx;
void main(){ vL=life; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=size*uPx*(life>0.?1.:0.); }`;
export const sparkFrag = `precision highp float; varying float vL;
void main(){ float d=length(gl_PointCoord-.5)*2.; float a=exp(-d*d*5.)*clamp(vL*2.,0.,1.); vec3 c=mix(vec3(1.,.45,.08),vec3(1.,.93,.75),clamp(vL*1.3-.2,0.,1.)); gl_FragColor=vec4(c*a,0.); }`;

export const glassVert = `
attribute vec2 c; attribute vec4 e; attribute vec3 rnd;
uniform float uAsp,uCrack,uShatter; uniform vec2 uHit;
varying vec2 vUv; varying vec4 vE; varying float vOn, vFly; varying vec3 vRnd; varying vec2 vP;
mat3 rot(vec3 a,float t){ a=normalize(a); float s=sin(t),k=cos(t),o=1.-k;
  return mat3(o*a.x*a.x+k,o*a.x*a.y+a.z*s,o*a.x*a.z-a.y*s,o*a.x*a.y-a.z*s,o*a.y*a.y+k,o*a.y*a.z+a.x*s,o*a.x*a.z+a.y*s,o*a.y*a.z-a.x*s,o*a.z*a.z+k); }
void main(){
  vec2 pos=position.xy; float r=length(c);
  vE=e; vRnd=rnd; vP=pos;
  vOn=smoothstep(0.,.10,uCrack*2.6-r*(.75+.75*rnd.x)-.02)*step(.004,uCrack);
  float t=clamp((uShatter*1.5-r*.22-rnd.y*.12)/1.05,0.,1.); vFly=t;
  vec3 q=vec3(pos-c,0.);
  q=rot(rnd-.5+vec3(.01),t*(3.+7.*rnd.z))*q;
  vec3 p=vec3(c,0.)+q;
  p.xy+=c*t*(.5+rnd.x*.9); p.y-=t*t*(.35+.8*rnd.y); p.z+=t*(.35+1.1*rnd.z);
  vec2 s=(p.xy+uHit)/max(1.-p.z*.8,.06);
  vUv=(pos+uHit)/vec2(uAsp,1.)+.5;
  gl_Position=vec4(s*2./vec2(uAsp,1.),-.2*t,1.);
}`;
export const glassFrag = `
precision highp float;
uniform sampler2D tS; uniform vec3 uBack; uniform float uCrack,uShatter,uTouch,uTime,uAsp,uFlash; uniform vec2 uPalm2,uE1,uE2; uniform float uFlood;
varying vec2 vUv; varying vec4 vE; varying float vOn, vFly; varying vec3 vRnd; varying vec2 vP;
void main(){
  vec2 o=(vRnd.xy-.5)*vOn*(.010+.018*uCrack);
  vec3 c=vec3(texture2D(tS,vUv+o).r,texture2D(tS,vUv+o*1.12).g,texture2D(tS,vUv+o*1.24).b);
  c*=1.+vOn*(vRnd.z-.5)*.34;
  c+=vOn*(vRnd.z*vRnd.z)*.035*(uBack+.3);
  float d=min(min(vE.x,vE.y),min(vE.z,vE.w));
  float w=.0007+.0016*vRnd.y;
  float line=smoothstep(w+.0011,w*.4,d)*vOn;
  float bev=smoothstep(.012,0.,d)*vOn;
  c=mix(c,c*.55,bev*.5);
  c+=line*(vec3(.62)+uBack*.6)*(.35+.65*vRnd.x);
  // warmth of the palm fogging the glass
  vec2 q=(vUv-.5)*vec2(uAsp,1.)-uPalm2; float f=exp(-dot(q,q)*26.)*uTouch;
  c+=f*.05*(uBack+.5);
  float r=length((vUv-.5)*vec2(1.,1.)); c*=1.-smoothstep(.45,.95,r)*.55;
  c*=mix(.42,1.,smoothstep(.0,.26,vUv.y));
  c+=vec3(1.,.86,.6)*uFlash*.9*exp(-dot(vP,vP)*2.);
  if(uFlood>.001){ vec2 s=(vUv-.5)*vec2(uAsp,1.); float b=0.; for(int i=0;i<2;i++){ vec2 z=s-(i==0?uE1:uE2); float d=length(z); b+=exp(-d*d*260.)*1.6+exp(-d*7.)*.95+exp(-abs(z.y)*46.)*exp(-abs(z.x)*2.2)*.5+.17; } c+=vec3(1.,.985,.95)*b*uFlood; }
  float a=1.-smoothstep(.72,1.,vFly);
  c+=vFly*(1.-vFly)*.5*vRnd.z*vec3(1.,.9,.72);
  a*=mix(1.,.86,smoothstep(0.,.2,vFly));
  gl_FragColor=vec4(c*a,a);
}`;
export const afterFrag = `
precision highp float; varying vec2 vU; uniform sampler2D tC; uniform float uAsp,uTime,uOn; uniform vec2 uPar; uniform float uFlash;
void main(){
  vec2 p=(vU-.5)*vec2(uAsp,1.); float ia=1.7778; float k=uAsp>ia?uAsp/ia:1.; k=max(k,1.);
  p=p/k; float z=uAsp<1.?1.25:1.; vec2 u=vec2(p.x*z/ia,(p.y-.5)*z+.5)+uPar*.012+vec2(.5);
  vec3 c=texture2D(tC,u).rgb;
  float fl=.75+.25*sin(uTime*23.)*sin(uTime*7.3)+.2*step(.985,fract(sin(floor(uTime*18.)*91.7)*437.));
  float hot=smoothstep(.12,.5,c.r-c.b); c=pow(c,vec3(.8))*1.15; c+=vec3(1.,.55,.15)*hot*fl;
  c+=vec3(1.,.62,.24)*.10*exp(-dot(p,p)*5.)*(.7+.3*sin(uTime*.8));
  c+=vec3(1.,.88,.64)*uFlash;
  gl_FragColor=vec4(c*uOn,1.);
}`;

// the ring behind its head: a zigzag line that carries the voice, and ticks that follow yours
export const ringFrag = `
precision highp float; varying vec2 vU; uniform vec3 uCol; uniform float uTime,uOn,uHear,uTalk,uMic; 
float line(float d,float w){ return smoothstep(w+.0022,w,abs(d)); }
void main(){
  vec2 p=(vU-.5)*2.; float r=length(p), a=atan(p.y,p.x), t=uTime;
  float turn=a+t*.05, k=turn*32./6.28318, tri=abs(fract(k)-.5)*4.-1.;
  float wob=.6+.4*sin(a*5.+t*6.)*sin(a*3.-t*4.3);
  float zig=line(r-.80-tri*(.010+uTalk*.070*wob),.0026+uTalk*.002);
  float zig2=line(r-.80-tri*(.022+uTalk*.105*wob),.0012)*(.35+uTalk*.4);
  float n=(a-t*.08)*160./6.28318, tick=smoothstep(.16,.10,abs(fract(n)-.5));
  float h=fract(sin(floor(n)*91.7)*437.5), len=.018+.10*uMic*h+.012*uHear*(.5+.5*sin(t*5.+floor(n)*.39));
  float ticks=tick*step(.90,r)*step(r,.90+len)*(.30+.7*uHear);
  float sweep=pow(fract((a+t*1.6)/6.28318),6.)*uHear;
  float arc=line(r-.70,.0012)*(.25+sweep)*step(.18,abs(sin(a*2.+.6-t*.12)));
  float v=(zig+zig2)*(.35+.65*uTalk+.3*uHear)+ticks+arc;
  float glow=exp(-abs(r-.80)*14.)*(.05+.22*uTalk+.07*uHear);
  gl_FragColor=vec4(uCol*(v+glow)*uOn,0.);
}`;
