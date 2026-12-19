from studio import ctx,read,uniforms,gl
import math
vs="""#version 430
uniform vec2 center,sz;
uniform float angle,tilt;
out vec2 pos;
void main(){
 vec2 v[6]=vec2[6](vec2(-1,-1),vec2(1,-1),vec2(1,1),vec2(-1,-1),vec2(1,1),vec2(-1,1));
 pos=v[gl_VertexID]*(sz*.5+140.);
 vec2 q=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*pos;
 float w=1.+tilt*pos.y/1080.;
 gl_Position=vec4((q+(center-vec2(960,540))*w)/vec2(960,-540),0.,w);
}"""
fs="""#version 430
uniform vec2 sz,uv0,uv1;
uniform sampler2D art;
uniform float radius,strength,opacity,depth;
in vec2 pos;
out vec4 pixel;
float box(vec2 p){
 vec2 q=abs(p)-sz*.5+radius;
 return length(max(q,0.))+min(max(q.x,q.y),0.)-radius;
}
void main(){
 float dist=box(pos);
 vec2 uv=mix(uv0,uv1,pos/sz+.5);
 vec4 ink=texture(art,uv);
 float a=(1.-smoothstep(-.85,.85,dist))*ink.a;
 float b=max(0.,box(pos-vec2(3.,16.)*depth));
 float c=max(0.,box(pos-vec2(1.,3.)));
 float sh=strength*(.21*exp(-pow(b/(33.*depth),2.))+.14*exp(-c*.18));
 float alpha=a+(1.-a)*sh;
 pixel=vec4(mix(vec3(.228,.131,.068),ink.rgb,a/max(alpha,.0001)),alpha*opacity);
}"""
class Stage:
 def __init__(self):
  self.p=ctx.program(vertex_shader=vs,fragment_shader=fs)
  self.v=ctx.vertex_array(self.p,[]);self.out=ctx.simple_framebuffer((1920,1080))
  self.data={}
 def add(self,name,im):
  if name in self.data:self.data[name].release()
  t=ctx.texture(im.size,4,im.convert('RGBA').tobytes())
  t.repeat_x=t.repeat_y=False;t.build_mipmaps()
  t.filter=gl.LINEAR_MIPMAP_LINEAR,gl.LINEAR
  self.data[name]=t
 def begin(self,bg):
  ctx.enable(gl.BLEND);ctx.blend_func=gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA
  self.out.use();self.out.clear(1,1,1,1)
  self.place(bg,960,540,1920,1080,r=0,s=0)
 def place(self,key,x,y,w,h=None,angle=0,r=0,s=1,a=1,d=1,crop=None,tilt=0):
  if a<=0 or w<=0:return
  t=self.data[key];t.use()
  l,b,rw,bh=crop or (0,0,*t.size)
  if h==None:h=w*bh/rw
  uniforms(self.p,center=(x,y),sz=(w,h),angle=math.radians(angle),tilt=tilt,radius=r,strength=s,opacity=a,depth=d,uv0=(l/t.width,b/t.height),uv1=((l+rw)/t.width,(b+bh)/t.height))
  self.v.render(vertices=6)
 def finish(self):return read(self.out)
