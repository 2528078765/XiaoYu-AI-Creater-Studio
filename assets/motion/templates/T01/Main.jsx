import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";

const DEFAULTS = {
  "series": "AI 实践工坊",
  "title": "一个人",
  "lead": "搭个 AI 团队",
  "note": "从一份需求，到一个能用的网页",
  "a": "策划组",
  "b": "开发组",
  "jobA": "拆任务",
  "jobB": "写代码",
  "badge": "上手指南",
  "payoff": "把想法做成网页",
  "row1": 0.45,
  "row2": 1.36,
  "row3": 2.34,
  "seal": 3.02,
  "seconds": 5,
  "font": "Noto Sans SC",
  "transparentBackground": false,
  "bgLight": "#F5F2EB",
  "surfaceWhite": "#FFFFFF",
  "surfaceCream3D": "#EFECE6",
  "accentOrange": "#EE6B2F",
  "accentOrangeDeep": "#D9541E",
  "textDark": "#1A1C20",
  "textMuted": "#64605B",
  "grid": "#E9E5DD",
  "shade": "#795638"
};
const clamp=x=>Math.min(1,Math.max(0,x));
const rect=(left,top,width,height)=>({position:"absolute",left,top,width,height});
const flex=(gap=0,justifyContent="center",flexDirection="row")=>({display:"flex",alignItems:"center",gap,justifyContent,flexDirection});
const stack=(gap=0,alignItems="center")=>({...flex(gap,"center","column"),alignItems});
export default function Main({item}){
  const frame=useCurrentFrame();
  const {fps}=useVideoConfig();
  const props={...DEFAULTS,...item.props};
  const time=frame / fps;
  const t=Math.min(time,props.seconds);
  const q=(at,d=.42)=>clamp((t-at)/d);
  const ease=(at,d)=>1-(1-q(at,d))**3;
  const pop=(at,d=.42,tilt=0)=>{
    const v=q(at,d),r=1-v,s=1+0.16*r*r*(3*v-1);
    return {opacity:clamp(v*5),transform:"translateY("+(54*r*r*r)+"px) rotate("+tilt+"deg) scale("+s+")"};
  };
  const {surfaceWhite:W,accentOrange:O,accentOrangeDeep:D,textDark:K,textMuted:M,}=props;
  const paper={backgroundColor:W,borderRadius:36,boxShadow:"0 6px 0 "+props.surfaceCream3D+", 0 22px 38px "+props.shade+"1C"};
  const type=(s,w=800,color=K)=>({fontSize:s,fontWeight:w,color,lineHeight:1.32,whiteSpace:"nowrap"});
  const label=(str,size,width,w=800,color=K)=> {
    const units=Array.from(String(str)).reduce((a,c)=>a+(/[ilI .]/.test(c)?.38:/[a-z0-9]/.test(c)?.67:/[A-Z]/.test(c)?.86:1.04),0);
    return <div style={type(Math.min(size,Math.floor(width/Math.max(1,units))),w,color)}>{str}</div>;
  };
  const pill=(str,width,size=34,bg=O,fg=W)=> <div style={{...flex(),width,height:size*1.85,borderRadius:99,backgroundColor:bg}}>{label(str,size,width-34,800,fg)}</div>;
  const logo=(id,size)=><div style={{width:size,height:size,borderRadius:size*.28,background:props.accentOrange,color:"white",display:"grid",placeItems:"center",fontSize:size*.6,fontWeight:800}}>{id}</div>;
  const head=(str,sub)=> <div style={{...rect(142,84,1636,128),...flex(24,"space-between")}}>
    <div style={flex(26)}><div style={{width:15,height:78,backgroundColor:O,borderRadius:8}}/>{label(str,84,1170,900)}</div>
    {pill(sub,330,32,W,D)}
  </div>;
  const ground=props.transparentBackground?null:<AbsoluteFill style={{backgroundColor:props.bgLight}}>
    <svg width={1920} height={1080}><path d={Array.from({length:30},(_,i)=>"M"+(i*72+24)+" 0v1080 M0 "+(i*72)+"h1920").join(" ")} fill="none" stroke={props.grid} strokeWidth="1.4"/></svg>
  </AbsoluteFill>;
  const scene=<>
    <div style={{...rect(132,196,790,650),...stack(16,"flex-start")}}>
      <div style={flex(18)}><div style={{width:68,height:9,backgroundColor:O}}/>{label(props.series,35,650,700,M)}</div>
      {label(props.title,144,770,900)}
      {label(props.lead,136,786,900,D)}
      <svg width={660} height={42}><path d="M6 30 Q205 0 645 20 Q180 11 8 39Z" fill={O}/></svg>
      {label(props.note,40,780,600,M)}
    </div>
    {[[1,props.a,props.jobA,props.row1],[2,props.b,props.jobB,props.row2]].map(([id,name,job,at],i)=>
      <div key={i} style={{...rect(1010+i*58,180+i*210,710,178),...paper,...flex(26,"flex-start"),...pop(at,.46,i?1.3:-2.2)}}>
        <div style={{width:14}}/>{logo(id,112)}<div style={{width:294}}>{label(name,66,286,900)}</div>
        <div style={{height:65,width:3,backgroundColor:props.surfaceCream3D}}/>{label(job,40,144,700,M)}
      </div>)}
    <div style={{...rect(973,616,770,228),...paper,...flex(),...pop(props.row3,.45,-2)}}>
      {label(props.payoff,82,706,900)}
      <div style={{position:"absolute",top:-32,right:42,...pop(props.seal,.38,0)}}>{pill(props.badge,232,41)}</div>
    </div>
  </>;
  return <AbsoluteFill style={{fontFamily:props.font,color:K}}>{ground}{scene}</AbsoluteFill>;
}
