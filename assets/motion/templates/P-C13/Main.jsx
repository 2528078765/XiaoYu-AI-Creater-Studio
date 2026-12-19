// 单按钮圆角描边 ｜ 单点提示，0.24秒匀速描完。改target位置、尺寸及圆角。
import React from 'react'
import {useCurrentFrame,useVideoConfig} from 'remotion'
const target={x:760,y:490,width:400,height:100,rx:29}
export default function Focus(){
 const frame=useCurrentFrame(),{fps}=useVideoConfig(),t=frame/fps
 const s=x=>Math.min(1,Math.max(0,x)),p=s(t/.24)
 return <svg width="1920" height="1080" style={{position:'absolute',opacity:s((1.7-t)/.12)}}>
 <rect {...target} stroke="#EE6B2F" strokeWidth="4" fill="none" pathLength="1" strokeDasharray="1" strokeDashoffset={1-p}/>
</svg>
}
