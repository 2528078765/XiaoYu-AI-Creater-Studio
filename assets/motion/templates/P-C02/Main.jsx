// 肩侧圆环与等待三点 ｜ 早期圆环版，0.36秒升起，等待态三点循环。改rows的起止秒、位置、符号、标题与说明。
import React from 'react'
import {useCurrentFrame,useVideoConfig} from 'remotion'
const rows=[[0,2.5,160,200,'01','选择文件','检查格式'],[2.5,6,160,200,'…','等待处理','完成后再继续'],[6,9,160,200,'✓','已完成','查看结果']]
export default function Guide(){
 const f=useCurrentFrame(),{fps}=useVideoConfig(),t=f/fps
 const r=rows.find(a=>a[0]<=t&&t<a[1])
 if(!r)return null
 const [a,b,x,y,no,title,note]=r,d=t-a,cl=z=>Math.max(0,Math.min(1,z)),ease=z=>1-(1-cl(z))**3,p=ease(d/.36),q=ease((d-.14)/.41),u=cl((b-t)/.16)
 const warn=no==="!",orange="#FF8139",wait=no==="…"
 const width=Math.max(380,150+title.length*46,65+note.length*31)
 return <div style={{position:"absolute",left:x,top:y,width,fontFamily:"Noto Sans SC",opacity:p*u,transform:"translateY("+((1-p)*22)+"px)",borderRadius:26,background:"#FFFCF6",color:"#262320",boxShadow:"0 12px 32px rgba(10,16,31,.17)",padding:"25px 30px",boxSizing:"border-box"}}>
 <div style={{display:"flex",alignItems:"center",gap:20}}>
 <svg width="65" height="65" viewBox="0 0 68 68">
 <circle cx="34" cy="34" r="29" fill={warn?orange:"#D65B22"}/>
 <circle cx="34" cy="34" r="30" fill="none" stroke={orange} strokeWidth="4" pathLength="1" strokeDasharray={wait?".32 .68":"1"} strokeLinecap="round" strokeDashoffset={wait?-d*.76:1-q} transform="rotate(-90 34 34)"/>
 {wait?[0,1,2].map(i=><circle key={i} cx={22+i*12} cy={34} r={3.2} fill="white" opacity={.65+.33*Math.sin(d*6-i)}/>):no==="✓"?<path d="M19 33 L30 44 L49 22" stroke="white" strokeWidth="5" fill="none" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1-q}/>:<text x="34" y="45" fontFamily="Noto Sans SC" fontWeight="bold" fontSize="31" fill="white" textAnchor="middle">{no}</text>}
 </svg>
 <div style={{fontWeight:700,fontSize:43,lineHeight:1.38,whiteSpace:"nowrap"}}>{title}</div></div>
 {note&&<div style={{opacity:q,color:"#574E47",marginTop:19,paddingTop:17,borderTop:"1px solid #F0CCAE",fontSize:30,whiteSpace:"nowrap",lineHeight:1.5}}>{note}</div>}
 </div>
}
