import React from "react";
import {useCurrentFrame,useVideoConfig} from "remotion";

const DEFAULTS = {
  "title": "哪一档够用？",
  "note": "档位示意",
  "a1": "轻量",
  "a2": "标准",
  "a3": "进阶",
  "b1": "偶尔试试",
  "b2": "每周创作",
  "b3": "团队协作",
  "target": 2,
  "rise1": 0.22,
  "rise2": 1.34,
  "rise3": 2.46,
  "spot": 4.02,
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

 const spot=e(props.spot,.95),idx=cut(Math.round(props.target)-1,2);
 const scene=<div>
 {under(115,745,1720,246,.29)}
 <div style={box(35+idx*476,177,840,799,"radial-gradient(ellipse,#ffbe79 0%, transparent 69%)",0,{opacity:spot*.45})}/>
 {many(3,j=>{
 const i=2-j,q=e([props.rise1,props.rise2,props.rise3][i],.85),x=182+i*480;
 const f=idx===i?spot:0,b=spot-f,h=38+q*(156+i*138)+32*f;
 return <div key={i} style={box(x,877-h,478,h,"transparent",0,{opacity:1})}>
 <svg width="620" height={h+100} style={box(0,-91,620,h+100)}>
 <defs><linearGradient id={"stone"+i} x2=".92" y2=".68"><stop stopColor="white"/><stop offset=".83" stopColor="#ece6df"/><stop offset="1" stopColor="#e2d9d0"/></linearGradient>
 <linearGradient id={"sun"+i} x2=".65" y2="1"><stop stopColor="#ffac58"/><stop offset=".58" stopColor={a}/><stop offset="1" stopColor="#da4812"/></linearGradient></defs>
 <path d={"M0 91L126 4H602L478 91Z"} fill={f>.35?"#ffbd7b":"white"}/>
 <path d={"M478 91L602 4v"+h+"l-124 87Z"} fill={f>.35?"#bf461a":"#c6bcb1"}/>
 <rect x="0" y="91" width="478" height={h} fill={"url(#stone"+i+")"}/>
 <rect x="0" y="91" width="478" height={h} fill={"url(#sun"+i+")"} opacity={f}/>
 <path d="M0 91H478L602 4" fill="none" stroke="white" strokeWidth="4"/>
 </svg>
 <div style={box(0,0,478,h,"transparent",0,{opacity:cut((q-.88)*9)*(1-.4*b)})}>
 {txt([props.a1,props.a2,props.a3][i],32,25,414,80,66,f>.45?white:d)}
 {txt([props.b1,props.b2,props.b3][i],32,95,414,68,39,f>.45?white:muted,500)}
 {many(i+1,k=><div key={k} style={box(221-30*i+60*k,h-21,36,7,f>.45?white:a,4)}/>)}
 </div>
 {under(97,-81,393,81,.28*q)}
 <div style={box(238,-143-45*(1-q)-16*f,119,119,warm,72,{opacity:q*(1-b*.54),boxShadow:"inset 0 4px 6px #ffdda3, inset -5px -12px 15px #ac320970,0 13px 17px #7a300e40",transform:"scale("+(q+f*.18)+")"})}>
 {f>.6?check(22,22,75):txt(i+1,0,-1,119,119,68,white)}
 </div>
 </div>})}
 </div>;
 return <div style={box(0,0,1920,1080,props.transparentBackground?"transparent":"radial-gradient(ellipse at 42% 29%,white 3%,"+props.bg+" 86%)",0,{fontFamily:props.font,overflow:"hidden"})}>
 {title}{scene}</div>
}
