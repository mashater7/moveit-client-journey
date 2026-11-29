'use strict';
(() => {
 document.querySelectorAll('.advantages-tabs-revision').forEach(root => {
  const list=root.querySelector('[role="tablist"]');
  const tabs=[...root.querySelectorAll('[role="tab"]')];
  const panels=[...root.querySelectorAll('[role="tabpanel"]')];
  if(!list||!tabs.length)return;
  function select(tab,focus=false){
   if(!tabs.includes(tab))return;
   tabs.forEach(item=>{const active=item===tab;item.setAttribute('aria-selected',String(active));item.tabIndex=active?0:-1;});
   panels.forEach(panel=>{panel.hidden=panel.id!==tab.getAttribute('aria-controls');});
   if(focus)tab.focus();
  }
  list.addEventListener('click',event=>{const tab=event.target.closest('[role="tab"]');if(tab&&list.contains(tab))select(tab);});
  list.addEventListener('keydown',event=>{
   const tab=event.target.closest('[role="tab"]');
   if(!tab||!tabs.includes(tab))return;
   let index=tabs.indexOf(tab);
   if(event.key==='ArrowDown'||event.key==='ArrowRight')index=(index+1)%tabs.length;
   else if(event.key==='ArrowUp'||event.key==='ArrowLeft')index=(index-1+tabs.length)%tabs.length;
   else if(event.key==='Home')index=0;
   else if(event.key==='End')index=tabs.length-1;
   else return;
   event.preventDefault();select(tabs[index],true);
  });
  const narrow=window.matchMedia('(max-width:740px)');
  const orientation=()=>list.setAttribute('aria-orientation',narrow.matches?'horizontal':'vertical');
  orientation();narrow.addEventListener('change',orientation);
  select(tabs.find(tab=>tab.getAttribute('aria-selected')==='true')||tabs[0]);
 });
})();
