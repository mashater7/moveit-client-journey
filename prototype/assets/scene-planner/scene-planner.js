/* Move IT experiment. THESIS: choices change a shared spatial scene.
 * OWN-WORLD: incumbent white/red, five real display fonts, approved van.
 * STORY: choose preparation, transport and placement; review the same saved plan.
 * FIRST VIEWPORT: original hero; planner has a scene above a stepper and choices.
 * FORM: a scoped adaptation of the kitchen configurator at 14–24s of Dg5CvzhvIvt.
 * Experimental review version, not an approved replacement. No external dependencies. */
(() => {
 'use strict';
 const base = new URL('.', document.currentScript.src);
 const styleURL = new URL('scene-planner.css?v=apple-final', base).href;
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
  function box(x,z,size=40,y=0,open=false,marked=false){
   if(open){const h=size*.67;cube(x,y,z,size,3,size,'#c8a988');cube(x,y,z,3,h,size,'#c8a988');cube(x+size-3,y,z,3,h,size,'#c8a988');cube(x,y,z,size,h,3,'#c8a988');cube(x,y,z+size-3,size,h,3,'#c8a988');cube(x+8,y+5,z+8,size*.6,5,size*.6,'#faf5eb');poly([[x,y+h,z],[x+size,y+h,z],[x+size,y+h+6,z-size*.35],[x,y+h+6,z-size*.35]],'#d9bd9b');poly([[x,y+h,z+size],[x+size,y+h,z+size],[x+size,y+h-5,z+size*1.35],[x,y+h-5,z+size*1.35]],'#d9bd9b');return;}
   cube(x,y,z,size,size*.83,size,'#c8a988');const tape=marked?'#c53b43':'#eee3d4';cube(x+size*.44,y+size*.83+.4,z,size*.13,.8,size,tape);cube(x+size*.44,y+1,z+size+.4,size*.13,size*.8,.5,tape);cube(x+6,y+size*.3,z+size+.9,size*.25,size*.18,.6,'#fff9f0');
  }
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
   const placed=state.stage==='place',company=state.preparation==='company',self=state.preparation==='self',partial=state.preparation==='partial';
   cube(0,-10,0,320,10,270,placed?'#e0e3e5':'#e4d9cb');for(let z=0;z<270;z+=placed?54:30)cube(1,.4,z,318,.5,1,placed?'#cbd0d3':'#d3c5b5');if(placed)for(let x=0;x<320;x+=64)cube(x,.5,0,1,.5,268,'#cbd0d3');
   cube(-6,0,0,6,155,270,placed?'#e3e8eb':'#eee8e2');cube(0,0,-6,320,155,6,placed?'#f5f8fa':'#f5f0ec');keepBackdrop();
   if(placed){cube(125,37,1,171,105,2,'#bccdd8');for(const x of [125,181,237,292])cube(x,37,4,4,105,3,'#f8fafb');cube(125,88,4,171,4,3,'#f8fafb');cube(1,0,36,3,130,57,'#f5f1eb');cube(3,2,39,3,123,51,'#c6b7a8');}
   else{cube(41,59,.4,100,69,1,'#d6e0df');cube(87,59,2,5,69,3,'#fffaf4');cube(41,91,2,100,4,3,'#fffaf4');cube(190,86,1,71,47,2,'#e4d9cd');cube(199,95,4,52,29,1,'#d23b43');}
   if(state.office){
    const assembled=placed?state.assembly:!state.disassembly;desk(placed?145:32,placed?38:65,assembled);desk(placed?145:174,placed?151:65,assembled);shelf(placed?24:26,placed?158:4);plant(placed?38:286,placed?95:20);
    if((placed&&!state.unpacking)||(!placed&&company)){cube(placed?144:31,69,placed?37:64,98,36,56,'#ebe9e5');cube(placed?144:173,69,placed?150:64,98,36,56,'#ebe9e5');}
   }else{
    const sx=placed?46:160,sz=placed?125:30;sofa(sx,sz,!state.disassembly||placed);plant(placed?32:285,placed?15:16);
    if(!placed||state.assembly)shelf(placed?242:22,placed?30:7);else{cube(240,2,20,61,13,99,'#e8ded3');cube(246,16,26,49,8,87,'#ede5db');}
    cube(placed?179:156,0,placed?170:151,93,3,64,placed?'#d4dce1':'#d4c6b9');cube(placed?200:181,5,placed?186:164,48,34,30,'#e7d7c4');
    if((placed&&!state.unpacking)||(!placed&&company))cube(sx-2,8,sz-2,110,63,64,'#e9e5e1');else if(!placed&&partial)cube(sx-2,8,sz-2,57,63,64,'#e9e5e1');
   }
   if(placed){
    if(state.unpacking){box(206,208,45,0,true);box(263,178,38,0,true);cube(238,1,240,52,2,25,'#d4b18a');cube(270,5,235,25,4,20,'#faf5ee');}
    else{box(198,216,44);box(246,192,40);box(251,197,33,34);}
    box(45,218,25);if(state.placement){box(258,119,28);cube(263,10,148,15,10,1,'#d43840');}
   }else if(company){box(33,183,42,0,false,true);box(38,187,33,35,false,true);box(92,208,34,0,false,true);box(109,157,31,0,false,true);box(146,227,29,0,false,true);}
   else if(self){box(35,188,43);box(88,206,36);box(39,192,33,36);}
   else if(partial){box(33,183,42,0,false,true);box(92,208,38,0,true);cube(101,8,218,12,27,10,'#bd3b42');}
   else{box(30,181,54,0,true);cube(42,7,193,17,29,13,'#e4d9cc');cube(66,7,201,11,34,9,'#ad3038');cube(96,2,210,47,4,31,'#ceb293');}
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
  figure.innerHTML='<div class="kp-scene-top"><span class="kp-stage-label"></span><span class="kp-selected-state" role="status" aria-live="polite"></span></div><div class="kp-render"></div><figcaption>Иллюстрация выбранных работ</figcaption>';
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
   if(last!==signature){last=signature;const photo=s.stage==='transport'?'../moving-photo-picks/loading-5025669.jpg':s.stage==='place'?'../hero-photo-concepts/photos/home-alternative.jpg':s.preparation==='company'?'../moving-photo-picks/red-shirt-7843960.jpg':s.preparation==='self'?'../hero-photo-concepts/photos/packing.jpg':s.preparation==='partial'?'../moving-photo-picks/team-4487512.jpg':'../hero-photo-concepts/photos/home-alternative.jpg';figure.querySelector('.kp-render').innerHTML=isPhoto?`<img class="kp-real-photo" src="${new URL(photo,base).href}" alt="Реальная фотография переезда — пример работ">`:scene(s,angle);figure.querySelector('.kp-stage-label').textContent=s.stage==='transport'?'Выделенная машина':s.stage==='place'?(s.office?'Новый офис':'Новая квартира'):(s.office?'Текущий офис':'Старая квартира');figure.querySelector('.kp-selected-state').textContent=s.stage==='prepare'?({company:'Упакует Move IT',self:'Упаковываете вы',partial:'Разделим упаковку',unsure:'Поможем выбрать'}[s.preparation]||'Выберите, кто упакует вещи'):s.stage==='place'?(s.unpacking?'Распаковка мебели включена':'Мебель остаётся в упаковке'):'Только ваши вещи и ваш маршрут';figure.querySelector('figcaption').textContent=isPhoto?'Фотография — пример работ. Выбранные услуги указаны рядом.':s.stage==='place'?(s.unpacking?'Снята упаковка с мебели, коробки раскрыты. Личные вещи вы разбираете сами.':'На новом месте вещи ещё в упаковке.'):'Сцена меняется вместе с вашим выбором';shell.dataset.sceneStage=s.stage;}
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
