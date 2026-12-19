// 宿主用 30 fps。usage 设 459 帧（15.3 秒），settings 设 102 帧（3.4 秒）。切换 scene 后请同步调整宿主总帧数。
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
function Focus({x,y,w,h}){return <><defs><mask id="window"><rect width="1920" height="1080" fill="white"/><rect x={x} y={y} width={w} height={h} rx="13" fill="black"/></mask></defs><rect width="1920" height="1080" fill="rgba(132,79,30,.14)" mask="url(#window)"/><rect x={x} y={y} width={w} height={h} rx="13" fill="none" stroke={C.orange} strokeOpacity=".16" strokeWidth="10"/><rect x={x} y={y} width={w} height={h} rx="13" fill="none" stroke={C.orange} strokeWidth="3"/></>}
function Tag({x,y,w,lines,color,path,dot,p}){const h=lines.length===2?96:65;return <g opacity={p}><path d={path} stroke={color} strokeWidth="3" strokeDasharray="900" strokeDashoffset={900*(1-p)} fill="none"/><circle cx={dot[0]} cy={dot[1]} r="13" fill={color} opacity=".23"/><circle cx={dot[0]} cy={dot[1]} r="6" fill={color}/><g transform={`translate(${x} ${y+(1-p)*6})`}><rect width={w} height={h} rx={h/2} fill={C.white}/><circle cx="28" cy={h/2} r="6" fill={color}/>{lines.map((s,i)=><Txt key={s} x={48} y={lines.length===2?39+35*i:43} size={lines.length===2?27:31} color={C.panel}>{s}</Txt>)}</g></g>}
export default function Callout({item}){const frame=useCurrentFrame(),{fps}=useVideoConfig(),time=frame/fps;
 const settings=item?.props?.scene==="settings",end=settings?3.4:15.3,entry=show(time,settings ? .27 : 0,.25);
 // 以新画面为准，框和线端示例均为虚构。
 return <Stage opacity={entry*(1-show(time,end-.15,.15))}>{settings?<><Focus x={910} y={390} w={500} h={190}/><Tag x={240} y={238} w={430} lines={["打开设置面板","核对当前选项"]} color={C.green} path="M1060 450 L877 285 L670 285" dot={[1060,450]} p={show(time,.32)}/></>:<><Focus x={430} y={410} w={1050} h={280}/>{time<10?<Tag x={600} y={216} w={434} lines={["第一步 · 选中目标"]} color={C.blue} path="M620 534 L760 280" dot={[620,534]} p={show(time,1.3)*(1-show(time,9.64,.16))}/>:null}<Tag x={790} y={216} w={434} lines={["第二步 · 检查结果"]} color={C.orange} path="M1230 534 L1100 280" dot={[1230,534]} p={show(time,9.8)}/></>}</Stage>}
