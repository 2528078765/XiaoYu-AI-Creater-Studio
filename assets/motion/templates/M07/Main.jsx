import React from "react";
import {useCurrentFrame,useVideoConfig} from "remotion";

const DEFAULTS = {
  "title": "加一个文件，还剩多少空间？",
  "note": "共享容量示意",
  "total": 120,
  "photo": 29,
  "video": 42,
  "other": 18,
  "file": 16,
  "unit": "GB",
  "a1": "图像",
  "a2": "视频",
  "a3": "其他",
  "free": "可用",
  "fail": "空间不足",
  "split": 0.38,
  "drop": 2.76,
  "merge": 3.8,
  "sum": 5.15,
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

 const total=Math.max(1,Math.round(props.total)),ph=Math.round(cut(props.photo,total)),vi=Math.round(cut(props.video,total-ph)),oth=Math.round(cut(props.other,total-ph-vi));
 const spare=total-ph-vi-oth,file=Math.max(0,Math.round(props.file)),ok=file<=spare;
 const t=raw(props.drop,props.merge-props.drop),insert=e(props.merge,.9),ack=e(props.sum),inc=ok?Math.round(insert*file):0;
 const q=e(props.split,1.35),amounts=[ph,vi+inc,oth,spare-inc],colors=["#5e5248",a,"#bba58f","#f2ede6"],names=[props.a1,props.a2,props.a3,props.free],unit=props.unit;
 const endX=244+1416*(ph+vi)/total;
 const scene=<div>
 {under(90,673,1740,193,.29)}
 <div style={box(176,485,1568,244,"linear-gradient(90deg,#ada499,#ece7e1 4%,#c4bcb3 84%,#a89f95)",65,{boxShadow:shadow})}>
 <div style={box(0,-52,1568,249,paper,64,{boxShadow:"0 5px 8px #5e50473b",border:"4px solid white"})}/>
 <div style={box(64,7,1440,138,"#c7beb2",27,{boxShadow:"inset 0 7px 16px #4c311961"})}>
 <div style={box(12,12,1416,114,colors[3],19,{overflow:"hidden"})}>
 {amounts.map((n,i)=><div key={i} style={box(1416*q*amounts.slice(0,i).reduce((x,y)=>x+y,0)/total,0,1416*q*n/total,114,colors[i],0,{borderRight:n*q>0?"4px solid #fff":"none"})}>
 <div style={box(0,0,"100%","100%","linear-gradient(#ffffff45,transparent 34%,#5c422512 85%,#3f220d29)")}/>
 </div>)}</div></div>
 {many(4,i=><div key={i} style={box(1247+47*i,209,28,14,i===3?a:"#948779",8)}/>)}
 </div>
 <div style={box(213,255,452,137,"transparent",0,{opacity:q})}>
 {txt(total+" "+unit,0,0,442,137,80,d,900,"left")}</div>
 <div style={box(1145,255,558,137,"transparent",0,{opacity:q})}>
 {txt(!ok&&insert>.1?props.fail:props.free+" "+amounts[3]+" "+unit,0,0,558,137,72,a,900,"right")}</div>
 <div style={box(831+(endX-951)*t*t,251+(ok?245*t*t:70*Math.sin(t*Math.PI)),240,166,warm,20,{opacity:e(props.drop-.78,.44)*(ok?1-insert:1),boxShadow:shadow,transform:"scale("+(ok?1-t*.43:1)+") rotate("+(-6+6*t)+"deg)"})}>
 <svg style={box(86,10,70,76)}><path d="M12 8 L65 38 L12 68Z" fill="white"/></svg>
 {txt("+ "+file+" "+unit,10,74,220,87,40,white)}
 </div>
 {names.map((name,i)=><div key={i} style={box(226+382*i,775,334,146,"transparent",0,{opacity:e(props.split+i*.19)})}>
 <div style={box(6,22,35,35,colors[i],10,{border:i===3?"3px solid #c9bdae":"none"})}/>
 {txt(name,59,3,265,65,39,muted,600,"left")}
 {txt(amounts[i]+" "+unit,56,61,274,82,52,i===3&&ack>.3?a:d,800,"left")}
 </div>)}
 </div>;
 return <div style={box(0,0,1920,1080,props.transparentBackground?"transparent":"radial-gradient(ellipse at 42% 29%,white 3%,"+props.bg+" 86%)",0,{fontFamily:props.font,overflow:"hidden"})}>
 {title}{scene}</div>
}
