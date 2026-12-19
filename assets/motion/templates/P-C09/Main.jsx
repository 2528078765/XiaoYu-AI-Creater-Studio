// 邮件抵达与回执 ｜ 左肩信件飞入，2.71秒展开，5.68秒确认。可改time分支两组说明。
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

 const reveal=e((t-2.71)/.62),fly=e((t-.51)/.79),check=e((t-5.68)/.65),zoom=m((t-6.6)/.37)
 const time=t>6.1
 return <div style={stage}>
 <div style={enter(104,181,512,553,{transform:'rotate('+(-5+zoom*5)+'deg)'})}>
 <div style={ac(17,80,470,385,{borderRadius:46,background:'#FFE7D3',opacity:.75,transform:'rotate(-5deg)'})}/>
 <div style={ac(14,73,470,367,{...paper,borderRadius:42})}/>
 <div style={ac(0,-44*fly,500,390)}>
 <svg width="500" height="445" style={{position:'absolute',overflow:'visible'}}>
 <g transform={'translate('+((1-fly)*-326)+' '+((1-fly)*-80+7*Math.sin(3*t))+')'}>
 <path d="M77 200L247 78L417 200V376H77Z" fill="#F27121" stroke="#EA6614" strokeWidth="7" strokeLinejoin="round"/>
 <g transform={'translate(0 '+(88-111*reveal)+')'}>
 <rect x="104" y="89" width="285" height="181" rx="19" fill="white" stroke="#F8BF8D" strokeWidth="4"/>
 <path d="M135 135H314 M135 167H358" stroke="#FFD0A8" strokeWidth="13" strokeLinecap="round"/>
 {[0,1,2,3,4,5].map(i=><circle key={i} cx={144+i*40} cy={208} r={10*e((t-3.1-i*.07)/.26)} fill={O}/>)}</g>
 <path d="M74 195L250 295L420 195V353Q420 382 390 382H104Q74 382 74 353Z" fill="#FF984E" stroke="#FC8839" strokeWidth="4"/>
 <path d="M79 373L232 264Q248 254 265 264L412 373Q407 383 387 383H103Q84 383 79 373" fill="#FF7A23"/>
 <path d="M80 368L229 262Q249 251 268 262L414 368" stroke="#FFBA7E" strokeWidth="4" fill="none"/>
 </g></svg></div>
 <div style={ac(344,258,92,92,{opacity:check,transform:'scale('+check+')',background:'white',borderRadius:'50%'})}>{tick(check,92)}</div>
 <div style={ac(32,357,440,142,{...paper,borderRadius:24,textAlign:'center',fontSize:42,lineHeight:1.56,paddingTop:10})}>
 {time?'只在官方页面输入':'查收验证邮件'}<div style={{fontSize:29,color:O}}>{time?'不要转发验证码':'检查注册时的收件箱'}</div>
 </div></div></div>
}
