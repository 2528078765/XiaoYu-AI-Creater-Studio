// 多按钮依次框选 ｜ 分步演示，0.27秒减速描边。binds每行是起止秒、左上角、宽高，按新录屏定位。
import React from "react"
import {useCurrentFrame,useVideoConfig} from "remotion"
const binds=[[0,2,530,440,370,112],[2.2,4.5,1060,440,318,112]]
export default function Mark(){
 const frame=useCurrentFrame(),{fps}=useVideoConfig(),t=frame/fps
 const a=binds.find(row=>row[0]<=t&&row[1]>t)
 if(!a)return null
 const [start,end,x,y,w,h]=a,q=Math.min(1,(t-start)/.27)
 return <svg width="1920" height="1080" style={{position:"absolute",opacity:Math.min(1,(end-t)/.13)}}>
 <rect x={x} y={y} width={w} height={h} rx={Math.min(21,h/2)} fill="none" stroke="#EE6B2F" strokeWidth="4" pathLength="1" strokeDasharray="1" strokeDashoffset={(1-q)**2}/></svg>
}
