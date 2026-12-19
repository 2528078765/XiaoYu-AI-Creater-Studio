// 点赞收藏关注三环 ｜ 右侧三连，间隔0.42秒。换顺序时同步调icons与文字。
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
export default function CTA(){const frame=useCurrentFrame(),{fps}=useVideoConfig(),time=frame/fps;
 const icons=["M-16 -1h7l6-13q4-2 4 3l-2 8h12q5 0 3 5l-4 12H-8V0m-9 0v15h6V0","M0 -16l5 10 12 2-9 8 2 12-10-6-11 6 2-12-8-8 12-2z","M0 -16a6 6 0 1 0 .1 0M-14 12q0-11 14-11 5 0 8 2m5 0v13m-6-6h12"];
 return <Stage>{["点赞","收藏","关注"].map((s,i)=>{const p=show(time,i*.42,.32);return <g key={s} transform={`translate(1736 ${315+i*144+10*(1-p)})`} opacity={p}><circle r="50" fill={C.glass} stroke={C.orange} strokeWidth="3"/><path d={icons[i]} transform="translate(0 -9)" stroke={C.paper} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/><Txt x={0} y={32} size={20} anchor="middle">{s}</Txt></g>})}</Stage>}
