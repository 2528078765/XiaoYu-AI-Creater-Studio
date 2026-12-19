from PIL import Image,ImageDraw,ImageFont,ImageOps,ImageFilter
import numpy as np
from functools import lru_cache
from pathlib import Path
ink='#201f1c'; muted='#736d65'; orange='#f26724';linen='#f7f4ed'
@lru_cache(None)
def font(size,kind):
 return ImageFont.truetype(['msyh.ttc','msyhbd.ttc','arialbd.ttf','arial.ttf'][kind],size)
def label(im,x,y,text,size,col=ink,kind=1,anchor='lm'):
 ImageDraw.Draw(im).text((x,y),text,col,font(size,kind),anchor=anchor)
def rect(im,x,y,w,h,c=None,r=0,line=None,sw=1):
 ImageDraw.Draw(im).rounded_rectangle((x,y,x+w-1,y+h-1),r,c,line,sw)
def photo(im,p,x,y,w,h,r=0):
 p=ImageOps.fit(p,(w,h),Image.Resampling.LANCZOS)
 if not r:im.paste(p,(x,y));return
 m=Image.new('L',(w,h));rect(m,0,0,w,h,255,r);im.paste(p,(x,y),m)
def paper(w,h,bg='white'):return Image.new('RGB',(w,h),bg)
def dot(im,x,y,n=1):
 for i,h in enumerate((18,36,25)):
  rect(im,x+int(n*13*i),y-int(h*n/2),int(n*9),int(n*h),orange,round(n*4))
def desk():
 y,x=np.mgrid[0:1080,0:1920];z=x*.72+y*.38
 light=4*np.cos(x/660)+3*np.sin(y/483)-11*np.exp(-((z-340)/90)**2)-16*np.exp(-((z-1590)/120)**2)
 v=light+np.random.default_rng(18).normal(0,1.65,x.shape)
 im=Image.fromarray(np.clip(np.array([247,242,232])+v[:,:,None],0,255).astype('uint8'))
 return im
def stationery(im):
 im=im.copy()
 def cast(p,x,y,angle):
  p=p.rotate(angle,Image.Resampling.BICUBIC,expand=True)
  mask=Image.new('L',im.size);mask.paste(p.getchannel('A'),(x+8,y+11))
  im.paste((127,93,65),(0,0,*im.size),mask.filter(ImageFilter.GaussianBlur(10)).point(lambda v:v*.5))
  im.paste(p,(x,y),p)
 page=Image.new('RGBA',(510,720));rect(page,0,0,510,720,'#fffdfa',9)
 rect(page,20,0,3,720,'#e5c7a9')
 for i in range(22):rect(page,30,44+29*i,455,1,'#d9d7cd')
 cast(page,-378,519,14)
 pen=Image.new('RGBA',(39,600));dr=ImageDraw.Draw(pen)
 dr.polygon([(0,90),(19,0),(38,90)],fill='#dfb782')
 dr.polygon([(13,27),(19,0),(25,27)],fill=ink)
 for x,c in enumerate(('#ff9956','#fc7128','#bf4814')):rect(pen,13*x,86,13,478,c)
 for x in range(4):rect(pen,0,551+5*x,39,5,['#99948b','#d3cdc3'][x%2])
 rect(pen,0,571,39,29,'#454440',3)
 cast(pen,1748,353,-16)
 ruler=Image.new('RGBA',(550,84));rect(ruler,0,0,550,84,'#eee3ca',7)
 for i in range(54):rect(ruler,5+10*i,1,2,10+9*(i%5==0)+13*(i%10==0),muted)
 cast(ruler,-245,-50,-25)
 return im
def document():
 im=paper(1380,990)
 dot(im,76,74);label(im,135,74,'橙点  /  产品设计',26)
 label(im,1302,74,'PRD     01     /     REV. 03',22,muted,2,'rm')
 rect(im,74,122,1230,2,'#d8d5cc')
 label(im,74,207,'随身音箱官网需求',65)
 label(im,76,290,'目标    让访客看清音箱细节，在桌面和手机上都能找到短片。',32,muted,0)
 rect(im,75,360,1230,2,ink)
 label(im,76,423,'01    页面功能',34)
 label(im,740,423,'02    首屏草图',34)
 for i,(t,s) in enumerate([('短片播放','点击封面播放，关闭后回到原位'),('细节浏览','按顺序展示旋钮、顶键和挂绳'),('移动布局','图文上下排列，折叠顶部导航')]):
  y=511+i*118;rect(im,78,y-11,19,19,orange,5);label(im,123,y,t,31);label(im,123,y+47,s,26,muted,0)
 rect(im,739,480,566,330,'#faf8f3',14,muted,2)
 rect(im,740,528,562,2,'#c9c5bb')
 dot(im,764,505,.63)
 for i in range(3):rect(im,1125+54*i,503,38,4,muted,2)
 for i,w in enumerate([168,118,188,143]):rect(im,775,590+i*25,w,12 if i<2 else 5,ink if i<2 else '#c5c1ba',2)
 rect(im,775,714,95,32,orange,16)
 rect(im,987,587,275,159,None,29,ink,4);rect(im,1003,603,170,125,None,22,muted,3)
 for x in range(12):
  for y in range(8):rect(im,1019+12*x,619+y*13,5,5,muted,2)
 rect(im,1186,628,57,57,None,28,orange,5)
 rect(im,75,877,1230,2,'#d8d5cc')
 label(im,76,925,'验收范围     /     首屏入口、细节顺序、窄屏可读性',25,muted,0)
 label(im,1304,925,'设计示意',24,muted,0,'rm')
 return im
