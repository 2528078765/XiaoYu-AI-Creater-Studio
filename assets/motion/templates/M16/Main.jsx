import React from 'react';
import {useCurrentFrame,useVideoConfig} from 'remotion';
export default function Main({item}){
 const frame=useCurrentFrame(),{fps}=useVideoConfig(),t=frame/fps;
 const p=item.props,A=p.accent,D=p.ink,W='#ffffff',L='#e3dbd0',P='#ffe6d0',M='#746c64';
 const B=[p.beat1,p.beat2,p.beat3,p.beat4,p.beat5],T=[p.text1,p.text2,p.text3,p.text4,p.text5,p.text6];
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

 // Original illustrations. Each file retains its identity as it travels.
 const speaker=(x,y,s=1,r=0)=>g(x,y,s,<g>
 <ellipse cx="0" cy="104" rx="151" ry="22" fill="#6a4926" opacity=".12"/>
 {line('M98 -46C226 -152 217 8 138 57',A,17)}
 {rect(0,0,306,200,64,'url(#metal)')}{rect(-7,-8,297,189,60,'url(#ivory)','#d6d1c7',4)}
 {rect(-37,-7,188,151,48,'url(#metal)','#b3ada3',3)}
 {Array.from({length:10},(_,i)=>Array.from({length:13},(_,j)=>Math.abs(i-4.5)+Math.abs(j-6)<9.8?dot(-115+j*13+(i%2)*4,-65+i*13,3.7,'#565450'):null))}
 {dot(96,-42,24,'#c85422')}{dot(95,-45,22)}{line('M95 -54v18 M86 -45h18',W,4)}
 {dot(95,14,6,D)}{dot(95,38,6,L)}
 </g>,1,r);
 const file=(i,x,y,s=1,o=1,r=0)=>g(x,y,s,<g>
 {panel(0,0,242,262,26,W)}
 {i===0?<g>{rect(-35,-87,118,16,6,A)}{[140,182,155,171,104].map((w,j)=>rect(-91+w/2,-34+j*29,w,10,5,j===0?D:L))}</g>:
 i===1?<g>{dot(0,0,100,P)}{speaker(-6,0,.58,-14)}</g>:
 i===2?<g>{rect(0,0,208,226,14,P)}{speaker(-4,-12,.56)}{dot(0,35,44)}<path d="M-12 12L24 35 -12 57Z" fill={W}/>{rect(0,96,178,6,3,W)}</g>:
 i===3?<g>{[0,1,2].map(j=>dot(-88+j*17,-99,5,j===0?A:L))}{rect(0,-71,210,3,0,L)}{speaker(-46,-7,.32)}{rect(57,-16,72,13,5,D)}{rect(53,8,64,8,4,L)}{rect(0,76,126,32,16,A)}</g>:
 <g>{rect(0,-50,206,127,12,P)}{speaker(0,-49,.43,5)}{[192,167,127].map((w,j)=>rect(-96+w/2,40+j*29,w,12,5,j?L:D))}</g>}
 </g>,o,r);
 function scene(){
const manual=Math.round(p.step),step=manual||B.filter(v=>t>=v).length;
 const i=Math.max(0,Math.min(3,step-1)),j=step===5?3:i;
 const phase=manual?.56:clamp((t-B[j])/Math.max(.1,B[j+1]-B[j])),finish=step===5;
 const X=n=>414+364*n;
 return <g>
 {!p.dock&&<g>
 {finish?<g>{speaker(666,371,1.47,-8)}{tick(1038,363,1.4)}{txt(1292,362,T[5],67,372)}</g>:
 <g>{file(i,674,379,1.41,.65+.35*clamp(phase*5),-6+6*clamp(phase*4))}
 {txt(1192,303,T[i],82,480)}{step>0&&tag(1192,432,T[4],330,88,true)}
 {rect(1192,538,475,15,8,L)}{rect(954+237.5*phase,538,475*phase,15,8,A)}</g>}</g>}
 {panel(960,802,1500,324,64,'#f0ebe3')}
 {[0,1,2,3].map(n=>{let done=step>n+1,hot=step===n+1,x=X(n),k=manual?1:e(B[n+1],.34);
 return <g>{rect(x,802,337,270,40,hot?W:done?'#fffaf5':'#e9e3da',hot?A:done?L:'#d7cfc2',hot?7:3)}
 {done?<g>{file(n,x,762,.61*(.76+.24*k),1)}{g(x+103,713,.85,tick(0,0),k)}</g>:
 hot?<g><circle cx={x} cy="761" r="57" fill="none" stroke={P} strokeWidth="14"/><circle cx={x} cy="761" r="57" stroke={A} strokeWidth="14" fill="none" strokeDasharray={358*phase+' 400'} transform={'rotate(-90 '+x+' 761)'}/>{txt(x,761,n+1,56)}</g>:
 <g>{rect(x,761,103,112,14,'none','#c4b8a9',5)}{line('M'+(x-20)+' 761h40 M'+x+' 741v40','#b5ac9f',6)}</g>}
 {txt(x,889,T[n],46,288,done||hot?D:M)}</g>})}
 </g>
 }
 return <svg width="1920" height="1080" viewBox="0 0 1920 1080">
 <defs><linearGradient id="ivory" x1="0%" y1="0%" x2="70%" y2="100%"><stop offset="0%" stopColor="#fff"/><stop offset="100%" stopColor="#f6f2eb"/></linearGradient>
 <radialGradient id="base"><stop offset="0%" stopColor={W}/><stop offset="100%" stopColor={p.paper}/></radialGradient>
 <linearGradient id="metal"><stop offset="0%" stopColor="#64625e"/><stop offset="48%" stopColor="#dfddd5"/><stop offset="100%" stopColor="#88857e"/></linearGradient></defs>
 {!p.transparentBackground&&rect(960,540,1920,1080,0,'url(#base)')}
 {g(960,540,p.zoom,g(-960,-540,1,scene()))}
 {!p.dock&&<g>{dot(97,87,12)}{txt(300,86,p.product,35,350)}{txt(1685,86,p.note,32,330,M)}</g>}
 </svg>
}
