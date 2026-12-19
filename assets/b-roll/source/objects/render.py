from studio import *
import argparse
parser=argparse.ArgumentParser()
parser.add_argument('out',type=Path)
parser.add_argument('ids',nargs='+',type=int)
parser.add_argument('--test',action='store_true')
args=parser.parse_args()
dest=args.out;dest.mkdir(exist_ok=True,parents=True)
w=768 if args.test else 1920
setup(w,2)
for i in args.ids:
    start=time.time()
    target=dest/f'B{i:02d}.mp4'
    if not args.test:
        proc=sp.Popen(['ffmpeg','-v','error','-n','-f','rawvideo','-pixel_format','rgb24','-video_size','1920x1080','-framerate','30','-i','-','-vf','vflip,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-an','-c:v','libx264','-preset','fast','-crf','15','-threads','6','-movflags','+faststart',str(target)],stdin=sp.PIPE)
    ims=[]
    for frame in ([0,35,74,111] if args.test else range(120)):
        nodes.clear();floor0();globals()[f'B{i:02d}'](frame/30)
        data=render()
        if i==5 and frame>=9 and not args.test:
            acc=np.frombuffer(data,dtype=np.uint8).astype('uint16')
            for dt in (-.21,.21):
                nodes.clear();floor0();B05((frame+dt)/30)
                acc+=np.frombuffer(render(),dtype=np.uint8)
            data=((acc+1)//3).astype('uint8').tobytes()
        if args.test:
            im=Image.frombytes('RGB',(w,w*9//16),data).transpose(Image.Transpose.FLIP_TOP_BOTTOM)
            ims.append(np.asarray(im.resize((496,279))))
        else:proc.stdin.write(data)
    if args.test:Image.fromarray(np.vstack([np.hstack(ims[:2]),np.hstack(ims[2:])])).save(dest/f's{i}.jpg',quality=96)
    else:
        proc.stdin.close()
        if proc.wait():raise RuntimeError('FFmpeg failed')
    print(i,round(time.time()-start,2),flush=True)
