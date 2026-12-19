// MIT • XiaoYu-AI-Creater-Studio • Offline sample player
function mount(cfg,render){
 const el=id=>document.getElementById(id), view=el('view'), range=el('range'), fields=el('fields'), out=el('out');
 let frame=0, start=null, values={}, frames=cfg.frames, tick=null;
 const h=(tag,props,...children)=>({tag,props,children});
 const fill=({style,children})=>h('div',{style:{position:'absolute',inset:0,display:'flex',flexDirection:'column',...style}},children);
 const spring=({frame,fps,config:{stiffness:k,damping:c,mass:m}})=>{let a=c/(2*m), w=Math.sqrt(k/m-a*a), t=frame/fps;return 1-Math.exp(-a*t)*(Math.cos(w*t)+a/w*Math.sin(w*t))};
 const draw=render(h,()=>frame,()=>({...cfg,frames,seconds:frames/cfg.fps,durationInFrames:frames}),fill,spring);
 function paint(parent,node,svg=false){
  if(node==null||typeof node==='boolean')return;
  if(Array.isArray(node)){for(const n of node)paint(parent,n,svg);return}
  if(typeof node!=='object'){parent.append(String(node));return}
  const {tag,props,children}=node;
  if(!tag)return paint(parent,children,svg);
  if(typeof tag==='function')return paint(parent,tag({...props,children:children.length===1?children[0]:children}),svg);
  svg=svg||tag==='svg';
  const obj=svg?document.createElementNS('http://www.w3.org/2000/svg',tag):document.createElement(tag);
  for(let [name,val] of Object.entries(props)){
   if(name==='key'||val==null)continue;
   if(name==='style'){
    for(let [k,v] of Object.entries(val))if(v!=null)obj.style[k]=typeof v==='number'&&!/^(opacity|flex|lineHeight|zIndex|fontWeight|order|strokeWidth|scale|flexShrink|flexGrow)$/.test(k)?v+'px':v;
   }else{
    if(svg&&!['viewBox','gradientUnits','gradientTransform','preserveAspectRatio','maskUnits','pathLength'].includes(name))name=name.replace(/[A-Z]/g,x=>'-'+x.toLowerCase());
    obj.setAttribute(name,val);
   }
  }
  paint(obj,children,svg);parent.append(obj);
 }
 function show(f){
  frame=Math.min(frames-1,Math.max(0,Math.floor(f)));range.value=frame;
  out.textContent=(frame/cfg.fps).toFixed(2)+' / '+(frames/cfg.fps).toFixed(2)+' s';
  view.replaceChildren();paint(view,draw({item:{props:values}}));
 }
 function setLength(count){
  frames=count;
  range.max=frames-1;
  const timing=el('timing');
  if(timing)timing.textContent='宿主设置 · '+cfg.fps+' fps · '+frames+' 帧 · '+(frames/cfg.fps).toFixed(2)+' 秒';
 }
 for(const p of cfg.properties){
  let label=document.createElement('label'), box=document.createElement(p.type==='select'?'select':'input');
  label.append(p.label+' · '+p.key,box);fields.append(label);
  if(p.type==='select'){for(let o of p.options)box.add(new Option(o.label,o.value))}
  else box.type=({number:'number',color:'color',boolean:'checkbox'})[p.type]||'text';
  box.step='any';values[p.key]=p.defaultValue;
  if(box.type==='checkbox')box.checked=p.defaultValue;else box.value=p.defaultValue;
  box.oninput=()=>{
   values[p.key]=box.type==='checkbox'?box.checked:box.type==='number'?(Number.isFinite(box.valueAsNumber)?box.valueAsNumber:p.defaultValue):box.value;
   const count=p.options?.find(o=>o.value===box.value)?.frames;
   if(count && count!==frames){
    stop();setLength(count);show(frames*.66);
   }else show(frame);
  };
 }
 el('title').textContent=cfg.name;
 view.style.width=cfg.width+'px';view.style.height=cfg.height+'px';
 const fit=()=>{let z=Math.min(view.parentNode.clientWidth/cfg.width,innerHeight*.64/cfg.height);view.style.transform='scale('+z+')';view.parentNode.style.height=cfg.height*z+'px'};
 addEventListener('resize',fit);fit();
 function stop(){cancelAnimationFrame(tick);start=null;el('play').textContent='播放'}
 function loop(now){if(start===null)return;show(Math.round((now-start)*cfg.fps/1000)%frames);tick=requestAnimationFrame(loop)}
 el('play').onclick=()=>{if(start!==null)return stop();start=performance.now()-frame*1000/cfg.fps;el('play').textContent='暂停';tick=requestAnimationFrame(loop)};
 setLength(cfg.frames);range.oninput=()=>{stop();show(+range.value)};
 el('reset').onclick=()=>location.reload();
 el('save').onclick=()=>{let a=document.createElement('a');a.href='data:application/json;charset=utf-8,'+encodeURIComponent(JSON.stringify({item:{props:values}},null,2));a.download=cfg.name.split(' ')[0]+'-props.json';a.click()};
 show(frames*(cfg.name.startsWith('P-C02')?.48:.66));
}
