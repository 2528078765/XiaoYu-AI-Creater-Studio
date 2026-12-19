// 首页翻到资源页 ｜ 左肩两层纸，1.32秒亮入口，2.83秒翻页。换入口名和两图。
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

export default function Blog(){
 const f=useCurrentFrame(),{fps,durationInFrames}=useVideoConfig(),t=f/fps,L=durationInFrames/fps
 const a=e(t/.35),exit=m((L-t)/.26),show=e((t-1.32)/.32),turn=m((t-2.83)/.53)
 return <div style={{...stage,opacity:exit}}>
 <div style={ac(66,196+24*(1-a),526,123,{...paper,display:'flex',alignItems:'center',justifyContent:'center',gap:32,fontSize:48,opacity:a})}>
 <span style={{color:O,fontSize:38}}>第一步</span>网络准备</div>
 <div style={ac(79,364,536,328,{...paper,opacity:a,transform:'rotate('+(-4-3*turn)+'deg)'})}>
 {img('首页',14,16,505,258)}
 <div style={ac(32,267,450,52,{fontSize:30,color:T})}>示例首页</div></div>
 <div style={ac(116+(1-turn)*96,394+40*(1-turn),521,350,{...paper,opacity:turn,transform:'rotate('+(3+14*(1-turn))+'deg)'})}>
 {img('博客',14,18,490,235)}<div style={ac(24,267,468,61,{fontSize:38,textAlign:'center'})}>文章 <span style={{color:O}}> / </span> 资源索引</div></div>
 <div style={ac(56,43+(1-show)*25,758,123,{...paper,boxShadow:'0 7px 0 #FF863B,0 11px 27px #AC511A30',opacity:show,border:'3px solid #F67928',fontWeight:700,fontFamily:'Noto Sans SC',fontSize:61,textAlign:'center',lineHeight:'118px',color:'#B83F08'})}>资源入口 · 示例</div>
 </div>}
