// 刷新时三项核对 ｜ 左肩列检查清单，3.5和5.56秒切换焦点。换三条短句。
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

 const k=e((t-.2)/.5),fill=e((t-1.32)/.84),d=e((t-3.5)/.47),show=m((t-5.56)/.58)
 return <div style={stage}><div style={enter(78,163,526,454,{...paper})}>
 <svg width="524" height="450" style={{position:'absolute'}}>
 <g transform={'translate(74 71) rotate('+(t*123)+')'}>
 <circle r="39" fill="#FFF2E7"/><path d="M19 -12A23 23 0 1 0 19 12M19 -24L21 -9L6 -10" fill="none" stroke={O} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/></g>
 <path d="M44 135h438" stroke="#F3D9BD" strokeWidth="3"/>
 <path d="M74 198V371" stroke="#FFCF9F" strokeWidth="5" pathLength="1" strokeDasharray="1" strokeDashoffset={1-fill}/>
 </svg>
 {label('正在刷新页面',137,37,45)}
 {['确认当前账号','查看当前状态','再回到桌面端'].map((s,i)=>{
 let a=e((t-.87-i*1.86)/.53),on=i===2?show:i===1?d-show:1-d
 return <div key={s} style={ac(32,160+88*i,453,77,{background:on>.5?'#FFF1E2':'transparent',borderRadius:20,opacity:a})}>
 <div style={ac(15,11,54,54,{background:on>.5?O:W,color:on>.5?W:O,border:'2px solid #FFB26C',borderRadius:38,fontSize:29,lineHeight:'50px',textAlign:'center'})}>{i+1}</div>{label(s,103+(1-a)*42,9,41,T)}
 </div>})}
 </div></div>
}
