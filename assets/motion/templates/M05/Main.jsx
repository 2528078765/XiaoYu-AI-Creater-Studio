import React from "react";
import {useCurrentFrame,useVideoConfig} from "remotion";

const DEFAULTS = {
  "title": "两种调用，共用一笔预算",
  "note": "额度示意",
  "budget": 180,
  "useA": 64,
  "useB": 78,
  "nameA": "图像生成",
  "nameB": "视频生成",
  "balance": "剩余",
  "unit": "点",
  "fork": 0.55,
  "first": 1.56,
  "second": 3.36,
  "settle": 5.21,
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

 const total=Math.round(cut(props.budget,99999)),u=Math.round(cut(props.useA,total)),v=Math.round(cut(props.useB,total-u));
 const parts=[props.first,props.second].map((at,i)=>Math.round([u,v][i]*(1-(1-raw(at,1.23))**2))),remain=total-parts[0]-parts[1];
 const ratio=remain/Math.max(1,total),sum=e(props.settle);
 const scene=<div>
 {under(110,756,678,105)}
 <svg style={box(0,0,1920,980)}>
 {many(2,i=>{
 const y=397+295*i,at=[props.first,props.second][i],path="M639 545H842Q907 545 907 "+(i?611:479)+"V"+(i?628:461)+"Q907 "+y+" 975 "+y+"H1280";
 const travel=raw(at-.45,1.7);
 return <g key={i} fill="none" strokeLinecap="round">
 <path d={path} stroke="#c9c3bb" strokeWidth="49"/><path d={path} stroke="#ede8e0" strokeWidth="44"/>
 <path d={path} stroke={a} strokeWidth="26" strokeDasharray="820 1000" strokeDashoffset={820*(1-e(props.fork,.94))} opacity={time<at?.35:1}/>
 <path d={path} stroke="white" strokeWidth="9" strokeDasharray="28 78" strokeDashoffset={-travel*685} opacity={Math.sin(Math.PI*travel)}/>
 </g>})}</svg>
 <div style={box(162,272,546,546,metal,300,{boxShadow:shadow})}>
 <div style={box(16,16,514,514,paper,300,{boxShadow:"inset 0 5px 14px #94837055"})}/>
 <svg style={box(0,0,546,546)} viewBox="0 0 546 546">
 {many(61,i=><path key={i} transform={"rotate("+(-135+i*4.5)+" 273 273)"} d={"M273 44V"+(i%5?67:84)} stroke={i<ratio*61?a:"#d6cfc6"} strokeWidth="9" strokeLinecap="round"/>)}
 </svg>
 {txt(props.balance,77,95,392,85,45,muted,600)}
 {txt(remain,75,162,396,192,146,d,900)}
 {txt("/ "+total+" "+props.unit,109,350,328,87,42,muted,600)}
 </div>
 {parts.map((val,i)=>{
 const at=[props.first,props.second][i],q=e(at),s=raw(at,1.23);
 return <div key={i} style={box(1204,288+295*i,512,218,paper,107,{boxShadow:lip})}>
 <div style={box(16,16,186,186,metal,105,{transform:"rotate("+(s*270)+"deg)"})}>
 <div style={box(11,11,164,164,q>.1?warm:"#e4ded7",100,{boxShadow:"inset 0 3px 7px #574f403d"})}/>
 <div style={box(37,82,112,22,white,16,{boxShadow:"0 5px 6px #80350666"})}/>
 </div>
 {txt(i?props.nameB:props.nameA,217,28,246,64,40,muted,600)}
 {txt(val+" "+props.unit,212,85,267,105,63)}
 </div>})}
 {txt(parts[0]+" + "+parts[1]+" + "+remain+" = "+total+" "+props.unit,630,845,1040,99,58,d,800,"center",{opacity:sum})}
 </div>;
 return <div style={box(0,0,1920,1080,props.transparentBackground?"transparent":"radial-gradient(ellipse at 42% 29%,white 3%,"+props.bg+" 86%)",0,{fontFamily:props.font,overflow:"hidden"})}>
 {title}{scene}</div>
}
