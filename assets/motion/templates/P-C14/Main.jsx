// 盾牌上锁三段提示 ｜ 全屏安全说明，1.15秒合锁，3.4和7.1秒换段。改lines和底部提示。
import React from "react"
import {useCurrentFrame,useVideoConfig} from "remotion"
export default function Shield(){
 const frame=useCurrentFrame(),{fps}=useVideoConfig(),t=frame/fps
 const clamp=z=>Math.max(0,Math.min(1,z)),ease=z=>1-Math.pow(1-clamp(z),3),p=ease(t/1.15),q=ease((t-.4)/.65),lock=ease((t-1.15)/.45),tick=ease((t-1.5)/.65)
 const second=true,clock=t,stage=clock>7.1?2:clock>3.4?1:0
 const lines=[["登录会话","不要转发登录信息"],["账号安全","不要把登录权限交给他人"],["官方渠道","只在官方页面操作"]]
 const u=ease((clock-[.04,3.4,7.1][stage])/.43)
 const orange="#FF8139",ink="#1C212A"
 return <div style={{position:"absolute",inset:0,fontFamily:"Noto Sans SC",color:ink,backgroundColor:"#F7F4EE",backgroundImage:"radial-gradient(#d9d6cd 1.5px, transparent 1.5px)",backgroundSize:"34px 34px"}}>
 <div style={{position:"absolute",left:130,top:96,display:"flex",alignItems:"center",fontSize:31,fontWeight:700,gap:19}}><div style={{width:14,height:37,borderRadius:10,background:orange}}/>AI 实践工坊　 /　账号安全</div>
 <svg width="840" height="800" viewBox="0 0 840 800" style={{position:"absolute",left:48,top:110}}>
 <g transform="translate(401 393)">
 {[250,311,350].map((r,i)=><circle key={i} r={r} fill={i?"none":"#FDE5D5"} stroke={i?"#D8CFC4":"none"} strokeWidth="2" strokeDasharray={i===2?"3 15":"none"}/>)}
 {[0,1,2].map((i)=><g key={i} transform={"rotate("+(120*i+t*11)+")"}><circle cx="311" cy="0" r={i?9:16} fill={i?ink:orange}/></g>)}
 <g transform={"translate(0 "+((1-p)*80+6*Math.sin(2*t))+")"} opacity={p}>
 <path d="M0 -226 Q87 -166 184 -150 L184 -12 Q185 160 0 246 Q-185 160 -184 -12 L-184 -150 Q-87 -166 0 -226" fill="#D05422" transform="translate(0 13)"/>
 <path d="M0 -226 Q87 -166 184 -150 L184 -12 Q185 160 0 246 Q-185 160 -184 -12 L-184 -150 Q-87 -166 0 -226" fill={orange}/>
 <path d="M-60 -19 V-68 A60 60 0 1 1 60 -68 V-15" fill="none" stroke="white" strokeWidth="24" transform={"translate(0 "+(-42*(1-lock))+")"} opacity={q}/>
 <rect x="-104" y="-34" rx="31" width="208" height="156" fill={ink}/>
 <path d="M-44 41 L-11 72 L45 13" stroke="white" fill="none" strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1-tick}/>
 </g></g></svg>
 <div style={{position:"absolute",top:318,left:928,opacity:u,transform:"translateY("+((1-u)*27)+"px)"}}>
 <div style={{fontSize:35,fontWeight:700,color:"#B94A1C",letterSpacing:5}}>0{stage+1}　 /　03</div>
 <div style={{fontSize:92,letterSpacing:-3,marginTop:15,fontWeight:800,lineHeight:1.4}}>{lines[stage][0]}</div>
 <div style={{fontSize:54,marginTop:22,fontWeight:600}}>{lines[stage][1]}</div>
 <div style={{display:"flex",marginTop:55,gap:12}}>{[0,1,2].map(i=><div key={i} style={{height:9,width:154,borderRadius:8,background:i<=stage?orange:"#DDD8D0"}}/>)}</div>
 <div style={{fontSize:34,marginTop:45,color:"#595550"}}>请勿向第三方提供登录凭据</div></div></div>
}
