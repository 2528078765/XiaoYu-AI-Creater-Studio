// 点赞收藏双拍 ｜ 赞和星分别在0.642与1.225秒点亮。用hit调点击时刻。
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

export default function Keep(){
 const frame=useCurrentFrame(),{fps,durationInFrames}=useVideoConfig(),t=frame/fps,exit=m((durationInFrames-frame)/(fps*.145))
 const bump=a=>1+.137*Math.sin(Math.PI*c(a/.26))
 const star="M110 25 Q115 25 120 35 L142 78 L191 85 Q210 88 196 102 L161 136 L169 183 Q172 201 156 194 L110 170 L64 194 Q48 201 51 183 L59 136 L24 102 Q10 88 29 85 L78 78 L100 35 Q105 25 110 25 Z"
 const thumb="M66 89 C79 78 86 70 93 57 L105 29 C110 13 132 23 136 37 Q139 50 132 66 L124 85 H176 Q196 85 192 106 L174 172 Q169 188 151 188 H97 L66 180 Z M30 88 H50 Q55 88 55 95 V179 Q55 187 48 187 H30 Q22 187 22 178 V97 Q22 88 30 88Z"
 return <div style={stage}>
 {[0,1].map(i=>{
  const age=t-(i?.39:.025),p=e(age/.26),hit=t-(i?1.225:.642),on=e(hit/.12),k=c(hit/.39),size=(.68+.32*p)*bump(hit)
  const angle=(i?4:-6)+(1-p)*(i?18:-18)+(1-exit)*(i?6:-6)
  const accent=i?'#F58215':'#F35A18'
  return <div key={i} style={ac(112+315*i,187+25*i+(1-p)*103+27*(1-exit),268,332,{...paper,borderRadius:51,border:'4px solid '+(on>.2?'#FFBF8B':'#FFF3E7'),opacity:p*exit,transform:'rotate('+angle+'deg) scale('+size+')',boxShadow:'0 10px 0 #F4D3B0,0 26px 40px rgba(105,51,18,.22)'})}>
  <svg viewBox="0 0 220 220" width="202" height="202" style={{position:'absolute',left:29,top:19,overflow:'visible'}}>
  <defs><linearGradient id={'paint'+i} x1="0" x2=".4" y1="0" y2="1">
  <stop offset="0" stopColor={i?'#FFCC51':'#FF9A48'}/><stop offset="1" stopColor={accent}/></linearGradient></defs>
  <circle cx="110" cy="110" r={89+43*k} fill="none" stroke="#FFAB5B" strokeWidth={8*(1-k)} opacity={k>0?1-k:0}/>
  <path d={i?star:thumb} transform="translate(0 6)" fill="#FFD3A8" stroke="#FFD3A8" strokeWidth="7"/>
  <path d={i?star:thumb} fill="#FFF2E5" stroke={accent} strokeWidth="7" strokeLinejoin="round"/>
  <path d={i?star:thumb} fill={'url(#paint'+i+')'} opacity={on}/>
  <path d={i?"M69 101 L91 97 L104 72":"M115 109 H166"} fill="none" stroke="white" opacity={.8*on} strokeLinecap="round" strokeLinejoin="round" strokeWidth="8"/>
  {Array.from({length:8},(_,j)=><g key={j} transform={'translate(110 110) rotate('+j*45+')'} opacity={k>0?1-k:0}>
  <path d={'M0 '+(-106-k*61)+'v-27'} stroke="white" strokeWidth="14" strokeLinecap="round"/><path d={'M0 '+(-106-k*61)+'v-27'} stroke={accent} strokeWidth="8" strokeLinecap="round"/></g>)}
  </svg>
  <div style={ac(0,217,260,90,{fontSize:65,lineHeight:1.35,color:on>.4?'#D84B0B':T,textAlign:'center',letterSpacing:4})}>{i?'收藏':'点赞'}</div>
  </div>
 })}</div>
}
