// 钥匙入锁提醒 ｜ 左肩提示，2.37秒移入，5.7秒落锁。改label和lead分支。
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

 const k=e((t-.23)/.82),u=m((t-2.37)/.97),lock=m((t-5.7)/.65),seal=e((t-6.41)/.47)
 const lead=m((t-8.91)/.54)
 return <div style={stage}><div style={enter(98,153,510,610)}>
 <div style={ac(0,0,504,120,{...paper,transform:'rotate(-2deg)'})}>
 {label('登录信息',27,27,46)}{label('请勿外发',264,27,46,O)}</div>
 <div style={ac(25,156,457,318,{...paper,transform:'rotate(3deg)',background:'linear-gradient(145deg,#FFFDFC,#FFECD7)'})}>
 <svg width="458" height="314" strokeLinejoin="round" strokeLinecap="round">
 <circle cx="231" cy="149" r="119" fill="white"/>
 <circle cx="231" cy="149" r="119" fill="none" stroke="#F1BD8A" strokeDasharray="4 13" strokeWidth="4" transform={'rotate('+t*7+' 231 149)'}/>
 <g transform={'translate('+(90+52*u)+' '+(152-152*(1-k)+22*u)+') rotate('+(-24+24*u)+') scale('+(1-.35*u)+')'} opacity={1-lock}>
 <path d="M99 -20H278L294 0L277 21H253V44H225V22H200V49H168V21H99Z" fill="#FA7823"/><circle cx="57" cy="0" r="64" fill="#FF9238"/><circle cx="41" cy="0" r="21" fill="white"/>
 </g>
 <g transform={'translate(230 142) scale('+lock+')'}>
 <path d="M-49 6V-33A49 49 0 1 1 49 -33V8" fill="none" stroke="#CF580B" strokeWidth="17" transform={'translate(0 '+(-29*(1-seal))+')'}/>
 <rect x="-86" y="-13" width="172" height="115" rx="23" fill={O}/>
 <circle r="14" cy="33" fill="white"/><path d="M0 40V67" stroke="white" strokeWidth="14"/>
 </g></svg></div>
 <div style={ac(7,499,493,94,{...paper,fontSize:34,textAlign:'center',lineHeight:'87px',opacity:1-4*lead*(1-lead)})}>{lead<.5?'验证码只供本人使用':'不要转发登录会话'}</div></div></div>
}
