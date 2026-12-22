(() => {
 'use strict';
 const manifest=window.MoveITSpatialFrameManifest;
 for(const palette of ['burgundy','blue']){
   manifest.palettes[palette].hero=Array.from({length:33},(_,i)=>'assets/spatial-studio/'+palette+'-'+i+'.webp');
 }
 const key='moveit-studio-font',select=document.querySelector('#studio-font');
 const url=new URL(location.href);
 function pick(font){
   if(![...select.options].some(option=>option.value===font))return;
   select.value=font;
   document.documentElement.dataset.studioFont=font;
 }
 let saved;
 try{saved=localStorage.getItem(key)}catch{}
 pick(url.searchParams.get('font')||saved||select.value);
 select.addEventListener('change',()=>{
   pick(select.value);
   try{localStorage.setItem(key,select.value)}catch{}
   const current=new URL(location.href);
   current.searchParams.set('font',select.value);
   history.replaceState(history.state,'',current);
   window.moveitSpatialJourney?.refresh();
 });
})();