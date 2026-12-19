import React from 'react';
import {useCurrentFrame,useVideoConfig} from 'remotion';
export default function Main({item}){
 const frame=useCurrentFrame(),{fps}=useVideoConfig(),t=frame/fps;
 const p=item.props,A=p.accent,D=p.ink,W='#ffffff',L='#e3dbd0',P='#ffe6d0',M='#746c64';
 const B=[p.beat1,p.beat2,p.beat3,p.beat4,p.beat5],T=[p.text1,p.text2,p.text3];
 const clamp=x=>Math.min(1,Math.max(0,x)),e=(a,d=.52)=>1-(1-clamp((t-a)/d))**3,u=(a,d=.7)=>{let n=clamp((t-a)/d);return n*n*(3-2*n)},mix=(a,b,s)=>a+(b-a)*s;
 const g=(x,y,s,c,o=1,r=0)=><g transform={'translate('+x+' '+y+') rotate('+r+') scale('+s+')'} opacity={clamp(o)}>{c}</g>;
 const rect=(x,y,w,h,r,f,b='none',z=2)=><rect x={x-w/2} y={y-h/2} width={w} height={h} rx={r} fill={f} stroke={b} strokeWidth={z}/>;
 const dot=(x,y,r,c=A)=><circle cx={x} cy={y} r={r} fill={c}/>;
 const line=(d,c=A,z=7,dash='none')=><path d={d} fill="none" stroke={c} strokeWidth={z} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash}/>;
 const txt=(x,y,v,size=48,w=460,c=D)=><text x={x} y={y+size*.34} textAnchor="middle" fill={c} fontFamily={p.font} style={{fontFamily:p.font}} fontWeight="700" fontSize={Math.min(size,w/Math.max(1,String(v).length))}>{v}</text>;
 const panel=(x,y,w,h,r=32,f='url(#ivory)',b=L)=><g>{[5,12,20,29].map(n=><rect x={x-w/2-n/3} y={y-h/2+n} width={w+n*2/3} height={h} rx={r+n/3} fill="#6b4825" opacity={.034}/>)}{rect(x,y+7,w,h,r,'#d8cfc2')}{rect(x,y,w,h,r,f,b,3)}</g>;
 const tag=(x,y,v,w=280,h=84,hot=false)=><g>{rect(x,y,w,h,h/2,hot?A:W,hot?A:L,3)}{txt(x,y,v,h*.55,w-32,hot?W:D)}</g>;
 const tick=(x,y,s=1)=>g(x,y,s,<g>{dot(0,0,37)}{line('M-16 0 L-4 13 18 -13',W,9)}</g>);
 const pen=<g><path d="M-84 82 L-55 -39 39 -78 79 -38 42 56Z" fill={A}/>{line('M-77 75 L-4 1',W,11)}{dot(0,0,22,W)}{line('M42 -93 L96 -39',D,16)}</g>;
 const role=(i,x,y,s=1,o=1,r=0)=>g(x,y,s,<g>{panel(0,0,268,268,74)}{i===0?pen:<g>{i===1?<g>{rect(0,0,173,143,19,A)}{dot(42,-30,17,W)}<path d="M-70 50L-23 -21 12 19 32 -2 70 50Z" fill={W}/></g>:line("M-35 -46L-80 0 -35 46 M35 -46L80 0 35 46 M17 -61L-17 61",A,15)}</g>}</g>,o,r);
 const folder=(x,y,s)=>g(x,y,s,<g><path fill="#cd521b" d="M-126 70V-79Q-126 -99 -105 -99H-35L-6 -70H105Q126 -70 126 -50V70Z"/>{rect(0,0,220,110,10,W)}<path fill={A} d="M-123 75L-142 -27Q-145 -45 -125 -45H125Q145 -45 142 -27L123 75Q120 92 100 92H-100Q-120 92 -123 75Z"/>{rect(0,12,64,10,5,W)}</g>);
 const cursor=(x,y,s=1)=>g(x,y,s,<path d="M0 0L8 95 31 71 56 113 76 100 51 59 86 53Z" fill={D} stroke={W} strokeWidth="6"/>);
 const windowBox=(x,y,w,h)=><g>{panel(x,y,w,h,36,W)}{[0,1,2].map(i=>dot(x-w/2+45+i*31,y-h/2+36,10,i?L:A))}{rect(x,y-h/2+71,w,3,0,L)}</g>;

 function scene(){
 const k=u(B[3]-.35,.76),q=u(B[4]-.5,.9);
 return <g>
 {g(772-470*k,532,1-.36*k,<g>
 {dot(0,0,364,P)}<path d="M-292 226 Q-244 86 0 86T292 226Q0 517 -292 226" fill={A}/>
 {rect(0,75,140,190,66,'#f5ac73')}{rect(0,-64,314,374,146,'#ffc08c')}
 <path d="M-146 -40Q-236 -240 -68 -251Q82 -337 169 -208L151 -35Q104 -85 77 -157Q-37 -92 -105 -118Z" fill={D}/>
 {[-63,63].map(x=><g>{dot(x,-38,51,D)}{dot(x,-38,41,'#fff6eb')}{dot(x+9,-38,12,D)}</g>)}{line('M-12 -39H12',D,9)}{line('M-29 40Q3 70 39 32',D,9)}
 {line('M-118 144 L-68 255 M118 144 L68 255',W,12)}</g>,1-k)}
 {g(0,0,1,<g>{line("M422 486H1498",L,9)}{line('M422 486H'+(422+q*1076),A,10)}{dot(422+1076*q,486,22)}</g>,e(B[3]+.61,.3))}
 {[0,1,2].map(i=>{const a=e(B[i]-.17,.48),s=u(B[3]-.38+i*.14,.94),x=mix(1400,422+i*538,s),y=mix(294+i*237,486,s)-110*Math.sin(Math.PI*s);
 return <g>{role(i,x,y,(.7+s*.73)*(.6+.4*a),a,(1-s)*(i===1?7:-7))}{g(x,y+275,1,txt(0,0,T[i],65,400),e(B[3]+.64+i*.06,.28))}</g>})}
 </g>
 }
 return <svg width="1920" height="1080" viewBox="0 0 1920 1080">
 <defs><linearGradient id="ivory" x1="0%" y1="0%" x2="70%" y2="100%"><stop offset="0%" stopColor="#fff"/><stop offset="100%" stopColor="#f6f2eb"/></linearGradient>
 <radialGradient id="base"><stop offset="0%" stopColor={W}/><stop offset="100%" stopColor={p.paper}/></radialGradient>
 <linearGradient id="metal"><stop offset="0%" stopColor="#64625e"/><stop offset="48%" stopColor="#dfddd5"/><stop offset="100%" stopColor="#88857e"/></linearGradient></defs>
 {!p.transparentBackground&&rect(960,540,1920,1080,0,'url(#base)')}
 {g(960,540,p.zoom,g(-960,-540,1,scene()))}
 {dot(97,87,12)}{txt(300,86,p.product,35,350)}{txt(1685,86,p.note,32,330,M)}
 </svg>
}
