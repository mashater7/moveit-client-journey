/* Separate preference storage; the legacy 'cartoon' marker activates the proven customer flow. */
(()=>{
 'use strict';
 const key='moveit-spatial-appearance-v1',palettes=['burgundy','blue'];
 let state={visual:'cartoon',palette:'burgundy',photo:'team'};
 try{const saved=JSON.parse(localStorage.getItem(key));if(palettes.includes(saved?.palette))state.palette=saved.palette;}catch{}
 const query=new URL(location.href).searchParams;if(palettes.includes(query.get('palette')))state.palette=query.get('palette');
 function sync(){document.documentElement.dataset.homeVisual='cartoon';document.documentElement.dataset.homePalette=state.palette;document.querySelectorAll('button[data-home-palette]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.homePalette===state.palette)));}
 function set(next){if(palettes.includes(next.palette))state.palette=next.palette;sync();try{localStorage.setItem(key,JSON.stringify({palette:state.palette}));}catch{}const url=new URL(location.href);url.searchParams.set('palette',state.palette);history.replaceState(history.state,'',url);dispatchEvent(new CustomEvent('moveit-home-appearance',{detail:{...state}}));}
 window.moveitHomeAppearance={set,get state(){return{...state};}};sync();
 document.addEventListener('DOMContentLoaded',()=>{sync();document.querySelectorAll('button[data-home-palette]').forEach(b=>b.addEventListener('click',()=>set({palette:b.dataset.homePalette})));},{once:true});
})();
