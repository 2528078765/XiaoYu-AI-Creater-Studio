// 等待时三卡翻叠 ｜ 左肩每3.55秒翻叠，11.36秒收成电脑提示。改rows及末句。
import React from 'react'
import {useCurrentFrame,useVideoConfig,Img} from 'remotion'

const photos={
  "下载页": "",
  "文件": "",
  "查收": ""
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

 const pack=m((t-11.36)/.85)
 const rows=[['下载页','官网下载','选择对应系统'],['文件','双击安装包','等待安装完成'],['查收','邮箱验证','只在官方页面输入']]
 return <div style={stage}><div style={enter(86,162,520,650)}>
 <div style={ac(0,0,513,115,{...paper})}>
 <svg width="120" height="109"><circle cx="60" cy="55" r="34" stroke="#FFE8CF" fill="none" strokeWidth="8"/>
 <circle cx="60" cy="55" r="34" stroke={O} fill="none" strokeWidth="8" pathLength="1" strokeDasharray=".26 .74" strokeDashoffset={-t/2.7} strokeLinecap="round"/>
 <path d="M60 35v21l13 9" stroke={O} strokeWidth="5" fill="none" strokeLinecap="round" /></svg>
 {label('等待登录',121,13,40)}
 {label(pack>.5?'接下来':'回顾一下刚才的步骤',122,67,27,S)}</div>
 <div style={ac(0,175,510,433,{opacity:1-pack})}>
 {[2,1,0].map(i=>{
 const raise=e((t-.25-i*.12)/.55),pre=m((t-3.55*i)/.58),after=m((t-3.55*i-3.55)/.58),active=i===2?pre:(i===0?1:pre)-after
 const pos=i===0?2*after:i===1?1-pre+2*after:2-pre-m((t-3.55)/.58)
 return <div key={i} style={ac(11+pos*16,27-pos*25+63*(1-raise),462,406,{...paper,zIndex:5-Math.round(pos),opacity:raise,transform:'rotate('+(-2+pos*4)+'deg) scale('+(1-pos*.056)+')'})}>
 {img(rows[i][0],25,29,410,190)}
 <div style={ac(31,248,62,63,{background:O,borderRadius:21,color:W,textAlign:'center',fontSize:32,lineHeight:'61px'})}>0{i+1}</div>
 {label(rows[i][1],111,249,41)}{label(rows[i][2],38,334,33,S)}
 </div>})}</div>
 <div style={ac(0,167+(1-pack)*64,514,430,{...paper,opacity:pack,transform:'scale('+(.89+.11*pack)+')'})}>
 <svg width="508" height="260" style={{position:'absolute'}}>
 <rect x="111" y="36" width="286" height="166" rx="17" fill="#FFF4E5" stroke={O} strokeWidth="8"/>
 <path d="M225 202V229H284V202M185 230H324" stroke={O} strokeWidth="8" strokeLinecap="round" fill="none"/>
 <path d="M315 159H222Q192 159 192 129V81M163 110L192 80L221 110" stroke={O} strokeWidth="13" fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1-e((t-12.38)/.73)}/></svg>
 {label('等网页确认登录',92,273,44)}
 {label('再回桌面端查看',130,350,33,S)}</div>
 </div></div>
}
