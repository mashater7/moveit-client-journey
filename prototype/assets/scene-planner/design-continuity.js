/* Keep navigation within the complete design without changing the source prototypes. */
(()=>{
 'use strict';
 const targets={'prototype-one-page.html':'scene-planner-lab.html','apartment.html':'apartment-design-lab.html','office.html':'office-design-lab.html'};
 function rewrite(){
  for(const a of document.querySelectorAll('a[href]')){
   const raw=a.getAttribute('href');if(!raw||raw.startsWith('#'))continue;
   let url;try{url=new URL(raw,location.href)}catch{continue}
   if(url.origin!==location.origin)continue;
   const file=url.pathname.split('/').pop();if(!targets[file])continue;
   url.pathname=url.pathname.slice(0,-file.length)+targets[file];
   a.href=url.href;
  }
 }
 function contextualLinks(event){
  const a=event.target.closest('a[href]');if(!a)return;
  const raw=a.getAttribute('href');
  let url=new URL(a.href,location.href);
  if(raw.startsWith('#')){
   if(!document.body.dataset.serviceKind||!/^#guide\/[a-z-]+$/.test(raw))return;
   url=new URL('scene-planner-lab.html',location.href);url.hash=raw;
   url.searchParams.set('return',document.body.dataset.serviceKind==='private'?'apartment':'office');
  }
  if(url.origin!==location.origin||!/(scene-planner|apartment-design|office-design)-lab\.html$/.test(url.pathname))return;
  const state=window.__siteDesignState;if(state)for(const key of ['direction','visual','contentVisual','font','photo','shade'])url.searchParams.set(key,String(state[key]));
  a.href=url.href;
 }
 document.addEventListener('click',contextualLinks,true);
 let queued=false;new MutationObserver(()=>{if(queued)return;queued=true;queueMicrotask(()=>{queued=false;rewrite()})}).observe(document.body,{subtree:true,childList:true});
 const kind=document.body.dataset.serviceKind;
 if(kind){
  try{sessionStorage.setItem('moveit-current-direction',kind)}catch{}
  document.querySelector('.logo').href='scene-planner-lab.html';
  document.querySelectorAll('#site-direction option').forEach((o,i)=>o.textContent='Версия '+(i+1));
  document.querySelectorAll('.quote-ribbon').forEach(r=>{const art=document.createElement('div');art.className='feedback-ribbon-art';art.setAttribute('aria-hidden','true');r.prepend(art)});
  const update=()=>{
   document.body.dataset.feedbackVersion={impeccable:'1',taste:'2',hallmark:'3'}[window.__siteDesignState?.direction]||'1';
   const isPhoto=document.body.dataset.visualKind==='photo';
   document.querySelectorAll('.feedback-ribbon-art').forEach(art=>{art.innerHTML=isPhoto?'<img src="assets/moving-photo-picks/loading-5025669.jpg" alt="" loading="lazy">':window.moveitSceneIllustration?.({stage:'transport'},38)||''});
  };
  window.addEventListener('site-design-change',update);update();
 }
 rewrite();
})();
