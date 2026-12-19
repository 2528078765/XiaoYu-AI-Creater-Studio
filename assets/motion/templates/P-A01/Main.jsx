// 工具名双拍主题签 ｜ 左下角介绍主角，3.34秒换副标题。换工具名和两句用途。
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
export default function Theme(){
 const frame=useCurrentFrame(),{fps}=useVideoConfig(),time=frame/fps;
 const p=show(time,0),swap=show(time,3.34,.25);
 return <Stage opacity={p*(1-show(time,7.32,.27))}><g transform={`translate(${88-(1-p)*24} 724)`}>
 <Glass w={495} h={125}/><rect x="0" y="18" width="6" height="89" rx="3" fill={C.orange}/>
 <Txt x={29} y={57} size={51}>工具名称</Txt>
 <g opacity={1-swap}><Txt x={31} y={101} size={30}>任务管理 · 示例</Txt></g>
 <g opacity={swap}><Txt x={31} y={101} size={30}>从需求到交付</Txt></g>
 </g></Stage>}
