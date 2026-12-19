// 双账号分工移焦 ｜ 左肩比较两个角色，3.49秒切焦，7.64秒换注释。改两组用途和底部提示。
import React from 'react'
import {useCurrentFrame,useVideoConfig} from 'remotion'

const O='#F26017',T='#2F2822',S='#756252',P='#FFE8D7',B='#FFF9F1',W='#FFFFFF'
const ac=(left,top,width,height,more={})=>({position:'absolute',left,top,width,height,...more})
const font='Noto Sans SC'
const c=x=>Math.max(0,Math.min(x,1)),e=x=>1-(1-c(x))**3,m=x=>c(x)**2*(3-2*c(x))
const shade='0 18px 46px rgba(149,79,23,.13),0 3px 5px rgba(171,93,43,.08)'
const paper={boxSizing:'border-box',border:'2px solid #F6DEC7',background:W,borderRadius:32,boxShadow:shade}
const stage=ac(0,0,1920,1080,{fontFamily:font,color:T,overflow:'hidden',fontWeight:700,whiteSpace:'nowrap'})
const ground={...stage,background:'radial-gradient(ellipse at 50% 32%,#FFFFFF 28%,#FFF8EF 82%,#FFEBD9 120%)'}
const tick=(p,r=60)=> <svg width={r} height={r} viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill={O}/><path d="M16 32L27 43L48 20" fill="none" stroke="white" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1-c(p)}/></svg>

export default function Scene(){
 const f=useCurrentFrame(),{fps,durationInFrames}=useVideoConfig(),t=f/fps,L=durationInFrames/fps,p=e(t/.36),z=m((L-t)/.22)
 const label=(str,x,y,s=40,col=T,w=620)=> <div style={ac(x,y,w,'auto',{fontSize:s,color:col,lineHeight:1.36})}>{str}</div>
 const enter=(x,y,w,h,o={})=>ac(x,y+35*(1-p),w,h,{opacity:p*z,...o})

 const r=e((t-.65)/.8),switcher=m((t-3.49)/.9),move=e((t-5.51)/.63),rev=e((t-7.64)/.6)
 return <div style={stage}>
 <div style={enter(83,149,525,659)}>
 <div style={ac(0,0,508,99,{...paper})}>{label('分工示意',34,21,41)}{label('两个账号',240,18,46,O)}</div>
 {[0,1].map(i=>{
 const focus=i===1?switcher:1-switcher,begin=i===1?r:m((t-.15)/.46)
 const color=i===0?'#FFF6EA':'#FFE7D0'
 return <div key={i} style={ac((1-begin)*-250+15+focus*12,149+i*219,490,184,{...paper,transform:'rotate('+((i?3:-3)*(1-focus))+'deg) scale('+(.9+.1*focus)+')',opacity:begin,borderColor:focus>.51?'#EF7B30':'#F4DBC5',borderWidth:focus>.51?4:2})}>
 <svg width="130" height="152" style={{position:'absolute',top:12,left:16}}>
 <circle cx="65" cy="76" r="60" fill={color}/>
 <circle cx="65" cy="61" r="22" fill={i?O:'#ED9742'}/>
 <path d="M27 112Q29 88 65 88Q101 88 103 112Q65 141 27 112" fill={i?O:'#ED9742'}/></svg>
 {label(i?'工作账号':'测试账号',165,28,41)}
 {label(i?'用于日常工作':'用于功能测试',167,101,34,O)}
 </div>})}
 <div style={ac(35,573,458,70,{...paper,opacity:move,color:S,textAlign:'center',fontSize:30,lineHeight:'66px'})}>{rev>.2?'操作前先核对身份':'分开演示两种用途'}</div>
 </div></div>
}
