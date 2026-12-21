/* Original parametric vehicle illustrations. One offscreen renderer, three native slides. */
(()=>{
 'use strict';
 function init(host,types){
  if(document.documentElement.hasAttribute('data-spatial-white')&&window.moveitSpatialFrames){window.moveitSpatialFrames.installFleet(host);return;}
  const T=window.THREE;if(!T)return;
  let renderer;try{renderer=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'low-power'});}catch{host.dataset.render='unavailable';return;}
  renderer.setSize(900,520);renderer.setPixelRatio(1);renderer.setClearColor(0,0);renderer.outputColorSpace=T.SRGBColorSpace;renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.15;renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
  const scene=new T.Scene(),camera=new T.PerspectiveCamera(30,900/520,.1,100);camera.position.set(9,6.2,11);camera.lookAt(-.8,1.35,0);camera.zoom=1.5;camera.updateProjectionMatrix();
  scene.add(new T.HemisphereLight(0xeaf3ff,0xb4aa98,2.2));const light=new T.DirectionalLight(0xfff8ed,3.4);light.position.set(3,8,5);light.castShadow=true;light.shadow.mapSize.set(1024,1024);Object.assign(light.shadow.camera,{left:-8,right:8,top:6,bottom:-6});light.shadow.bias=-.0006;scene.add(light);const fill=new T.DirectionalLight(0xc5dbff,1.2);fill.position.set(-6,4,-5);scene.add(fill);
  const material=(color,roughness=.65,metalness=0)=>new T.MeshStandardMaterial({color,roughness,metalness});
  const m={paint:material('#f3f5f7',.34,.16),panel:material('#e7e9ed',.45,.2),accent:material('#1239ee',.45,.15),glass:material('#203043',.16,.35),black:material('#242932'),tire:material('#25282d',.92),metal:material('#a5afb7',.3,.75),lamp:material('#fff1c6',.2),red:material('#b02b24'),orange:material('#e2a037')};
  function box(p,w,h,d,mat,x,y,z){const mesh=new T.Mesh(new T.BoxGeometry(w,h,d),mat);mesh.position.set(x,y,z);mesh.castShadow=mesh.receiveShadow=true;p.add(mesh);return mesh;}
  function cylinder(p,r,h,mat,x,y,z){const mesh=new T.Mesh(new T.CylinderGeometry(r,r,h,40),mat);mesh.rotation.x=Math.PI/2;mesh.position.set(x,y,z);mesh.castShadow=true;p.add(mesh);return mesh;}
  function polygon(p,points,mat){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3));g.setIndex([0,1,2,0,2,3]);g.computeVertexNormals();const mesh=new T.Mesh(g,mat);p.add(mesh);return mesh;}
  m.glass.side=T.DoubleSide;
  const logo=document.createElement('canvas');logo.width=640;logo.height=160;const ink=logo.getContext('2d');ink.fillStyle='#1239ee';ink.font='900 96px Arial';ink.textAlign='center';ink.fillText('MOVE IT.',320,112);const texture=new T.CanvasTexture(logo);texture.colorSpace=T.SRGBColorSpace;const logoMaterial=new T.MeshStandardMaterial({map:texture,transparent:true,roughness:.7});
  const ground=new T.Mesh(new T.PlaneGeometry(14,8),new T.ShadowMaterial({opacity:.15}));ground.rotation.x=-Math.PI/2;ground.receiveShadow=true;scene.add(ground);
  const models=types.map((type,index)=>{
   const root=new T.Group();scene.add(root);const length=type.length,height=2.25+index*.15,width=1.85+index*.12,bodyX=.2-length/2,bodyBottom=.85;
   box(root,length+2.35,.18,width*.8,m.black,(2.5+.2-length)/2,.57,0);
   box(root,length,height,width,m.paint,bodyX,bodyBottom+height/2,0);
   box(root,length,.05,width+.025,m.panel,bodyX,bodyBottom+height+.02,0);
   for(const side of [-1,1]){
    box(root,length,.045,.022,m.accent,bodyX,1.02,side*(width/2+.015));
    for(let i=1;i<7;i++)box(root,.012,height-.18,.008,m.panel,.2-i*length/7,bodyBottom+height/2,side*(width/2+.013));
    const sign=new T.Mesh(new T.PlaneGeometry(Math.min(2.7,length*.7),.68),logoMaterial);sign.position.set(bodyX,bodyBottom+height*.57,side*(width/2+.022));if(side<0)sign.rotation.y=Math.PI;root.add(sign);
   }
   // Sloped bonnet, roof and glazing distinguish a real vehicle silhouette from a box icon.
   const shape=new T.Shape();shape.moveTo(-.8,.66);shape.lineTo(-.8,2.13);shape.quadraticCurveTo(-.76,2.24,-.62,2.24);shape.lineTo(-.05,2.24);shape.lineTo(.62,1.48);shape.lineTo(1.12,1.3);shape.quadraticCurveTo(1.25,1.27,1.25,1.1);shape.lineTo(1.25,.66);shape.closePath();
   const cabGeometry=new T.ExtrudeGeometry(shape,{depth:1.69,bevelEnabled:true,bevelThickness:.045,bevelSize:.045,bevelSegments:3,steps:1});cabGeometry.translate(1.2,0,-.845);const cab=new T.Mesh(cabGeometry,m.paint);cab.castShadow=cab.receiveShadow=true;root.add(cab);
   for(const side of [-1,1]){
    const z=side*.898;polygon(root,[[.58,1.43,z],[.58,2.06,z],[1.08,2.06,z],[1.62,1.46,z]],m.glass);
    box(root,.03,.88,.014,m.panel,.52,1.18,side*.9);box(root,.23,.045,.035,m.black,.79,1.32,side*.925);
    box(root,.10,.05,.24,m.metal,.57,1.72,side*1.02);box(root,.16,.28,.11,m.black,.57,1.65,side*1.17);
    box(root,.35,.18,.09,m.lamp,2.42,1.07,side*.62);
    box(root,.025,.18,.17,m.red,.18-length-.02,1.03,side*(width*.4));
   }
   polygon(root,[[1.19,2.13,-.74],[1.19,2.13,.74],[1.8,1.48,.74],[1.8,1.48,-.74]],m.glass);
   box(root,.08,.32,1.55,m.black,2.47,.72,0);box(root,.05,.30,.83,m.black,2.46,1.05,0);for(let i=-3;i<=3;i++)box(root,.065,.025,.7,m.metal,2.5,1+i*.035,0);box(root,.07,.10,.36,m.panel,2.53,.76,0);
   for(const axle of [1.65,1.10-length])for(const side of [-1,1]){
    cylinder(root,.40,.23,m.tire,axle,.41,side*.86);cylinder(root,.25,.025,m.metal,axle,.41,side*.995);cylinder(root,.115,.04,m.black,axle,.41,side*1.02);
    for(let j=0;j<6;j++){const angle=j*Math.PI/3;cylinder(root,.025,.03,m.black,axle+Math.sin(angle)*.17,.41+Math.cos(angle)*.17,side*1.02);}
    box(root,.48,.13,.10,m.black,axle,.85,side*.94);
   }
   for(const z of [-width*.25,width*.25])box(root,.03,1.65,.025,m.metal,.16-length,bodyBottom+1,z);
   root.position.x=.45;root.rotation.y=-.08;root.visible=false;return root;
  });
  const canvases=[...host.querySelectorAll('canvas')];let visible=false;
  function draw(){if(!visible||document.documentElement.dataset.homeVisual!=='cartoon')return;m.accent.color.set(getComputedStyle(document.body).getPropertyValue('--home-accent').trim()||'#1239ee');for(let i=0;i<models.length;i++){models.forEach((model,j)=>model.visible=j===i);renderer.render(scene,camera);const context=canvases[i].getContext('2d');context.clearRect(0,0,720,440);context.drawImage(renderer.domElement,0,0,720,440);}host.dataset.render='ready';}
  new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)draw();},{rootMargin:'200px'}).observe(host);new ResizeObserver(draw).observe(host);window.addEventListener('moveit-home-appearance',draw);
  window.moveitCartoonFleet={init,ready:true,modelCount:models.length,render:draw,get selectedIndex(){const track=host.querySelector('.cartoon-fleet-track');return Math.round(track.scrollLeft/Math.max(1,track.clientWidth));}};
 }
 window.moveitCartoonFleet={init};
})();
