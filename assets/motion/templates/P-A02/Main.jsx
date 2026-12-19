// 四工具倾斜浮卡 ｜ 右侧逐个点名，1、2.7、3.4、4.4秒入场，5.8秒加角标。改cards和角标，序号不代表品牌。
import React from "react";
import {useCurrentFrame,useVideoConfig,spring} from "remotion";
const XIAOYU_TOKENS={dark:"#0A0B0E",panel:"#121622",glass:"rgba(255,253,248,0.98)",orange:"#EE6B2F",ember:"#D9541E",blue:"#D54B0E",ice:"#8BB4F8",green:"#EE6B2F",white:"#FFFFFF",paper:"#28231F",muted:"#726256"};
const C=XIAOYU_TOKENS;
const clamp=v=>Math.min(1,Math.max(0,v));
const ease=v=>{const p=clamp(v);return p*p*(3-2*p)};
const show=(time,at,span=.32)=>ease((time-at)/span);
const font="Noto Sans SC";
function Stage({children,opacity=1}){return <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{fontFamily:font,display:"block",overflow:"hidden"}}><g opacity={opacity}>{children}</g></svg>}
function Txt({x,y,children,size=32,color=C.paper,weight=600,anchor="start"}){return <text x={x} y={y} fontFamily={font} fontSize={size} fontWeight={weight} fill={color} textAnchor={anchor}>{children}</text>}
function Glass({w,h,r=20}){return <rect width={w} height={h} rx={r} fill={C.glass} stroke="#F6C9A9" strokeWidth="2"/>}
function Mark({i}){return <><circle r="28" fill="#FCE6DA"/><Txt x={0} y={9} color={C.ember} anchor="middle" size={24}>0{i+1}</Txt></>}
export default function ToolCards(){const frame=useCurrentFrame(),{fps}=useVideoConfig(),time=frame/fps;
 const cards=[["工具甲",1,-5],["设计组",2.7,4],["工具丙",3.4,-4],["工具丁",4.4,5]];
 return <Stage opacity={1-show(time,9.5,.3)}>{cards.map(([name,at,angle],i)=>{
 const p=spring({frame:Math.max(0,(time-at)*fps),fps,config:{stiffness:190,damping:17,mass:.7}});
 const b=show(time,5.8,.25),x=1424+(i%2)*14,y=228+135*i+4*Math.sin(2.3*time+i);
 return <g key={name} opacity={show(time,at,.16)} transform={`translate(${x+(1-p)*40} ${y}) rotate(${angle} 172 46)`}>
 <Glass w={343} h={91}/><g transform="translate(47 45)"><Mark i={i}/></g><Txt x={89} y={57} size={34}>{name}</Txt>
 {i===0&&<g opacity={b} transform={`translate(149 ${-16-6*b})`}><rect width="184" height="38" rx="18" fill={C.ember}/><Txt x={92} y={27} color="#fff" anchor="middle" size={24}>重点工具</Txt></g>}</g>})}</Stage>}
