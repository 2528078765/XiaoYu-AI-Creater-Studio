// 四选一再分双支 ｜ 四项聚焦到一项，5.95秒分叉。改first、second、a至d与plus、pro。
import React from "react";
import {Img,useCurrentFrame,useVideoConfig} from "remotion";
const defaults={
  "font": "Noto Sans SC",
  "accent": "#ed6327",
  "ink": "#161d28",
  "transparentBackground": false,
  "first": "常用工具示意",
  "second": "一个工具分两组",
  "a": "工具甲",
  "b": "工具乙",
  "c": "工具丙",
  "d": "工具丁",
  "plus": "个人组",
  "pro": "协作组"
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
 const k=ease(5.52,.65);
return <div style={paper}>
<div style={{...box(0,87,1920,135),...row,fontSize:86,letterSpacing:-3,...pop(0)}}>{k>.5?p.second:p.first}</div>
<div style={{...box(873,240,174,10),background:O,borderRadius:8}}/>
{[p.a,p.b,p.c,p.d].map((x,i)=>{
const show=ease([1.29,2.56,3.83,4.63][i]);
return <div key={x} style={{...card,...box(87+443*i+k*(i?0:254),430+(1-show)*85,409+70*k,186),opacity:show*(i?1-k:1),fontSize:55,color:i?D:W,background:i?W:O,letterSpacing:-1}}>{x}</div>})}
<svg width={1920} height={1080} style={{position:"absolute",inset:0}}>{[368,681].map((y,i)=><path key={i} d={"M820 523 C 1010 523 941 "+y+" 1122 "+y} fill="none" stroke={O} strokeWidth="9" strokeLinecap="round" strokeDasharray="450" strokeDashoffset={450*(1-ease(5.95+.18*i,.9))}/>)}</svg>
{[p.plus,p.pro].map((x,i)=><div key={x} style={{...box(1120,286+313*i,464,164),...card,...pop(7.39+1.16*i),fontSize:72}}><span style={{width:22,height:22,borderRadius:22,background:O}}/>{x}</div>)}
</div>
}
