import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";

const DEFAULTS = {
  "title": "同一个任务，额度用在哪？",
  "tag": "数据示意",
  "slot": "单次消耗",
  "before": "调整前",
  "after": "调整后",
  "saved": "相对原用量少用",
  "unit": "%",
  "initial": 100,
  "final": 20,
  "showBars": true,
  "baseAt": 0.22,
  "fall": 1.48,
  "answer": 3.12,
  "bars": 4.16,
  "seconds": 7,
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
  "shade": "#795638",
  "light": "#FFB58D",
  "question": "？"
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
  const a=Math.max(1,Math.min(100,props.initial)),b=Math.max(0,Math.min(a,props.final));
  const n=Math.round(a-(a-b)*ease(props.fall,1.1)),cut=Math.round(100*(a-b)/a);
  const flip=props.showBars?ease(props.bars,.62):0;
  const scene=<>
    {head(props.title,props.tag)}
    <div style={{...rect(142,274,1636,606),...paper,...pop(props.baseAt,.48)}}>
      <div style={{...rect(976,78,2,450),backgroundColor:props.surfaceCream3D}}/>
      <div style={{...rect(62,0,850,606),...stack(42),opacity:1-clamp(flip*2.3),transform:"translateX("+(-flip*80)+"px)"}}>
        <div style={{...flex(48,"space-between"),width:815}}>{label(props.slot,53,450,800)}{label(n+props.unit,102,315,900,O)}</div>
        <div style={{width:820,height:96,borderRadius:26,backgroundColor:props.surfaceCream3D,position:"relative"}}>
          <div style={{...rect(0,0,8.2*n,96),backgroundColor:O,borderRadius:Math.min(26,4*n)}}/>
          {Array.from({length:9},(_,j)=><div key={j} style={{...rect(82*(j+1)-2,0,4,96),backgroundColor:W}}/>)}
        </div>
        <div style={{width:820,...flex(0,"space-between"),opacity:ease(props.fall,.24)}}>{label(props.before+"  "+a+props.unit,37,380,700,M)}{label(props.after+"  "+n+props.unit,37,380,700,D)}</div>
      </div>
      <div style={{...rect(65,12,830,568),opacity:clamp((flip-.46)/.54),transform:"translateY("+(70*(1-flip))+"px)"}}>
        <svg width={830} height={568}>
          <path d="M32 470H796" stroke={E} strokeWidth={3}/>
          <path d={"M55 "+(444-a*3.1)+"h708"} stroke={O} strokeDasharray="12 12" strokeWidth={3}/>
          {[a,b].map((v,i)=>{const x=121+i*369,y=470-v*3.1;return v===0?null:<g key={i}>
            <rect x={x} y={y} width={194} height={470-y} fill={i?O:props.light}/>
            <path d={"M"+x+" "+y+"l46 -26h194l-46 26Z"} fill={i?props.light:P}/>
            <path d={"M"+(x+194)+" "+y+"l46 -26V444l-46 26Z"} fill={i?D:O}/>
          </g>})}
        </svg>
        {[a,b].map((v,i)=><div key={i}>
          <div style={{...rect(88+i*369,349-v*3.1,290,80),...flex()}}>{label(v+props.unit,61,264,900,i?D:K)}</div>
          <div style={{...rect(88+i*369,480,290,76),...flex()}}>{label(i?props.after:props.before,40,272,700,M)}</div>
        </div>)}
      </div>
      <div style={{...rect(990,0,625,606),...stack(14)}}>
        {pill(props.saved,410,43,P,D)}
        <div style={{...flex(),height:298,...(t<props.answer?{}:pop(props.answer,.47))}}>{t<props.answer?label(props.question,219,510,900,E):label(cut+props.unit,242,575,900,D)}</div>
      </div>
    </div>
  </>;
  return <AbsoluteFill style={{fontFamily:props.font,color:K}}>{ground}{scene}</AbsoluteFill>;
}
