#version 430
out vec4 pixel;
uniform vec3 eye,at;
uniform float lens,roll,twist,light,focus,blur;
uniform int setId;
uniform vec2 res;
const vec3 orange=vec3(1,.388,.079);
float box(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(0.,max(q.x,max(q.y,q.z)))-r;}
float rr(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(0.,max(q.x,q.y))-r;}
float ext(float a,float b,float r){return length(max(vec2(a,b)+r,0.))+min(max(a,b)+r,0.)-r;}
vec2 rot(vec2 p,float a){return mat2(cos(a),sin(a),-sin(a),cos(a))*p;}
vec2 best(vec2 a,float d,float m){return d<a.x?vec2(d,m):a;}
float panel(vec3 p){return rr(p.xy+vec2(.425,0),vec2(1.081,.742),.235);}
vec2 model(vec3 p){
 vec2 h=vec2(ext(rr(p.xy,vec2(1.65,.89),.36),abs(p.z)-.60,.143),1);
 float r=panel(p);
 h=best(h,ext(r,abs(p.z-.595)-.028,.016),2);
 vec3 k=p-vec3(1.062,.208,.6);
 h=best(h,ext(length(k.xy)-.324,abs(k.z)-.017,.01),3);
 h=best(h,ext(length(k.xy)-.289,abs(k.z-.086)-.076,.018),4);
 h=best(h,box(p-vec3(1.062,-.36,.601),vec3(.209,.042,.012),.009),5);
 vec3 b=p-vec3(-.36,.89,.0);
 b.x-=clamp(round(b.x/.485),-1.,1.)*.485;
 h=best(h,ext(length(b.xz)-.177,abs(b.y)-.041,.018),6);
 h=best(h,box(vec3(abs(p.x)-1.026,p.y+.908,p.z),vec3(.32,.04,.362),.033),7);
 // Braided loop and socket
 vec3 l=p-vec3(1.64,.29,0.);
 h=best(h,box(l,vec3(.087,.128,.117),.048),8);
 l.xy=rot(l.xy,-.61);
 h=best(h,length(vec2(rr(l.xy-vec2(.372,0),vec2(.40,.092),.09),l.z-.04*sin(5.*l.x)))-.046,9);
 if(setId==1){
   vec3 q=p+vec3(2.8,.65,1.73); q.xz=rot(q.xz,.23);
   h=best(h,box(q,vec3(1.76,.296,1.077),.026),10);
   q.y-=.403;q.xz=rot(q.xz,-.17);
   h=best(h,box(q,vec3(1.70,.103,1.015),.017),11);
   vec3 cup=p-vec3(2.78,-.20,-1.62);
   h=best(h,ext(abs(length(cup.xz)-.658)-.044,abs(cup.y)-.748,.032),12);
   h=best(h,max(length(cup.xz)-.64,abs(cup.y)-.56),13);
   h=best(h,length(vec2(length(cup.xy-vec2(.69,.06))-.378,cup.z))-.093,12);
 }
 return h;
}
vec3 normal(vec3 p){
 vec2 e=vec2(.00053,0);
 return normalize(vec3(model(p+e.xyy).x-model(p-e.xyy).x,model(p+e.yxy).x-model(p-e.yxy).x,model(p+e.yyx).x-model(p-e.yyx).x));
}
float hash(vec2 a){vec3 p=fract(a.xyx*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
float slab(float x,float a,float b,float r){return smoothstep(a-r,a+r,x)*(1.-smoothstep(b-r,b+r,x));}
float occ(vec3 p,vec3 n){
 float s=0.;float z=.009;
 for(int i=0;i<5;i++){s+=max(0.,1.-model(p+n*z).x/z)*.152;z*=3.;}
 return 1.-s;
}
float shadow(vec3 p,vec3 L){
 float d=.009,s=1.;
 for(int i=0;i<26 && d<5.;i++){float h=model(p+d*L).x;if(h<.0006)return 0.;s=min(s,3.1*h/d);d+=max(.005,h);}
 return smoothstep(0.,1.,s);
}
vec4 shot(vec2 uv){
 vec3 f=normalize(at-eye),right=normalize(cross(f,vec3(0,1,0))),up=cross(right,f);
 uv=rot(uv,roll);vec3 v=normalize(f*lens+right*uv.x+up*uv.y);
 float ground=v.y<0.?(-.948-eye.y)/v.y:50.;
 float t=max(.02,length(eye)-4.8);vec2 h;
 for(int i=0;i<105;i++){h=model(eye+t*v);if(h.x<.00024 || t>=ground || t>length(eye)+6.)break;t+=h.x*.93;}
 bool floorHit=h.x>=.00024||t>=ground;
 if(floorHit)t=ground;
 vec3 p=eye+t*v,n=floorHit?vec3(0,1,0):normal(p);
 int m=floorHit?0:int(h.y);
 vec3 L=normalize(vec3(-.78+light,1.25,.65)),R=reflect(v,n);
 vec3 c=vec3(.94,.925,.875);float shine=.10;
 float g=hash(floor((p.xy+p.z*vec2(.33,1.))*1234.))-.5;
 float ao=occ(p,n);
 float sh=shadow(p+n*.002,L);
 if(m==0){
   c=vec3(.989,.954,.897);
   if(setId==1)c*=.91+.014*sin(p.z*190.+2.*sin(p.x*2.));
   float a=rr(p.xz,vec2(1.52,.464),.15);
   ao*=1.-.4*exp(-max(a,0.)*4.5);
   c+=.024*g;
 }else if(m==1){
   float seam=abs(p.z+.16);
   c=mix(vec3(.34,.29,.24),c,smoothstep(.004,.011,seam));
   c+=.038*g;
   float edge=panel(p);
   if(p.z>.55)c*=.58+.42*smoothstep(.0,.019,edge);
   if(p.z>.55&&length(p.xy-vec2(1.062,.208))<.395){
    vec2 d=p.xy-vec2(1.062,.208);
    float a=atan(d.x,d.y);
    if(abs(a)<2.35&&abs(fract(a*3.82+.5)-.5)<.055&&length(d)>.343&&length(d)<.372)c*=.38;
   }
 }else if(m==2){
   c=vec3(.803,.795,.757)+.052*g;shine=.18;
   vec2 u=p.xy+vec2(.425,0.);float pitch=.052;
   float row=round(u.y/(pitch*.8660254));
   vec2 d=u-vec2((round(u.x/pitch-.5*mod(row,2.))+.5*mod(row,2.))*pitch,row*pitch*.8660254);
   float r=length(d);
   if(panel(vec3(p.xy-d,p.z))<-.043){
    float edge=smoothstep(.013,.016,r);
    float inside=smoothstep(.011,.012,length(d+vec2(.002,.003)));
    vec3 hole=vec3(.107,.098,.091)+inside*.19;
    c=mix(hole,c+vec3(-d.y*17.)*(1.-smoothstep(.016,.02,r)),edge);
    shine*=edge;
   }
 }else if(m==3){c=vec3(.26,.24,.205);shine=.22;}
 else if(m==4){
   vec2 d=rot(p.xy-vec2(1.062,.208),twist);float a=atan(d.y,d.x);
   c=orange*(.94+.059*cos(a*4.+light*3.)+.022*sin(length(d)*1350.));
   if(n.z<.9)c*=.78+.22*sin(a*106.);
   if(rr(d-vec2(0,.206),vec2(.012,.048),.011)<0.)c=vec3(1.);
   shine=.145;
 }else if(m==5){
   c=vec3(.17,.15,.12);
   vec2 u=p.xy-vec2(1.062,-.36);
   if(abs(u.x)<.147&&length(vec2(mod(u.x+.031,.062)-.031,u.y))<.015)c=u.x<.08?vec3(1.6,1.,.22):vec3(.54);
 }else if(m==6){
   float x=p.x+.36;vec2 d=vec2(x-round(x/.485)*.485,p.z);
   bool mid=abs(x)<.2;c=mid?orange:vec3(.88,.848,.794);
   if(n.y>.8&&(mid?(abs(d.y)<(.079-d.x)*.68&&d.x>-.046):((abs(d.x)<.076&&abs(d.y)<.011)||(x>0.&&abs(d.x)<.011&&abs(d.y)<.076))))c=mid?vec3(1):vec3(.28);
 }else if(m==7)c=vec3(.302,.28,.252);
 else if(m==8)c=vec3(.36,.33,.31);
 else if(m==9){c=orange*(.805+.14*sin(p.x*193.+p.y*156.+p.z*180.)+.06*g);shine=.04;}
 else if(m==10||m==11){
   float y=abs(p.y+(m==10?.65:.247));c=y>(m==10?.248:.072)?(m==10?vec3(.55,.473,.352):orange):vec3(.92,.887,.81)*(.94+.06*sin(p.y*500.));
 }else if(m==12)c=vec3(.98,.87,.734);
 else if(m==13)c=vec3(.22,.126,.078);
 float windowX=p.x+.68*p.z-.48*p.y;
 float sun=slab(windowX,-3.6,1.85,.57)-.8*slab(windowX,-2.43,-2.06,.19);
 float direct=max(dot(n,L),0.)*sh;
 vec3 col=c*(vec3(.683,.675,.677)+.085*n.y+.08*n.z+.325*direct)*ao;
 col+=shine*(.18+.75*pow(max(0.,1.-abs(dot(n,v))),3.)+slab(R.y,.43,.95,.15)*.51+slab(R.x,-.91,-.76,.097)*.6)*ao;
 col+=vec3(.084,.037,.008)*max(n.x,0.)*.56;
 if(m==0)col=mix(col*(.915+.085*sun),vec3(.98,.958,.92),smoothstep(2.,10.,length(p.xz)));
 else col*=.953+.047*sun;
 return vec4(col,clamp(abs(t*dot(v,f)-length(eye-at)-focus)*blur,0.,16.));
}
void main(){
 vec2 uv=(gl_FragCoord.xy-.5*res)/res.y;
 pixel=shot(uv);
}