def poster(p):
 im=paper(880,2630)
 dot(im,58,74);label(im,121,74,'橙点',32)
 label(im,820,74,'SOUND   /   01',23,muted,2,'rm')
 label(im,53,188,'把音乐，带在身边。',72)
 label(im,58,272,'橙点随身音箱     /     云朵白',30,muted,0)
 photo(im,p[0],0,342,880,495)
 label(im,53,930,'轻轻一转，调到刚好',51)
 label(im,57,1009,'橙色旋钮，指尖能摸到细密的齿纹。',31,muted,0)
 photo(im,p[3],38,1090,489,376,22);photo(im,p[2],544,1090,298,376,22)
 label(im,54,1561,'挂在手上，随时出发',48)
 photo(im,p[6],54,1644,384,310,19);photo(im,p[4],455,1644,373,310,19)
 label(im,55,2018,'编织挂绳',28);label(im,455,2018,'独立播放键',28)
 photo(im,p[5],0,2082,880,434)
 dot(im,55,2570);label(im,820,2570,'书桌上的小小音乐角',32,ink,1,'rm')
 return im
def board(p):
 shots=[]
 for j,(name,idx) in enumerate(zip(['平视全貌','掠过网面','旋钮近摄','俯视按键','桌面午后','编织挂绳','低机位','指示灯','拉远定格'],[1,2,3,4,5,6,7,8,9])):
  im=paper(576,322);photo(im,p[idx],0,0,576,272)
  label(im,17,296,'%02d'%(j+1),22,orange,2);label(im,66,296,name,22)
  label(im,555,297,['WIDE','SLIDE','MACRO','TOP','WIDE','DETAIL','LOW','MACRO','OUT'][j],16,muted,2,'rm')
  shots.append(im)
 full=paper(1764,1002,'#e7e2d9')
 for i,im in enumerate(shots):full.paste(im,(9+585*(i%3),9+331*(i//3)))
 return shots,full
def site(p,mob=False):
 w=420 if mob else 1600
 nav=paper(w,72)
 dot(nav,24 if mob else 60,36,.8);label(nav,67 if mob else 109,36,'橙点',25)
 if mob:
  for y in (31,40):rect(nav,367,y,27,2,ink)
 else:
  for x,title in enumerate(('概览','设计细节','使用场景')):label(nav,669+128*x,36,title,21,ink,0)
  label(nav,1542,36,'概念设计',19,muted,0,'rm')
 rect(nav,0,71,w,1,'#ddd9d2')
 im=paper(w,1620 if mob else 1780)
 rect(im,0,0,w,566 if mob else 742,linen)
 x=23 if mob else 80
 label(im,x,46 if mob else 112,'橙点随身音箱',20 if mob else 29,orange)
 for i,t in enumerate(['小小一台，','随处开场。']):label(im,x,(109+58*i if mob else 242+115*i),t,47 if mob else 95)
 if mob:photo(im,p[0],0,306,420,260)
 else:photo(im,p[0],679,112,921,518)
 y=222 if mob else 490
 rect(im,x,y,148 if mob else 213,47 if mob else 67,orange,35)
 tri=ImageDraw.Draw(im);a=x+(23 if mob else 33);b=y+(23 if mob else 33)
 tri.polygon([(a,b-8),(a+12,b),(a,b+8)],'white')
 label(im,a+23,b,'播放短片',20 if mob else 28,'white')
 label(im,x,617 if mob else 860,'藏在指尖的细节',30 if mob else 68)
 if not mob:label(im,1513,861,'01   /   03',26,muted,2,'rm')
 for i,(idx,tt,body) in enumerate([(3,'旋一下，调音量','细齿旋钮，边缘带刻度'),(4,'按一下，听音乐','独立播放键，操作更直接'),(6,'提起就走','柔软的编织挂绳')]):
  xx=23 if mob else 80+487*i; yy=675+310*i if mob else 967
  photo(im,p[idx],xx,yy,374 if mob else 466,194 if mob else 361,20)
  label(im,xx,yy+(228 if mob else 422),tt,24 if mob else 36)
  label(im,xx,yy+(267 if mob else 484),body,18 if mob else 25,muted,0)
 if not mob:photo(im,p[5],0,1555,w,225)
 return nav,im
