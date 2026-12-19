import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";

const DEFAULTS = {
  "title": "一个报名页，三个 Agent 怎么分工？",
  "tag": "流程示意",
  "a": "策划组",
  "b": "开发组",
  "c": "设计组",
  "jobA": "拆解需求",
  "jobB": "写表单",
  "jobC": "排版面",
  "out": "合成页面",
  "folder": "交付清单",
  "fileA": "报名表单",
  "fileB": "页面样式",
  "fileC": "报名页",
  "enter": 0.14,
  "send": 0.98,
  "sendB": 1.97,
  "ready": 3.12,
  "readyB": 4.18,
  "merge": 5.13,
  "finish": 6.55,
  "seconds": 8,
  "font": "Noto Sans SC",
  "transparentBackground": false,
  "bgLight": "#F5F2EB",
  "surfaceWhite": "#FFFFFF",
  "surfaceCream": "#F7F6F2",
  "surfaceCream3D": "#EFECE6",
  "edge": "#C9C4BA",
  "accentOrange": "#EE6B2F",
  "accentOrangeDeep": "#D9541E",
  "accentOrangeSoft": "#FCE6DA",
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
  const {surfaceWhite:W,accentOrange:O,accentOrangeDeep:D,accentOrangeSoft:P,textDark:K,textMuted:M,surfaceCream:C,edge:E}=props;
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
  const route=(x,y,X,Y,start)=>{
    const u=q(start,.82),v=u*u*(3-2*u),r=1-v,m=(x+X)/2;
    const cx=r*r*r*x+3*r*v*m+v*v*v*X,cy=(1-v*v*(3-2*v))*y+v*v*(3-2*v)*Y;
    const d="M"+x+" "+y+" C"+m+" "+y+" "+m+" "+Y+" "+X+" "+Y;
    const path=Array.from({length:49},(_,j)=>{
      const z=v*j/48,h=1-z;
      return (j?"L":"M")+(h*h*h*x+3*h*z*m+z*z*z*X)+" "+(y+(Y-y)*z*z*(3-2*z));
    }).join(" ");
    return <g key={x+"_"+y+"_"+Y}>
      <path d={d} fill="none" stroke={E} strokeWidth={4} strokeDasharray="10 12"/>
      <path d={path} fill="none" stroke={O} strokeWidth={5} strokeLinecap="round"/>
      {u>0&&u<1?<g><circle cx={cx} cy={cy} r={29} fill={O} opacity={.19}/><circle cx={cx} cy={cy} r={14} fill={O} stroke={W} strokeWidth={4}/></g>:null}
    </g>;
  };
  const tick=(size)=><svg width={size} height={size} viewBox="0 0 64 64"><circle cx={32} cy={32} r={32} fill={O}/><path d="M16 32l11 11L49 20" fill="none" stroke={W} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round"/></svg>;
  const node=(x,y,id,name,job,start,w)=> <div style={{...rect(x,y-78,w,156),...paper,borderRadius:100,...flex(20),opacity:t<start?.55:1,border:"4px solid "+(t<start?W:O),boxSizing:"border-box"}}>
    {id?logo(id,86):t>=props.finish?tick(60):null}
    <div style={stack(0,id?"flex-start":"center")}>{label(name,47,w-174,900)}{job?label(job,32,w-179,700,D):null}</div>
  </div>;
  const scene=<>
    {head(props.title,props.tag)}
    <svg style={rect(0,0,1920,1080)} width={1920} height={1080}>
      {route(530,452,726,323,props.send)}
      {route(530,452,726,581,props.sendB)}
      {route(1194,323,1410,452,props.merge)}
      {route(1194,581,1410,452,props.merge)}
    </svg>
    <div style={{...rect(0,0,1920,700),opacity:ease(props.enter,.3)}}>
      {node(140,452,1,props.a,props.jobA,props.enter,390)}
      {node(726,323,2,props.b,props.jobB,props.send+.8,468)}
      {node(726,581,3,props.c,props.jobC,props.sendB+.8,468)}
      {node(1410,452,null,props.out,null,props.merge+.8,370)}
    </div>
    <div style={{...rect(204,740,1512,198),...paper,...flex(28)}}>
      <div style={{...rect(0,-43,284,81),backgroundColor:W,borderRadius:30}}/>
      <div style={{...stack(10),width:265}}>
        {label(props.folder,43,251,900)}
        <div style={{...flex(10)}}>{[props.ready,props.readyB,props.finish].map((at,i)=><div key={i} style={{width:61,height:10,borderRadius:8,backgroundColor:t>=at?O:E}}/>)}</div>
      </div>
      {[[props.fileA,props.send+.8,props.ready],[props.fileB,props.sendB+.8,props.readyB],[props.fileC,props.merge,props.finish]].map(([name,at,end],i)=>{
        const done=t>=end,active=t>=at;
        return <div key={i} style={{...flex(18),width:354,height:119,borderRadius:25,border:"3px "+(done?"solid ": "dashed ")+(active?O:E),backgroundColor:done?P:C}}>
          {done?<div style={pop(end,.32)}>{tick(50)}</div>:null}
          {label(name,42,238,800,active?D:M)}
        </div>;
      })}
    </div>
  </>;
  return <AbsoluteFill style={{fontFamily:props.font,color:K}}>{ground}{scene}</AbsoluteFill>;
}
