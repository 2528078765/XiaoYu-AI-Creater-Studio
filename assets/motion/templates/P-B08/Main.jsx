// 单项目双路分工 ｜ 讲并行协作，2.13秒分线，3.16秒分配任务。改a至g，示例不代表实测。
import React from "react";
import {Img,useCurrentFrame,useVideoConfig} from "remotion";
const defaults={
  "font": "Noto Sans SC",
  "accent": "#ed6327",
  "ink": "#161d28",
  "transparentBackground": false,
  "a": "一个项目，分开做",
  "b": "分工示例",
  "c": "项目任务",
  "d": "AI  A",
  "e": "AI  B",
  "f": "写代码",
  "g": "做检查"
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
 return <div style={paper}>
<div style={{...box(0,80,1920,142),...row,fontSize:80,...pop(0)}}>{p.a}<span style={{fontSize:40,background:O,color:W,borderRadius:50,padding:"11px 28px"}}>{p.b}</span></div>
<div style={{...box(212,457,466,179),...card,background:O,color:W,fontSize:70,...pop(.2)}}>{p.c}</div>
<svg width={1920} height={1080} style={{position:"absolute",inset:0}}>{[390,711].map((y,i)=><path key={i} d={"M678 545 C 914 545 843 "+y+" 1089 "+y} fill="none" stroke={O} strokeWidth="10" strokeDasharray="520" strokeDashoffset={520*(1-ease(2.13+.12*i,.85))}/>)}</svg>
{[p.d,p.e].map((x,i)=><div key={i} style={{...box(1080,300+321*i,607,180),...card,...pop(2.53+.17*i),fontSize:62}}><span style={{color:O}}>{x}</span><span style={pop(3.16+.18*i)}>{i?p.g:p.f}</span></div>)}</div>
}
