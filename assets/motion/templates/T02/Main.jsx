import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";

const DEFAULTS = {
  "title": "选对 AI 分工方式",
  "stepA": "定需求",
  "stepB": "选分工",
  "stepC": "看结果",
  "num": "02",
  "a": "单点提问",
  "b": "两人接力",
  "c": "并行协作",
  "x": "改一句标题",
  "y": "写完再校对",
  "z": "同时做图和网页",
  "active": 2,
  "pick": 2,
  "enter": 0.06,
  "lift": 1.22,
  "one": 1.95,
  "two": 2.58,
  "three": 3.21,
  "focus": 4.08,
  "seconds": 6,
  "font": "Noto Sans SC",
  "transparentBackground": false,
  "bgLight": "#F5F2EB",
  "surfaceWhite": "#FFFFFF",
  "surfaceCream": "#F7F6F2",
  "surfaceCream3D": "#EFECE6",
  "edge": "#C9C4BA",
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
  const {surfaceWhite:W,accentOrange:O,accentOrangeDeep:D,textDark:K,textMuted:M,surfaceCream:C,edge:E}=props;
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
    <div style={{...rect(275,332-175*ease(props.lift,.6),1370,385),...paper,...stack(45),...pop(props.enter,.5)}}>
      <div style={flex()}>{[props.stepA,props.stepB,props.stepC].map((str,i)=>
        <div key={i} style={flex()}>
          {i>0?<div style={{width:90,height:4,backgroundColor:E}}/>:null}
          {pill(str,212,36,props.active===i+1?O:C,props.active===i+1?W:M)}
        </div>)}</div>
      <div style={flex(42)}>{label(props.num,132,210,900,O)}{label(props.title,112,1000,900)}</div>
    </div>
    {[[props.a,props.x,props.one],[props.b,props.y,props.two],[props.c,props.z,props.three]].map(([title,desc,at],i)=>
      <div key={i} style={{...rect(275+466*i,601,438,258),...paper,...stack(16),...pop(at,.44)}}>
        {label(title,62,386,900)}{label(desc,38,390,600,M)}
        {props.pick===i+1?<div style={{...rect(0,0,430,250),boxSizing:"content-box",borderRadius:36,border:"4px solid "+O,opacity:ease(props.focus,.25)}}/>:null}
      </div>)}
  </>;
  return <AbsoluteFill style={{fontFamily:props.font,color:K}}>{ground}{scene}</AbsoluteFill>;
}
