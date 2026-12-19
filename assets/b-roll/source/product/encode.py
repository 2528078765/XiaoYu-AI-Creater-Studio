from pathlib import Path
import sys,subprocess as sp
from studio import Studio
names=['产品与素材/B09-单张产品图入场','需求与交付/B10-需求文档展开','产品与素材/B11-竖版长图滑览','产品与素材/B12-九宫格镜头板','产品与素材/B13-产品短片特写','网页与验收/B14-产品网页漫游','网页与验收/B15-桌面移动端并看','需求与交付/B16-成果集合交付']
lengths=[120,165,180,150,180,165,150,165]
keys=[85,148,68,135,70,29,54,148]
def render(out,j,func):
 folder=out/names[j-9];folder.mkdir(parents=True,exist_ok=True)
 path=folder/'镜头.mp4'
 if path.exists():raise FileExistsError(path)
 cmd='ffmpeg -loglevel error -n -f rawvideo -pixel_format rgb24 -video_size 1920x1080 -framerate 30 -i pipe:0 -an -vf scale=out_color_matrix=bt709 -c:v libx264 -threads 6 -preset fast -crf 15 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -movflags +faststart'.split()
 p=sp.Popen(cmd+[str(path)],stdin=sp.PIPE)
 try:
  for i in range(lengths[j-9]):
   im=func(i)
   if i==keys[j-9]:im.save(folder/'封面.jpg',quality=96,subsampling=0)
   p.stdin.write(im.tobytes())
 finally:
  p.stdin.close()
  if p.wait():raise RuntimeError(path)
 print(path,flush=True)
if __name__=='__main__':
 out=Path(sys.argv[1])
 selected=[int(x) for x in sys.argv[2:]] or list(range(9,17))
 if 16 in selected and not (out/names[4]/'镜头.mp4').exists() and 13 not in selected:selected.append(13)
 if 13 in selected:render(out,13,Studio().film)
 if set(selected)-{13}:
  from layouts import Layout
  edit=Layout(out)
  for j in selected:
   if j!=13:render(out,j,lambda i:edit.frame(j,i))
