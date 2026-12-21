(()=>{
 'use strict';
 const key='moveit-home-appearance',visuals=['animated','boxes','photo','cartoon'],palettes=['blue','burgundy'];
 let state={visual:'animated',palette:'blue',photo:'team'};
 try{const saved=JSON.parse(localStorage.getItem(key));if(visuals.includes(saved?.visual))state.visual=saved.visual;if(palettes.includes(saved?.palette))state.palette=saved.palette;if(['detail','team'].includes(saved?.photo))state.photo=saved.photo;}catch{}
 const query=new URL(location.href).searchParams;
 if(visuals.includes(query.get('visual')))state.visual=query.get('visual');
 if(palettes.includes(query.get('palette')))state.palette=query.get('palette');
 if(['detail','team'].includes(query.get('photo')))state.photo=query.get('photo');
 if(visuals.includes(window.moveitFixedDirection))state.visual=window.moveitFixedDirection;
 if(window.moveitFixedDirection==='photo'&&!query.has('photo'))state.photo='team';
 function sync(){
  document.documentElement.dataset.homeVisual=state.visual;
  document.documentElement.dataset.homePalette=state.palette;
  document.documentElement.dataset.homePhoto=state.photo;
  document.querySelectorAll('button[data-home-visual]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.homeVisual===state.visual)));
  document.querySelectorAll('button[data-home-palette]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.homePalette===state.palette)));
  const poster=document.querySelector('.home-scene-fallback');if(poster)poster.src=state.visual==='boxes'?'assets/home-restored/boxes-'+state.palette+'.png':'assets/fresh-world/poster-'+state.palette+'.png';
  const image=document.querySelector('.home-photo');if(image){const src='assets/home-restored/photos/'+(state.photo==='team'?'7464662':'7464708')+'.jpg';if(image.getAttribute('src')!==src)image.src=src;image.alt=state.photo==='team'?'Стоковый снимок: двое мужчин переносят диван':'Стоковый снимок: переноска коробки с хрупкими вещами';}
  const choice=document.getElementById('home-photo-choice');if(choice)choice.value=state.photo;
 }
 function set(next){
  if(visuals.includes(next.visual))state.visual=next.visual;
  if(palettes.includes(next.palette))state.palette=next.palette;
  if(['detail','team'].includes(next.photo))state.photo=next.photo;
  sync();try{localStorage.setItem(key,JSON.stringify(state));}catch{}
  const url=new URL(location.href);url.searchParams.set('visual',state.visual);url.searchParams.set('palette',state.palette);url.searchParams.set('photo',state.photo);history.replaceState(history.state,'',url);
  window.dispatchEvent(new CustomEvent('moveit-home-appearance',{detail:{...state}}));
 }
 window.moveitHomeAppearance={set,get state(){return{...state};}};
 sync();document.addEventListener('DOMContentLoaded',()=>{
  sync();document.querySelectorAll('button[data-home-visual]').forEach(b=>b.addEventListener('click',()=>set({visual:b.dataset.homeVisual})));
  document.querySelectorAll('button[data-home-palette]').forEach(b=>b.addEventListener('click',()=>set({palette:b.dataset.homePalette})));
  document.getElementById('home-photo-choice')?.addEventListener('change',event=>set({photo:event.target.value}));
 },{once:true});
})();
