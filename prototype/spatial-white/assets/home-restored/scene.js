/* Preserved real 3D scene; it is an illustration within the approved homepage. */
(()=>{
 'use strict';
 const host=document.getElementById('home-scene'),button=document.getElementById('home-motion'),poster=document.querySelector('.home-scene-fallback');
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 let appearance=window.moveitHomeAppearance.state;
 const paletteData={
  blue:{floor:'#c5d1ee',wall:'#f4f0e9',edge:'#dbe2f3',sofa:'#4e72b5',cushion:'#7a98ce',accent:'#c5d5fb',wood:'#ad8160',table:'#d4af91',cream:'#f8f1e5',ink:'#2b3e6a',blue:'#7e9bcf',paper:'#e3e4ed',carton:'#cbaa7c',cartonInside:'#aa885b',tape:'#91addd',truck:'#4c6dad',glass:'#283f6a',tire:'#303849',metal:'#c6cfdf',hemi:'#9ba7c5',fill:'#e6ecff',shadow:'#324c80'},
  burgundy:{floor:'#ddc6cf',wall:'#f6ece7',edge:'#ead5dc',sofa:'#64253d',cushion:'#90506b',accent:'#e3bfcd',wood:'#ad7f6b',table:'#d5ac99',cream:'#fbefe5',ink:'#633047',blue:'#b57a91',paper:'#e7d9dc',carton:'#c6a17c',cartonInside:'#a98361',tape:'#bd829a',truck:'#692d46',glass:'#532d43',tire:'#42313b',metal:'#dbc8d1',hemi:'#b6a0ab',fill:'#ffe8ee',shadow:'#774058'}
 };
 let renderer;
 try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'});}catch(error){
  poster.src=appearance.visual==='boxes'?'assets/home-restored/boxes-'+appearance.palette+'.png':'assets/fresh-world/poster-'+appearance.palette+'.png';poster.hidden=false;button.hidden=true;window.__homeSceneError=String(error);return;
 }
 renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.setClearColor(0,0);
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
 renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.45;
 host.appendChild(renderer.domElement);renderer.domElement.setAttribute('aria-hidden','true');
 const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-7,7,4,-4,.1,100);camera.position.set(8,6.1,9.5);camera.lookAt(0,.8,0);
 const world=new THREE.Group();scene.add(world);world.position.y=-.65;
 const initialColors=paletteData[appearance.palette];
 const ambient=new THREE.HemisphereLight(0xfff9e8,initialColors.hemi,2.3);scene.add(ambient);
 const key=new THREE.DirectionalLight(0xfff3d5,3.7);key.position.set(-3,9,6);key.castShadow=true;key.shadow.mapSize.set(2048,2048);key.shadow.camera.left=-7;key.shadow.camera.right=7;key.shadow.camera.top=7;key.shadow.camera.bottom=-7;key.shadow.camera.near=.1;key.shadow.camera.far=30;key.shadow.bias=-.0007;key.shadow.normalBias=.03;key.shadow.radius=5;scene.add(key);
 const fill=new THREE.DirectionalLight(initialColors.fill,1.5);fill.position.set(6,4,-3);scene.add(fill);
 const geometries=new Map(),textures=[],materials=[];
 function mat(color,roughness=.8,metalness=0){const m=new THREE.MeshStandardMaterial({color,roughness,metalness});materials.push(m);return m;}
 const m={};for(const key of ['floor','wall','edge','sofa','cushion','accent','wood','table','cream','ink','blue','paper','carton','cartonInside','tape','truck','glass','tire','metal'])m[key]=mat(initialColors[key],key==='glass'?.26:key==='metal'?.4:.8,key==='glass'?.25:key==='metal'?.4:0);
 function roundGeometry(w,h,d,r=.07){r=Math.min(r,w/3,h/3,d/3);const k=[w,h,d,r].join('_');if(geometries.has(k))return geometries.get(k);const x=-w/2,y=-h/2,s=new THREE.Shape();s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);const g=new THREE.ExtrudeGeometry(s,{steps:1,depth:d-r*2,bevelEnabled:true,bevelSegments:3,bevelSize:r,bevelThickness:r,curveSegments:5});g.translate(0,0,-d/2+r);geometries.set(k,g);return g;}
 function box(parent,w,h,d,material,x=0,y=0,z=0,r=.06){const mesh=new THREE.Mesh(roundGeometry(w,h,d,r),material);mesh.position.set(x,y,z);mesh.castShadow=mesh.receiveShadow=true;parent.add(mesh);return mesh;}
 function cylinder(parent,rt,rb,h,material,x=0,y=0,z=0,segments=40){const g=new THREE.CylinderGeometry(rt,rb,h,segments);const mesh=new THREE.Mesh(g,material);mesh.position.set(x,y,z);mesh.castShadow=mesh.receiveShadow=true;parent.add(mesh);return mesh;}
 function ball(parent,r,material,x=0,y=0,z=0,scale){const mesh=new THREE.Mesh(new THREE.SphereGeometry(r,28,18),material);mesh.position.set(x,y,z);if(scale)mesh.scale.set(...scale);mesh.castShadow=mesh.receiveShadow=true;parent.add(mesh);return mesh;}
 function tube(parent,points,r,material){const curve=new THREE.CatmullRomCurve3(points.map(p=>new THREE.Vector3(...p)));const mesh=new THREE.Mesh(new THREE.TubeGeometry(curve,32,r,10,false),material);mesh.castShadow=true;parent.add(mesh);return mesh;}
 function labelTexture(text,bg='#f4f0eb',fg='#3b3940'){const canvas=document.createElement('canvas');canvas.width=512;canvas.height=256;const c=canvas.getContext('2d');c.fillStyle=bg;c.fillRect(0,0,512,256);c.fillStyle=fg;c.font='bold 85px Arial';c.fillText(text,30,130);c.fillRect(32,180,260,4);c.fillRect(32,197,180,4);const tex=new THREE.CanvasTexture(canvas);tex.colorSpace=THREE.SRGBColorSpace;textures.push(tex);return tex;}
 const shadow=new THREE.Mesh(new THREE.PlaneGeometry(200,200),new THREE.ShadowMaterial({opacity:.14,color:initialColors.shadow}));shadow.rotation.x=-Math.PI/2;shadow.position.y=-.08;shadow.receiveShadow=true;world.add(shadow);
 const environment=new THREE.Group();world.add(environment);const floor=box(environment,5.65,.18,4.4,m.floor,0,0,0,.13);
 const backWall=box(environment,5.65,2.65,.12,m.wall,0,1.4,-2.15,.055),leftWall=box(environment,.12,2.65,4.4,m.edge,-2.77,1.4,0,.055);
 const baseboard=box(environment,5.5,.13,.07,m.cream,0,.23,-2.05,.02);
 const rug=cylinder(environment,1.4,1.4,.018,m.paper,.25,.112,.52,64);rug.scale.z=.63;
 const frame=new THREE.Group();frame.position.set(.3,1.9,-2.055);environment.add(frame);box(frame,1.25,.84,.06,m.wood,0,0,0,.015);box(frame,1.14,.73,.025,m.paper,0,0,.042,.012);const artCircle=new THREE.Mesh(new THREE.CircleGeometry(.25,48),m.blue);artCircle.position.set(-.15,.07,.06);frame.add(artCircle);box(frame,.48,.12,.01,m.sofa,.2,-.2,.065,.01);
 const shelf=box(environment,1.2,.08,.33,m.wood,-1.6,1.8,-1.96,.025);box(environment,.12,.35,.18,m.accent,-1.92,2,-1.98,.014);box(environment,.14,.26,.19,m.blue,-1.75,1.96,-1.98,.014);box(environment,.13,.31,.17,m.cream,-1.56,1.99,-1.98,.014);
 const cargo=new THREE.Group();world.add(cargo);const furniture=[];
 function piece(name,pos,scale=1){const g=new THREE.Group();g.name=name;g.position.set(...pos);g.scale.setScalar(scale);cargo.add(g);furniture.push({group:g,position:new THREE.Vector3(...pos),scale,rotation:0});return g;}
 const sofa=piece('sofa',[-.65,.15,-.8]);box(sofa,2.8,.24,1.15,m.sofa,0,.34,0,.1);box(sofa,2.8,.85,.28,m.sofa,0,.87,-.46,.12);box(sofa,.3,.64,1.2,m.sofa,-1.28,.66,0,.12);box(sofa,.3,.64,1.2,m.sofa,1.28,.66,0,.12);box(sofa,1.05,.22,.86,m.cushion,-.56,.58,.08,.12);box(sofa,1.05,.22,.86,m.cushion,.56,.58,.08,.12);for(const x of [-1.08,1.08])for(const z of [-.37,.37])cylinder(sofa,.055,.045,.25,m.wood,x,.14,z,16);const pillow=box(sofa,.48,.46,.23,m.accent,-.91,.95,-.16,.1);pillow.rotation.z=.17;const pillow2=box(sofa,.5,.5,.23,m.cream,.86,.94,-.19,.1);pillow2.rotation.z=-.19;
 const table=piece('table',[.2,.13,.8]);const tabletop=cylinder(table,.71,.73,.11,m.table,0,.56,0,64);tabletop.scale.z=.78;for(const a of [0,2.094,4.189]){const leg=cylinder(table,.047,.057,.53,m.wood,Math.sin(a)*.42,.28,Math.cos(a)*.3,16);leg.rotation.z=Math.sin(a)*-.12;}
 const book=piece('books',[.32,.75,.85]);box(book,.42,.06,.32,m.cream,0,0,0,.015);box(book,.44,.06,.31,m.blue,.015,.065,-.02,.015);box(book,.12,.12,.12,m.cream,-.3,.07,.05,.035);
 const lamp=piece('lamp',[1.85,.13,-1.05]);cylinder(lamp,.29,.31,.07,m.ink,0,.04,0,48);tube(lamp,[[0,.08,0],[0,1.4,0],[-.02,1.95,0],[-.27,2.08,0]],.027,m.ink);const shade=cylinder(lamp,.22,.44,.43,m.cream,-.27,1.83,0,48);cylinder(lamp,.4,.4,.018,m.paper,-.27,1.61,0,48);ball(lamp,.09,m.cream,-.27,1.66,0);
 const stool=piece('stool',[1.8,.13,1.05]);cylinder(stool,.42,.45,.17,m.blue,0,.55,0,48);for(const a of [0,2.094,4.189])cylinder(stool,.04,.055,.5,m.wood,Math.sin(a)*.28,.27,Math.cos(a)*.28,16);
 const basket=piece('basket',[-1.82,.13,1.1]);cylinder(basket,.35,.29,.52,m.cream,0,.28,0,40);const handle=new THREE.Mesh(new THREE.TorusGeometry(.2,.022,10,32,Math.PI),m.wood);handle.position.set(0,.63,0);basket.add(handle);box(basket,.32,.12,.32,m.cushion,0,.55,.03,.055);
 const boxGroup=new THREE.Group();cargo.add(boxGroup);const bw=1.75,bh=1.45,bd=1.65,th=.055;
 box(boxGroup,bw,.07,bd,m.cartonInside,0,.11,0,.02);box(boxGroup,bw,bh,th,m.carton,0,bh/2+.13,bd/2,.02);box(boxGroup,bw,bh,th,m.carton,0,bh/2+.13,-bd/2,.02);box(boxGroup,th,bh,bd,m.carton,-bw/2,bh/2+.13,0,.02);box(boxGroup,th,bh,bd,m.carton,bw/2,bh/2+.13,0,.02);
 const labelMaterial=new THREE.MeshStandardMaterial({map:labelTexture('move it'),roughness:.9});materials.push(labelMaterial);const shippingLabel=new THREE.Mesh(new THREE.PlaneGeometry(.7,.35),labelMaterial);shippingLabel.position.set(.2,.83,bd/2+.031);boxGroup.add(shippingLabel);box(boxGroup,.21,bh,.012,m.tape,-.38,bh/2+.13,bd/2+.031,.004);
 const flapFront=new THREE.Group(),flapBack=new THREE.Group(),flapLeft=new THREE.Group(),flapRight=new THREE.Group();
 flapFront.position.set(0,bh+.13,bd/2);flapBack.position.set(0,bh+.13,-bd/2);flapLeft.position.set(-bw/2,bh+.13,0);flapRight.position.set(bw/2,bh+.13,0);boxGroup.add(flapFront,flapBack,flapLeft,flapRight);
 box(flapFront,bw,.045,bd/2,m.carton,0,0,-bd/4,.012);box(flapBack,bw,.045,bd/2,m.carton,0,0,bd/4,.012);box(flapLeft,bw/2,.045,bd,m.carton,bw/4,0,0,.012);box(flapRight,bw/2,.045,bd,m.carton,-bw/4,0,0,.012);
 const topTape=box(boxGroup,.24,.014,bd,m.tape,0,bh+.163,0,.005);
 const truck=new THREE.Group();world.add(truck);box(truck,3.4,.18,1.65,m.ink,0,.57,0,.07);box(truck,2.1,.12,1.75,m.cream,.56,.75,0,.06);box(truck,.95,1.15,1.62,m.truck,-1.22,1.12,0,.17);box(truck,.25,.63,1.64,m.truck,-1.76,.84,0,.08);box(truck,.7,.48,.025,m.glass,-1.22,1.39,.825,.075);box(truck,.7,.48,.025,m.glass,-1.22,1.39,-.825,.075);box(truck,.04,.46,1.27,m.glass,-1.716,1.39,0,.05);box(truck,.045,.12,.28,m.cream,-1.9,.88,.53,.035);box(truck,.045,.12,.28,m.cream,-1.9,.88,-.53,.035);const wheels=[];for(const x of [-1.15,1.14])for(const z of [-.88,.88]){const wh=cylinder(truck,.34,.34,.2,m.tire,x,.37,z,48);wh.rotation.x=Math.PI/2;wheels.push(wh);const cap=cylinder(truck,.15,.15,.215,m.metal,x,.37,z,32);cap.rotation.x=Math.PI/2;wheels.push(cap);}
 const road=new THREE.Group();world.add(road);const roadBase=box(road,10,.055,2.55,m.edge,0,.01,0,.025);const dashes=[];for(let i=0;i<10;i++){const dash=box(road,.45,.012,.055,m.cream,-5+i*1.05,.045,1.06,.01);dashes.push(dash);}
 const door=new THREE.Group();world.add(door);door.position.set(2.9,.13,-.6);box(door,.16,2.7,.19,m.wood,-.62,1.36,0,.035);box(door,.16,2.7,.19,m.wood,.62,1.36,0,.035);box(door,1.4,.15,.19,m.wood,0,2.68,0,.035);box(door,1.1,2.5,.09,m.cream,0,1.34,0,.035);ball(door,.045,m.ink,-.42,1.25,.08);

 const staticBoxes=new THREE.Group();world.add(staticBoxes);
 function packageBox(w,h,d,x,y,z,angle){
  const group=new THREE.Group();staticBoxes.add(group);group.position.set(x,y,z);group.rotation.y=angle;
  box(group,w,h,d,m.carton,0,h/2,0,.045);
  box(group,w,.018,d,m.cartonInside,0,h+.005,0,.008);
  box(group,.23,.025,d+.02,m.tape,0,h+.025,0,.008);
  box(group,.23,h+.01,.018,m.tape,0,h/2,d/2+.015,.005);
  box(group,.23,h+.01,.018,m.tape,0,h/2,-d/2-.015,.005);
  const label=new THREE.Mesh(new THREE.PlaneGeometry(w*.38,h*.25),labelMaterial);label.position.set(w*.23,h*.55,d/2+.012);group.add(label);
  return group;
 }
 packageBox(2.3,1.7,1.8,-.9,0,.18,-.06);
 packageBox(1.7,1.45,1.55,1.35,0,-.25,.12);
 packageBox(1.65,1.22,1.5,-.75,1.72,.11,-.13);
 staticBoxes.position.y=.12;
 const clamp=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),smooth=x=>{x=clamp(x);return x*x*(3-2*x);},mix=THREE.MathUtils.lerp;
 let paused=reduce.matches,motionOverride=false,rotation=0,tilt=0,time=0,progress=0,visible=true,last=performance.now(),raf=0,dead=false,manual=false,needsRender=true;
  function setScene(p,seconds){
  const pack=smooth(p/.93),unpack=smooth((p-2.05)/.85),packed=pack*(1-unpack),travel=clamp(p-1),inTransit=p>1.02&&p<2.03;
  const arrived=smooth((p-2.05)/.85);
  environment.scale.setScalar(Math.max(.001,1-smooth((p-.08)/.72)*(1-unpack)));environment.visible=environment.scale.x>.01;
  backWall.scale.y=Math.max(.001,1-smooth(p/.65)*(1-unpack));leftWall.scale.y=backWall.scale.y;backWall.position.y=1.4*backWall.scale.y;leftWall.position.y=backWall.position.y;
  environment.rotation.y=arrived*-.12;
  const lift=smooth(travel/.2)*(1-smooth((travel-.8)/.2));
  const travelX=Math.sin(clamp((travel-.2)/.6)*Math.PI)*.55;
  cargo.position.set(inTransit?travelX:0,lift*.78,0);
  cargo.rotation.y=mix(0,.38,packed)+unpack*-.12;
  for(let i=0;i<furniture.length;i++){
   const f=furniture[i],pt=smooth((p-i*.045)/(.64-i*.02)),ut=smooth((p-2.05-i*.025)/(.72-i*.015));
   const t=pt*(1-ut),goal=new THREE.Vector3((i%2-.5)*.4,.45+i*.105,((i+1)%2-.5)*.35);
   const end=f.position.clone();end.x=mix(end.x,-end.x*.9,arrived);end.z=mix(end.z,end.z*.85,arrived);
   f.group.position.copy(end).lerp(goal,t);f.group.position.y+=Math.sin(t*Math.PI)*1.55;
   const scale=mix(f.scale,.17,furniture.length===0?0:t);f.group.scale.setScalar(scale);
   f.group.rotation.y=mix(0,Math.PI*.3,t)+arrived*.08;f.group.rotation.z=Math.sin(t*Math.PI)*((i%2?1:-1)*.18);
   f.group.visible=!(p>.92&&p<2.12);
  }
  const appear=smooth(p/.28)*(1-smooth((p-2.76)/.24));boxGroup.scale.setScalar(Math.max(.001,appear));boxGroup.visible=appear>.01;
  const closing=smooth((p-.65)/.28),opening=smooth((p-2.06)/.21),closed=closing*(1-opening);
  flapFront.rotation.x=2.15*(1-closed);flapBack.rotation.x=-2.15*(1-closed);flapLeft.rotation.z=2.1*(1-closed);flapRight.rotation.z=-2.1*(1-closed);
  topTape.visible=closed>.98;
  truck.visible=inTransit;truck.position.set(travel<.2?mix(-6,0,smooth(travel/.2)):travel>.8?mix(0,6,smooth((travel-.8)/.2)):travelX,0,0);
  truck.scale.setScalar(Math.max(.01,smooth(travel/.12)*(1-smooth((travel-.94)/.09))));truck.rotation.y=.15;
  road.visible=inTransit;road.scale.setScalar(Math.max(.01,smooth(travel/.12)*(1-smooth((travel-.88)/.13))));
  for(let i=0;i<dashes.length;i++)dashes[i].position.x=((i*1.05+travel*22)%10.5)-5.25;
  for(const wh of wheels)wh.rotation.y=-travel*38;
  door.visible=p>2.2;door.scale.setScalar(Math.max(.001,smooth((p-2.2)/.65)));
  const ambientMove=(!paused&&(!reduce.matches||motionOverride)) ? .025 : 0;
  world.position.y=-.65+Math.sin(seconds*.6)*ambientMove;world.rotation.y=.06+rotation+Math.sin(seconds*.25)*ambientMove+Math.sin(travel*Math.PI)*.16;
  world.rotation.x=tilt;

 }

 function render(){
  if(appearance.visual==='boxes'){
   environment.visible=false;cargo.visible=false;truck.visible=false;road.visible=false;door.visible=false;staticBoxes.visible=true;
   world.position.y=-.65;world.rotation.set(0,.08,0);
  }else{staticBoxes.visible=false;cargo.visible=true;setScene(progress,time);}
  renderer.render(scene,camera);needsRender=false;
 }
 function resize(){
  const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;
  renderer.setSize(w,h,false);const ratio=w/h,vertical=Math.max(6.5,8.4/ratio);
  camera.left=-vertical*ratio/2;camera.right=vertical*ratio/2;camera.top=vertical/2;camera.bottom=-vertical/2;camera.updateProjectionMatrix();camera.position.set(8,6.1,9.5);camera.lookAt(0,.8,0);needsRender=true;
 }
 function syncButton(){button.setAttribute('aria-pressed',String(paused));button.setAttribute('aria-label',paused?'Продолжить анимацию':'Приостановить анимацию');button.querySelector('span').textContent=paused?'▶':'Ⅱ';}
 button.addEventListener('click',()=>{paused=!paused;manual=false;if(!paused)motionOverride=true;syncButton();needsRender=true;});syncButton();
 const ro=new ResizeObserver(resize);ro.observe(host);resize();
 const io=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)needsRender=true;});io.observe(document.querySelector('[data-home-art]'));
 window.addEventListener('moveit-home-appearance',event=>{
  appearance=event.detail;const colors=paletteData[appearance.palette];for(const [key,material] of Object.entries(m))material.color.set(colors[key]);ambient.groundColor.set(colors.hemi);fill.color.set(colors.fill);shadow.material.color.set(colors.shadow);resize();needsRender=true;
 });
 reduce.addEventListener('change',()=>{paused=reduce.matches;motionOverride=false;if(reduce.matches){progress=0;manual=false;}syncButton();needsRender=true;});
 function animate(now){
  if(dead)return;raf=requestAnimationFrame(animate);const dt=Math.min((now-last)/1000,.05);last=now;
  if(!visible||document.hidden||!['animated','boxes'].includes(appearance.visual))return;
  const moving=appearance.visual==='animated'&&!paused&&(!reduce.matches||motionOverride)&&!manual;
  if(moving){time+=dt;const cycle=time%25;progress=cycle<4?0:cycle<18?(cycle-4)/14*3:cycle<23?3:0;}
  if(moving||needsRender)render();
 }
 render();window.__homeSceneReady=true;raf=requestAnimationFrame(animate);
 window.moveitHomeScene={setProgress(value){manual=true;progress=clamp(value,0,3);needsRender=true;render();},get state(){return{progress,paused,reduced:reduce.matches,visual:appearance.visual,palette:appearance.palette,renderCalls:renderer.info.render.calls,geometry:renderer.info.memory.geometries};}};
 window.addEventListener('pagehide',()=>{dead=true;cancelAnimationFrame(raf);ro.disconnect();io.disconnect();scene.traverse(o=>o.geometry?.dispose());materials.forEach(v=>v.dispose());textures.forEach(v=>v.dispose());shadow.material.dispose();renderer.dispose();},{once:true});
})();
