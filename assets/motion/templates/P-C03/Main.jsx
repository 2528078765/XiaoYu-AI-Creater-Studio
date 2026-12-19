// 裸字片名与下划线 ｜ 右肩标题，0.28秒划线。换工具名与副题，宜衬浅色画面。
import React from 'react'
import {useCurrentFrame,useVideoConfig} from 'remotion'
export default function Chapter(){
 const frame=useCurrentFrame(),{fps}=useVideoConfig(),t=frame/fps
 const s=x=>Math.min(1,Math.max(0,x)),e=x=>1-Math.pow(1-s(x),3)
 const p=e(t/.36),q=e((t-.28)/.55)
 return <div style={{position:'absolute',left:1280,top:245,fontFamily:'Noto Sans SC',fontWeight:700,opacity:p*s((2.8-t)/.22),transform:'translateY('+((1-p)*32)+'px)',color:'#32281E',filter:'drop-shadow(0px 5px 11px rgba(20,23,31,.32))'}}>
 <div style={{fontFamily:'Noto Sans SC',fontSize:118,letterSpacing:-4,lineHeight:1.25}}>开发组<span style={{color:'#FF823C'}}>.</span></div>
 <div style={{height:7,width:365*q,background:'#FF823C',borderRadius:9}}/>
 <div style={{marginTop:17,fontSize:46,letterSpacing:5,opacity:q}}>安装与使用</div></div>
}
