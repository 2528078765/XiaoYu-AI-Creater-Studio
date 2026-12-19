// 方案与现场双卡辨析 ｜ 对比两个易混的状态，1.8秒连线，2.45秒出结论。改label、标题和图。
import React from 'react'
import {useCurrentFrame,useVideoConfig,Img} from 'remotion'

const photos={
  "验证": ""
}
const O='#F26017',T='#2F2822',S='#756252',P='#FFE8D7',B='#FFF9F1',W='#FFFFFF'
const ac=(left,top,width,height,more={})=>({position:'absolute',left,top,width,height,...more})
const font='Noto Sans SC'
const c=x=>Math.max(0,Math.min(x,1)),e=x=>1-(1-c(x))**3,m=x=>c(x)**2*(3-2*c(x))
const shade='0 18px 46px rgba(149,79,23,.13),0 3px 5px rgba(171,93,43,.08)'
const paper={boxSizing:'border-box',border:'2px solid #F6DEC7',background:W,borderRadius:32,boxShadow:shade}
const stage=ac(0,0,1920,1080,{fontFamily:font,color:T,overflow:'hidden',fontWeight:700,whiteSpace:'nowrap'})
const ground={...stage,background:'radial-gradient(ellipse at 50% 32%,#FFFFFF 28%,#FFF8EF 82%,#FFEBD9 120%)'}
// 媒体可选。填入本次工程导入后的图片 ID，留空显示自绘示意。
const captions={下载页:'下载',文件:'安装包',注册:'验证',已登录:'完成',首页:'首页',博客:'文章',安装:'安装',查收:'查收',验证:'等待'}
const img=(key,x,y,w,h,other={})=>photos[key]?<Img src={photos[key]} style={ac(x,y,w,h,{objectFit:'contain',borderRadius:13,...other})}/>:
 <div style={ac(x,y,w,h,{background:'#fff4e6',overflow:'hidden',borderRadius:15})}>
 <svg viewBox="0 0 320 150" width={w} height={h}>
 <rect x="84" y="6" width="152" height="98" rx="14" fill="white" stroke="#F3CBAB" strokeWidth="3"/>
 <path d="M85 26H235" stroke="#F3CBAB" strokeWidth="3"/>
 {[0,1,2].map(i=><circle key={i} cx={97+i*11} cy="16" r="3" fill={O}/>)}
 <path d={({下载页:"M160 39v38m-16-16 16 16 16-16M130 73v14h60V73",文件:"M137 43h17l8 8h22v34h-47Z",注册:"M135 63l18 16 32-34",已登录:"M135 63l18 16 32-34",安装:"M126 55h68v20h-68ZM128 65h43",查收:"M130 43h60v42h-60ZM130 43l30 23 30-23",验证:"M160 44v22l14 9M160 40a25 25 0 1 1-.1 0",首页:"M133 63l27-22 27 22M140 59v27h40V59",博客:"M133 47h54M133 64h54M133 81h32"})[key]} stroke={O} strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
 <text x="160" y="137" fontFamily={font} fontSize="23" fill={T} textAnchor="middle">{captions[key]} · 示意</text>
 </svg></div>

const tick=(p,r=60)=> <svg width={r} height={r} viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill={O}/><path d="M16 32L27 43L48 20" fill="none" stroke="white" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1-c(p)}/></svg>

export default function Scene(){
 const f=useCurrentFrame(),{fps,durationInFrames}=useVideoConfig(),t=f/fps,L=durationInFrames/fps,p=e(t/.36),z=m((L-t)/.22)
 const label=(str,x,y,s=40,col=T,w=620)=> <div style={ac(x,y,w,'auto',{fontSize:s,color:col,lineHeight:1.36})}>{str}</div>
 const enter=(x,y,w,h,o={})=>ac(x,y+35*(1-p),w,h,{opacity:p*z,...o})

 const b=e((t-.21)/.52),d=e((t-1.18)/.52),join=e((t-1.8)/.73),tail=e((t-2.45)/.43)
 return <div style={{...ground,opacity:p*z}}>
 <div style={ac(0,91,1920,160,{fontSize:94,textAlign:'center'})}>操作<span style={{color:O}}>和结果</span> 要分清</div>
 <svg width="1920" height="1080" style={{position:'absolute'}}>
 <path d="M710 512H1209" stroke="#F7DDC3" strokeWidth="6" strokeDasharray="10 20" strokeLinecap="round"/>
 <path d="M710 512H1209" stroke={O} strokeWidth="7" pathLength="1" strokeDasharray="1" strokeDashoffset={1-join}/>
 <circle cx={710+499*join} cy={512} r={13} fill={O}/></svg>
 <div style={ac(161,297+(1-b)*55,630,408,{...paper,opacity:b,transform:'rotate(-2deg)'})}>
 {label('点击按钮',46,38,39,O)}
 {label('开始',42,88,115,T)}
 {label('提交任务只是第一步',46,271,38,S)}
 <div style={ac(471,131,86,86,{opacity:b})}>{tick(b,95)}</div></div>
 <div style={ac(1126+(1-d)*270,297,630,408,{...paper,opacity:d,transform:'rotate(2deg)'})}>
 {label('查看反馈',48,38,39,O)}
 {img('验证',44,99,536,163)}
 {label('等待处理结束',48,271,38,S)}
 </div>
 <div style={ac(866,417,190,190,{...paper,borderRadius:'50%',lineHeight:'177px',textAlign:'center',fontSize:112,color:O,transform:'scale('+join+')'})}>≠</div>
 <div style={ac(0,767,1920,88,{opacity:tail,textAlign:'center',fontSize:53})}>开始处理，<span style={{color:O}}>不等于已经完成</span></div>
 </div>
}
