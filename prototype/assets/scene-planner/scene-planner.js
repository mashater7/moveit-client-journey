/* Move IT experiment. THESIS: choices change a shared spatial scene.
 * OWN-WORLD: incumbent white/red, four real display fonts, approved van.
 * STORY: choose preparation, transport and placement; review the same saved plan.
 * FIRST VIEWPORT: original hero; planner is a large scene beside a stepper and choices.
 * FORM: a scoped adaptation of the kitchen configurator at 14–24s of Dg5CvzhvIvt.
 * Experimental review version, not an approved replacement. No external dependencies. */
(() => {
 'use strict';
 const base = new URL('.', document.currentScript.src);
 const styleURL = new URL('scene-planner.css?v=feedback1', base).href;
 const stages = ['prepare','transport','place'];
 const labels = ['Подготовка','Перевозка','На новом месте'];
 const escape = s => String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const shade = (hex, amount) => '#'+hex.slice(1).match(/../g).map(v=>Math.max(0,Math.min(255,parseInt(v,16)+amount)).toString(16).padStart(2,'0')).join('');
 const css = doc => { const link=doc.createElement('link');link.rel='stylesheet';link.href=styleURL;doc.head.append(link); };
 css(document);

 function scene(state, angle) {
  const faces=[],backdrop=[], a=angle*Math.PI/180, p=.53, scale=1.13;
  const keepBackdrop=()=>{faces.sort((x,y)=>x.depth-y.depth);backdrop.push(...faces.splice(0));};
  const point=([x,y,z])=>{x-=160;z-=135;const u=x*Math.cos(a)-z*Math.sin(a),v=x*Math.sin(a)+z*Math.cos(a);return [350+u*scale,260+v*Math.sin(p)*scale-y*Math.cos(p)*scale,v*Math.cos(p)+y*Math.sin(p)];};
  function poly(points,color){const pts=points.map(point);faces.push({depth:pts.reduce((s,v)=>s+v[2],0)/pts.length,html:`<polygon points="${pts.map(v=>v.slice(0,2).map(n=>n.toFixed(1)).join(',')).join(' ')}" fill="${color}" stroke="${shade(color,-18)}" stroke-width=".65" stroke-linejoin="round"/>`});}
  function cube(x,y,z,w,h,d,color){poly([[x,y,z+d],[x+w,y,z+d],[x+w,y+h,z+d],[x,y+h,z+d]],shade(color,-15));poly([[x+w,y,z],[x+w,y,z+d],[x+w,y+h,z+d],[x+w,y+h,z]],shade(color,-31));poly([[x,y,z],[x,y,z+d],[x,y+h,z+d],[x,y+h,z]],shade(color,-8));poly([[x,y+h,z],[x+w,y+h,z],[x+w,y+h,z+d],[x,y+h,z+d]],shade(color,16));}
  function box(x,z,size=40,y=0){cube(x,y,z,size,size*.83,size,'#c8a988');cube(x+size*.44,y+size*.83+.4,z,size*.13,.8,size,'#eee3d4');cube(x+size*.44,y+1,z+size+.4,size*.13,size*.8,.5,'#eee3d4');cube(x+6,y+size*.3,z+size+.9,size*.25,size*.18,.6,'#fff9f0');}
  function sofa(x,z,assembled=true){if(!assembled){cube(x,5,z,100,13,62,'#d23a3f');cube(x+8,20,z+7,84,12,48,'#e45859');return;}cube(x+6,0,z+6,94,9,44,'#3b3737');cube(x,8,z,106,24,60,'#cc303b');cube(x,30,z,106,40,13,'#d63d46');cube(x,24,z,12,30,60,'#d63d46');cube(x+94,24,z,12,30,60,'#d63d46');cube(x+14,32,z+15,37,10,41,'#e95b5f');cube(x+54,32,z+15,37,10,41,'#e95b5f');cube(x+20,43,z+16,24,18,10,'#f3e5db');}
  function desk(x,z,assembled=true){if(assembled){for(const dx of [4,83])for(const dz of [4,39])cube(x+dx,0,z+dz,5,64,5,'#b7aca0');cube(x,64,z,96,7,54,'#eee4da');cube(x+30,72,z+10,40,28,5,'#ddd8d3');cube(x+33,75,z+16,34,21,1,'#4b4b4b');cube(x+25,71,z+34,45,2,15,'#bdb6ad');}else{cube(x,3,z,96,8,54,'#e6d9ca');cube(x+3,14,z+3,90,7,48,'#eee4da');}}
  function shelf(x,z){cube(x,0,z,61,118,28,'#e8ded3');for(const y of [20,57,94]){cube(x+5,y,z+29,51,27,1,'#c7b8a9');for(let j=0;j<5;j++)cube(x+8+j*9,y+2,z+29.5,6,22,4,j%2?'#b4373f':'#e6d9c9');}}
  function plant(x,z){cube(x,0,z,18,24,18,'#d9c5b5');cube(x+6,24,z+6,6,38,6,'#6d786a');cube(x-3,40,z,21,14,12,'#8a9582');cube(x+7,52,z+4,18,14,12,'#929b88');}
  const transport=state.stage==='transport';
  if(transport){
   cube(-20,-12,-15,360,12,290,'#eeeae5');cube(-20,0,205,360,2,65,'#d3cfca');for(let x=-5;x<320;x+=55)cube(x,3,237,28,1,4,'#ffffff');
   cube(5,0,10,57,140,63,'#f3eee9');cube(264,0,5,57,113,63,'#f3eee9');for(const x of [17,38,276,297])for(const y of [28,67,106])cube(x,y,74,10,18,1,'#bfc4c5');
   keepBackdrop();cube(86,26,122,122,87,67,'#d13740');cube(208,26,130,53,61,59,'#d9434a');cube(216,65,131,35,24,1,'#c7dde1');cube(262,34,143,2,17,32,'#ece4da');
   cube(96,10,179,22,30,12,'#333238');cube(222,10,179,22,30,12,'#333238');cube(101,16,192,12,17,1,'#c7c4c0');cube(227,16,192,12,17,1,'#c7c4c0');
   box(15,125,32);box(44,164,28);if(state.multiSource)cube(-8,0,95,33,85,40,'#e4ded7');
  } else {
   cube(0,-10,0,320,10,270,'#e4d9cb');for(let z=0;z<270;z+=30)cube(1,.4,z,318,.5,1,'#d3c5b5');
   cube(-6,0,0,6,155,270,'#eee8e2');cube(0,0,-6,320,155,6,'#f5f0ec');keepBackdrop();
   cube(41,59,.4,100,69,1,'#d6e0df');cube(87,59,2,5,69,3,'#fffaf4');cube(41,91,2,100,4,3,'#fffaf4');
   cube(190,86,1,71,47,2,'#e4d9cd');cube(199,95,4,52,29,1,'#d23b43');
   const placed=state.stage==='place',assembled=placed?state.assembly:!state.disassembly;
   if(state.office){desk(32,65,assembled);desk(174,65,assembled);shelf(26,4);box(211,183,38);box(256,177,32);if(state.marking)cube(215,14,222,17,10,1,'#d43840');if(placed&&!state.unpacking){cube(31,69,64,98,36,56,'#ebe9e5');cube(173,69,64,98,36,56,'#ebe9e5');}}
   else{sofa(160,30,assembled);shelf(22,7);cube(156,0,151,93,3,64,'#d4c6b9');cube(181,5,164,48,34,30,'#e7d7c4');plant(285,16);if(placed&&!state.unpacking)cube(158,8,28,110,63,64,'#e9e5e1');}
   const packed=state.preparation==='company'||state.preparation==='self'||state.preparation==='partial';
   if(packed||placed){box(33,183,42);box(38,187,33,35);box(92,208,34);if(state.preparation==='company')box(109,157,31);if(state.preparation==='partial')box(131,225,25);}
   else{cube(28,0,185,63,7,44,'#c5a787');cube(41,7,193,17,22,13,'#e4d9cc');cube(66,7,201,11,30,9,'#ad3038');box(98,210,29);}
   if(placed&&state.placement){box(258,202,32);cube(261,10,235,17,11,1,'#d43840');}
  }
  faces.sort((x,y)=>x.depth-y.depth);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 430" role="img" aria-label="${transport?'Объёмная иллюстрация выделенной машины с коробками':state.office?'Объёмная иллюстрация офиса и выбранных работ':'Объёмная иллюстрация комнаты и выбранных работ'}"><ellipse cx="350" cy="353" rx="235" ry="39" fill="#d9d1c8" opacity=".22"/>${[...backdrop,...faces].map(f=>f.html).join('')}</svg>`;
 }
 function mount(doc, office=false){
  const root=doc.querySelector(office?'#office-story':'#moveit-stages-preview');if(!root||root.dataset.sceneMounted)return;
  root.dataset.sceneMounted='true';doc.documentElement.dataset.scenePlanner='true';
  if(doc!==document)css(doc);
  const wrapper=office?root:root.querySelector('.mi-page');
  const steps=root.querySelector(office?'.oi-stages':'.mi-stages');
  const shell=doc.createElement('div');shell.className='kp-configurator';steps.before(shell);
  const figure=doc.createElement('figure');figure.className='kp-scene';
  figure.innerHTML='<div class="kp-scene-top"><span class="kp-stage-label"></span><span class="kp-scene-tag">Ваш выбор — на иллюстрации</span></div><div class="kp-render"></div><figcaption>Иллюстрация выбранных работ</figcaption>';
  const panel=doc.createElement('div');panel.className='kp-panel';shell.append(figure,panel);panel.append(steps);
  if(office){const interaction=root.querySelector('.oi-interaction');panel.append(interaction,root.querySelector('.oi-flow-controls'));}
  else panel.append(root.querySelector('.mi-detail'));
  const reset=doc.createElement('button');reset.type='button';reset.className='kp-reset-works';reset.textContent='Сбросить работы';steps.after(reset);
  reset.addEventListener('click',()=>{if(office)root.querySelector('.oi-reset')?.click();else doc.defaultView.postMessage({type:'moveit-reset-apartment'},'*');});
  const stageButtons=[...steps.querySelectorAll('button')];stageButtons.forEach((button,i)=>{const n=doc.createElement('span');n.className='kp-step-number';n.textContent=String(i+1).padStart(2,'0');button.prepend(n);});
  const angle=38;let last='',queued=false;
  function state(){
   if(office){let s={};try{s=JSON.parse(sessionStorage.getItem('moveit-office-visual-v1')||'{}')}catch{}return {...s,office:true,stage:root.dataset.stage||'prepare',preparation:document.getElementById('office-request-packing')?.value||'unknown'};}
   let s={};try{s=JSON.parse(doc.defaultView.sessionStorage.getItem('moveit-prototype-apartment-v1')||'{}')?.modelContent||{}}catch{}return {...s,stage:root.dataset.activeStage||'prepare'};
  }
  const icons=['<path d="M9 14 24 6l15 8v20l-15 9-15-9zM9 14l15 9 15-9M24 23v20M17 10l15 9v8"/>','<path d="M10 34h28M14 34V15h20v19M24 15v19M10 40h28M18 22h1m10 0h1"/>','<path d="M7 21 20 14l13 7v17l-13 7-13-7zM7 21l13 7 13-7M20 28v17M28 9h13v13M33 5v18"/>','<path d="M17 17a8 8 0 1 1 12 7c-4 2-5 4-5 8m0 6v2"/>'];
  function update(){
   queued=false;const isPhoto=document.body.dataset.visualKind==='photo';doc.documentElement.dataset.scenePlanner='true';
   const s=state(),signature=JSON.stringify(s)+angle+isPhoto;
   if(last!==signature){last=signature;const photo=s.stage==='transport'?'../moving-photo-picks/loading-5025669.jpg':s.stage==='place'?'../hero-photo-concepts/photos/home-alternative.jpg':s.preparation==='company'?'../hero-photo-concepts/photos/packing.jpg':'../moving-photo-picks/team-4487512.jpg';figure.querySelector('.kp-render').innerHTML=isPhoto?`<img class="kp-real-photo" src="${new URL(photo,base).href}" alt="Реальная фотография переезда — пример работ">`:scene(s,angle);figure.querySelector('.kp-stage-label').textContent=labels[stages.indexOf(s.stage)]||labels[0];figure.querySelector('figcaption').textContent=isPhoto?(s.stage==='place'&&s.unpacking?'В запрос добавлена распаковка мебели. Фото — пример переезда.':'Реальная фотография — пример переезда.'):s.stage==='place'?(s.unpacking?'Мебель распакована. Личные вещи остаются в коробках.':'Мебель в упаковке. Можно добавить распаковку.'):'Иллюстрация выбранных работ';shell.dataset.sceneStage=s.stage;}
   const choices=[...root.querySelectorAll(office?'.oi-packing':'.mi-choice[data-preparation]')];
   choices.forEach((choice,i)=>{if(choice.querySelector('.kp-option-icon'))return;const icon=doc.createElement('span');icon.className='kp-option-icon';icon.setAttribute('aria-hidden','true');icon.innerHTML=`<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round">${icons[i%4]}</svg>`;choice.prepend(icon);});
  }
  function queue(){if(!queued){queued=true;doc.defaultView.requestAnimationFrame(update);}}
  new MutationObserver(queue).observe(root,{subtree:true,attributes:true,childList:true,attributeFilter:['data-stage','data-active-stage','aria-pressed','aria-expanded','checked']});
  root.addEventListener('change',queue);root.addEventListener('input',queue);window.addEventListener('site-design-change',queue);
  update();
 }
 function boot(){mount(document,true);const f=document.getElementById('apartment-journey-frame');if(f){mount(f.contentDocument);f.addEventListener('load',()=>mount(f.contentDocument));}}
 window.moveitSceneIllustration=scene;
 const currentURL=new URL(location.href);if(!currentURL.searchParams.has('visual'))window.setSiteDesign({visual:'illustration'});
 boot();
})();
