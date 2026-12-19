// 两类需求翻卡 ｜ 肩侧给选型建议，3.28秒换卡，10.45秒落结论。改a至e。
import React from "react";
import {Img,useCurrentFrame,useVideoConfig} from "remotion";
const defaults={
  "font": "Noto Sans SC",
  "accent": "#ed6327",
  "ink": "#161d28",
  "a": "偶尔体验",
  "b": "轻量使用",
  "c": "同时协作",
  "d": "多个项目",
  "e": "统一整理"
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
 const first=time<3.28;
return <div style={root}>
<div style={{...box(32,55,524,first?255:354),...card,flexDirection:"column",...pop(first?0:3.28),opacity:first?1-ease(3.08,.2):ease(3.28)*(1-ease(13.05,.35))}}>
<div style={{fontSize:51}}>{first?p.a:p.c}</div>
{!first&&<div style={{fontSize:51,...pop(5.89)}}>{p.d}</div>}
<div style={{...pop(first?1.47:10.45),background:first?"#AC4E1B":O,padding:"12px 46px",borderRadius:58,color:W,fontSize:53}}>{first?p.b:p.e}</div>
</div></div>
}
