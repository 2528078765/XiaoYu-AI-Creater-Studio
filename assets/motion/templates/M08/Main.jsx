import React from "react";
import {useCurrentFrame,useVideoConfig} from "remotion";

const DEFAULTS = {
  "title": "这份会员，你用上了多少？",
  "note": "金额示意",
  "label": "本月使用记录",
  "sum": "已用权益估值",
  "note2": "只算用过的项目，估值不等于省下的钱",
  "skip": "未用",
  "unit": "元",
  "n1": "生成短片",
  "n2": "配乐授权",
  "n3": "云端运算",
  "n4": "文件存储",
  "v1": 26,
  "v2": 15,
  "v3": 18,
  "v4": 9,
  "used1": true,
  "used2": false,
  "used3": true,
  "used4": true,
  "first": 0.67,
  "gap": 1.17,
  "close": 5.32,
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

 const labels=[props.n1,props.n2,props.n3,props.n4],flags=[props.used1,props.used2,props.used3,props.used4],values=[props.v1,props.v2,props.v3,props.v4].map(v=>Math.round(cut(v,9999)*100)/100);
 const at=i=>props.first+i*props.gap,entries=values.filter((v,i)=>flags[i]&&time>=at(i)+.08);
 const amount=Math.round(entries.reduce((x,y)=>x+y,0)*100)/100;
 const close=e(props.close),eq=entries.join(" + ");
 const scene=<div>
 <div style={box(153,277,701,88,metal,42,{boxShadow:shadow})}><div style={box(33,25,635,31,"#514d49",25)}/></div>
 <div style={box(201,315,604,565,paper,0,{boxShadow:shadow,transformOrigin:"50% 0%",transform:"scaleY("+enter+")"})}>
 <div style={box(0,0,604,49,"linear-gradient(#42281343,transparent)")}/>
 {txt(props.label,40,25,524,96,53,d,800,"center",{opacity:cut(enter*4-3)})}
 <div style={box(39,125,526,3,"transparent",0,{borderTop:"4px dashed #d0c8bf"})}/>
 {many(4,i=>{
 const q=e(at(i),.44),active=flags[i];
 return <div key={i} style={box(34,142+98*i+25*(1-q),536,96,"transparent",0,{opacity:q})}>
 <div style={box(8,24,48,48,active?a:"#d4cfc9",24)}>{active?check(3,3,42):<div style={box(10,21,28,6,white,4)}/>}</div>
 {txt(labels[i],77,0,256,96,42,active?d:muted,600,"left")}
 {txt(active?values[i]+" "+props.unit:props.skip,336,0,183,96,42,active?d:muted,700,"right")}
 </div>})}
 {many(24,i=><div key={i} style={box(4+i*25,555,18,18,"#f4f1eb",1,{transform:"rotate(45deg)"})}/>)}
 </div>
 <div style={box(975,326,782,525)}>
 {txt(props.sum,0,0,780,75,47,d,700,"left")}
 {txt(eq,0,92,780,104,68,d,800,"left")}
 <div style={box(0,216,766,5,"#d8cabc",5)}/><div style={box(0,216,766*close,5,a,5)}/>
 {txt(amount+" "+props.unit,0,223,778,228,151,a,900,"left",{transformOrigin:"0% 50%",transform:"scale("+(1+.06*Math.sin(Math.PI*close)) +")"})}
 {txt(props.note2,0,451,789,95,37,muted,600,"left")}
 </div>
 </div>;
 return <div style={box(0,0,1920,1080,props.transparentBackground?"transparent":"radial-gradient(ellipse at 42% 29%,white 3%,"+props.bg+" 86%)",0,{fontFamily:props.font,overflow:"hidden"})}>
 {title}{scene}</div>
}
