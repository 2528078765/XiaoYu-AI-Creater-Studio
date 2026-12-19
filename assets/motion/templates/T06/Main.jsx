import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";

const DEFAULTS = {
  "title": "报名页分工清单",
  "tag": "配置示意",
  "keep": "截图保存",
  "a": "策划组",
  "b": "开发组",
  "c": "设计组",
  "roleA": "统筹任务",
  "roleB": "编写表单",
  "roleC": "设计页面",
  "lineA": "列出报名字段",
  "lineB": "检查必填项",
  "lineC": "手机优先排版",
  "lineD": "约定交付格式",
  "lineE": "提交后显示结果",
  "lineF": "首屏放报名按钮",
  "warnA": "别漏验收条件",
  "warnB": "防止重复提交",
  "warnC": "留出键盘空间",
  "one": 0.24,
  "two": 1.12,
  "three": 2.02,
  "save": 3.28,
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
  const cards=[
    [1,props.a,props.roleA,props.lineA,props.lineD,props.warnA,props.one],
    [2,props.b,props.roleB,props.lineB,props.lineE,props.warnB,props.two],
    [3,props.c,props.roleC,props.lineC,props.lineF,props.warnC,props.three]
  ];
  const scene=<>
    <div style={{...rect(142,72,1636,137),...flex(28,"flex-start")}}>
      <div style={{width:14,height:85,borderRadius:8,backgroundColor:O}}/>
      {label(props.title,89,960,900)}
      {pill(props.tag,206,32,W,M)}
      <div style={{...rect(1302,20,325,88),...flex(20),...pop(props.save,.44),border:"4px solid "+O,borderRadius:60,backgroundColor:W}}>
        <svg width={36} height={50} viewBox="0 0 36 50"><path d="M2 48V3H34V48L18 36Z" fill={O}/></svg>
        {label(props.keep,42,212,900,D)}
      </div>
    </div>
    {cards.map(([icon,name,role,task,output,warn,at],i)=>
      <div key={i} style={{...rect(142+i*558,264,520,642),...paper,...stack(35),...pop(at,.48),backgroundColor:C}}>
        <div style={{...flex(19),height:120}}>{logo(icon,100)}{label(name,57,327,900)}</div>
        <div style={{...flex(),width:516,height:91,backgroundColor:O}}>{label(role,51,455,900,W)}</div>
        <div style={stack(17,"flex-start")}>
          {[task,output].map((line,j)=><div key={j} style={{...flex(22,"flex-start"),width:408}}>
            <div style={{width:14,height:14,borderRadius:9,backgroundColor:E}}/>{label(line,44,372,700)}
          </div>)}
        </div>
        <div style={{...flex(19),backgroundColor:P,width:437,height:96,borderRadius:23}}>
          <svg width={39} height={39}><path d="M19 4V22 M19 33V34" fill="none" stroke={D} strokeWidth={6} strokeLinecap="round"/></svg>
          {label(warn,39,339,700,D)}
        </div>
      </div>)}
  </>;
  return <AbsoluteFill style={{fontFamily:props.font,color:K}}>{ground}{scene}</AbsoluteFill>;
}
