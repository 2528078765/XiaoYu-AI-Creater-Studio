import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";

const DEFAULTS = {
  "title": "让 AI 写网页，先说什么？",
  "before": "以前我会说",
  "after": "现在我会说",
  "a": "做个好看的网页",
  "b": "做个报名页",
  "x": "好看，究竟是哪一种？",
  "y": "手机打开，首屏就能报名",
  "stamp": "说清用途",
  "tag": "提示词示例",
  "one": 0.2,
  "gray": 1.32,
  "strike": 1.92,
  "two": 2.7,
  "seal": 3.91,
  "seconds": 6,
  "font": "Noto Sans SC",
  "transparentBackground": false,
  "bgLight": "#F5F2EB",
  "surfaceWhite": "#FFFFFF",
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
  const {surfaceWhite:W,accentOrange:O,accentOrangeDeep:D,accentOrangeSoft:P,textDark:K,textMuted:M,edge:E}=props;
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
  const g=ease(props.gray),s=q(props.seal,.21);
  const scene=<>
    {head(props.title,props.tag)}
    {[[props.before,props.a,props.x,props.one],[props.after,props.b,props.y,props.two]].map(([tag,title,note,at],i)=>
      <div key={i} style={{...rect(145+i*846,349,782,460),...paper,...stack(38),...pop(at,.44,i?1:-1),backgroundColor:i?W:props.surfaceCream3D,boxShadow:"0 9px 0 "+E+",0 24px 40px "+props.shade+"21"}}>
        <div style={{...stack(32),opacity:i?1:1-.59*g}}>
          <div style={{transform:i?"translateX(-125px)":"none"}}>{pill(tag,264,37,i?P:W,i?D:M)}</div>
          <div style={{position:"relative"}}>{label(title,79,710,900)}
            </div>
          {label(note,42,692,600,M)}
        </div>
        {i?null:<div style={{...rect(58,229,664*ease(props.strike,.43),4),transform:"rotate(-4deg)",backgroundColor:O}}/>}
      </div>)}
    <div style={{...rect(1420,255,328,124),...flex(),border:"8px solid "+W,boxSizing:"border-box",borderRadius:24,backgroundColor:D,boxShadow:"0 7px 0 "+O+",0 22px 32px "+props.shade+"26",opacity:clamp(s*3),transform:"rotate(-12deg) scale("+(1+.28*(1-s*s)-.05*Math.sin(Math.PI*q(props.seal+.21,.15)))+")"}}>
      {label(props.stamp,66,304,900,W)}
    </div>
  </>;
  return <AbsoluteFill style={{fontFamily:props.font,color:K}}>{ground}{scene}</AbsoluteFill>;
}
