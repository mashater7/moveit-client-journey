/* Exported 3D frames: zero WebGL contexts, no idle loop, bounded preload references. */
(()=>{
 'use strict';const manifest=window.MoveITSpatialFrameManifest;if(!manifest)return;
 const base='assets/spatial-white/frames/',media=matchMedia('(prefers-reduced-motion:reduce)'),records=new Map(),cache=new Map();
 const phases=['call','estimate','packing','transit','arrived'],subjects=['call-phone','estimate-document','folding-box','transport-truck','new-room'];
 let palette=document.documentElement.dataset.homePalette||'burgundy',paused=media.matches,optIn=false,frame=0,drawCount=0,disposed=false;
 const reduced=()=>media.matches&&!optIn,clamp=v=>Math.max(0,Math.min(1,v));
 function source(file){return (file.startsWith("assets/")?"":base)+file+'?v='+manifest.version;}
 function frames(kind){return manifest.palettes[palette]?.[kind]||manifest.palettes.burgundy.boxes;}
 function frameImage(url){if(cache.has(url)){const v=cache.get(url);cache.delete(url);cache.set(url,v);return v;}const img=new Image(),promise=new Promise((resolve,reject)=>{img.onload=()=>resolve(img);img.onerror=()=>{cache.delete(url);reject(Error('Frame unavailable: '+url));};});img.src=url;const entry={img,promise};cache.set(url,entry);while(cache.size>8)cache.delete(cache.keys().next().value);return entry;}
 function progress(rec){if(rec.kind==='process')return window.moveitWhitePreview?.progress||0;if(rec.kind==='hero'){const r=rec.host.getBoundingClientRect();return clamp(scrollY/Math.min(innerHeight*.55,Math.max(180,r.height*.75)));}const scope=rec.host.closest('[data-journey-chapter]')||rec.host,r=scope.getBoundingClientRect();return clamp((innerHeight-r.top)/(innerHeight+r.height));}
 function key(rec){if(rec.kind!=='wizard')return rec.kind;const state=window.moveitHomeWizard?.state||{},wizard=document.querySelector('.journey-wizard'),branch=state.branch||wizard?.dataset.branch||'private',choice=branch==='office'?state.office:state.private;let packing=choice?.preparation||choice?.packing||wizard?.dataset.packing||'self';if(!['company','self','partial'].includes(packing))packing='self';return 'wizard-'+branch+'-'+packing;}
 function draw(rec,p){if(!rec.visible||!rec.host.isConnected)return;const list=frames(key(rec));let index=list.length===1?0:Math.round(clamp(p)*(list.length-1));if(rec.kind==='process'&&(paused||reduced()))index=Math.round(index/10)*10;const url=source(list[index]);rec.progress=p;rec.pose=list.length>1?index/(list.length-1):p;
  if(rec.url===url)return;rec.url=url;const version=++rec.version;frameImage(url).promise.then(()=>{if(disposed||version!==rec.version||!rec.host.isConnected)return;rec.img.src=url;rec.host.dataset.render='ready';rec.host.dataset.pose=rec.pose.toFixed(3);rec.host.dataset.frame=String(index);rec.host.dataset.phase=rec.kind==='process'?phases[Math.round(index/10)]:rec.kind;rec.host.dataset.subject=rec.kind==='process'?subjects[Math.round(index/10)]:key(rec);rec.host.dataset.whiteModel='true';drawCount++;}).catch(()=>{if(version===rec.version){rec.url='';rec.host.dataset.render='error';}});
  if(list.length>1&&!paused&&!reduced()){const direction=index<(rec.previousIndex??0)?-1:1;rec.previousIndex=index;
   for(const offset of [1,2,3]){const next=index+offset*direction;if(next>=0&&next<list.length)frameImage(source(list[next])).promise.catch(()=>{});}}
 }
 function update(){frame=0;if(disposed||document.hidden)return;for(const rec of records.values())if(rec.visible){let p=progress(rec);
  if(rec.kind==='hero'&&!paused&&!reduced()){
   const now=performance.now(),dt=Math.min(55,now-(rec.time??now-16));
   const value=rec.current??p;
   rec.time=now;
   rec.current=Math.abs(value-p)<.003?p:value+(p-value)*(1-Math.exp(-dt/75));
   if(rec.current!==p)schedule();
   p=rec.current;
  }
  draw(rec,rec.kind==='hero'&&paused?(reduced()?1:(rec.held??1)):p);if(!paused)rec.held=p;}}
 function schedule(){if(!frame&&!disposed)frame=requestAnimationFrame(update);}
 const observer=new IntersectionObserver(entries=>{for(const e of entries){const rec=records.get(e.target);if(rec)rec.visible=e.isIntersecting;}schedule();},{rootMargin:'80px'});
 function discover(){for(const [host,rec]of records)if(!host.isConnected){observer.unobserve(host);records.delete(host);}for(const host of document.querySelectorAll('[data-journey-scene]')){let rec=records.get(host);if(rec){if(rec.kind!==host.dataset.journeyScene){rec.kind=host.dataset.journeyScene;rec.url='';}continue;}host.classList.add('journey-scene');const img=new Image();img.className='journey-frame';img.alt='';img.decoding='async';img.width=manifest.width;img.height=manifest.height;host.replaceChildren(img);rec={host,img,kind:host.dataset.journeyScene,visible:false,url:'',version:0,progress:0,pose:0};records.set(host,rec);observer.observe(host);}schedule();}
 function installFleet(host){if(!host)return;const list=frames('fleet');host.querySelectorAll('canvas').forEach((canvas,i)=>{const img=new Image();img.className='spatial-fleet-frame';img.width=720;img.height=440;img.alt=canvas.getAttribute('aria-label')||'';img.loading='lazy';img.src=source(list[i]);canvas.replaceWith(img);});const images=[...host.querySelectorAll('.spatial-fleet-frame')];for(const [i,img]of images.entries()){const src=source(list[i]);if(img.getAttribute('src')!==src)img.src=src;}Promise.all(images.map(img=>img.complete&&img.naturalWidth?Promise.resolve():new Promise(resolve=>{img.addEventListener('load',resolve,{once:true});img.addEventListener('error',resolve,{once:true});}))).then(()=>{if(images.every(i=>i.naturalWidth))host.dataset.render='ready';});window.moveitCartoonFleet={init:installFleet,ready:true,modelCount:3,render:()=>installFleet(host),get selectedIndex(){const track=host.querySelector('.cartoon-fleet-track');return Math.round(track.scrollLeft/Math.max(1,track.clientWidth));}};}
 window.moveitSpatialFrames={installFleet};
 function syncMotion(){const b=document.querySelector('.journey-motion');if(!b)return;b.setAttribute('aria-pressed',String(paused));b.setAttribute('aria-label',paused?'Включить движение':'Приостановить движение');b.textContent=paused?'▶ Включить движение':'Ⅱ Пауза';}
 document.addEventListener('click',e=>{if(e.target.closest('.journey-motion')){paused=!paused;if(!paused)optIn=true;syncMotion();schedule();}});
 addEventListener('moveit-spatial-layout',()=>{discover();syncMotion();});addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule,{passive:true});
 addEventListener('moveit-home-appearance',e=>{palette=e.detail.palette;for(const rec of records.values())rec.url='';installFleet(document.querySelector('.cartoon-fleet'));schedule();});media.addEventListener('change',()=>{optIn=false;paused=media.matches;syncMotion();schedule();});
 const mutation=new MutationObserver(entries=>{if(entries.every(e=>e.target.closest?.('.journey-scene')))return;discover();});mutation.observe(document.body,{childList:true,subtree:true});
 addEventListener('pagehide',event=>{cancelAnimationFrame(frame);frame=0;if(!event.persisted){disposed=true;observer.disconnect();mutation.disconnect();cache.clear();}});addEventListener('pageshow',event=>{if(event.persisted){discover();syncMotion();schedule();}});document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule();});
 window.moveitSpatialJourney={get state(){return{ready:true,renderer:'frames',contexts:0,paused,reduced:reduced(),palette,drawCount,cacheEntries:cache.size,scenes:[...records.values()].map(r=>({kind:r.kind,visible:r.visible,rendered:r.host.dataset.render,progress:r.progress,pose:r.pose,phase:r.host.dataset.phase}))};},refresh(){discover();schedule();}};
 discover();document.documentElement.dataset.journeyRender='frames';
})();
