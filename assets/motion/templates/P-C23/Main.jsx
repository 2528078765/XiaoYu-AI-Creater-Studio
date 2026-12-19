// 斜白卡片名落位 ｜ 真人右肩亮片名，0.18秒划线。替换工具名、副题。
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

export default function Title(){
 const f=useCurrentFrame(),{fps}=useVideoConfig(),t=f/fps,p=e(t/.26),q=e((t-.18)/.33)
 return <div style={stage}><div style={ac(1233+(1-p)*82,180,515,251,{...paper,opacity:p*(1-m((t-1.46)/.22)),transform:'rotate(-3deg)'})}>
 <div style={ac(42,10,450,122,{fontSize:110,fontFamily:'Noto Sans SC',letterSpacing:-5})}>开发组<span style={{color:O}}>.</span></div>
 <div style={ac(45,146,412*q,7,{background:O,borderRadius:5})}/>
 <div style={ac(40,164,445,76,{fontSize:41,opacity:q,letterSpacing:6})}>安装与使用</div></div></div>
}
