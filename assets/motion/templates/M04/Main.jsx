import React from "react";
import {useCurrentFrame,useVideoConfig} from "remotion";

const DEFAULTS = {
  "title": "手里的点数，能做几条视频？",
  "note": "用量示意",
  "total": 67,
  "cost": 12,
  "unit": "点",
  "clip": "条",
  "left": "剩余",
  "launch": 0.78,
  "finish": 4.6,
  "show": 5.04,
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

 const total=Math.round(cut(props.total,9999)),cost=Math.max(1,Math.round(props.cost)),n=Math.floor(total/cost);
 const count=Math.min(n,8),slots=Math.max(4,count),w=1160/slots;
 const land=j=>count===1?props.finish:props.launch+.62+j*(props.finish-props.launch-.62)/Math.max(1,count-1);
 const done=many(count,i=>time>=land(i)?1:0).reduce((x,y)=>x+y,0),k=Math.floor(n*done/Math.max(count,1)),show=e(props.show,.6);
 const coin=(x,y,s,spin=0)=><div style={box(x-77,y-77,154,154,warm,80,{transform:"rotate("+spin+"deg) scale("+s+")",boxShadow:"0 8px 0 #c55813,0 12px 17px #86421a42,inset 0 3px 6px #fff3bd",border:"4px solid #ffbd70"})}>
 <div style={box(11,11,124,124,"transparent",70,{border:"4px solid #ffdb96"})}/>{txt(cost,18,5,110,133,62,white,900)}</div>;
 const scene=<div>
 {under(83,671,483,108)}
 {many(count-done+(total%cost?1:0),i=><div key={i} style={box(195,578-i*28,236,127,"linear-gradient(90deg,#c5500c,#ffb057 22%,#e65b0e 68%,#ffb063)", "50%",{boxShadow:"0 8px 12px #6c300f42"})}>
 <div style={box(0,-26,236,116,warm,"50%",{border:"6px solid #ffba60"})}/>
 </div>)}
 {txt(total+" "+props.unit,121,745,388,104,75)}
 {txt(cost+" "+props.unit+" / "+props.clip,606,219,1130,92,53,d,700)}
 <div style={box(569,485,1210,298,"linear-gradient(160deg,#68655e,#242424 62%,#575550)",23,{boxShadow:shadow})}>
 {many(2,j=>many(31,i=><div key={j*40+i} style={box(23+38*i,16+j*244,23,22,props.bg,4)}/>))}
 {many(slots,i=>{
 const q=i<count?e(land(i)-.04,.34):0;
 return <div key={i} style={box(31+i*w,56,w-12,186,"#e7e3dd",9,{overflow:"hidden"})}>
 <div style={box(0,0,w-12,186,warm,9,{opacity:q})}>
 <svg width={w-12} height="186"><path d={"M0 160L"+w*.42+" 72L"+w*.66+" 119L"+w+" 62V190H0Z"} fill="white" opacity=".32"/><circle cx={w*.7} cy="48" r="20" fill="#fff1ca"/></svg>
 {txt(Math.floor((i+1)*n/Math.max(1,count))||"",5,18,w-22,140,81,white,900)}
 </div></div>})}
 </div>
 {many(count,i=>{
 const t=raw(land(i)-.62,.62),x=314+(594+(i+.5)*w-314)*t,y=538-28*(count-i-1)+(590-538+28*(count-i-1))*t-119*Math.sin(Math.PI*t);
 return t>0&&t<1?<div key={i}>{coin(x,y,Math.min(1,t*6,(1-t)*8),t*335)}</div>:null})}
 {txt(k+" "+props.clip,635,790,426,148,92,a,900)}
 <div style={box(1090,826,4,79,"#d6cec3")}/>
 {txt(props.left+" "+(total-k*cost)+" "+props.unit,1113,791,608,148,62,show>.5?a:d,800,"center",{transform:"scale("+(1+.05*Math.sin(show*3.14159))+")"})}
 </div>;
 return <div style={box(0,0,1920,1080,props.transparentBackground?"transparent":"radial-gradient(ellipse at 42% 29%,white 3%,"+props.bg+" 86%)",0,{fontFamily:props.font,overflow:"hidden"})}>
 {title}{scene}</div>
}
