// 安装包落袋 ｜ 右下角下载反馈，0.87秒文件出现，1.24秒打勾。可换为实拍文件图。
import React from 'react'
import {useCurrentFrame,useVideoConfig,Img} from 'remotion'

const photos={
  "文件": ""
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

 const dl=e((t-.1)/.6),lift=e((t-.87)/.39),h=e((t-1.24)/.35)
 return <div style={stage}><div style={enter(1414,569,422,343,{...paper,transform:'rotate(2deg)'})}>
 <div style={ac(114,16,187,188,{borderRadius:44,background:B})}/>
 <div style={ac(0,6,420,196,{opacity:1-lift})}><svg width="420" height="205" viewBox="0 0 420 205" fill="none" stroke={O} strokeWidth="11" strokeLinecap="round" strokeLinejoin="round">
 <path d="M149 124v19q0 18 19 18h83q19 0 19-18v-19" />
 <path transform={'translate(0 '+(28*dl-24)+')'} d="M210 33v84m-37-37 37 37 37-37"/></svg></div>
 <div style={ac(66,12-(1-lift)*44,286,209,{opacity:lift,transform:'scale('+(.6+lift*.4)+')'})}>{img('文件',0,0,286,209)}</div>
 {label('下载安装包',90,245,43,T)}
 <div style={ac(24,249,50,50,{opacity:h})}>{tick(h,48)}</div></div></div>
}
