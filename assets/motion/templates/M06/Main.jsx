import React from "react";
import {useCurrentFrame,useVideoConfig} from "remotion";

const DEFAULTS = {
  "title": "点了提交，谁在算？",
  "note": "流程示意",
  "pc": "本地电脑",
  "gpu": "云端 GPU",
  "button": "提交任务",
  "sent": "已提交",
  "task": "渲染视频",
  "received": "结果已收到",
  "clickAt": 0.88,
  "compute": 2.07,
  "back": 4.4,
  "arrive": 5.52,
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

 const click=e(props.clickAt,.16),flight=raw(props.clickAt+.15,props.compute-props.clickAt-.15),send=1-(1-flight)**2;
 const calc=raw(props.compute,props.back-props.compute),ret=raw(props.back,props.arrive-props.back),ack=e(props.arrive,.34);
 const tap=Math.sin(Math.PI*raw(props.clickAt-.04,.24)),pointer=e(.05,props.clickAt-.05);
 const scene=<div>
 {under(68,739,882,130)}{under(1090,711,705,116)}
 <svg style={box(0,0,1920,950)}>
 <path d="M771 482H1210 M771 637H1210" fill="none" stroke="#c8c0b6" strokeWidth="8" strokeDasharray="10 15"/>
 <path d={"M771 482h"+439*send+"M1210 637h"+(-439*ret)} stroke={a} strokeWidth="9" strokeLinecap="round"/>
 <path d="M1087 462L1110 482L1087 502 M923 617L900 637L923 657" stroke={d} strokeWidth="10" strokeLinejoin="round" strokeLinecap="round" fill="none"/>
 </svg>
 <div style={box(162,311,640,459,"linear-gradient(135deg,#908e8b,#3e4044 45%,#222325)",36,{boxShadow:shadow,border:"4px solid #999"})}>
 <div style={box(20,22,592,410,paper,19)}>
 {many(3,i=><div key={i} style={box(23+i*24,21,13,13,i?"#d7d1c9":a,9)}/>)}
 <div style={box(0,53,592,2,"#ded7cf")}/>
 {txt(props.task,41,64,510,107,65)}
 <div style={box(89,251,414,110,click>.5?"#efe8df":warm,24,{boxShadow:tap>.4?"inset 0 4px 6px #0002":shadow,transform:"scale("+(1-tap*.075)+")"})}>
 {txt(ack>.05?props.received:click>.5?props.sent:props.button,21,0,372,110,47,click>.5?d:white)}
 </div>
 {ack>0&&<div style={box(262,174,68,68,a,"50%",{opacity:ack,transform:"translateY("+(-11*ack)+"px)"})}>{check(9,9,50)}</div>}
 </div></div>
 <div style={box(77,755,812,39,metal,"6px 6px 30px 30px",{boxShadow:"0 7px 5px #70625666"})}><div style={box(314,0,184,16,"#79756e","0 0 18px 18px")}/></div>
 <svg style={box(560+(1-pointer)*182,636+(1-pointer)*212,81,92,"transparent",0,{opacity:1-e(props.clickAt+.16,.48),transform:"scale("+(1-tap*.2)+")"})}><path d="M6 6L69 51L42 55L56 79L42 86L28 61L8 79Z" fill={d} stroke="white" strokeWidth="5" strokeLinejoin="round"/></svg>
 <svg style={box(1110,265,710,543)} viewBox="0 0 710 543">
 <defs><linearGradient id="cloud" x2=".35" y2="1"><stop stopColor="white"/><stop offset=".64" stopColor="#faf9f7"/><stop offset="1" stopColor="#dbd6cf"/></linearGradient></defs>
 {many(2,i=><path key={i} transform={"translate(0 "+(i?0:14)+")"} d="M156 459C-20 459 -39 198 139 185C155 -12 465 -40 506 162C721 115 778 459 554 459Z" fill={i?"url(#cloud)":"#c2b9ad"} stroke={i?"#e5e1db":"#c2b9ad"} strokeWidth="3"/>)}
 </svg>
 <div style={box(1275,448,370,224,"linear-gradient(138deg,#565452,#252423)",23,{boxShadow:lip})}>
 {many(2,j=><div key={j} style={box(21+169*j,23,157,157,"#171615","50%",{transform:"rotate("+(calc*1090+j*12)+"deg)"})}>
 {many(9,i=><div key={i} style={box(65,8,37,68,metal,"100% 23% 80% 12%",{transformOrigin:"13px 70px",transform:"rotate("+i*40+"deg)"})}/>)}
 <div style={box(55,55,47,47,warm,26)}/></div>)}
 <div style={box(26,195,318,11,"#77716c",7)}><div style={box(0,0,318*calc,11,a,6)}/></div>
 </div>
 {txt(props.pc,139,821,680,102,53)}{txt(props.gpu,1156,821,610,102,53)}
 {many(2,i=>{
 const t=i?ret:flight;
 return t>0&&t<1?<div key={i} style={box(739+440*(i?1-ret:send),447+i*155,70,70,warm,15,{boxShadow:shadow})}>
 {i?check(9,9,52):many(3,j=><div key={j} style={box(14,16+15*j,41,6,white,4)}/>)}</div>:null})}
 </div>;
 return <div style={box(0,0,1920,1080,props.transparentBackground?"transparent":"radial-gradient(ellipse at 42% 29%,white 3%,"+props.bg+" 86%)",0,{fontFamily:props.font,overflow:"hidden"})}>
 {title}{scene}</div>
}
