// 肩侧步骤与翻面提醒 ｜ 编号、等待、提醒和完成四态。改rows的起止秒、位置、符号和两行文案，提醒满5秒换second。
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

 const rows=[[0,2,110,130,'01','检查文件','确认格式'],[2,4,110,130,'…','正在处理','请稍候'],[4,11,110,130,'!','分享前检查','只保留必要内容'],[11,13,110,130,'✓','检查完成','']]
 const row=rows.find(([a,b])=>a<=t&&t<b)
 if(!row)return null
 const [a,b,x,y,n,title,note]=row,d=t-a,w=Math.max(394,154+title.replace(/[a-zA-Z0-9]{2}/g,'x').length*42,n==='!'?475:78+note.length*32),q=e(d/.32),u=e((d-.28)/.49),out=m((b-t)/.2)
 const advice=n==='!',flip=advice&&d>5
 const second='隐藏个人信息'
 const damp=advice?1-Math.exp(-Math.pow((d-5)/.17,2)):1
 return <div style={stage}>
 <div style={ac(x,y+24*(1-q),w,note?192:116,{...paper,opacity:q*out,transform:'rotate('+(-1.4*(1-q))+'deg)'})}>
 <div style={ac(23,22,68,68,{background:P,borderRadius:22,color:O,fontFamily:'Noto Sans SC',fontSize:38,textAlign:'center',lineHeight:'68px'})}>
 {n==='✓'?tick(u,65):n==='…'?<svg width="68" height="68"><circle cx="34" cy="34" r="21" fill="none" stroke={O} strokeWidth="6" strokeLinecap="round" pathLength="1" strokeDasharray=".72 .28" strokeDashoffset={-d*.72}/></svg>:n}</div>
 {label(title,111,27,42)}
 {note&&<div style={ac(32,106,(w-64)*u,2,{background:'#F9D5B7'})}/>}
 {note&&<div style={{opacity:u*damp}}>{label(flip?second:note,32,125,31,flip?O:S)}</div>}
 </div></div>
}
