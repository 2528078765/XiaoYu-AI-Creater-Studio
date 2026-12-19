"""Miniature Objects • XY tabletop, Z up. Distances in studio units, timing in seconds."""
from pathlib import Path
import sys, time, subprocess as sp
ROOT=Path(__file__).resolve().parent
import moderngl as gl
import numpy as np
from math import *
from PIL import Image,ImageDraw,ImageFont
from functools import lru_cache
from itertools import product
C=gl.create_standalone_context(require=430)
print(C.info['GL_RENDERER'],flush=True)
A=np.array
def unit(x):return x/np.linalg.norm(x,axis=-1,keepdims=True)
def smooth(a,b,t):
    x=min(1,max(0,(t-a)/(b-a)))
    return x*x*(3-2*x)
def T(x=0,y=0,z=0):
    m=np.eye(4);m[:3,3]=(x,y,z);return m
def R(i,a):
    m=T();j=(i+1)%3;k=(i+2)%3
    m[j,j]=m[k,k]=cos(a);m[j,k]=-sin(a);m[k,j]=sin(a)
    return m
def X(a):return R(0,a)
def Y(a):return R(1,a)
def Z(a):return R(2,a)
def view(eye,o):
    b=unit(A(eye)-o);r=unit(np.cross((0,0,1),b))
    m=T();m[:3,:3]=[r,np.cross(b,r),b];return m@T(*-A(eye))
def cam(eye,o,f=55):
    global VP,E
    E=eye;s=f/18
    VP=A([[s,0,0,0],[0,s*16/9,0,0],[0,0,-1.0253,-2.0253],[0,0,-1,0]])@view(eye,A(o))
light=A([-5.,-4.,9.])
L=np.diag([1/9,1/9,-1/17,1])@view(light,A([0,0,0]));L[2,3]=0
vertex="""#version 430
uniform mat4 vp,m;
in vec3 pos,n;
in vec2 uv;
out vec3 P,N;out vec2 U;
void main(){P=(m*vec4(pos,1)).xyz;N=mat3(m)*n;U=uv;gl_Position=vp*vec4(P,1);}
"""
frag="""#version 430
in vec3 P,N;in vec2 U;
uniform mat4 sun;uniform vec3 eye,base;
uniform float metal,rough,lum;
uniform sampler2D shadow,paper;
uniform int style;
layout(location=0) out vec4 col;
layout(location=1) out vec4 geo;
float hash(vec2 a){return fract(52.982*fract(dot(a,vec2(.06711056,.00583715))));}
float occ(vec3 p,float bias){
 vec3 v=(sun*vec4(p,1)).xyz*.5+.5;
 if(max(abs(v.x-.5),abs(v.y-.5))>.47)return 0.;
 float phase=hash(gl_FragCoord.xy)*6.283;
 vec2 d=vec2(cos(phase),sin(phase));
 mat2 rot=mat2(-.73737,.67549,-.67549,-.73737);
 float r=0.,cnt=.01;
 for(int i=0;i<13;i++){
 float a=v.z-texture(shadow,v.xy+d*.013*sqrt(float(i)/13.)).r;
 if(a>bias+.003){r+=a;cnt++;}d=rot*d;}
 float radius=clamp(r/cnt*.42,.0006,.06);
 float w=0.;
 for(int i=0;i<36;i++){
 vec2 off=d*radius*sqrt((float(i)+.2)/36.);
 float z=v.z-texture(shadow,v.xy+off).r;
 w+=smoothstep(bias,bias+.0006,z-length(off)*.49);d=rot*d;}
 return w/36.;
}
void main(){
 vec3 n=normalize(N),v=normalize(eye-P),l=normalize(vec3(-5,-4,9));
 bool back=dot(n,v)<0.; if(back)n=-n;
 vec3 b=base;
 if(style==1){vec4 t=texture(paper,U);if(t.a<.5)discard;b=(!back && style==1)?vec3(.98,.975,.96):t.rgb;}
 vec3 h=reflect(-v,n);
 float nd=max(dot(n,l),0.);
 float a=occ(P+n*.004,.00019+.00042*(1.-nd));
 float f=pow(1.-clamp(dot(v,n),0.,1.),4.);
 float gloss=1.-rough;
 vec3 env=vec3(.075+.18*smoothstep(-.3,.4,h.z));
 float box=smoothstep(.77-rough*.6,.81+rough*.5,dot(h,normalize(vec3(-.72,.45,.7))))*(1.-smoothstep(.18,.22+rough,abs(h.x+.62)));
 box+=smoothstep(.86-rough*.45,.89+rough*.35,dot(h,normalize(vec3(.7,.5,.23))));
 box+=.65*(1.-smoothstep(.018,.03+rough*.33,abs(h.z-.11)));
 env+=vec3(box*(2.2-rough*1.8));
 vec3 diffuse=pow(b,vec3(2.2))*(vec3(.43,.407,.39)+n.z*.135+nd*(1.-a)*.53+.10*max(0.,dot(n,normalize(vec3(.5,1.,.8)))));
 vec3 rgb=mix(diffuse,env*pow(b,vec3(1.48)),metal)+env*(.034+f*.32)*gloss*(1.-metal);
 if(style==2){
 vec2 q=U-.5; float r=length(q);
 float angle=dot(normalize(q),normalize(vec2(-.65,.74)+v.xy*.42));
 float bands=pow(abs(angle),9.)+.18*pow(abs(angle),2.);
 float groove=.6+.2*cos(r*1830.)+.13*sin(400.*r)+.07*cos(2600.*r);
 rgb=vec3(.009,.011,.015)+vec3(.136,.146,.16)*bands*groove+vec3(.014)*groove;
 if(fract(r*13.)<.04)rgb*=.52;
 rgb*=1.-a*.55;}
 if(style==3)rgb=vec3(.907,.887,.851)*(1.-a*.29);
 if(style==4){
 float k=pow(1.-max(dot(n,v),0.),.56);
 float w=0.;
 for(int i=0;i<3;i++){
 float x=(lum-.23-float(i)*.41)/2.14;
 float q=U.y-(x*1.01);
 w+=(1.-smoothstep(.023,.073,abs(q)))*1.31+exp(-abs(q)*12.)*.49;
 }
 rgb=mix(vec3(.59,.661,.71),vec3(.046,.059,.081),k)+env*.178;
 rgb=mix(rgb,vec3(1.,.105,.006),min(1.,w*1.77)) + vec3(.47,.41,.118)*max(0.,w-.91);
 rgb+=vec3(.72)*smoothstep(.97,.996,dot(h,normalize(vec3(-.5,.3,1.))))+.62*smoothstep(.17,.20,k)*(1.-smoothstep(.21,.29,k));
 rgb+=pow(k,7.)*.46;
 }else rgb+=lum*b;
 col=vec4(rgb,1.);geo=vec4(n,1./gl_FragCoord.w);
}
"""
def shader(body):
    p=C.program(vertex_shader="""#version 430
out vec2 u;
void main(){u=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(2*u-1,0,1);}""",fragment_shader="#version 430\nin vec2 u;out vec4 c;\n"+body)
    return p,C.vertex_array(p,[])
