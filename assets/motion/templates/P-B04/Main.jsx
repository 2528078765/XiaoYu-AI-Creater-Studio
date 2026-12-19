// 两端映射与箭头 ｜ 从概念到入口，2.56秒画线，4.81秒落答案。改a至f。
import React from "react";
import {Img,useCurrentFrame,useVideoConfig} from "remotion";
const defaults={
  "font": "Noto Sans SC",
  "accent": "#ed6327",
  "ink": "#161d28",
  "transparentBackground": false,
  "a": "项目面板",
  "b": "选择任务",
  "c": "从入口到操作",
  "d": "任务详情",
  "e": "进度视图",
  "f": "在哪看进度"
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
 const move=ease(2.25,.78);
return <div style={paper}>
<div style={{...box(0,92,1920,150),...row,fontSize:82,...pop(0)}}>{move>.48?p.c:p.f}</div>
<div style={{...box(200+move*12,354,630,338),...card,flexDirection:"column",fontSize:80,...pop(.25)}}>{p.a}
<div style={{...pop(1.47),borderRadius:60,background:O,color:W,fontSize:47,padding:"14px 45px"}}>{p.b}</div></div>
<svg width={1920} height={1080} style={{...box(0,0,1920,1080)}}><path d="M842 523 L1065 523" stroke={O} strokeWidth="10" strokeDasharray="230" strokeDashoffset={230*(1-ease(2.56,.78))}/><path d="M1038 493 L1070 523 L1038 553" stroke={O} strokeWidth="10" fill="none" opacity={ease(2.93)}/></svg>
<div style={{...box(1085,354,630,338),...card,background:O,color:W,flexDirection:"column",...pop(3.18)}}>
<div style={{fontSize:46,color:"#fff6e5"}}>{p.d}</div>
<div style={{fontSize:83,...pop(4.81)}}>{p.e}</div></div>
</div>
}
