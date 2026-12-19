import React from "react";
import {useCurrentFrame,useVideoConfig} from "remotion";

const DEFAULTS = {
  "title": "试用到哪天？哪天扣费？",
  "note": "日期示意",
  "date1": "06.18",
  "date2": "06.25",
  "date3": "06.26",
  "l1": "开始试用",
  "l2": "试用截止",
  "l3": "续费日",
  "remind": "到期前，先看自动续费设置",
  "start": 0.35,
  "end": 2.1,
  "bell": 3.23,
  "renew": 4.85,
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

 const ticks=[props.start,props.end,props.renew],labels=[props.l1,props.l2,props.l3],dates=[props.date1,props.date2,props.date3];
 const current=time<props.end+.26?0:time<props.renew+.26?1:2;
 const reminder=e(props.bell,.44),reach=e(props.end-.72,.88)+e(props.renew-.72,.88);
 const scene=<div>
 {under(115,812,737,137)}
 <div style={box(190,326,590,496,paper,40,{boxShadow:lip,transform:"rotate("+(-4*enter)+"deg)"})}>
 {many(3,j=><div key={j} style={box(0,-j*9,590,486,paper,40,{boxShadow:"0 3px 6px #65412940"})}/>)}
 {many(3,j=>{
 const i=2-j,z=i===2?0:raw(ticks[i+1],.52),scale=Math.cos(z*1.57);
 return z>=1?null:<div key={i} style={box(0,-28,590,484,paper,40,{boxShadow:"0 4px 8px #75462530",transformOrigin:"50% 0%",transform:"scaleY("+scale+")",overflow:"hidden"})}>
 <div style={box(0,0,590,140,warm)}/>{txt(labels[i],65,21,460,110,54,white)}
 {txt(dates[i],30,165,530,260,156,d,900)}
 <div style={box(0,420,590,64,"linear-gradient(transparent,#bbab9366)",0,{opacity:z})}/>
 </div>})}
 {many(2,i=><div key={i} style={box(91+i*365,-70,37,94,metal,21,{boxShadow:"0 6px 8px #55260077"})}/>)}
 </div>
 <div style={box(927,374,784,15,"#dfd9d1",8)}/><div style={box(927,374,392*reach,15,warm,8)}/>
 {ticks.map((v,i)=>{
 const on=e(v,.4),x=927+392*i;
 return <div key={i} style={box(x-142,328,284,290)}>
 <div style={box(112,24,60,60,on>.05?a:"#ded7cf","50%",{border:"8px solid white",boxShadow:"0 5px 14px #49260630",transform:"scale("+(1+.32*(i===current?on:0))+")"})}/>
 {txt(labels[i],0,113,284,68,43,on>.2?d:muted,600)}
 {txt(dates[i],0,184,284,90,66,i===current?a:d,900,"center",{opacity:.3+.7*on})}
 </div>})}
 <div style={box(883,679+35*(1-reminder),877,125,"#fff0dc",60,{opacity:reminder,border:"2px solid "+a})}>
 <svg style={box(39,22,78,78,"transparent",0,{transform:"rotate("+Math.sin((time-props.bell)*25)*(1-e(props.bell,1))*24+"deg)"})} viewBox="0 0 80 80"><path d="M32 15a8 8 0 0 1 16 0Q63 20 63 43L73 60H7L17 43Q17 20 32 15ZM30 65h20a10 10 0 0 1-20 0Z" fill={a}/></svg>
 {txt(props.remind,126,0,704,120,43)}
 </div>
 </div>;
 return <div style={box(0,0,1920,1080,props.transparentBackground?"transparent":"radial-gradient(ellipse at 42% 29%,white 3%,"+props.bg+" 86%)",0,{fontFamily:props.font,overflow:"hidden"})}>
 {title}{scene}</div>
}
