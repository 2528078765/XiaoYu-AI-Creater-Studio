// 五步收拢总表 ｜ 五张等宽卡逐一落位，1.27秒出勾。改steps、visual及首尾两句。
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

export default function List(){
 const f=useCurrentFrame(),{fps,durationInFrames}=useVideoConfig(),t=f/fps,L=durationInFrames/fps
 return <div style={{...ground,opacity:e(t/.23)*m((L-t)/.24)}}>
 <div style={ac(0,100,1920,153,{fontSize:92,textAlign:'center'})}>安装流程示意，<span style={{color:O}}>记住这五步</span></div>
 <div style={ac(232,511,1460*e((t-.26)/1.12),7,{background:O})}/>
 {steps.map(([id,title,detail],i)=>{
 let p=e((t-.11-.136*i)/.41)
 return <div key={title} style={ac(72+360*i,317+116*(1-p),336,408,{...paper,textAlign:'center',transform:'rotate('+((1-p)*(i-2)*9)+'deg)',opacity:p})}>
 <div style={ac(119,-37,94,74,{background:O,borderRadius:24,lineHeight:'71px',fontSize:43,color:W,zIndex:3})}>0{i+1}</div>
 {visual(i,17,52,296,155)}
 <div style={ac(0,225,332,84,{fontSize:51})}>{title}</div>
 <div style={ac(0,314,332,68,{fontSize:37,fontWeight:i===3?700:500,color:i===3?'#BD4B0B':S})}>{detail}</div></div>})}
 <div style={ac(0,778,1920,86,{display:'flex',gap:20,alignItems:'center',justifyContent:'center',fontSize:41,opacity:e((t-1.1)/.44)})}>{tick(e((t-1.27)/.41),57)}登录信息只留给自己</div>
 </div>}
