"""Offline render. Requires Python 3, Playwright with Chromium, and ffmpeg in PATH.
python -m pip install playwright
python -m playwright install chromium
python render-pulse-b3d8.py my-take.mp4
"""
from pathlib import Path
import base64, sys, time, subprocess as sp, argparse
from playwright.sync_api import sync_playwright
source=Path(__file__).with_name('chip-pulse-b3d8.html')
arg=argparse.ArgumentParser(description='Render a clean, silent 6-second shot')
arg.add_argument('output',type=Path)
arg.add_argument('--fps',default=30,type=int)
arg.add_argument('--height',default=1440,type=int,help='internal render height, final file 1080p')
arg.add_argument('--frames',nargs='+',type=float,help='sample times in seconds')
a=arg.parse_args()
W,H=round(a.height*16/9),a.height
t0=time.monotonic()
with sync_playwright() as worker:
    b=worker.chromium.launch(channel='chromium',headless=True,args=['--enable-gpu'])
    tab=b.new_page()
    tab.on('pageerror',lambda e:print(e,flush=True))
    tab.on('console',lambda m:print(m.text[:700],flush=True) if m.type=='error' else None)
    tab.set_content(source.read_text(encoding='utf8'))
    if not tab.evaluate('Boolean(window.drawFrame)'):
        raise RuntimeError(tab.locator('#msg').inner_text())
    def frame(t,png=False):
        src=tab.evaluate("""([t,w,h,png])=>drawFrame(t,w,h).toDataURL(png?'image/png':'image/jpeg',.99).split(',')[1]""",[t,W,H,png])
        return base64.b64decode(src)
    if a.frames:
        for i,t in enumerate(a.frames):
            out=a.output.with_name(a.output.stem+'-%02d.png'%i)
            with out.open('xb') as target: target.write(frame(t,True))
            print(out,round(time.monotonic()-t0,2),flush=True)
    else:
        if a.output.exists():raise FileExistsError(a.output)
        enc=sp.Popen(['ffmpeg','-loglevel','error','-n','-f','image2pipe','-framerate',str(a.fps),'-vcodec','mjpeg','-i','pipe:0','-an','-vf','scale=1920:1080:flags=lanczos:in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-crf','15','-preset','fast','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-movflags','+faststart',str(a.output)],stdin=sp.PIPE)
        try:
            for i in range(6*a.fps):
                enc.stdin.write(frame(i/a.fps))
                if i%a.fps==0:print(i,round(time.monotonic()-t0,2),flush=True)
        finally:
            enc.stdin.close()
            if enc.wait():raise RuntimeError('ffmpeg failed')
    b.close()
print('OK',round(time.monotonic()-t0,2),flush=True)
