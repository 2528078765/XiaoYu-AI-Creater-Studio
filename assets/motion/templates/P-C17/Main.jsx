// 外发阻断与回收 ｜ 全屏演示访问风险，2.23秒阻断，3.23秒回收。改两端标签和三句注释。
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

 const u=m((t-.55)/1.1),block=m((t-2.23)/.63),back=m((t-3.23)/1.3),arc=e((t-4.41)/.88),down=e((t-5.24)/.7),final=m((t-7.1)/.57)
 const xa=280+406*u-408*back,ya=398-100*Math.sin((u+back)*Math.PI)
 return <div style={ground}>
 <div style={ac(0,92,1920,180,{textAlign:'center',fontSize:83,opacity:p})}>登录信息<span style={{color:O}}>不能转交</span></div>
 <div style={ac(235,300,1450,445,{...paper,borderRadius:52,opacity:p})}>
 <div style={ac(0,0,'100%',80,{borderBottom:'2px solid #F8E3CF'})}>{[0,1,2].map(j=><div key={j} style={ac(40+36*j,30,19,19,{borderRadius:20,background:['#FF7424','#FFB268','#FFDEBF'][j]})}/>)}{label('账号安全示意',589,17,34,S)}</div>
 <div style={ac(212,144,132,132,{borderRadius:80,background:P})}>
 <svg width="132" height="132" fill={O}><circle cx="66" cy="46" r="25"/><path d="M22 103Q25 72 66 72Q107 72 110 103Q66 146 22 103"/></svg></div>
 {label('自己的账号',163,304,44)}
 <div style={ac(1073,129,158,154,{transform:'scale('+(1-final*.1)+')'})}><svg width="158" height="154" viewBox="0 0 158 154" fill="none" stroke="#97755C" strokeWidth="7" strokeLinejoin="round">
 <rect x="11" y="16" width="136" height="112" rx="20"/><path d="M12 46H148M63 133L56 145H104L97 133" /><path stroke={O} strokeLinecap="round" d="M79 65V86M79 101V103"/></svg></div>
 {label('第三方页面',1041,304,44)}
 <svg width="1450" height="445" style={{position:'absolute'}}><path d="M371 213C565 106 844 106 1057 213" stroke="#F2C097" strokeWidth="6" strokeDasharray="10 16" fill="none" strokeLinecap="round"/>
 <g transform={'translate(856 158) scale('+block+')'}><circle r="50" stroke="#FFF4E8" strokeWidth="10" fill={O}/><path d="M-24 0H24" stroke="white" strokeWidth="13" strokeLinecap="round"/></g>
 <circle cx="282" cy="213" r="91" pathLength="1" stroke={O} strokeWidth="7" strokeDasharray="1" strokeDashoffset={1-arc} fill="none"/></svg>
 <div style={ac(xa-105,ya-222,210,80,{...paper,borderRadius:42,display:'flex',alignItems:'center',justifyContent:'center',gap:10,opacity:e(t/.25)*(1-back)})}>{[1,2,3,4,5].map(i=><div key={i} style={{width:21,height:21,borderRadius:21,background:O}}/>)}</div>
 <div style={ac(325,227-30*(1-down),87,88,{opacity:arc})}><svg width="84" height="88" strokeWidth="8" stroke={O}><path fill="white" transform={'translate(0 '+(-20+down*20)+')'} d="M20 45V26a22 22 0 1 1 44 0V45Z"/><rect x="7" y="38" width="70" height="46" rx="12" fill={O}/><path d="M42 53V66" stroke="white" strokeLinecap="round"/></svg></div>
 </div>
 <div style={ac(0,792,1920,92,{fontSize:48,color:O,textAlign:'center'})}>{t<4.5?'不要复制或转发登录会话':t<7.4?'这可能让别人访问你的账号':'请在官方页面操作'}</div></div>
}
