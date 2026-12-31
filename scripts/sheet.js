// Local blind board or numbered frame sheet. Read only an SDK-generated preview you trust.
if (typeof ObjC !== 'undefined') {
  ObjC.import('Cocoa')
  ObjC.import('WebKit')
}
function board(index,clip,dir,mode){
  if(Array.isArray(index)) [index,clip,dir,mode]=index
  if(!previewReady().ready)throw Error('No preview')
  if(previewReady().playing)document.querySelector('#play').click()
  if(index<0||index>=MeowPets[0].coats.length)throw Error('Unknown coat')
  const cv=document.createElement('canvas'),g=cv.getContext('2d')
  function sequence(){
    const clips=Lab.meta().clips,turn=clip==='turn',reverse=clip==='reverse'
    const poses=clip==='continuity' ? [['idle',11],['walk',6],['lieDown',18],['lieDown',27],
      ['sleep',1],['wake',8],['wake',15],['spinFall',43],['roll',9]] : null
    const angles=clip==='angles' ? [['idle',11],['walk',6],['run',5],['sit',11],['lieDown',18],['sleep',1]] : null
    if(!angles&&!poses&&!turn&&!reverse&&!Object.keys(clips).includes(clip))throw Error('Unknown clip')
    const count=angles?13*angles.length:poses?8*poses.length:turn||reverse?96:clips[clip].frames
    const id=MeowTargetID,unit=turn?1.18:1.28,rigScale=CatRig.ANIMALS[id].scale
    const scale=.64*rigScale,px=unit*rigScale
    // Pad the audit camera for long tails. Motion samples use an integer origin.
    const origin=n=>20+(turn||reverse?Math.ceil(n):n)
    const x=origin(130*px),y=origin(175*px)
    const v=document.createElement('canvas'),ctx=v.getContext('2d',{willReadFrequently:true})
    const w=v.width=Math.ceil(2*x),h=v.height=Math.ceil(y+60*px)+20
    const cfg={id,coat:index,lit:mode==='lit',line:0,unit,x,y,shadow:false,fx:false}
    let controller,locked
    const degrees=i=>(dir===2?1:-1)*(i%13)*15
    if(angles){
      // Choose the actual preview coat. Some gait solvers use heading as input,
      // so sample each pose once and rotate just its root for the whole row.
      Lab.draw(ctx,{...cfg,clip:'idle',dir:0,t:0})
      locked=angles.map(([name,frame])=>CatClips.clips[name].pose(Lab.phase(name,frame-1),0))
    }
    if(reverse){
      // Select the requested rig and coat before the controller samples its gait.
      Lab.draw(ctx,{...cfg,clip:'walk',dir:0,t:0})
      controller=CatController.create({x:600,y:400,scale,heading:Math.PI/2,reducedMotion:false})
      controller.setBounds(1600,900)
      controller.pointerMove(600,400,0)
    }
    const frames=[]
    let left=w,top=h,right=0,bottom=0
    for(let i=0;i<count;i++){
      ctx.clearRect(0,0,w,h)
      // Match CreatorQA.motion in Resources/creator/audit.js.
      if(reverse){
        const ms=(i+1)*1000/60
        controller.pointerMove(600+scale*400*(.8-Math.abs(ms/1000-.8)),400,ms)
        const out=controller.update(1/60,ms)
        if(![out.x,out.y,out.pose.root.yaw].every(Number.isFinite))throw Error('Invalid controller output')
        CatRig.draw(ctx,out.pose,{x,y,scale:scale*2,shadow:false,fx:false,view:[0,0,w,h]})
      }else if(angles){
        const draw=()=>{
          const pose=CatClips.tools.clone(locked[Math.floor(i/13)])
          pose.root.yaw+=degrees(i)*Math.PI/180
          CatRig.draw(ctx,pose,{x,y,scale:px,shadow:false,fx:false,view:[0,0,w,h]})
        }
        // As in Lab.draw, prime the rabbit's ear bend before drawing the visible pose.
        if(id==='rabbit'||CatRig.ANIMALS[id].nativeBase==='rabbit'){
          ctx.save();ctx.beginPath();ctx.rect(0,0,0,0);ctx.clip()
          try{draw()}finally{ctx.restore()}
        }
        draw()
      }else if(poses){
        const [name,frame]=poses[i%poses.length]
        Lab.draw(ctx,{...cfg,clip:name,dir:Math.floor(i/poses.length),t:Lab.phase(name,frame-1)})
      }else if(turn)Lab.draw(ctx,{...cfg,clip:'walk',dir:i/12,t:(i%24)/24})
      else Lab.draw(ctx,{...cfg,clip,dir,t:Lab.phase(clip,i)})
      const frame=ctx.getImageData(0,0,w,h)
      let seen=false
      for(let p=0;p<w*h;p++)if(frame.data[p*4+3]){
        const u=p%w,r=Math.floor(p/w)
        left=Math.min(left,u);right=Math.max(right,u)
        top=Math.min(top,r);bottom=Math.max(bottom,r)
        seen=true
      }
      if(!seen||left===0||top===0||right===w-1||bottom===h-1)throw Error('Blank or cropped frame '+(i+1))
      frames.push(frame)
    }
    // Crop to the union so small movements stay visible against a fixed camera.
    const width=right-left+1,height=bottom-top+1,cw=width+24,ch=height+40
    const cols=angles?13:poses?poses.length:[8,7,6,5,4,3,2,1].find(k=>count%k===0&&k<=Math.sqrt(count*2))
    cv.width=cw*cols;cv.height=ch*count/cols+36
    g.fillStyle='#C3CED3';g.fillRect(0,0,cv.width,cv.height)
    g.fillStyle='#34414D';g.fillRect(0,0,cv.width,36)
    g.fillStyle='#FFFFFF';g.font='bold 15px -apple-system, sans-serif'
    g.fillText(clip+'   /   coat '+(index+1)+(turn||reverse||poses?'':'   /   dir '+dir)+'   /   '+mode+'   /   '+count+' frames',12,23,cv.width-24)
    frames.forEach((frame,i)=>{
      const dx=i%cols*cw,dy=36+Math.floor(i/cols)*ch
      g.fillStyle='#E6EBED';g.fillRect(dx,dy,cw-1,ch-1)
      ctx.putImageData(frame,0,0)
      g.drawImage(v,left,top,width,height,dx+12,dy+10,width,height)
      const label=angles?angles[Math.floor(i/cols)].join(' #')+'   '+degrees(i)+'°':
        poses?'D'+Math.floor(i/cols)+'   '+poses[i%cols].join('  #'):String(i+1)
      g.fillStyle='#34414D';g.fillText(label,dx+10,dy+ch-9,cw-20)
    })
  }
  if(clip){sequence();return cv.toDataURL('image/png').split(',')[1]}
  cv.width=1360;cv.height=815;
  function cell(clip,dir,frame,x,y,w,h,unit,lit,dark,line,offset){
    const v=document.createElement('canvas')
    v.width=w;v.height=h
    g.fillStyle=dark?'#2D3540':lit?'#F2F2ED':'#E3EAE9'
    g.fillRect(x,y,w,h)
    const props={id:MeowTargetID,coat:index,lit,line,clip,dir,t:Lab.phase(clip,frame),unit,detail:1,fx:false,shadow:true,
        x:w/2+unit*offset*Math.sin(Math.PI*dir/4),y:h*.5+unit*35}
    Lab.draw(v.getContext('2d'),props)
    g.drawImage(v,x,y)
  }
  cell('idle',0,0,0,0,390,355,2.44,true,false,2.65,0)
  cell('walk',2,4,390,0,565,355,2.24,true,false,2.65,27)
  cell('sit',5,2,955,0,405,355,2.04,true,false,2.65,18)
  cell('idle',7,0,0,355,340,260,1.58,false,false,0,21)
  cell('run',6,5,340,355,410,260,1.48,false,true,0,20)
  cell('idle',4,0,750,355,260,260,1.65,false,false,0,0)
  cell('sleep',1,4,1010,355,350,260,1.71,false,true,3.1,10)
  for(let i=0;i<8;i++)cell('walk',i,6,i*170,615,170,100,.64,true,false,3.1,22)
  for(let i=0;i<8;i++)cell('walk',i,6,i*170,715,170,100,.64,false,true,0,22)
  return cv.toDataURL('image/png').split(',')[1]
}
function boardParams(args){
 if(![2,3,6].includes(args.length))throw Error('board PREVIEW_DIR NEW.png [COAT [CLIP DIR MODE]]')
 const coat=args.length===2?'1':args[2]
 if(!args[1].endsWith('.png')||!/^([1-9]|1[0-6])$/.test(coat)) throw Error('Check preview, coat and new PNG path')
 const params=[Number(coat)-1]
 if(args.length===6){
   const clip=args[3],dir=args[4],mode=args[5]
   if(!/^[a-zA-Z][a-zA-Z0-9]*$/.test(clip)||!/^[0-7]$/.test(dir)||!['lit','flat'].includes(mode)||
      (['turn','reverse','continuity'].includes(clip)&&dir!=='0')||
      (clip==='angles'&&!['2','6'].includes(dir)))throw Error('Use a clip and DIR 0–7, turn/reverse/continuity with DIR 0, or angles with DIR 2 or 6, and lit or flat')
   params.push(clip,Number(dir),mode)
 }
 return params
}
if(typeof module !== 'undefined' && module.exports) module.exports={board,boardParams}
function run(args){
 const params=boardParams(args)
 const fm=$.NSFileManager.defaultManager, pwd=ObjC.unwrap(fm.currentDirectoryPath)
 const url=(p)=>p[0]==='/'?p:pwd+'/'+p
 const page=$.NSURL.fileURLWithPath(url(args[0])+'/index.html')
 const dest=url(args[1])
 if(!fm.fileExistsAtPath(page.path)||fm.fileExistsAtPath(dest)) throw Error('Check preview, coat and new PNG path')
 const app=$.NSApplication.sharedApplication
 app.setActivationPolicy(2)
 const cfg=$.WKWebViewConfiguration.alloc.init
 cfg.websiteDataStore=$.WKWebsiteDataStore.nonPersistentDataStore
 const w=$.WKWebView.alloc.initWithFrameConfiguration($.NSMakeRect(0,0,1210,860),cfg)
 function tick(){ $.NSRunLoop.currentRunLoop.runUntilDate($.NSDate.dateWithTimeIntervalSinceNow(.05)) }
 const start=Date.now()
 w.loadFileURLAllowingReadAccessToURL(page,page)
 while((w.loading || Date.now()-start<300)&&Date.now()-start<15000)tick()
 let result,done=false,problem
 w.evaluateJavaScriptCompletionHandler('('+board.toString()+').apply(null,'+JSON.stringify(params)+')',(value,err)=>{
   if(err&&!err.isNil())problem=ObjC.unwrap(err.userInfo.objectForKey('WKJavaScriptExceptionMessage'))||ObjC.unwrap(err.localizedDescription)
   else result=ObjC.unwrap(value)
   done=true
 })
 while(!done&&Date.now()-start<45000)tick()
 if(!done||problem||!result)throw Error(problem||'Preview could not render')
 const bytes=$.NSData.alloc.initWithBase64EncodedStringOptions(result,0)
 if(!bytes.writeToFileOptionsError(dest,2,null)) throw Error('Cannot save board')
 return dest
}
