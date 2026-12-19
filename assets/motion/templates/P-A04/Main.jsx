// 适用人群对照 ｜ 右侧先排除再推荐，5秒第二卡出现。改Verdict里的两组人群及理由。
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
function Verdict({yes,x,y,p}){return <g opacity={p} transform={`translate(${x+23*(1-p)} ${y})`}><Glass w={420} h={132}/>{yes&&<rect width="420" height="132" rx="20" fill="none" stroke={C.orange} strokeOpacity=".78" strokeWidth="2"/>}<circle cx="49" cy="65" r="25" fill={yes?C.green:"#505761"}/><path d={yes?"M37 65 l8 8 16 -18":"M39 55l20 20m0 -20l-20 20"} stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" fill="none"/><Txt x={90} y={59} size={34}>{yes?"多 AI 写代码":"仅网页聊天"}</Txt><Txt x={90} y={102} size={29} color={yes?C.paper:C.muted}>{yes?"适合任务分工":"先用基础功能"}</Txt></g>}
export default function Audience(){const frame=useCurrentFrame(),{fps}=useVideoConfig(),time=frame/fps;return <Stage opacity={1-show(time,12.7,.3)}><Verdict x={1389} y={308} p={show(time,.1)}/><Verdict x={1400} y={459} yes p={show(time,5)}/></Stage>}