ao,av=shader("""
uniform sampler2D geo;uniform mat3 ray;uniform vec3 eye;
vec3 loc(vec2 p,float z){return eye+ray*vec3(p*2.-1.,1.)*z;}
void main(){
 vec4 g=texture(geo,u);if(g.w<1.1){c=vec4(0);return;}vec3 x=loc(u,g.w);
 float phi=6.283*fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))));
 vec2 d=vec2(cos(phi),sin(phi));float w=0.;
 for(int i=0;i<28;i++){
 float s=(float(i)+.5)/28.;
 vec2 q=u+d*vec2(.054,.096)*s*s*12./g.w;
 vec3 a=loc(q,texture(geo,q).w)-x;float r=length(a);
 w+=max(0.,dot(a,g.xyz)/max(.001,r)-.09)/(1.+8.*r*r);
 d=mat2(-.73737,.67549,-.67549,-.73737)*d;}
 c=vec4(min(.77,w*.079));}
""")
post,pv=shader("""
uniform sampler2D src,shade,geo;
void main(){
 vec2 px=1./vec2(textureSize(src,0));float z=texture(geo,u).w;
 float a=0.,b=0.;vec3 l=vec3(0.);
 for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){
 vec2 q=u+vec2(i,j)*px*1.42;
 float k=1./(1.+85.*abs(z-texture(geo,q).w)+.14*float(i*i+j*j));
 a+=texture(shade,q).r*k;b+=k;}
 for(int j=-1;j<=1;j+=2)for(int i=-1;i<=1;i+=2)l+=texture(src,u+vec2(i,j)*px*.5).rgb*.25;
 l*=1.-a/b;
 l=min(l,vec3(.85))+.15*(1.-exp(-max(l-.85,vec3(0.))*6.66));
 float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5;
 c=vec4(pow(l,vec3(1./2.2))+grain*.009,1.);
}
""")
dp=C.program(vertex_shader=vertex,fragment_shader="""#version 430
in vec2 U;uniform sampler2D paper;uniform int style;
void main(){if(style==1 && texture(paper,U).a<.5)discard;}""")
p=C.program(vertex_shader=vertex,fragment_shader=frag)
def mat(p,k,m):p[k].write(m.T.astype('f4').tobytes())
def setup(w,ss):
    global size,gb,ab,out,sf,sd
    size=(w,w*9//16);hi=tuple(int(i*ss) for i in size)
    sd=C.depth_texture((3072,3072));sd.compare_func='';sf=C.framebuffer(depth_attachment=sd)
    def tex(k):
        t=C.texture(hi,k,dtype='f2');t.repeat_x=t.repeat_y=False;return t
    gb=C.framebuffer([tex(4),tex(4)],C.depth_renderbuffer(hi))
    ab=C.framebuffer([tex(1)]);out=C.simple_framebuffer(size,components=4)
    mat(p,'sun',L);p['shadow']=1;p['paper']=0;dp['paper']=0;ao['geo']=2;post['src']=3;post['shade']=4;post['geo']=2
def render():
    C.enable(gl.DEPTH_TEST)
    for prog,buf,vp in [(dp,sf,L),(p,gb,VP)]:
        buf.use();buf.clear(.9,.88,.85,1);mat(prog,'vp',vp)
        if prog==p:sd.use(1);p['eye']=E
        for mesh,m,c,mt,r,l,st,tex in nodes:
            mat(prog,'m',m);prog['style']=st
            if tex:tex.use(0)
            if prog==p:
                p['base']=c;p['metal']=mt;p['rough']=r;p['lum']=l
            mesh[prog].render()
    C.disable(gl.DEPTH_TEST);ab.use();gb.color_attachments[1].use(2)
    ao['eye']=E;mat(ao,'ray',np.linalg.inv(VP[[0,1,3],:3]));av.render(vertices=3)
    out.use();gb.color_attachments[0].use(3);ab.color_attachments[0].use(4);pv.render(vertices=3)
    return out.read(components=3)
def grid(P,N,U=None):
    h,w=P.shape[:2];s,t=np.meshgrid(np.linspace(0,1,w),np.linspace(0,1,h))
    if U is None:U=np.stack([s,t],-1)
    k=np.arange(w*h).reshape(h,w)[:-1,:-1].ravel()[:,None]+A([0,1,w,w,1,w+1])
    return np.concatenate([P,N,U],-1).reshape(-1,8)[k.ravel()]
def mesh(data):
    b=C.buffer(np.vstack(data).astype('f4').tobytes())
    return {p:C.vertex_array(p,[(b,'3f 3f 2f','pos','n','uv')]),dp:C.vertex_array(dp,[(b,'3f 12x 2f','pos','uv')])}
@lru_cache(None)
def cube(x,y,z,r):
    a=A([x,y,z])/2;r=max(.00001,min(r,min(a)*.9999));g=[]
    for i,d in product(range(3),[-1,1]):
        j=(i+1)%3;k=(i+2)%3
        def edge(j):
            b=np.linspace(a[j]-r,a[j],5);return np.r_[-b[::-1],b]
        u,v=np.meshgrid(edge(j),edge(k));q=np.zeros((*u.shape,3))
        q[:,:,j]=u;q[:,:,k]=v;q[:,:,i]=a[i]*d
        b=np.clip(q,-a+r,a-r);n=unit(q-b);g.append(grid(b+r*n,n))
    return mesh(g)
@lru_cache(None)
def cyl(rad,h,bevel=0,n=96,inner=0):
    a=np.linspace(0,2*pi,n+1);cs=np.stack([np.cos(a),np.sin(a),0*a],-1);up=A([0,0,1]);g=[]
    r=min(bevel,h*.499,(rad-inner)*.45)
    for s in [1,-1]:
        q=A([cs*inner+s*h/2*up,cs*(rad-r)+s*h/2*up])
        g.append(grid(q,np.zeros_like(q)+up*s,q[:,:,:2]/rad*.5+.5))
        if r:
            t=np.linspace(0,s*pi/2,7)[:,None,None];nn=np.cos(t)*cs+np.sin(t)*up
            g.append(grid(cs*(rad-r)+s*(h/2-r)*up+r*nn,nn))
    for radius,d in [(rad,h-2*r),(inner,h)]:
        if radius:g.append(grid(A([cs*radius+i*d/2*up for i in [-1,1]]),A([cs,cs])))
    return mesh(g)
def pipe(path,rad,steps=16):
    path=A(path);t=unit(np.gradient(path,axis=0))
    ax=unit(np.cross(t,A([0,0,1]) if np.max(abs(t[:,2]))<.99 else A([1,0,0])))
    by=np.cross(t,ax);a=np.linspace(0,2*pi,steps+1)[:,None]
    n=ax[:,None]*np.cos(a)+by[:,None]*np.sin(a)
    return mesh([grid(path[:,None]+rad*n,n)])
@lru_cache(None)
def tor(r,w):return pipe([(r*cos(i),r*sin(i),0) for i in np.linspace(0,2*pi,129)],w)
white='f9f8f4';grey='afb2b5';ink='252934';orange='ff651c';gold='ffb54d';steel='d3d5d8';ivory='eee7d8'
nodes=[]
def put(obj,m,c=white,mt=0,rough=.46,l=0,st=0,tex=None):
    nodes.append((obj,m,tuple(i/255 for i in bytes.fromhex(c)),mt,rough,l,st,tex))
def B(m,x,y,z,c=white,b=.05,**kw):put(cube(x,y,z,b),m,c,**kw)
def D(m,r,h,c=white,b=.01,i=0,**kw):put(cyl(r,h,b,144 if r>1 else 64,i),m,c,**kw)
def ring(m,r,w,c=steel,**kw):put(tor(r,w),m,c,**kw)
def floor0():B(T(0,0,-.1),110,110,.2,st=3)
def demo(t):
    floor0();cam((5,-10,7),(0,0,.8))
    B(Z(t)@T(0,0,.55),5,2.6,1.1,white,.19)
    D(T(0,0,1.35),.9,.5,orange,.1)
    ring(T(0,0,1.6),.45,.07,steel,mt=.92,rough=.15)

metal=dict(mt=.87,rough=.2)
def screw(m,r=.055):
    D(m,r,.024,steel,**metal);B(m@Z(.6)@T(0,0,.013),1.45*r,.013,.003,ink)
def slide(t):return smooth(.05,3.87,t)
def B01(t):
    a=slide(t);q=smooth(.29,1.97,t)-smooth(2.82,3.79,t)
    cam((3.3-2.3*a,-10+1.8*q,6.6+4.6*q),(0,-1.29*q,.66),49-6*q)
    # Lacquered sleeve
    for s in (-1,1):
        B(T(s*3.27,0,.65),.18,2.56,1.16,ivory,.07)
        B(T(s*3.14,-.67*q,.49),.08,2.24,.19,steel,.03,**metal)
    B(T(0,1.18,.61),6.5,.19,1.15,ivory)
    B(T(0,0,.105),6.66,2.48,.21,ivory,.09)
    B(T(0,0,1.24),6.74,2.59,.26,white,.115)
    B(T(0,0,1.368),1.46,.37,.023,'e5ded3',.01)
    for j in range(-2,3):D(T(j*.24,0,1.395),.068,.04,orange if j==0 else gold,**metal)
    m=T(0,-2.04*q,0)
    B(m@T(0,0,.286),6.19,2.42,.15,'c44b17')
    B(m@T(0,0,.362),6.06,2.25,.085,'f9c79b')
    for i in range(6):B(m@T((i-2.5)*1.214,0,.55),.066,2.29,.42,orange,.033)
    B(m@T(0,1.1,.56),6.15,.12,.48,orange)
    B(m@T(0,-1.31,.667),6.36,.235,.936,orange,.104,rough=.24)
    for x in [-.55,.55]:D(m@T(x,-1.525,.67)@X(pi/2),.09,.24,steel,**metal)
    B(m@T(0,-1.666,.67),1.47,.16,.155,steel,.074,**metal)
    for x in [-2.9,2.9]:screw(m@T(x,-1.432,.66)@X(pi/2))
    # miniature camera
    f=m@T(-2.43,-.13,.41)@Z(.09)
    B(f@T(0,0,.15),1.01,.77,.3,white,.08)
    B(f@T(-.21,.393,.17),.39,.15,.22,ink)
    for rad,z,c in [(.35,.34,ink),(.3,.42,steel),(.265,.50,ink),(.21,.54,'355669')]:D(f@T(.035,0,z),rad,.086,c,mt=.58)
    D(f@T(.11,.076,.59),.053,.013)
    D(f@T(.31,.275,.316),.043,.038,orange)
    f=m@T(-1.214,-.095,.41)
    D(f@T(0,0,.107),.54,.21,ink,.035,st=2)
    D(f@T(0,0,.214),.226,.02,orange);D(f@T(0,0,.228),.055,.017,white)
    f=m@T(0,-.11,.41)
    B(f@T(0,0,.097),.81,.93,.19,ink)
    for j in range(4):
        for i in range(6):B(f@Z(j*pi/2)@T((i-2.5)*.127,.455,.065),.054,.156,.1,gold,**metal)
    B(f@T(0,0,.222),.618,.618,.106,steel,**metal)
    B(f@T(0,0,.285),.4,.4,.038,orange)
    f=m@T(1.218,-.11,.412)@Z(-.11)
    B(f@T(0,0,.106),.94,.81,.21,'dc6824')
    B(f@T(-.247,.41,.102),.442,.208,.19,'dc6824')
    for i in range(4):B(f@T(0,.047,.224+i*.032)@Z(.02*i),.87,.75,.032)
    B(f@T(0,-.077,.364),.981,.681,.099,gold)
    B(f@T(-.214,.045,.418),.349,.087,.012)
    f=m@T(2.42,-.16,.596)@Z(-.43)
    D(f@T(0,.356,0),.37,.28,'f29932',.046,.175,mt=.45)
    B(f@T(0,-.308,0),.221,.802,.264,gold,**metal)
    for y in [-.4,-.625]:B(f@T(.16,y,0),.218,.124,.234,gold,**metal)

def texture(im):
    tex=C.texture(im.size,4,im.convert('RGBA').tobytes());tex.build_mipmaps();tex.anisotropy=8
    return tex
@lru_cache(None)
def calendar(first):
    im=Image.new('RGB',(1400,900),'#fffdf9');d=ImageDraw.Draw(im)
    font=ImageFont.truetype('arialbd.ttf',69)
    d.rectangle((0,0,1400,173),'#ff681e' if first else '#f8dbc2')
    for i in range(7):
        x=130+i*190;d.rounded_rectangle((x-40,194,x+40,211),8,'#f58546')
    for i in range(31 if first else 30):
        j=i+(1 if first else 4)
        d.text((130+j%7*190,292+j//7*131),str(i+1),font=font,anchor='mm',fill='#ed6828' if j%7>4 else '#3c4146')
    return texture(im)
def sheet(x,y,z,w,u=None):
    x,y,z=np.broadcast_arrays(x,y,z);P=np.stack([x,y,z],-1)
    n=unit(np.cross(np.gradient(P,axis=1),np.gradient(P,axis=0)))
    return mesh([grid(P,n,u)])
def B02(t):
    a=slide(t);q=smooth(.29,2.16,t)
    wide=smooth(.16,1.13,t)-smooth(1.29,2.36,t)
    cam((-4+5.9*a,-10.6,4.82-.94*a),(0,0,1.73+1.47*wide),50-24*wide-2*a)
    B(T(0,0,.111),5.17,2.32,.222,orange,.102)
    top=T(0,0,3.27)
    m=top@X(-.277)
    for s in [-1,1]:
        B(top@X(s*.277)@T(0,0,-1.61),5.01,.096,3.23,orange)
    for j in range(6):B(m@T(0,-.063-j*.018,-1.54),4.84,.018,3.087,white)
    for x in np.linspace(-2.08,2.08,11):
        ring(top@T(x,-.065,-.012)@Y(pi/2),.256,.04,steel,**metal)
    x,v=np.meshgrid(np.linspace(-2.39,2.39,13),np.linspace(0,3.04,55))
    put(sheet(x,-.19,v*-1,0),m,st=1,tex=calendar(False))
    # page curls around a wire spine
    ang=-.277-q*(2*pi-.554)
    bend=.77*sin(q*2*pi)*v/3.04
    yy=np.cumsum(np.sin(ang+bend),axis=0)*3.04/54
    zz=-np.cumsum(np.cos(ang+bend),axis=0)*3.04/54
    put(sheet(x,yy-yy[0]-.224*cos(-.277-(pi-.554)*q),zz-zz[0]-.224*sin(-.277-(pi-.554)*q),0),top,st=1,tex=calendar(True))
    s=smooth(2.17,2.9,t)
    if s>.001:
        z=np.linspace(-.8,-.8+2*pi*s,100)
        put(pipe([(.648+.234*cos(i),-.21,-1.873+.199*sin(i)) for i in z],.029),m,orange)
@lru_cache(None)
def panorama():
    # Five hand-composed miniature landscapes on perforated stock
    w=1050;h=818
    im=Image.new('RGBA',(w*5,h),'#272329');d=ImageDraw.Draw(im)
    for k in range(5):
        x=k*w
        for j in range(8):
            for y in [21,712]:
                p=x+j*w/8+27;d.rounded_rectangle((p,y,p+72,y+84),12,(0,0,0,0))
        d.rectangle((x+16,119,x+w-17,124),'#ed7338')
        tile=Image.new('RGB',(990,540));g=ImageDraw.Draw(tile)
        sky=['ffb471','89c2ca','ea8062','7697b4','e8c490'][k]
        for y in range(540):
            u=min(y/385,1);g.line((0,y,990,y),tuple(int(a*(1-u)+b*u) for a,b in zip(bytes.fromhex(sky),(255,233,189))))
        sx=230+119*k
        g.ellipse((sx-111,64,sx+111,286),'#fffbca')
        for j,c in enumerate(['#c67255','#87515b','#433953']):
            Y0=245+j*50
            g.polygon([(i,Y0+60*sin(i*.007+j+k)+27*sin(i*.013+k*3)+5*sin(i*.063)) for i in range(0,1000,3)]+[(990,540),(0,540)],c)
        g.rectangle((0,373,990,540),['#f8a15a','#508c98','#ffb25b','#728796','#ce7958'][k])
        for j in range(37):
            cx=sx+int(45*sin(j*23));r=63*sin(j*17)+94
            g.line((cx-r,378+4*j,cx+r,378+4*j),'#ffdd9b',2)
        if k%2==0:
            b=756 if k!=4 else 256
            g.polygon([(b-227,540),(b-82,345),(b+123,334),(b+340,540)],'#27283d')
            g.polygon([(b-45,360),(b-23,157),(b+23,157),(b+45,360)],'#fff3d2')
            for y in (196,284):g.rectangle((b-36,y,b+36,y+35),'#e04e26')
            g.rectangle((b-34,115,b+34,161),'#28283a');g.rectangle((b-23,122,b+23,149),'#ffda7d')
            g.polygon([(b-46,116),(b,76),(b+46,116)],'#9c3331')
        else:
            b=350;g.polygon([(b-109,426),(b+112,426),(b+71,462),(b-75,462)],'#27283d')
            g.polygon([(b,411),(b,191),(b-100,411)],'#fff5dc');g.polygon([(b+12,411),(b+12,241),(b+101,411)],'#ff5d2c')
        for i in range(3):
            x0=400+i*64;y=88+(i%2)*47
            g.line((x0-21,y-9,x0,y,x0+19,y-10),'#292534',5)
        im.paste(tile,(x+30,141))
    return texture(im)
def B03(t):
    a=slide(t);u=smooth(.26,3.53,t)
    cam((2.56-1.75*a,-5.65,9.41),(0,0,.44),48+6*a)
    m=Z(.13)
    B(m@T(0,0,.198),10.8,4.89,.39,'dad5c9',.193,mt=.32)
    B(m@T(0,0,.405),10.46,4.56,.15,white,.068,l=.22)
    for s in [-1,1]:
        for x in [-3.54,3.54]:
            D(m@T(x,s*1.812,.694),.187,.463,grey,**metal)
            D(m@T(x,s*1.812,.927),.233,.111,orange)
            screw(m@T(x,s*1.812,.99),.083)
        for j in range(61):
            B(m@T((j-30)*.147,s*2.073,.493),.015,.124 if j%5==0 else .062,.019,orange if j%5==0 else grey)
    x,y=np.meshgrid(np.linspace(-9.75,9.75,230),[1.519,-1.519]);x+=3.9-7.8*u
    z=.618+.245*(1-np.cos(.94*x))+.079*np.sin(x*1.66+u*3)
    put(sheet(x,y,z,0),m,st=1,tex=panorama())
def B04(t):
    a=slide(t);q=smooth(.37,1.79,t);h=smooth(1.62,2.34,t)
    cam((3.4-2.47*a,-7.49,8.61-2.14*a),(.49+.42*a,-.151,.72),52+6*a)
    m=Z(-.045)
    B(m@T(.62,0,.35),7.61,6.24,.67,ivory,.218)
    B(m@T(.62,0,.675),7.54,6.2,.154,white,.073)
    D(m@T(0,0,.847),2.911,.209,steel,.065,**metal)
    D(m@T(0,0,.97),2.84,.111,ink,.045,st=2)
    f=m@T(0,0,1.034)@Z(-3.49*t)
    D(f,.883,.021,orange)
    ring(f@T(0,0,.013),.819,.008,ivory)
    D(f@T(0,0,.04),.124,.106,steel,**metal)
    for j in range(23):
        B(f@T((j-11)*.046,.416,.014),.019,.085+.18*abs(sin(j*.51)),.008,ivory)
    for y,w in [(-.34,.642),(-.44,.44),(-.55,.32)]:B(f@T(0,y,.015),w,.032,.009,ivory)
    for i in range(3):
        D(m@T(3.53,-2.35+i*.54,.829),.165,.15,orange if not i else steel,.044,mt=.46)
    pivot=m@T(3.24,1.65,0)
    for z,r,c in [(.855,.595,grey),(1.035,.462,ink),(1.28,.358,steel),(1.48,.419,ink)]:
        D(pivot@T(0,0,z),r,.216,c,.039,mt=.58)
    f=pivot@T(0,0,1.552)@Z(.06-.44*q-.072*smooth(2.34,3.93,t))@X(-.105*(1-h))
    D(f@T(0,-1.048,0)@X(pi/2),.074,4.22,steel,**metal)
    D(f@T(0,.804,0)@X(pi/2),.258,.54,ink)
    D(f@T(0,.826,0)@X(pi/2),.266,.097,steel,**metal)
    B(f@T(0,-3.078,-.068),.424,.733,.217,ink)
    B(f@T(0,-3.221,-.246),.337,.416,.193,orange)
    D(f@T(0,-3.26,-.435),.018,.191,steel,**metal)
    for x in [-.121,.121]:screw(f@T(x,-3.171,.046))
    B(f@T(.326,-3.286,.019),.314,.073,.052,steel,**metal)

@lru_cache(None)
def vane():
    r,v=np.meshgrid(np.linspace(.31,1.343,27),np.linspace(-1,1,16))
    th=.55*r*r-.32*r+v*(.253-.049*r)
    r=r-.068*(v**8)
    return sheet(r*np.cos(th),r*np.sin(th),v*(.121-.043*r)+.028*v*v,0)
def B05(t):
    a=slide(t)
    cam((4.59-6.18*a,-7.22,7.72-2.26*a),(.7-.98*a,0,1.42),49-12*a)
    m=T(0,0,1.442)@X(.57)@Z(-.07)
    B(m@T(0,0,-.302),7.13,3.34,.166,ink,.078)
    for i in range(70):
        B(m@T((i-34.5)*.097,0,-.056),.052,3.033,.356,grey,.017,mt=.66)
    for j in range(2):
        B(m@T(0,-1.54,-.146+.159*j),6.78,.123,.112,'ec974e',.053,mt=.7)
    for s in [-1,1]:
        B(m@T(0,s*1.556,.18),7.21,.344,.28,white,.112)
        B(m@T(3.454*s,0,.18),.315,3.31,.27,white,.111)
        for x in [-3.42,0,3.42]:screw(m@T(x,s*1.55,.327),.074)
        f=m@T(s*1.685,0,.314)
        D(f,1.562,.298,ink,.038,1.378)
        D(f@T(0,0,.103),1.556,.172,white,.05,1.394)
        ring(f@T(0,0,.182),1.425,.029,orange)
        b=max(0,t-.45-.16*s);spin=5.76*(b-.62*(1-exp(-b/.62)))
        g=f@Z(-spin)
        for j in range(9):
            put(vane(),g@Z(j*2*pi/9),'424955',mt=.23,rough=.32)
        D(g,.41,.312,ink,.066)
        D(g@T(0,0,.159),.336,.057,steel,.023,**metal)
        D(g@T(0,0,.193),.254,.032,orange)
        for x in [-.095,0,.095]:
            B(g@T(x,0,.213)@Z(-.366),.034,.208,.009,white)
    B(m@T(0,0,.19),.323,3.072,.266,ivory,.075)
    for j in range(5):
        v=smooth(.13+j*.14,.29+j*.14,t)
        D(m@T(0,.466-.233*j,.344),.067,.044,orange if v else ink,l=v*.93)
    for j in range(11):
        B(m@T(-2.32+j*.139,-1.791,-.316),.103,.266,.064,gold,.014,mt=.52)
    for j in range(3):
        B(m@T(2.34+j*.173,-1.561,.327)@Z(.42),.092,.253,.018,orange)
@lru_cache(None)
def cloud():
    # continuous embossed outline from three tangent lobes
    a=np.linspace(0,2*pi,241);d=np.stack((np.cos(a),np.sin(a)),-1)
    # radial contour as union of three overlapping circles and a flat sill
    lengths=[]
    for x,y,r in [(-.575,0,.415),(0,.214,.629),(.601,-.011,.405)]:
        v=d@A([x,y]);disc=v*v+r*r-x*x-y*y
        lengths.append(np.where(disc>=0,v+np.sqrt(np.maximum(0,disc)),0))
    r=np.max(lengths,axis=0)
    r=np.maximum(r,np.minimum(.58/np.maximum(abs(d[:,0]),.001),.416/np.maximum(abs(d[:,1]),.001)))
    p=d*r[:,None]
    normal=unit(np.gradient(p,axis=0)[:,::-1]*[1,-1])
    def plane(P,z):return np.column_stack((P,np.full(len(P),z)))
    g=[];k=p-.045*normal
    top=plane(k,.12);n=plane(p*0,1)
    g.append(grid(A([top*0+[0,0,.12],top]),A([n,n])))
    ang=np.linspace(0,pi/2,9)[:,None,None]
    norm=plane(normal,0)*np.cos(ang)+n*np.sin(ang)
    g.append(grid(plane(k,.075)+norm*.045,norm))
    g.append(grid(A([plane(p,0),plane(p,.075)]),A([norm[0]]*2)))
    return mesh(g)
def B06(t):
    a=slide(t)
    cam((-4.81+7.51*a,-10.31,6.93-2.76*a),(0,0,2.13-.97*smooth(2.03,3.64,t)),41+14*smooth(2.02,3.74,t))
    B(T(0,0,.162),4.02,2.27,.316,'bfbbaf',.146,mt=.55)
    B(T(0,0,1.112),4.328,2.456,1.996,white,.283)
    B(T(0,0,2.084),3.832,1.978,.125,ivory,.062)
    put(cloud(),T(-.27,-1.216,.98)@X(pi/2),orange,rough=.26)
    for j in range(3):
        y=.574*(1-j)
        B(T(0,y,2.151),3.42,.406,.045,'b2b2ac')
        B(T(0,y,2.172),3.276,.346,.036,'333537')
        q=smooth(.31+.813*j,1.774+.813*j,t)
        x=(-1+j)*1.52*(1-smooth(0,.39,q))
        z=2.83-.219*j+.335*sin(q*2*pi)*(1-q)-2.59*q
        f=T(x,y,z)@Y((j-1)*.226*(1-smooth(0,.48,q)))
        if q<.998:
            B(f@T(0,.088,.719),2.77,.079,1.435,orange if j!=1 else 'fcb34b')
            B(f@T(-.868,.089,1.455),.959,.076,.217,orange if j!=1 else 'fcb34b')
            for k in range(3):
                g=f@T(.032*k,.039-k*.032,.798+.15*sin(q*pi+k*1.25)*(1-q))@Y(.036*(k-1)*(1-q))
                B(g,2.444,.031,1.49,white if k!=1 else ivory)
                for ix in range(3):B(g@T(-.286,-.016,.606-.093*ix),1.471-ix*.154,.004,.024,'adb1b2')
            B(f@T(0,-.096,.56),2.863,.097,1.15,orange if j!=1 else gold)
            B(f@T(-.806,-.15,.784),.672,.013,.164,white)
        v=smooth(.31+.813*j+1.04,.31+.813*j+1.32,t)
        D(T(1.415,-1.224,1.427-.29*j)@X(pi/2),.073,.041,orange if v else grey,l=v*.86)
    for x in [-1.65,-1.51,-1.37]:
        B(T(x,-1.221,.656),.073,.03,.429,'998f83')
def track(x):
    return (x,.93*sin(.992*x)**3,.81+.26*cos(x*.78)**2)
@lru_cache(None)
def cable():return pipe([track(x) for x in np.linspace(-3.22,3.22,254)],.19,44)
def B07(t):
    a=slide(t)
    cam((-2.68+4.87*a,-8.022,9.31-2.54*a),(-.49+.96*a,0,.655),36-6*a)
    for s in [-1,1]:
        m=T(s*4.012,0,0)@Z(pi if s>0 else 0)
        B(m@T(0,0,.169),1.478,2.367,.33,ink,.156)
        B(m@T(0,0,.851),1.72,2.62,1.336,white,.205)
        B(m@T(0,0,1.51),1.4,2.286,.097,ivory,.048)
        for j in range(9):B(m@T(.02,.963-j*.096,1.562),.841,.046,.019,'979796')
        f=m@T(.751,0,.933)@Y(pi/2)
        for z,r,h,c in [(.095,.531,.172,ink),(.237,.445,.239,steel),(.373,.369,.075,orange),(.47,.317,.149,ink),(.589,.278,.139,steel)]:
            D(f@T(0,0,z),r,h,c,.022,mt=.7 if c==steel else .12)
        for j in range(3):
            v=smooth(.217+.41*j+(1.93 if s>0 else 0),.42+.41*j+(1.93 if s>0 else 0),t)
            B(m@T(-.321+j*.321,-.727,1.58),.209,.349,.053,orange if v else grey,l=.83*v)
        for x in [-.557,.557]:
            for y in [-.974,.974]:screw(m@T(x,y,1.57))
    put(cable(),T(),'d0dfe5',l=t,st=4)
@lru_cache(None)
def receipt():
    im=Image.new('RGB',(900,1400),'#fffefa');d=ImageDraw.Draw(im)
    d.rounded_rectangle((77,86,197,206),29,'#ff691e')
    for j,w in enumerate([314,237]):d.rectangle((244,104+54*j,244+w,127+54*j),'#555963')
    for j in range(9):
        y=332+j*68
        d.rectangle((84,y,241+j*83%241,y+18),'#595957')
        d.rectangle((821-(97+j*63%142),y,821,y+18),'#72726c')
    for y in [268,968,1093]:
        for x in range(80,820,37):d.rectangle((x,y,x+17,y+6),'#939392')
    for x,w in [(86,188),(614,202)]:d.rectangle((x,1012,x+w,1046),'#ed6221')
    rng=np.random.default_rng(706);x=139
    while x<750:
        w=int(rng.choice([3,5,9,14,17]));d.rectangle((x,1173,x+w,1322),'#343439');x+=w+int(rng.choice([4,7,11]))
    return texture(im)
def B08(t):
    a=slide(t)
    cam((4.66-6.591*a,-10.834,5.319+1.55*a),(0,-.71-1.37*a,1.55-.37*a),51-14*a)
    B(T(0,0,.263),4.151,3.095,.508,ink,.177)
    B(T(0,0,1.351),4.316,3.291,2.19,ivory,.296)
    B(T(0,.1,2.412),4.174,2.996,.351,ink,.167)
    B(T(0,.101,2.677),4.231,3.001,.501,white,.223)
    B(T(0,-1.564,2.289),3.407,.391,.497,ink,.181)
    B(T(0,-1.745,2.464),3.26,.133,.108,orange)
    for j in range(3):
        B(T(1.637,-.721+j*.356,2.942),.365,.222,.081,orange if j==0 else 'cdc9bf')
    for j in range(14):
        B(T(-1.6+.148*j,.997,2.931),.065,.54,.019,'878380')
    for s in [-1,1]:
        for j in range(7):B(T(1.756*s,-1.636,.722+.121*j),.224,.04,.053,'a39789')
    for j in range(2):
        D(T(1.733,-1.654,1.884-.196*j)@X(pi/2),.063,.046,orange,l=.75 if t<3.46 else .05)
    amount=sum(smooth(.25+i*.706,1.034+i*.706,t) for i in range(4))/4
    length=.21+3.77*amount
    x,v=np.meshgrid(np.linspace(-1.278,1.278,65),np.linspace(0,length,140))
    # Leaving a horizontal feed, the free end uncurls towards the table
    theta=1.441*(1-np.exp(-v/.434))/(1+np.exp((v-2.347)/.248))
    theta+=.039*np.sin(12*t-3*v)*sin(pi*amount)
    y=-1.731-np.cumsum(np.cos(theta),axis=0)*length/139
    z=2.31-np.cumsum(np.sin(theta),axis=0)*length/139+.044*(x/1.278)**2*np.minimum(v,1)
    uv=np.stack([x/2.556+.5,(3.981-length+v)/3.981],-1)
    put(sheet(x,y,z,0,uv),T(),st=1,tex=receipt())
