// 步骤卡与文章划线 ｜ 无地址版，1.35秒亮首页，2.89秒滑入文章，4.47秒划线。换图和文章名。
import React from 'react'
import {useCurrentFrame,useVideoConfig,Img} from 'remotion'

const photos={
  "首页": "",
  "博客": ""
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

 const home=e((t-1.35)/.51),page=e((t-2.89)/.54),turn=m((t-3.34)/.7),line=e((t-4.47)/.68)
 return <div style={stage}>
 <div style={enter(90,184,538,152,{...paper,transform:'rotate(-2deg)'})}>
 <div style={ac(28,26,100,100,{background:P,borderRadius:26})}><svg width="100" height="100" stroke={O} strokeWidth={5} fill="none" strokeLinecap="round"><circle cx={50} cy={50} r={31}/><ellipse cx={50} cy={50} rx={14} ry={31}/><path d="M21 41h58M21 59h58" /></svg></div>
 {label('第一步',158,20,31,O)}{label('网络准备',156,59,50)}
 </div>
 <div style={ac(97,388+(1-home)*80,542,317,{...paper,opacity:home*z,transform:'rotate('+(-5-5*turn)+'deg) scale('+(1-turn*.12)+')',transformOrigin:'left top'})}>
 {img('首页',17,16,503,251)}{label('示例首页',31,265,28,S)}</div>
 <div style={ac(143+290*(1-page),418+40*(1-page),548,354,{...paper,opacity:page*z,transform:'rotate('+(12-10*turn)+'deg)'})}>
 {img('博客',15,13,514,249)}
 {label('文章',38,274,36,O)}{label('资源索引',188,274,36)}
 <div style={ac(136,299,31*line,4,{background:O})}/><div style={ac(170,321,222*line,6,{background:'#FFB682',borderRadius:8})}/></div>
 </div>
}
