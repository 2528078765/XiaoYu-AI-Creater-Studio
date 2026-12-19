// 三个痛点收成工具 ｜ 三张痛点卡4.92秒收成工具，8.2秒出现用途。改a至c、title与sub。
import React from "react";
import {useCurrentFrame,useVideoConfig} from "remotion";
const defaults={
  "font": "Noto Sans SC",
  "accent": "#ed6327",
  "ink": "#161d28",
  "a": "项目多",
  "b": "窗口多",
  "c": "来回切换",
  "title": "工具名",
  "sub": "统一查看"
};
export default function Graphic({item}){
 const frame=useCurrentFrame(),{fps,durationInFrames}=useVideoConfig();
 const time=frame/fps, p={...defaults,...item?.props}, O=p.accent, D=p.ink, W="#fffdf7";
 const ease=(start,d=.42)=>1-Math.pow(1-Math.min(1,Math.max(0,(time-start)/d)),4);
 const pop=(start)=>({opacity:ease(start),transform:"translateY("+((1-ease(start))*48)+"px) scale("+(0.92+ease(start)*.08)+")"});
 const box=(left,top,width,height)=>({position:"absolute",left,top,width,height});
 const row={display:"flex",alignItems:"center",justifyContent:"center",gap:22};
 const card={...row,background:W,borderRadius:30,boxShadow:"0 7px 0 #ded7cb,0 18px 34px #0d14201f"};
 const root={position:"absolute",inset:0,fontFamily:p.font,fontWeight:800,color:D,fontSize:52,lineHeight:1.28};
 const paper={...root,background:p.transparentBackground?"transparent":"radial-gradient(#d9d3c9 1.8px,transparent 2px) 0 0 / 36px 36px, #f6f3ec"};
 const k=ease(4.55,.8), fade=1-ease(4.53,.36), end=1-ease(durationInFrames/fps-.24,.24);
return <div style={{...root,opacity:end}}>
{[p.a,p.b,p.c].map((x,i)=><div key={i} style={{...box(64+30*i,80+i*158+(1-i)*k*28,487,125),...card,...pop([.08,1.34,2.53][i]),rotate:(i-1)*3*(1-k)+"deg",opacity:ease([.08,1.34,2.53][i])*fade}}><span style={{fontSize:40,color:O}}>0{i+1}</span>{x}</div>)}
<div style={{...box(45,152,554,200+ease(8.2)*150),...card,flexDirection:"column",gap:12,...pop(4.92)}}>
<div style={{...row,fontSize:96,letterSpacing:-3}}>{p.title}</div>
{time>8.2&&<div style={{...row,...pop(8.2),fontSize:43,background:O,color:W,padding:"16px 40px",borderRadius:60}}>{p.sub}</div>}
</div></div>
}
