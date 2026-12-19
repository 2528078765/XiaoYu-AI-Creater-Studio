// 折页归档与封签 ｜ 全屏演示资料保护，4.33秒折页，6.07秒入袋，7.36秒盖章。改captions及标签。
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

 const fly=e((t-.27)/.79),lay=e((t-.99)/1.04),fold=m((t-4.33)/1.1),file=m((t-6.07)/1.1),seal=e((t-7.36)/.48),close=m((t-10.37)/.62)
 const index=t<3.5?0:t<7.34?1:2
 const captions=[['整理个人资料','先检查画面里有哪些信息'],['移除敏感内容','只留下演示所需的部分'],['归档前再检查','确认没有遗漏的个人信息']]
 const enterText=e((t-[0,3.5,7.34][index])/.43)*(index===2?1:m(([3.5,7.34][index]-t)/.26))
 return <div style={ground}>
 <div style={ac(0,0,1920,1080,{background:'radial-gradient(#FFE2C7 1.8px,transparent 1.9px)',backgroundSize:'34px 34px',opacity:.37})}/>
 <div style={ac(76,61,1760,943,{border:'2px solid #F4E4D2',borderRadius:48})}/>
 <div style={ac(144,120,594,80,{fontSize:34,color:O,letterSpacing:3})}>个人信息保护　/　归档</div>
 <div style={ac(97,200,682,614,{transform:'rotate('+(-8+7*seal)+'deg) scale('+(.93+.07*fly)+')'})}>
 <svg width="712" height="674" style={{position:'absolute',opacity:lay}}><path d="M61 284 Q61 246 102 246 H262 Q284 246 301 269 L338 309 H603 Q644 309 644 351 V553 Q644 601 596 601 H107 Q61 601 61 557Z" fill="#FFA154" stroke="#F7852B" strokeWidth="4"/></svg>
 <div style={ac(141+350*(1-fly),4+file*314,420,537,{...paper,opacity:fly,transformOrigin:'50% 0%',transform:'rotate('+(14-12*fold)+'deg) scale('+(1-.15*file)+','+(1-.53*fold)+')'})}>
 <div style={ac(38,44,320,74,{fontSize:44})}>个人资料</div>
 {[0,1,2].map((j)=>{let r=e((t-1.22-.48*j)/.46);return <div key={j} style={ac(39,146+j*69,318-j*33,33,{background:'#F2EAE0',borderRadius:9})}><div style={ac(0,0,((100*r)+'%'),33,{background:O,borderRadius:9})}/></div>})}
 <div style={ac(40,354,336,1,{borderTop:'3px dashed #F9CCA3'})}/></div>
 <div style={ac(59,372,587,243,{borderRadius:38,opacity:lay,background:'linear-gradient(180deg,#FFAC5D,#FC6819)',transform:'skewX('+(-7+7*file)+'deg)',boxShadow:'0 28px 46px rgba(209,116,53,.21)',borderTop:'5px solid #FFBC89'})}>
 <div style={ac(155,65,271,94,{...paper,borderRadius:28,opacity:seal,transform:'scale('+(1.38-.38*seal)+') rotate(-4deg)',fontSize:45,color:O,textAlign:'center',lineHeight:'89px'})}>仅自己可见</div></div>
 </div>
 <div style={ac(914,290,900,488)}>
 <div style={ac(0,0,720,88,{display:'flex',gap:19,alignItems:'center'})}>
 {['整理','移除','复查'].map((s,i)=><div key={i} style={{padding:'11px 35px',borderRadius:23,color:i===index?W:S,backgroundColor:i===index?O:'#FFF0DF',fontSize:35}}>{s}</div>)}</div>
 <div style={ac(0,121+(1-enterText)*27,900,251,{opacity:enterText})}>{label(captions[index][0],0,0,81)}{label(captions[index][1],3,129,47,S)}</div>
 <div style={ac(2,395,677,5,{background:'#F5D8BD'})}><div style={ac(0,0,677*e(t/2.13),5,{background:O})}/></div>
 {label('切勿把登录信息交给第三方',0,437,40,O)}</div>
 </div>
}
