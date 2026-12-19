from pathlib import Path
import sys,math
from PIL import Image
root=Path(__file__).resolve().parent
import moderngl as gl
ctx=gl.create_standalone_context(require=430)
vs="""#version 430
void main(){
 vec2 p=vec2(gl_VertexID==1?3:-1,gl_VertexID==2?3:-1);
 gl_Position=vec4(p,0.,1.);
}"""
def program(src):
 p=ctx.program(vertex_shader=vs,fragment_shader=src)
 return p,ctx.vertex_array(p,[])
def uniforms(p,**values):
 for k,v in values.items():p[k].value=v
def read(fb):
 return Image.frombytes('RGB',fb.size,fb.read(components=3,alignment=1)).transpose(Image.Transpose.FLIP_TOP_BOTTOM)
def ease(x):
 x=min(1,max(0,x));return x*x*(3-2*x)
class Studio:
 def __init__(self):
  self.p,self.v=program((root/'speaker.frag').read_text('utf-8-sig'))
  self.d,self.disk=program("""#version 430
  uniform sampler2D src;
  out vec4 pixel;
  void main(){
   vec2 d=1./vec2(textureSize(src,0)),u=gl_FragCoord.xy*d;
   vec4 s=texture(src,u);vec3 c=s.rgb;
   if(s.a>.38){
    vec2 a=vec2(1,0);
    for(int i=0;i<48;i++){
     a=mat2(-.737369,.67549,-.67549,-.737369)*a;
     c+=texture(src,u+a*sqrt((i+.5)/48.)*s.a*d).rgb;
    }
    c/=49.;
   }
   pixel=vec4(c,1.);
  }""")
  self.tex=ctx.texture((2880,1620),4,dtype='f2')
  self.tex.repeat_x=self.tex.repeat_y=False
  self.f=ctx.framebuffer([self.tex]);self.out=ctx.simple_framebuffer(self.f.size)
 def snap(self,eye,at,lens,roll=0,focus=0,blur=4,scene=0,twist=.47,light=0):
  self.f.use()
  uniforms(self.p,eye=eye,at=at,lens=lens,roll=roll,twist=twist,light=light,focus=focus,blur=blur,setId=scene,res=self.f.size)
  self.v.render(vertices=3)
  self.out.use();self.tex.use(0);self.disk.render(vertices=3)
  return read(self.out).resize((1920,1080),Image.Resampling.LANCZOS)
 def film(self,i):
  if i<45:
   u=i/45
   return self.snap((-1.6+u*1.55,.97,2.8),(.07+.79*u,.22,.65),2.55,.15-u*.11,0,38,twist=-.89,light=u*.65)
  if i<93:
   u=(i-45)/48
   return self.snap((2.3-.91*u,.88-.42*u,2.68), (1.07,.213,.742),2.1+.38*u,-.12+.15*u,0,40,twist=-.89+1.36*ease((u-.12)*1.39),light=.5-u)
  if i<126:
   u=(i-93)/33
   return self.snap((-.92+u*1.45,3.1,1.01),(-.49+.28*u,.916,.021),2.22,-.16+.14*u,0,24)
  u=(i-126)/53
  return self.snap((4.4-u*3.12,2.48-u*.71,6.6+.92*u),(.17,0,0),2.59-.32*ease(u),-.045*(1-u),-.52,3.7,1)
# camera, target, focal length, roll, focus trim, depth blur, set
views=[
 ((3.9,2.38,7.1),(.15,0,0),2.67,0,-.5,1.7),
 ((.15,.33,8.3),(.25,0,0),2.86,0,-.56,1),
 ((-2.1,1.01,2.13),(-.62,.4,.62),2.17,.29,0,29),
 ((1.98,.72,2.67),(1.031,.172,.747),2.28,-.14,0,38),
 ((.18,3.01,.39),(-.36,.91,.04),2.17,.21,0,16),
 ((-.52,4.6,6.7),(.13,-.01,-.13),1.65,.04,-.35,4,1),
 ((4.38,1.86,1.95),(1.86,.46,0),2.76,.09,0,15),
 ((-5.33,.51,5.42),(0,.0,.0),2.71,-.09,-.65,3.6),
 ((1.26,-1.1,2.86),(1.035,-.306,.613),3.16,.15,0,27),
 ((6.18,3.52,4.2),(.12,.0,0),2.39,-.25,-.54,2.4)]
def photos(folder):
 folder.mkdir(exist_ok=True,parents=True)
 studio=Studio()
 sheet=Image.new('RGB',(1440,1080),'white')
 for j,cam in enumerate(views):
  im=studio.snap(*cam);im.save(folder/f'view{j}.png',compress_level=2)
  sheet.paste(im.resize((480,270)),(j%3*480,j//3*270))
 sheet.save(folder/'相机.jpg',quality=94)
if __name__=='__main__':photos(Path(sys.argv[1]))
