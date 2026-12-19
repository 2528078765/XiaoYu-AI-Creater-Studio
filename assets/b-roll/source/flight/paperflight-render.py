"""Run python paperflight-render.py --out take1. Needs Playwright, Chromium and ffmpeg."""
from pathlib import Path
from playwright.sync_api import sync_playwright
from time import monotonic
import argparse, base64, subprocess as sp
base=Path(__file__).resolve().parent
parser=argparse.ArgumentParser()
parser.add_argument('--out',type=Path,default=base)
parser.add_argument('--fps',type=int,default=30)
parser.add_argument('--height',type=int,default=1440,help='internal resolution, 1080p final')
a=parser.parse_args()
a.out.mkdir(exist_ok=True,parents=True)
video=a.out/'paperflight-silent.mp4'
if video.exists(): raise FileExistsError(video)
fps=a.fps
height=a.height
width=round(height*16/9)
ff=['ffmpeg','-n','-v','error']
start=monotonic()
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chromium',headless=True,args=['--enable-gpu'])
    tab=browser.new_page()
    tab.on('pageerror',lambda e:print(e))
    tab.set_content((base/'paperflight-25d.html').read_text(encoding='utf8'))
    print(tab.evaluate("""()=>{
       if(running)document.getElementById('play').click();
       const s=document.getElementById('seek');
       s.value=7.5;s.dispatchEvent(new Event('input'));
       let answer=[time,running];
       document.querySelectorAll('nav button').forEach(b=>{b.click();answer.push(time)});
       document.getElementById('again').click();answer.push(time,running);
       play(false);
       return answer
    }"""),flush=True)
    cmd=ff+['-f','image2pipe','-vcodec','mjpeg','-framerate',str(fps),'-i','pipe:0',
        '-an','-vf','scale=1920:1080:flags=lanczos:in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p',
        '-c:v','libx264','-preset','fast','-crf','15','-g',str(5*fps),'-sc_threshold','0','-bf','0',
        '-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-movflags','+faststart',str(video)]
    enc=sp.Popen(cmd,stdin=sp.PIPE)
    try:
        for i in range(fps*15):
            pixels=tab.evaluate("([t,w,h])=>drawFrame(t,w,h).toDataURL('image/jpeg',.995).split(',')[1]",[i/fps,width,height])
            enc.stdin.write(base64.b64decode(pixels))
            if i%fps==0: print(i,'frames,',round(monotonic()-start,2),'s',flush=True)
    finally:
        enc.stdin.close()
        if enc.wait():raise RuntimeError('encoding failed')
        browser.close()
for i,name in enumerate(['01-takeoff','02-valley','03-print']):
    sp.run(ff+['-ss',str(5*i),'-i',str(video),'-t','5','-map','0:v','-c:v','copy','-movflags','+faststart',str(a.out/('paperflight-'+name+'.mp4'))],check=True)
print('Finished',round(monotonic()-start,2))
