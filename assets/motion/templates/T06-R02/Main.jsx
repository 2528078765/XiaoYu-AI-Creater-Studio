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
  "surfaceCream3D": "#EFECE6",
  "edge": "#C9C4BA",
  "accentOrange": "#EE6B2F",
  "accentOrangeDeep": "#D9541E",
  "accentOrangeSoft": "#FCE6DA",
  "textDark": "#1A1C20",
  "textMuted": "#64605B",
  "grid": "#E9E5DD",
  "shade": "#795638",
  "peach": "#FFB780",
  "artA": 1,
  "artB": 2,
  "artC": 3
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
  const {surfaceWhite:W,accentOrange:O,accentOrangeDeep:D,accentOrangeSoft:P,textDark:K,textMuted:M,edge:E}=props;
  const type=(s,w=800,color=K)=>({fontSize:s,fontWeight:w,color,lineHeight:1.32,whiteSpace:"nowrap"});
  const label=(str,size,width,w=800,color=K)=> {
    const units=Array.from(String(str)).reduce((a,c)=>a+(/[ilI .]/.test(c)?.38:/[a-z0-9]/.test(c)?.67:/[A-Z]/.test(c)?.86:1.04),0);
    return <div style={type(Math.min(size,Math.floor(width/Math.max(1,units))),w,color)}>{str}</div>;
  };
  const logo=(id,size)=><div style={{width:size,height:size,borderRadius:size*.28,background:props.accentOrange,color:"white",display:"grid",placeItems:"center",fontSize:size*.6,fontWeight:800}}>{id}</div>;
  const cards=[
    [1,props.a,props.roleA,props.lineA,props.lineD,props.warnA,props.one,props.artA],
    [2,props.b,props.roleB,props.lineB,props.lineE,props.warnB,props.two,props.artB],
    [3,props.c,props.roleC,props.lineC,props.lineF,props.warnC,props.three,props.artC]
  ];
  const art=(kind,u,i)=>{
    const z=1-u, tag="folio"+i;
    const panel=(x,y,w,h,r,fill,edge="none",sw=1)=> <rect x={x} y={y} width={w} height={h} rx={r} fill={fill} stroke={edge} strokeWidth={sw}/>;
    const amber="url(#"+tag+"orange)", sheet="url(#"+tag+"ivory)";
    const rule=(x,y,w,h=8,c=E)=>panel(x,y,w,h,h/2,c);
    const pen={stroke:K,strokeWidth:3.5,strokeLinejoin:"round",strokeLinecap:"round"};
    return <svg width={450} height={270} viewBox="0 0 450 270">
      <defs>
        <linearGradient id={tag+"orange"} x1="0%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor={props.peach}/><stop offset="55%" stopColor={O}/><stop offset="100%" stopColor={D}/>
        </linearGradient>
        <linearGradient id={tag+"ivory"} x1="0%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor={W}/><stop offset="100%" stopColor={props.surfaceCream3D}/>
        </linearGradient>
        <radialGradient id={tag+"shadow"}><stop offset="0%" stopColor={props.shade} stopOpacity={.2}/><stop offset="100%" stopColor={props.shade} stopOpacity={0}/></radialGradient>
      </defs>
      <ellipse cx={226} cy={238} rx={178} ry={24} fill={"url(#"+tag+"shadow)"}/>
      {kind===1?<g transform="translate(225 136) rotate(-7)">
        <g transform={"translate(0 "+(12+z*21)+") skewX(-12)"}>
          <path d="M-135 -46 L0 -97 L135 -46V-35L0 20L-135 -35Z" fill={D} transform="translate(0 84)"/>
          <path d="M-135 -46 L0 -97 L135 -46L0 8Z" fill={amber} transform="translate(0 84)"/>
          { [44,9].map((v,k)=><g key={k} transform={"translate(0 "+(v+z*(k+1)*18)+")"}>
            <path d="M-135 -46 L0 -97 L135 -46V-34L0 20L-135 -34Z" fill={E}/>
            <path d="M-135 -46 L0 -97 L135 -46L0 8Z" fill={sheet} stroke={E} strokeWidth={1.6}/>
          </g>)}
          <g transform="matrix(1 -.38 1 .40 -95 -40)">
            {rule(0,0,81,13,O)}{rule(0,25,104,8,M)}{rule(0,44,77,8,E)}{rule(0,62,98,8,E)}
          </g>
          <path d="M68 -60L104 -46L63 -30V3L48 -10L31 -8V-45Z" fill={amber}/>
        </g>
      </g>:kind===2?<g transform="translate(222 129) rotate(6)">
        {panel(-85,-88,180,202,15,D)}
        {panel(-85,-96,180,205,15,amber)}
        <g transform={"translate("+(-12-18*z)+" "+(-10*z)+") rotate(-10)"}>
          {panel(-83,-92,172,200,12,E)}
          {panel(-83,-97,172,200,12,sheet,E,2)}
          {panel(-34,-110,75,27,8,M)}{panel(-33,-112,73,24,8,K)}
          {rule(-56,-62,99,12,K)}
          {[0,1,2].map(k=><g key={k} transform={"translate(-55 "+(-27+k*42)+")"}>
            {panel(0,0,24,24,5,k===2?W:O,k===2?E:O,2)}
            {k===2?null:<path d="M5 12L10 17L20 6" fill="none" stroke={W} strokeWidth={3.7} strokeLinecap="round"/>}
            {rule(40,8,k===1?65:79,8,E)}
          </g>)}
        </g>
        <g transform={"translate("+(90+z*45)+" "+(21-z*44)+") rotate(28)"}>
          {panel(-11,-80,22,138,4,amber)}{panel(-11,-70,22,8,0,D)}
          <path d="M-11 58H11L0 92Z" fill={props.peach}/><path d="M-4 80H4L0 92Z" fill={K}/>
        </g>
      </g>:kind===3?<g transform="translate(218 123) rotate(-5) skewX(-3)">
        {panel(-128,-79,264,184,16,E)}
        {panel(-128,-87,264,184,16,sheet,E,2.5)}
        {rule(-127,-51,261,2,E)}
        {[O,props.peach,E].map((v,k)=><circle key={k} cx={-107+17*k} cy={-68} r={5} fill={v}/>)}
        {panel(-110,-30,89,104,8,P)}
        <path d="M-110 53L-80 18L-62 38L-46 23L-21 51V68Q-21 74 -27 74H-104Q-110 74 -110 68Z" fill={amber}/>
        <circle cx={-52} cy={-5} r={12} fill={O}/>
        {rule(-2,-24,98,13,K)}{rule(-2,5,114,7,E)}{rule(-2,22,83,7,E)}
        {panel(-2,48,87,27,7,amber)}
        <g transform={"translate("+(62+42*z)+" "+(56+19*z)+") rotate(-9)"}>
          <path d="M0 0L10 66L26 48L40 77L54 70L39 42L64 39Z" fill={W} {...pen}/>
        </g>
      </g>:null}
    </svg>;
  };
  const save=ease(props.save,.48);
  return <AbsoluteFill style={{fontFamily:props.font,color:K,backgroundColor:props.transparentBackground?"transparent":props.bgLight}}>
    <div style={{...rect(68,52,1784,965),borderRadius:26,backgroundColor:W,boxShadow:"0 12px 34px "+props.shade+"12"}}>
      <div style={{...rect(74,40,1608,128),...flex(32,"flex-start")}}>
        {label(props.title,89,1060,900)}
        <div style={{...flex(17),marginTop:20}}><div style={{width:38,height:3,backgroundColor:E}}/>{label(props.tag,33,210,500,M)}</div>
      </div>
      <div style={{...rect(74,192,1636,2),backgroundColor:props.grid}}/>
      <div style={{...rect(74,190,130,6),backgroundColor:O}}/>
      <div style={{...rect(1300,53,411,113),...flex(23,"flex-end"),opacity:save,transform:"translateY("+(-16*(1-save))+"px)"}}>
        {label(props.keep,36,250,600,M)}
        <svg width={57} height={82} viewBox="0 0 57 82"><path d="M4 78V5H53V78L28 61Z" fill={O}/></svg>
      </div>
      {[1,2].map(k=><div key={k} style={{...rect(49+562*k,253,2,614),backgroundColor:props.grid}}/>)}
      {cards.map(([icon,name,role,task,output,warn,at,kind],i)=>{
        const u=ease(at,.59);
        return <div key={i} style={{...rect(49+i*562,210,562,690),...stack(0),opacity:ease(at,.32),transform:"translateY("+(38*(1-u))+"px)"}}>
          {art(kind,u,i)}
          <div style={{...flex(17),height:76}}>{logo(icon,58)}{label(name,39,356,650,M)}</div>
          <div style={{...flex(),height:113}}>{label(role,76,470,900)}</div>
          <div style={{...stack(4),height:138}}>
            {label(task,43,454,500,K)}{label(output,43,454,500,K)}
          </div>
          <div style={{...flex(15),height:76}}>
            <svg width={27} height={30}><path d="M13 1V29 M1 8L25 22 M1 22L25 8" stroke={O} strokeWidth={4}/></svg>
            {label(warn,35,410,600,D)}
          </div>
        </div>;
      })}
    </div>
  </AbsoluteFill>;
}
