from design import *
from stage import Stage
from studio import photos,ease
import subprocess as sp
def ramp(i,x,y):return ease((i-x)/(y-x))
def save(im,folder,key):im.save(folder/(key+'.png'),compress_level=2)
class Layout(Stage):
 def __init__(self,out):
  super().__init__()
  f=out/'plates';self.outpath=out
  if not all((f/f'view{j}.png').exists() for j in range(10)):photos(f)
  p=[Image.open(f/f'view{j}.png').convert('RGB') for j in range(10)]
  base=desk()
  self.add('desk',stationery(base));self.add('warm',base)
  self.add('soft',Image.blend(p[3].filter(ImageFilter.GaussianBlur(68)),base,.81))
  print1=paper(1980,1140);print1.paste(p[0],(30,30));self.add('print',print1)
  self.add('photo',p[0]);doc=document();self.add('note',doc)
  # Two-stage page reveal. Uncover the wireframe only after the spec is readable.
  blank=doc.copy();rect(blank,702,380,630,458,'white')
  self.add('brief',blank);self.add('wire',doc.crop((702,380,1332,838)));self.add('long',poster(p))
  shots,board1=board(p)
  for j,s in enumerate(shots):self.add(j,s)
  self.add('board',board1)
  self.add('nav',site(p)[0]);self.add('web',site(p)[1])
  mn,mo=site(p,True);self.add('mn',mn);self.add('mo',mo)
  still=paper(1600,814);still.paste(site(p)[0]);still.paste(site(p)[1].crop((0,0,1600,742)),(0,72))
  self.add('screen',still)
  for name,im in [('需求页',document()),('商品长图',poster(p)),('九宫格',board1),('首屏',still),('移动版',mo)]:save(im,f,name)
  chrome=paper(1600,58,'#f1efeb')
  for i,c in enumerate([orange,'#e2b973','#b6b5a4']):rect(chrome,24+27*i,22,14,14,c,7)
  rect(chrome,423,9,756,40,'#ffffff',12)
  label(chrome,800,29,'orangepoint.example    /    概念预览',19,muted,0,'mm')
  self.add('chrome',chrome)
  for k,c in [('black','#312f2c'),('white','#ffffff'),('silver','#bab8b3'),('o',orange),('track','#eeeae4')]:self.add(k,paper(64,64,c))
  self.stream=None
 def browser(self,x,y,w,offset=0):
  q=w/1600;Y=y-436*q;P=self.place
  P('white',x,y,w,872*q,r=21*q,s=1.15,d=1.25)
  P('chrome',x,Y+29*q,w-3,58*q,r=10*q,s=0)
  P('nav',x,Y+94*q,w,72*q,s=0)
  P('web',x,Y+501*q,w,742*q,s=0,crop=(0,offset,1600,742))
  P('o',x+(790*q),Y+(153+395*offset/803)*q,6*q,104*q,r=3*q,s=0)
 def frame(self,j,i):
  self.begin({9:'desk',10:'desk',11:'soft'}.get(j,'warm'))
  P=self.place
  if j==9:
   u=ramp(i,0,37);v=ramp(i,31,119)
   P('print',960-393*(1-u),540+122*(1-u),1375+117*(1-u)+157*v,angle=-12+9*u+3*v,d=2.4-1.66*u,tilt=.13*(1-u))
  elif j==10:
   h=350+640*ramp(i,18,64)
   scale=.935+.038*ramp(i,94,164)
   P('brief',960,538,1380*scale,h*scale,angle=-2.5*(1-ramp(i,3,64)),crop=(0,0,1380,h),tilt=.058*(1-ramp(i,0,64)))
   reveal=ramp(i,71,103)
   if reveal>0:
    P('wire',960+(12+315*reveal)*scale,538+114*scale,630*reveal*scale,458*scale,crop=(0,0,630*reveal,458),s=0)
  elif j==11:
   top=763*ramp(i,12,70)+787*ramp(i,79,151)
   P('long',960,540,880,1080,crop=(0,top,880,1080),s=.87)
  elif j==12:
   scale=.94+.052*ramp(i,95,149)
   for z in range(9):
    u=ramp(i,10*z-22,10*z+16)
    a1=scale*(.81+.19*u)
    P(z,960+585*(z%3-1)*scale,540+331*(z//3-1)*scale+69*(1-u),576*a1,angle=4*(1-u),r=8,s=.57,a=u,d=.53)
  elif j==14:
   top=802*ramp(i,36,123)
   self.browser(960,540,1660+82*ramp(i,0,153),top)
  elif j==15:
   u=ramp(i,0,44);v=ramp(i,57,129)
   q=(1440-192*u)/1600;x=960-267*u;y=519
   P('silver',x,y,1646*q,862*q,r=31)
   P('black',x,y,1640*q,856*q,r=30,s=0)
   P('nav',x,y-371*q,1600*q,72*q,r=6,s=0)
   P('web',x,y+36*q,1600*q,742*q,s=0,crop=(0,802*v,1600,742))
   P('silver',x,y+438*q,1784*q,26*q,r=12,s=.58)
   P('black',x,y+431*q,210*q,6*q,r=3,s=0,a=.35)
   z=1599+625*(1-u);cy=549+25*(1-u)
   P('silver',z,cy,452,899,r=59,s=.85)
   P('black',z,cy,446,893,r=58,s=0)
   P('white',z,cy,420,867,r=43,s=0)
   P('black',z,cy-409,108,22,r=11,s=0)
   P('mn',z,cy-357,420,72,s=0)
   P('mo',z,cy+43,420,728,r=12,s=0,crop=(0,570*v,420,728))
   P('black',z,cy+415,147,5,r=3,s=0)
  elif j==16:
   # Real thumbnails, original clip and website. Left book opens to a three-column delivery.
   u=ramp(i,0,42)
   P('print',960+487*u,540-250*u,1210-472*u,angle=-4+4*u)
   v=ramp(i,20,55)
   P('note',408,754+150*(1-v),610,a=v,angle=-3*(1-v))
   v=ramp(i,32,70)
   P('long',892,539+156*(1-v),308,920.5,a=v)
   v=ramp(i,49,81)
   P('board',408,294+148*(1-v),622,a=v,r=7)
   v=ramp(i,64,100)
   P('screen',1447,758+135*(1-v),747,a=v,r=9)
   if i>=75:
    if self.stream is None:
     from encode import names
     self.stream=sp.Popen(['ffmpeg','-loglevel','error','-i',str(self.outpath/names[4]/'镜头.mp4'),'-vf','select=not(mod(n\\,2)),scale=832:468','-fps_mode','passthrough','-pix_fmt','rgb24','-f','rawvideo','pipe:1'],stdout=sp.PIPE)
    self.add('movie',Image.frombytes('RGB',(832,468),self.stream.stdout.read(832*468*3)))
    if i==164:
     if self.stream.wait():raise ValueError('B13 decode')
     self.stream=None
    v=ramp(i,75,91)
    P('movie',1447,290,750,r=10,s=0,a=1)
    P('track',1447,484,716,6,r=3,s=0,a=v)
    width=(716)*(i-75)/89.
    P('o',1447-(716-width)/2,484,width,6,r=3,s=0,a=v)
  return self.finish()
