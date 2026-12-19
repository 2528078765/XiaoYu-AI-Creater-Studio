import React from "react";
import {useCurrentFrame,useVideoConfig} from "remotion";

const DEFAULTS = {
  "title": "一张通行证，能做什么？",
  "note": "会员权益示意",
  "pass": "会员通行证",
  "one": "视频",
  "two": "配乐",
  "three": "算力",
  "four": "API",
  "five": "存储",
  "select": 3,
  "openAt": 0.42,
  "firstAt": 1.1,
  "gap": 0.56,
  "focusAt": 4.46,
  "accent": "#F26924",
  "ink": "#242528",
  "bg": "#F5F1EB",
  "font": "Noto Sans SC",
  "transparentBackground": false
};
const many=(n,f)=>Array.from({length:n},(_,i)=>f(i));
const box=(left,top,width,height,background="transparent",borderRadius=0,extra={})=>({position:"absolute",left,top,width,height,background,borderRadius,boxSizing:"border-box",...extra});
const center={display:"flex",alignItems:"center",justifyContent:"center"};
const white="#FFFFFF",muted="#716961",metal="linear-gradient(115deg,#aaa39b,#fff 26%,#e7e3de 48%,#938b83 68%,#fff 89%,#b1a69a)";
const paper="linear-gradient(135deg,#ffffff 22%,#fbfaf7 73%,#f1eee9)";
const shadow="0 5px 6px rgba(70,42,21,.12),0 24px 44px rgba(79,48,22,.15),0 48px 90px rgba(90,60,29,.07)";
const lip="0 2px 0 #e9e5df,0 7px 0 #d1c9be,"+shadow;
const cut=(v,m=1)=>Math.max(0,Math.min(m,v));
const units=s=>[...String(s)].reduce((a,b)=>a+(b===" "?.31:/[0-9]/.test(b)?.61:/[A-Za-z]/.test(b)?.75:1),0);
export default function Main({item}){
 const frame=useCurrentFrame(),{fps}=useVideoConfig(),time=frame/fps;
 const props={...DEFAULTS,...item.props},a=props.accent,d=props.ink;
 const raw=(at,dur=.55)=>cut((time-at)/dur);
 const e=(at,dur=.55)=>1-(1-raw(at,dur))**3;
 const warm="linear-gradient(145deg,#ffbd78,"+a+" 47%,#cf4310)";
 const txt=(s,x,y,w,h,size,color=d,weight=800,align="center",more={})=><div style={box(x,y,w,h,"transparent",0,{...center,justifyContent:align==="left"?"flex-start":align==="right"?"flex-end":"center",color,fontWeight:weight,fontSize:Math.min(size,w/Math.max(1,units(s))),lineHeight:1.3,whiteSpace:"nowrap",...more})}>{s}</div>;
 const under=(x,y,w,h,alpha=.22)=><div style={box(x,y,w,h,"radial-gradient(ellipse,rgba(81,47,15,"+alpha+"),transparent 70%)","50%")}/>;
 const check=(x,y,w,c=white)=><svg style={box(x,y,w,w)} viewBox="0 0 60 60"><path d="M10 31 L24 44 L51 16" fill="none" stroke={c} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round"/></svg>;
 const enter=e(-.09,.78);
 const title=<div style={box(140,92,1640,130,"transparent",0,{transform:"translateY("+(1-enter)*26+"px)"})}>
   <div style={box(0,28,13,74,warm,7)}/>{txt(props.title,44,0,1290,130,78,d,900,"left")}
   {txt(props.note,1320,12,320,105,32,muted,600,"right")}
 </div>;

 const open=e(props.openAt,.95),focus=e(props.focusAt,.72),sel=cut(Math.round(props.select)-1,4);
 const mark=i=><svg style={box(0,0,214,214)} viewBox="0 0 200 200">
  <defs>
   <linearGradient id={"o"+i} x1="0%" x2="70%" y1="0%" y2="100%"><stop stopColor="#ffbc73"/><stop offset=".54" stopColor={a}/><stop offset="1" stopColor="#d7430a"/></linearGradient>
   <linearGradient id={"g"+i} x2=".75" y2="1"><stop stopColor="#726d69"/><stop offset=".65" stopColor="#302f30"/><stop offset="1" stopColor="#141515"/></linearGradient>
  </defs>
  {i===0?<g transform="rotate(-7 100 100)">
   <rect x="14" y="54" width="172" height="126" rx="21" fill="#a33409"/><rect x="14" y="46" width="172" height="126" rx="21" fill="url(#o0)"/>
   <g transform={"rotate("+(-14+14*focus)+" 18 62)"}><rect x="14" y="30" width="172" height="36" rx="9" fill="url(#g0)"/>{many(4,j=><path key={j} transform={"translate("+j*39+" 0)"} d="M23 34h20l17 28H40Z" fill="#fff6ed"/>)}</g>
   <path d="M85 88 Q85 81 92 84 L132 107 Q139 111 132 116 L92 140 Q85 143 85 136Z" fill="white"/></g>
   :i===1?<g transform={"rotate("+time*39+" 100 100)"}>
    <circle cx="100" cy="104" r="86" fill="#151411"/><circle cx="100" cy="100" r="86" fill="url(#g1)"/>
    {many(9,j=><circle key={j} cx="100" cy="100" r={44+j*4.5} fill="none" stroke="#aaa" strokeWidth="1.3" opacity=".37"/>)}
    <path d="M97 100L25 59Q42 30 64 24ZM104 99L176 139Q155 171 133 178Z" fill="white" opacity=".18"/>
    <circle cx="100" cy="100" r="40" fill="url(#o1)"/><circle cx="100" cy="100" r="9" fill="white"/></g>
   :i===2?<g>
    {many(4,j=><g key={j} transform={"rotate("+90*j+" 100 100)"}>{many(7,k=><rect key={k} x={40+k*18} y="6" width="11" height="35" rx="4" fill="#b9aaa0"/>)}</g>)}
    <rect x="24" y="28" width="152" height="152" rx="25" fill="#211f1e"/><rect x="24" y="21" width="152" height="152" rx="25" fill="url(#g2)"/>
    <rect x="42" y="39" width="116" height="116" rx="17" fill="url(#o2)"/>
    {many(9,j=><rect key={j} x={57+j%3*31} y={54+Math.floor(j/3)*31} width="24" height="24" rx="5" fill="white" opacity={.35+.6*cut((time-props.focusAt)*10-j)}/>)}</g>
   :i===3?<g fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="23">
    <path d="M60 49L12 100L60 151M140 49L188 100L140 151" stroke="url(#g3)"/><path d="M118 35L82 165" stroke={a}/></g>
   :<g>{many(3,j=><g key={j} transform={"translate(0 "+(-j*48)+")"}><path d="M22 112V156A78 28 0 0 0 178 156V112Z" fill={j===2?"url(#o4)":"url(#g4)"}/><ellipse cx="100" cy="112" rx="78" ry="28" fill={j===2?"#ffb567":"#aca39b"}/><circle cx="145" cy="157" r="6" fill="white"/></g>)}</g>}
 </svg>;
 const h=178+380*open;
 const scene=<div style={box(142,554-h/2+70*(1-enter),1636,h,paper,44,{boxShadow:lip,overflow:"hidden",transform:"scale("+(.56+.44*open)+") rotate("+(-4*(1-open))+"deg)"})}>
  <div style={box(0,0,1636,174,warm,0,{overflow:"hidden"})}>
   {many(15,j=><div key={j} style={box(435+j*24,-100,720,375,"transparent","50%",{border:"2px solid #ffffff45",transform:"rotate(-18deg)"})}/>)}
   {txt(props.pass,70,0,490,174,66,white,900,"left")}
   {many(42,j=><div key={j} style={box(1300+j*6,47,j%3===1?2:4,80,"white",0,{opacity:.86})}/>)}
  </div>
  {many(2,j=><div key={j} style={box(j*1636-32,142,64,64,props.bg,32,{boxShadow:"inset 0 6px 9px #482a1829"})}/>)}
  {[props.one,props.two,props.three,props.four,props.five].map((s,i)=>{
    const q=e(props.firstAt+i*props.gap,.58),f=i===sel?focus:0,b=i===sel?0:focus;
    return <div key={i} style={box(103+i*304,218+(1-q)*59+b*12-f*8,214,315,"transparent",0,{opacity:q*(1-b*.62),transform:"scale("+(1+.17*f-.16*b-.35*(1-q))+")"})}>
     {under(-22,165,256,62)}{mark(i)}
     {txt(s,-16,213,246,82,46,f>.5?a:d)}
     <div style={box(107-55*f,296,110*f,8,a,5)}/>
    </div>
  })}
 </div>;
 return <div style={box(0,0,1920,1080,props.transparentBackground?"transparent":"radial-gradient(ellipse at 42% 29%,white 3%,"+props.bg+" 86%)",0,{fontFamily:props.font,overflow:"hidden"})}>
 {title}{scene}</div>
}
