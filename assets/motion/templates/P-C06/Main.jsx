// 三主两辅五项概览 ｜ 两拍换标题，1.8秒出片名，3.46与5.12秒依次强调下方两项。改items、标题及底栏。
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
 const f=useCurrentFrame(),{fps,durationInFrames}=useVideoConfig(),t=f/fps
 const land=e(t/.15),q=m((t-.81)/.26),title=m((t-1.8)/.36),on=m((t-3.46)/.35),tail=1-m((t-5.82)/.27)
 const items=['下载','安装','登录']
 return <div style={{...ground,opacity:land*tail}}>
 <div style={ac(0,30,1920,212,{overflow:'hidden',textAlign:'center',fontSize:146,color:O,letterSpacing:4,transform:'scale('+(.86+.14*land)+')'})}>
 <div style={{...ac(0,-242*q,1920,208),opacity:1-title}}>先预览</div>
 <div style={{...ac(0,242*(1-q)-128*title,1920,208),opacity:1-title}}>看步骤</div>
 <div style={ac(0,24+(1-title)*95,1920,176,{opacity:title,color:T,fontSize:98,letterSpacing:1})}><span style={{color:O}}>桌面应用</span> 安装示意</div>
 </div>
 <svg width="1920" height="1080" style={{position:'absolute'}}><path d="M390 591H1530" stroke="#F1894B" strokeWidth="6" pathLength="1" strokeDasharray="1" strokeDashoffset={1-e((t-.94)/.68)}/></svg>
 {items.map((label,i)=>{
 let s=i-1,b=e((t-.026-i*.067)/.34),v=e((t-1-.2*i)/.27)
 return <div key={i} style={ac(960+s*(523+47*q)*b-255,239+75*(1-b)+19*Math.abs(s)*(1-q),510,276,{...paper,transform:'rotate('+(s*6*(1-q))+'deg) scale('+(.84+.16*b)+')',opacity:b})}>
 {img(['下载页','安装','已登录'][i],18,13,471,246)}
 <div style={ac(88,300,334,102,{...paper,background:W,borderRadius:55,fontSize:56,display:'flex',alignItems:'center',justifyContent:'center',gap:14})}>
 <div style={{display:'flex',width:62*q,opacity:q}}>{tick(v,62)}</div>{label}</div>
 </div>})}
 {[0,1].map(i=>{
 const b=e((t-.07-i*.075)/.29),strong=i?m((t-5.12)/.31):on*(1-m((t-5)/.29))
 return <div key={i} style={ac(317+i*670,706+(1-b)*55,614,142,{...paper,display:'flex',gap:19,alignItems:'center',justifyContent:'center',opacity:b,border:'4px solid '+(strong>.1?O:'#F9DABC'),transform:'scale('+(1+.052*strong)+')'})}>
 <div style={{height:82,width:82,background:P,borderRadius:23}}><svg width="82" height="82" viewBox="0 0 82 82" fill="none" stroke={O} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">{i?<><rect x="10" y="18" width="62" height="46" rx="9"/><path d="M11 32H71M22 50H34"/></>:<><circle cx="41" cy="41" r="30"/><ellipse cx="41" cy="41" rx="14" ry="30"/><path d="M13 32H69M13 50H69"/></>}</svg></div>
 <div style={{fontSize:61,color:T}}>{i?'扩展项':'网络准备'}</div>{i===1&&<div style={{color:'#B6480C',fontSize:38,borderRadius:16,background:P,padding:'8px 16px'}}>按需开启</div>}</div>})}
 </div>
}
