"""Night Tide. Requires Python 3, playwright, Chromium and ffmpeg on PATH.
python nighttide-render.py take01
"""
from pathlib import Path
from playwright.sync_api import sync_playwright
import subprocess as sp, sys, base64, time
base=Path(__file__).resolve().parent
out=Path(sys.argv[1]) if len(sys.argv)>1 else base
out.mkdir(parents=True,exist_ok=True)
video=out/'nighttide-clean.mp4'
if video.exists():raise FileExistsError(video)
fps=30
render_size=[2304,1296]
t=time.monotonic()
with sync_playwright() as pw:
    b=pw.chromium.launch(channel='chromium',headless=True,args=['--enable-gpu'])
    page=b.new_page()
    page.on('pageerror',lambda e:print(e))
    page.set_content((base/'nighttide-studio.html').read_text(encoding='utf-8'))
    print(page.evaluate("""()=>{
    play(false);let el=by('bar');el.value=6.8;el.dispatchEvent(new Event('input'));let ok=[f,run];
    by('home').click();ok.push(f,run);by('pause').click();ok.push(run);
    return ok}"""),flush=True)
    f=sp.Popen(['ffmpeg','-n','-loglevel','error','-f','image2pipe','-framerate',str(fps),'-vcodec','mjpeg','-i','pipe:0',
        '-an','-vf','scale=1920:1080:flags=lanczos:in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p',
        '-c:v','libx264','-preset','fast','-crf','15','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-movflags','+faststart',str(video)],stdin=sp.PIPE)
    try:
        for i in range(12*fps):
            d=page.evaluate("([t,w,h])=>drawFrame(t,w,h).toDataURL('image/jpeg',.99).split(',')[1]",[i/fps,*render_size])
            f.stdin.write(base64.b64decode(d))
            if i%fps==0:print(i,'frames',round(time.monotonic()-t,1),'seconds',flush=True)
    finally:
        f.stdin.close()
        if f.wait():raise RuntimeError('FFmpeg error')
        b.close()
print(video,round(time.monotonic()-t,1))
