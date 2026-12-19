// 两拍三卡亮相 ｜ 快速亮三个步骤，0.77秒移位，约1.3秒打勾。改stages与标题。
import React from 'react'
import {useCurrentFrame,useVideoConfig,Img} from 'remotion'

const photos={
  "下载页": "",
  "安装": "",
  "已登录": ""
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

export default function Intro(){
 const f=useCurrentFrame(),{fps}=useVideoConfig(),t=f/fps
 const land=e(t/.15),q=m((t-.774)/.23),complete=e((t-1.31)/.32)
 const stages=['下载','安装','登录']
 return <div style={{...ground,opacity:land*(1-m((t-1.75)/.15))}}>
 <div style={ac(0,56,'100%',250,{fontSize:174,textAlign:'center',overflow:'hidden',letterSpacing:6,color:O,transform:'scale('+(.87+.13*land)+')'})}>
 <span style={{...ac(0,-q*261,'100%',230),opacity:1}}>先预览</span>
 <span style={{...ac(0,261*(1-q),'100%',230),opacity:1}}>看步骤</span></div>
 <svg width={1920} height={1080} style={{position:'absolute'}}><path d="M400 765 H1520" stroke="#F9C9A8" opacity={q} strokeWidth="5"/><path d="M400 765 H1520" stroke={O} strokeWidth="7" pathLength="1" strokeDasharray="1" strokeDashoffset={1-e((t-.91)/.57)}/></svg>
 {stages.map((label,i)=>{
 const p=e((t-.065-i*.107)/.37),s=i-1,k=e((t-.88-i*.17)/.2)
 const x=960+s*(500+60*q)*p,y=487+(1-p)*104+Math.abs(s)*34*(1-q)+q*2
 return <div key={label} style={{...ac(x-266,y-148,532,296),...paper,zIndex:i===1?3:2,transform:'rotate('+(s*(1-q)*7)+'deg) scale('+((.74+.26*p)*(1-.14*q))+')',opacity:p}}>
 {img(['下载页','安装','已登录'][i],21,19,486,254)}
 <div style={ac(0,312,'100%',76,{fontSize:51,textAlign:'center',color:T,opacity:c(1-2.2*q)})}>{label}</div>
 </div>})}
 {stages.map((label,i)=>{const k=e((t-.88-i*.17)/.2)
 return <div key={i} style={ac(960+(i-1)*560-154,708,308,114,{...paper,borderRadius:64,opacity:c(2.2*q-1.2),display:'flex',alignItems:'center',justifyContent:'center',gap:18,fontSize:48,transform:'scale('+(1+.055*Math.sin(k*Math.PI))+')'})}><div style={{display:'flex',transform:'scale('+(.74+k*.26)+')'}}>{tick(k,58)}</div>{label}</div>})}
 </div>
}
