// 四步横排收束 ｜ 四格回顾，每0.24秒进一格，1.6秒打勾。改steps与结论。
import React from 'react'
import {useCurrentFrame,useVideoConfig,Img} from 'remotion'

const photos={
  "下载页": "",
  "文件": "",
  "查收": "",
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

export default function Scene(){
 const f=useCurrentFrame(),{fps,durationInFrames}=useVideoConfig(),t=f/fps,L=durationInFrames/fps,p=e(t/.36),z=m((L-t)/.22)
 const label=(str,x,y,s=40,col=T,w=620)=> <div style={ac(x,y,w,'auto',{fontSize:s,color:col,lineHeight:1.36})}>{str}</div>
 const enter=(x,y,w,h,o={})=>ac(x,y+35*(1-p),w,h,{opacity:p*z,...o})

 const steps=[['下载页','官网下载','选择桌面版'],['文件','安装应用','双击安装包'],['查收','验证邮箱','按页面提示完成'],['已登录','返回桌面端','确认登录状态']]
 return <div style={{...ground,opacity:p*z}}>
 <div style={ac(0,102,1920,127,{textAlign:'center',fontSize:93})}>从下载到登录，<span style={{color:O}}>记住这四步</span></div>
 <div style={ac(289,505,1342*e((t-.45)/1.25),6,{background:O})}/>
 {steps.map(([asset,name,note],i)=>{
 const u=e((t-.16-i*.24)/.51)
 return <div key={asset} style={ac(101+i*444,305+(1-u)*142,388,420,{...paper,opacity:u,transform:'rotate('+((1-u)*(i-1.5)*11)+'deg)'})}>
 {img(asset,24,37,336,157)}
 <div style={ac(149,-34,86,72,{background:O,color:W,textAlign:'center',fontSize:38,borderRadius:27,lineHeight:'72px'})}>0{i+1}</div>
 <div style={ac(0,229,'100%',72,{textAlign:'center',fontSize:49})}>{name}</div>
 <div style={ac(0,316,'100%',61,{textAlign:'center',fontWeight:500,fontSize:34,color:S})}>{note}</div>
 </div>})}
 <div style={ac(0,785,1920,82,{display:'flex',gap:21,alignItems:'center',justifyContent:'center',fontSize:40,opacity:e((t-1.38)/.47)})}>{tick(e((t-1.6)/.45),57)}登录信息只留给自己</div>
 </div>
}
