// 等待时五步轮播 ｜ 等待期间左侧逐卡回顾。改steps、visual和结尾提示，每3.19秒换一步。
import React from 'react'
import {useCurrentFrame,useVideoConfig,Img} from 'remotion'

const photos={
  "下载页": "",
  "文件": "",
  "注册": "",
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

const steps=[['下载页','官网下载','选择桌面版'],['文件','安装应用','双击安装包'],['注册','注册','验证邮箱'],['extra','配置选项','按需开启'],['已登录','返回桌面端','确认登录状态']]
const visual=(i,x,y,w,h)=>i===3?<div style={ac(x,y,w,h,{display:'flex',justifyContent:'center',alignItems:'center'})}><svg width={w} height={h} viewBox="0 0 300 180">
 <rect x="49" y="30" width="200" height="123" rx="17" fill="#FFDFBD" transform="rotate(-11 149 91)"/>
 <rect x="50" y="33" width="215" height="124" rx="20" fill={O}/>
 <rect x="50" y="58" width="215" height="20" fill="white"/>
 <rect x="75" y="112" width="61" height="12" rx="6" fill="#FFE2BD"/>
 <circle cx="229" cy="126" r="43" fill="white" stroke={O} strokeWidth="6"/><path d="M209 126H249M229 106V146" stroke={O} strokeWidth="7" strokeLinecap="round"/></svg></div>:i===2?<div style={ac(x,y,w,h,{borderRadius:14,overflow:'hidden',background:'#FBFCFA'})}>{img('注册',0,0,w,photos.注册?h*1.83:h,{objectFit:'cover',objectPosition:'center top'})}</div>:img(steps[i][0],x,y,w,h)

export default function Review(){
 const f=useCurrentFrame(),{fps,durationInFrames}=useVideoConfig(),t=f/fps,L=durationInFrames/fps
 return <div style={{...stage,opacity:e(t/.3)*m((L-t)/.28)}}>
 <div style={ac(82,164,524,108,{...paper,display:'flex',alignItems:'center',justifyContent:'center',gap:22,fontSize:40})}>
 <svg width="71" height="71"><circle cx="35" cy="35" r="29" fill={P}/><circle cx="35" cy="35" r="29" fill="none" stroke={O} strokeWidth="6" pathLength="1" strokeDasharray=".32 .68" strokeDashoffset={-t/2.4} strokeLinecap="round"/><path d="M35 17V36L48 44" stroke={O} strokeWidth="5" fill="none" strokeLinecap="round"/></svg>
 五步回顾 · 示意</div>
 {steps.map(([id,title,detail],i)=>{
 const s=i*3.19,k=e((t-s)/.32),q=i===4?0:m((t-s-3.19)/.35)
 if(!k||q===1)return null
 return <div key={title} style={ac(98+(1-k)*60-q*75,334+(1-k)*27,482,416,{...paper,opacity:k*(1-q),transform:'rotate('+(-2+9*(1-k)-6*q)+'deg)'})}>
 {visual(i,36,24,408,204)}
 <div style={ac(34,248,67,64,{fontSize:34,color:W,lineHeight:'62px',textAlign:'center',background:O,borderRadius:17})}>0{i+1}</div>
 <div style={ac(124,245,320,65,{fontSize:46})}>{title}</div>
 <div style={ac(38,331,405,66,{fontSize:35,color:i===3?'#BB4106':S})}>{i===4?'等网页确认后再返回':detail}</div>
 </div>})}</div>
}
